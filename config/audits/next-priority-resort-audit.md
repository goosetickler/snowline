# Next priority resort investigation — November 30, 2026 Pacific

Fresh official pages/feeds replayed through the production collector and status resolver. Five statuses confirmed, four lift counts accepted, three hours schedules connected, four current snow/base reports. This is a targeted five-resort pass, not a new full-directory count.

| Resort | Lift report | Status | Hours outcome |
|---|---|---|---|
| Alta | 5/5 | Season open, identified winter runs | Connected 9:15 AM–4:30 PM daily; individual lifts vary |
| Copper | 5/23 | Season open, alpine trails | Connected per-lift API schedule: Eagle/Flyer/Easy Rider/Pitchfork9–4; Excelerator9–3:30 |
| Jackson Hole | 4/13 | Season open, downhill skiing trails | Connected detailed winter2026–27 schedule; weekend and lift exceptions retained |
| Revelstoke | Not recovered | Preseason, announced December5 | Planned early-winter schedule logged below; not claimed as current operations |
| Mount Snow | 0/19 | Preseason, dated November30 skiing closure | Not yet operating; no verified current lift hours |

## Evidence and remaining work

- Alta: https://www.alta.com/weather plus https://www.alta.com/lift-terrain-status and https://www.alta.com/about. Status uses identified open winter runs, not lift count. Snow observation date stays separate from the checked trail inventory.
- Copper: application bundle revealed the official https://api.coppercolorado.com/api/v1/dor/lift-trail-report?alphabetical=true endpoint. Complete unique23-lift winter inventory validated; summer biking/hiking trails excluded. Source item modification timestamps are not presented as today's observation time. Status inventory is marked checked, while snow retains its independent dated Markdown report.
- Jackson Hole: https://jacksonhole-prod.zaneray.com/api/all.json uses DOWNHILL_SKIING trails; summer trails ignored. Winter schedule https://www.jacksonhole.com/mountain-report: most lifts9–4, tram9–3:30, Moose Creek9–2:30, Sublette/Thunder9:15–3:40, Marmot9:15–4, Granite Ridge Tow9–2. Apres Vous/Teewinot/Sweetwater8:30opening weekends/holidays; conditions permitting.
- Mount Snow: https://www.mountsnow.com/the-mountain/mountain-conditions/weather-report.aspx explicitly remains closed while getting winter underway. Date-only narrative must match the official report's local day; closure/count expires after24hours. No automatic opening date invented.
- Revelstoke: https://www.revelstokemountainresort.com/mountain/conditions/snow-report/ confirms planned December5 opening. https://www.revelstokemountainresort.com/mountain/conditions/lifts-grooming/ has closed markers, but complete winter lift inventory mapping remains unresolved. Snow values lack an independent accepted observation timestamp and remain unconnected.
- Revelstoke planned early-winter hours from https://www.revelstokemountainresort.com/mountain/hours-of-operations/: lower gondola9–3(last download5), upper9–3:10(last download4:30), Stoke/Stellar9–3:30, Ripper9:30–3, Cupcake9:30–3:30; Lil Bit closed. Different mid/late-winter tabs must not be merged into one current schedule.

See `next-priority-resort-audit.json` for source timestamps and machine-readable gaps. Roads were investigated separately in `traffic-api-access-audit.md`; no new state road adapters are enabled in this change.
