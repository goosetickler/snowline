"""Capture dated official Vail reports for a short-lived outage fallback."""
import concurrent.futures, datetime, json, re, urllib.request
from pathlib import Path
from zoneinfo import ZoneInfo
ROOT = Path(__file__).resolve().parent.parent
configs = json.loads((ROOT / 'config/resort-services.json').read_text())['resorts']
def read(url):
    with urllib.request.urlopen(url, timeout=25) as response:
        return response.read().decode()
def embedded(html, name):
    matches = list(re.finditer(r'FR\.' + name + r'\s*=\s*', html))
    for match in reversed(matches):
        try: return json.JSONDecoder().raw_decode(html[match.end():].lstrip())[0]
        except ValueError: pass
    raise ValueError('Missing official ' + name)
def capture(item):
    resort_id, config = item
    report = config['report']
    snow = embedded(read(report['sourceUrl']), 'snowReportData')
    date = re.sub(r'^Updated\s*|\s+(?:PST|PDT)$', '', snow['LastUpdatedText'])
    updated = datetime.datetime.strptime(date, '%B %d, %Y at %I:%M %p').replace(tzinfo=ZoneInfo('America/Los_Angeles'))
    lift_html = read(report['liftsUrl'])
    lifts = embedded(lift_html, 'TerrainStatusFeed')
    unique = {str(l['Id']): l for l in lifts.get('Lifts', [])}
    plain = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', lift_html))
    summary = re.search(r'(\d+)\s*/\s*(\d+)\s+Lifts Open\b', plain)
    opened = sum(l['Status'] == 'Open' for l in unique.values()) if unique else int(summary[1]) if summary else None
    total = len(unique) if unique else int(summary[2]) if summary else None
    stamp = lifts.get('Date')
    if stamp and stamp.startswith('/Date('): stamp = datetime.datetime.fromtimestamp(int(re.search(r'\d+', stamp)[0])/1000, datetime.timezone.utc).isoformat()
    number = lambda value: float(value) if value not in (None, '', '--') else None
    return resort_id, dict(resortId=resort_id, resort=config['name'], source='Resort report', sourceUrl=report['sourceUrl'], updatedAt=updated.isoformat(), liftsUpdatedAt=stamp, capturedAt=datetime.datetime.now(datetime.timezone.utc).isoformat(), newSnow24In=number(snow.get('TwentyFourHourSnowfall', {}).get('Inches')), newSnowLocation='Resort reporting station', baseDepthIn=number(snow.get('BaseDepth', {}).get('Inches')), baseDepthRangeIn=None, liftsOpen=opened, liftsTotal=total)
items = [(key, config) for key, config in configs.items() if config.get('report', {}).get('provider') == 'vail-page']
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
    reports = dict(pool.map(capture, items))
(ROOT / 'config/report-snapshots.json').write_text(json.dumps(reports, indent=2) + '\n')
for key, report in reports.items(): print(key, report['updatedAt'], report['baseDepthIn'], report['liftsOpen'], report['newSnow24In'])
