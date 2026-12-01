# Open resorts with missing stats — follow-up audit

Checked November 29 Pacific / November 30 UTC, 2026. Fresh captures from 163 official URLs for all 104 resorts: 158 successful requests and 5 unavailable. Each capture was replayed through the production handlers with an empty daily-report cache.

## Coverage

| Measure | Before fix, same capture | After fix |
|---|---:|---:|
| Accepted lift counts | 40 | 45 |
| Confirmed operating statuses | 44 | 44 |
| Verified hours schedules | 7 | 10 |
| Current accepted base depths | 46 | 46 |
| Current accepted 24-hour snow values | 45 | 45 |
| Open/limited resorts missing at least one current stat | 11 | 9 |

The previous audit recorded lift gaps but did not count missing base depth and 24-hour snow as separate coverage gaps. It also listed Lutsen as connected despite lacking its conveyor-only operating detail. A connected collector is not complete coverage.

## Fixed lift counts

| Resort | Recovered count | What changed |
|---|---|---|
| [Mammoth Mountain](https://www.mammothmountain.com/on-the-mountain/mountain-report) | 14/25 | Present-tense official narrative recovers 14 reported lifts; after-hours live zero does not replace it. |
| [Lutsen Mountains](https://www.lutsen.com/mountain-info/mountain-report) | 1 surface lift | Dated report confirms the Flapjack Conveyor only. Show one surface lift, without borrowing the 9-lift denominator; mark beginner terrain only. Snow metrics remain unavailable. |
| [Sugarloaf](https://www.sugarloaf.com/conditions-and-cams) | 3/15 | Complete dated lift inventory has 3 scheduled lifts; schedule hours 10 AM–4 PM also recovered. |
| [Sunday River](https://www.sundayriver.com/mountain-report) | 1/19 | Complete dated lift inventory has 1 scheduled lift; schedule hours 8 AM–4 PM also recovered. |
| [Nakiska Ski Area](https://skinakiska.com/conditions/snow-report/) | 4/6 | Dated daily snow report publishes 4 operating lifts and 7 open runs; preserve its positive daily count after hours. |

## Remaining open/limited stat gaps

| Resort | Missing current stats | Evidence / next step |
|---|---|---|
| [Brighton](https://www.brightonresort.com/conditions) | No current accepted 24-hour snowfall; No accepted daily lift count in this capture | Evening printed report has all 8 lifts closed and no scheduled lifts. No earlier daytime cache in this replay. Snow field is overnight, not 24 hours. |
| [Big Sky Resort](https://www.bigskyresort.com/current-conditions) | No current accepted base depth; No current accepted 24-hour snowfall; No accepted daily lift count in this capture | Connected page confirms season opening but its numeric panels are client-loaded; no numeric feed connected. |
| [Taos Ski Valley](https://www.skitaos.com/weather) | No current accepted base depth; No current accepted 24-hour snowfall | 4/13 lifts recovered; connected report does not provide accepted snow observations. |
| [Granite Peak Resort](https://www.skigranitepeak.com/mountain-info/mountain-report) | No current accepted base depth; No current accepted 24-hour snowfall | 2/7 lifts recovered; dated snow observations not connected. |
| [Lutsen Mountains](https://www.lutsen.com/mountain-info/mountain-report) | No current accepted base depth; No current accepted 24-hour snowfall | 1 surface lift and beginner-only status recovered. Main report has no accepted base-depth or dated snowfall observation; generic snow/weather panel publishes zeros that are not treated as verified ski-base observations. |
| [Sugarloaf](https://www.sugarloaf.com/conditions-and-cams) | No current accepted 24-hour snowfall | 3/15 scheduled lifts recovered. Snow metric is overnight, not 24-hour snowfall. Official base field publishes 0 inches; retained as published, not estimated. |
| [Sunday River](https://www.sundayriver.com/mountain-report) | No current accepted 24-hour snowfall | 1/19 scheduled lifts recovered. Snow metric is overnight, not 24-hour snowfall. Official base field publishes 0 inches; retained as published, not estimated. |
| [Sun Peaks Resort](https://www.sunpeaksresort.com/ski-ride/weather-conditions-cams/weather-snow-report) | No accepted daily lift count in this capture | Current snow observations recovered; lifts live on a separate lift/trail page that is not connected. |
| [Okemo](https://www.okemo.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx) | No current accepted base depth; No current accepted 24-hour snowfall; No accepted daily lift count in this capture | Fresh official season notice says open, but the numeric report still carries June 23, 2026. Stale values remain hidden. |

## Display and validation

- Limited openings now have an explicit status and surface-lift label. The dated report narrative is connected to Resort Updates.
- Open/limited cards say which current metrics are unavailable; a successful source check does not imply complete stats.
- Missing snow values remain unknown; overnight snowfall is not substituted for 24 hours.
- Focused parser/status/daily-cache checks: 27 passed. Fresh production-handler replay confirms all five recovered counts.
- No terrain-map or road re-audit. Production may retain daytime lift reports that this empty-cache evening replay cannot reproduce.
- Earlier 54-resort opening/hour research remains separate from automated collector coverage.

Full 104-resort detail and before/after counts: [machine-readable audit](open-resort-stats-audit.json).
