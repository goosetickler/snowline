# All remaining priority and follow-up resorts — November 30, 2026 Pacific

All 14 requested resorts were rechecked. This is a targeted pass, not a new 104-resort full-directory total.

| Measure | Before | After |
|---|---:|---:|
| Resolved operating status in capture | 4 | 10 |
| Accepted lift reports | 4 | 5 |
| Connected scheduled-hours records, including clearly labeled future plans | 4 | 6 |
| Link-only report collectors | 6 | 3 |
| Current accepted snow/base reports | 3 | 3 |

Six status improvements include one manually verified, expiring Alyeska status; they do not mean six complete automatic numeric collectors. The three newly connected sources are status-only Blue Mountain PA and the two BMBW mountains. Open-with-stat-gaps increases from 3 to 4 because Alyeska's verified open status makes its existing numeric coverage gap visible, not because snow data was removed.

## Findings for every requested resort

| Resort | Result | Hours / remaining limitation |
|---|---|---|
| RED Mountain | Official estimated opening December 12; snow feed current. Snowcat excluded from ski-lift denominator, now 8. Blank lift statuses remain unknown. | Connected planned from Dec 12: most lifts 9:30–3:30, Paradise 10–3:30; night hours separate. Public hours page takes priority over differing old feed hour strings. |
| Le Massif | Official December 5 season launch connected; accepted 0/8 lifts. | Planned phased hours connected: Dec 5–Jan 7,8:30–3:15; Jan 8–28,8:30–3:30; Jan 29–Apr 11,8:30–4. No dated snow observation recovered. |
| Alyeska | Official November 30 page confirms limited skiing, manually verified. Automated mountain-report requests still return 307. Bounded open-status check expires at local midnight. | GBX skiing 10:30–3; tram skier upload 10:30–2:30. Hours and natural snow depths logged, not passed off as an automatic feed. |
| Blue Mountain PA | Homepage's skiing/riding section anticipates December 4. New status collector connected. | No verified current skier hours or numeric feed. Tubing date alone is not accepted as skiing evidence. |
| Boston Mills | Current Winter 26/27 opening announcement pending: TBA status connected. | Official hours TBD. Named mountain inventory empty, not zero. |
| Brandywine | Current Winter 26/27 opening announcement pending: TBA status connected separately. | Official hours TBD. Named mountain inventory empty; no duplicated destination total. |
| Jack Frost | Rechecked shared feed: named Jack Frost area exists but lift/trail arrays empty. | Hours page still 2025/26; no current-season schedule or opening recovered. Remains unresolved/link-only. |
| Big Boulder | Rechecked shared feed: named Big Boulder area exists but lift/trail arrays empty. | Same stale previous-season hours issue; no combined totals assigned. Remains unresolved/link-only. |
| Cypress | Official feed still dated November 19. | Generic winter FAQs and retail/service hours do not establish a current downhill schedule. Unresolved. |
| Kirkwood | Current lift/trail feed still conflicts with official December 4 opening notice. | Status needs confirmation retained. No current lift hours verified. |
| Killington | Daily update and 3/19 lifts remain usable. | Dec 1 ski-lift hours 9–4 remain connected. Snow observation still November 29; no independently dated base recovered. |
| Afton Alps | Winter status supported; before its afternoon lift session no useful accepted daily count in this empty-cache capture. | Opening week 3–8 PM throughDec 4 retained. Snow report still datedAugust 3; no new snow date invented. |
| Heavenly | Fresh November 30 snow observation now available on recheck. Current snow/base stats recover through existing collector. | Skiing/riding 9–4 daily retained. Lift capture 3/27, latest accepted source report. |
| Norquay |2/6 lifts and open winter runs remain verified. | Daytime 9:30–4:30 retained, Rundle 10:30–4:30 when operating. Snow values still lack independent observation time and remain withheld. |

## Official source ledger

- RED: https://api.redresort.com/report/full ; https://www.redresort.com/opening-day-2026/ ; https://www.redresort.com/hours/
- Le Massif: https://www.lemassif.com/fr/montagne/hiver/remontees-pistes-et-damage ; https://www.lemassif.com/en/activities-events/events-calendar/launch-of-the-2026-27-winter-season ; https://www.lemassif.com/en/the-mountain/winter/hours-of-operation
- Alyeska: https://www.alyeskaresort.com/mountain-report-winter/ . Official web lookup is usable; server-side capture remains blocked. November30 web findings:7-inch natural base,34-inch middle,66-inch top;0-inch past24hours at top of GBX. These are audit observations only, not a newly connected automated numeric source.
- Blue PA: https://www.skibluemt.com/ . `SKIING & RIDING Anticipated opening day:12/4/26`. Old condition paths403/404; no usable numeric endpoint verified.
- BMBW: https://www.bmbw.com/explore-the-resort/about-the-resort/hours-of-operation.aspx ; https://www.bmbw.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx . Current-season TBA announcement is distinguished from leftover 'closed for the season' table text.
- JFBB: https://www.jfbb.com/explore-the-resort/about-the-resort/hours-of-operation.aspx ; https://www.jfbb.com/the-mountain/mountain-conditions/lift-and-terrain-status.aspx . HTTP200 and successful envelope do not establish data completeness.
- Cypress: https://www.cypressmountain.com/api/reportpal?resortName=cy&useReportPal=true ; https://www.cypressmountain.com/hours ; https://www.cypressmountain.com/winter-faqs
- Kirkwood, Killington, Afton, Heavenly and Norquay source URLs, dates, fields and gaps are included in the JSON report. Their existing dedicated audit reports retain prior investigations.

## Validation and boundaries

Four new focused checks passed for RED snowcat exclusion/blank status handling, skiing-versus-tubing target evidence, current-season BMBW TBA versus old closures, and Alyeska status expiry. Build and syntax checks passed. No private/paid sources were introduced. No new traffic API credentials added; existing needs remain in `traffic-api-access-audit.md`.

Machine-readable report: `all-remaining-followup-audit.json`.
