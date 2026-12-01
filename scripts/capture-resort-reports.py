"""Capture official report inputs for repeatable lift/status audits."""
import argparse,concurrent.futures,datetime,hashlib,json,pathlib,threading,urllib.request,urllib.parse,re,html
parser=argparse.ArgumentParser();parser.add_argument('--output-dir',required=True);parser.add_argument('--reuse',action='store_true',help='Reuse captured URLs when adding camera discovery inputs');parser.add_argument('--reports-only',action='store_true',help='Skip daily camera discovery on later report runs');parser.add_argument('--ids',nargs='+',help='Limit capture to exact resort IDs');args=parser.parse_args();out=pathlib.Path(args.output_dir);out.mkdir(parents=True,exist_ok=True)
config=json.loads(pathlib.Path('config/resort-services.json').read_text())['resorts'];items=[];urls=set()
if args.ids:
 unknown=set(args.ids)-set(config)
 if unknown:parser.error('Unknown resort IDs: '+', '.join(sorted(unknown)))
 config={id:config[id] for id in dict.fromkeys(args.ids)}
for id,c in config.items():
 r=c['report'];primary=r.get('feedUrl') or ('https://mtnpowder.com/feed/' if r['provider']=='mtnpowder' else r['sourceUrl']);items.append({'id':id,'name':c['name'],'reportUrl':primary})
 for u in [primary,r['sourceUrl'],r.get('liftsUrl'),r.get('liftsFeedUrl'),r.get('snowUrl'),r.get('activityUrl'),r.get('hoursUrl'),r.get('statusNotice',{}).get('sourceUrl'),None if args.reports_only else c.get('cameras',{}).get('catalogUrl'),None if args.reports_only else c.get('cameras',{}).get('catalogDataUrl')]:
  if u:urls.add(u)
locks={urllib.parse.urlsplit(u).netloc:threading.Semaphore(2) for u in urls}
previous=json.loads((out/'manifest.json').read_text())['urls'] if args.reuse and (out/'manifest.json').exists() else {}
def capture(u):
 if u in previous:return u,previous[u]
 at=datetime.datetime.now(datetime.timezone.utc).isoformat();host=urllib.parse.urlsplit(u).netloc
 try:
  with locks[host]:
   req=urllib.request.Request(u,headers={'User-Agent':'Snowline/1.0 (+https://snowline-california.mkrystek.chatgpt.site)','Accept':'application/json, text/html;q=0.9, */*;q=0.8'})
   with urllib.request.urlopen(req,timeout=18) as response:raw=response.read(12000000);status=response.status;final=response.url
  file=out/hashlib.sha256(u.encode()).hexdigest();file.write_bytes(raw);return u,{'status':status,'finalUrl':final,'file':str(file.resolve()),'bytes':len(raw),'checkedAt':at}
 except Exception as e:return u,{'error':str(e),'checkedAt':at}
results={};print('Capturing',len(config),'resorts from',len(urls),'unique official URLs',flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
 for i,(u,r) in enumerate(pool.map(capture,sorted(urls))):
  results[u]=r
  if (i+1)%15==0:print('Captured',i+1,'/',len(urls),flush=True)
# Match the production camera parser's bounded, same-origin child-page discovery.
children=set()
for c in ([] if args.reports_only else config.values()):
 camera=c.get('cameras',{});url=camera.get('catalogUrl');record=results.get(url,{})
 if not record.get('file'):continue
 body=pathlib.Path(record['file']).read_text(errors='replace');origin=urllib.parse.urlsplit(url)
 found=[]
 for value in re.findall(r'(?:href|src)\s*=\s*["\']([^"\']+)["\']',body,re.I):
  target=urllib.parse.urljoin(url,html.unescape(value));target=urllib.parse.urldefrag(target)[0];parts=urllib.parse.urlsplit(target)
  if (parts.scheme,parts.netloc)==(origin.scheme,origin.netloc) and target!=url and re.search(r'webcam-modal|(?:camera|webcam)[^/]*/',parts.path,re.I) and target not in found:found.append(target)
 for target in found[:2]:
  if target not in results:children.add(target)
for u in children:locks.setdefault(urllib.parse.urlsplit(u).netloc,threading.Semaphore(2))
if children:
 print('Capturing',len(children),'camera detail pages',flush=True)
 with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
  for u,r in pool.map(capture,sorted(children)):results[u]=r
(out/'manifest.json').write_text(json.dumps({'capturedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'items':items,'urls':results},indent=2)+'\n')
print('Complete:',sum('file' in r for r in results.values()),'successful,',sum('error' in r for r in results.values()),'unavailable.',flush=True)
