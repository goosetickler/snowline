# Next batch and Tahoe investigation — November 30, 2026 Pacific

Nine resorts investigated using fresh official sources. Eight operating-hour connections recovered (previously zero in this capture); eight accepted lift reports; seven full season-open statuses plus one limited park status. Kirkwood is deliberately unresolved because its official sources disagree. Six resorts have current accepted base and 24-hour snow observations. These are targeted results, not updated full-directory totals.

| Resort | Accepted lift report | Status | Connected hours / finding |
|---|---|---|---|
| Killington | 3/19 | Season open | December 1: 9 AM–4 PM, explicitly scheduled in the November 30 daily report; expires December 2 local midnight |
| Afton Alps | No accepted daily count in this capture | Season open | Opening week November 30–December 4: 3–8 PM; expires December 5 local midnight |
| Summit at Snoqualmie | 1 surface conveyor; total withheld | Jib park only | Latitude 47 park November 30–December 2, 4–8 PM; main ski areas not open |
| Snowbird | 5/13 ski/surface lifts | Season open | Tram/Little Cloud 9–3:45; Chickadee 9–5; Gadzoom 9–4; Wilbere 9–4:30 |
| Palisades Tahoe | 7/39 | Season open | Daily 9–4; conditions permitting |
| Sierra-at-Tahoe | 5/14 | Season open | Weekdays 9–4, weekends/peak dates 8:30–4; peak calendar retained |
| Heavenly | 9/27 | Season open | Daily 9–4 for skiing/riding |
| Kirkwood | 6/13 from live inventory | Needs confirmation | Hours page still announces December 4 opening; no verified current lift hours |
| Northstar California | 8/19 | Season open | Big Springs 8:30–4; Vista/Arrow/Comstock/Big Easy 9–4; Highlands village transport 7:45–8; other lift schedules marked opening soon |

## Source findings and outstanding gaps

- **Killington:** https://killington.com/mountain-report supplies separate snow and daily narrative dates. The snow observation remains November 29 5:45 AM and no base depth is published in the captured report. Current narrative/lifts must not refresh stale snow values. December 1 hours are labeled as tomorrow's schedule, not silently applied to November 30. General schedule https://killington.com/hours lists early-season9–4, regular weekdays 9–4/weekends and peak days 8–4, with phase-specific exceptions; the daily report takes priority.
- **Afton Alps:** https://www.aftonalps.com/explore-the-resort/about-the-resort/hours-of-operation.aspx confirms the 2026/27 opening-week schedule and separate future regular/holiday hours. Snow report still dates August 3 and zero measurements remain stale. Current trail inventory confirms ski operations independently. A capture before its afternoon lift operations does not establish a useful daily lift count; do not invent four lifts from an earlier report. General later schedule logged: weekdays 10–9, Saturday 9:30–9, Sunday 9:30–8; holiday exceptions on official page. https://www.aftonalps.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx
- **Snoqualmie:** ReportPal no longer contains configured location `Summit Central`; corrected to the actual `Summit West` plot and preserve that label. Current official values are base 0 and 24-hour snow 0 for that plot, not invented resort-wide values. https://www.summitatsnoqualmie.com/events/jib-zone explicitly confirms the covered conveyor and November 30–December 2 event, 4–8 PM, until main ski areas open. https://www.summitatsnoqualmie.com/api/reportpal?resortName=ss&useReportPal=true excludes Alpental from Summit inventory. Special park conveyor is not added to a misleading 19-lift denominator. Event count, hours and status expire together. Tubing schedules remain separate.
- **Snowbird:** https://api.snowbird.com/api/v1/dor/lift-trail-report?alphabetical=true provides complete 14-entry inventory and per-lift schedules. Peruvian Tunnel is pedestrian transport, so 13 ski/surface entries remain; five are open. Keep the independently dated snow Markdown report. https://www.snowbird.com/the-mountain/mountain-report/lift-trail-report/ links the official lift report. Invalid/incomplete supplemental inventory falls back to the independently parsed snow report, rather than discarding valid snow data.
- **Palisades:** https://www.palisadestahoe.com/mountain-information/hours-of-operation explicitly lists chairlifts, tram, Funitel and Base to Base 9–4 daily, current 2026/27 season. Does not establish every lift currently open; lift counts remain independent.
- **Sierra:** https://sierraattahoe.com/hours-of-operation/ current 2026/27 schedule. Peak dates: November 27–28; December 19–January 3; January 16–18; February 13–21. No guessing peak dates from weekends.
- **Heavenly:** https://www.skiheavenly.com/explore-the-resort/about-the-resort/hours-of-operation.aspx confirms current 2026/27 skiing/riding 9–4 daily. Do not confuse sightseeing gondola hours with ski hours. Snow report's old observation timestamp remains unchanged; base and snowfall are stale in this capture despite usable newer lift information.
- **Kirkwood:** https://www.kirkwood.com/explore-the-resort/about-the-resort/hours-of-operation.aspx says scheduled opening December 4 for 2026/27; https://www.kirkwood.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx has current positive winter lift/trail data. Card now shows `Status needs confirmation` with both-source conflict explained. Retain the reported lift count as reported evidence, not proof of public opening. Future notice stops establishing a conflict at its stated opening date; it never automatically proves opening. No hours invented from prior seasons or the 8–4 general store schedule.
- **Northstar:** https://www.northstarcalifornia.com/explore-the-resort/about-the-resort/hours-of-operation.aspx separates current lifts from those opening soon. Highlands is village transport; its evening schedule is not presented as mountain-wide night skiing.

## Validation

- All nine production handlers replay without provider errors.
- Five new focused checks cover park expiry, tunnel exclusion and complete inventory, bounded opening-week schedules, tomorrow-versus-today hours, and conflicting official sources. Twenty-one related existing checks also passed.
- Shared ReportPal cache keys distinguish extra activity inputs; supplemental lift feeds have distinct cache keys, preserving Summit/Alpental separation and avoiding old single-source payload reuse.
- Existing road API credential notes remain in `traffic-api-access-audit.md`.

Machine-readable evidence: `tahoe-next-batch-audit.json`.
