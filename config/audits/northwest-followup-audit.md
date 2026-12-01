# Northwest and Canada follow-up — November 30, 2026 Pacific

Four resorts investigated. Accepted lift reports improved from zero to three; confirmed operating statuses from zero to three; connected daytime hours from zero to one. Two dated snow/base reports retained. Counts describe this targeted capture, not all 104 resorts.

| Resort | Reported lifts | Status result | Hours investigation |
|---|---|---|---|
| Mt. Bachelor | 0/14 winter lifts | Preseason; opening postponed, new date TBA | Planned schedules logged; no current operating hours claimed |
| Cypress Mountain | Not accepted; inventory total6 | Unresolved: November19 feed stale | No verified downhill schedule; guest service/rental hours excluded |
| SilverStar | 0/8 eligible alpine lifts | Preseason; tentative December4 alpine opening | Current Nordic-only gondola9–4, last ride3:45, logged separately; not treated as alpine hours |
| Mt. Norquay | 2/6 | Season open using identified winter runs | Connected9:30 AM–4:30 PM daytime; Rundle10:30 AM–4:30 PM when operating |

## Findings and source evidence

- **Bachelor:** https://api.mtbachelor.com/api/v1/dor/agent-friendly/snow-reports has a dated November30 report explicitly postponing the scheduled December4 opening, with a new date to be announced. Its generic banner still repeats December4; the dated report takes priority. New `openingDateTba` evidence suppresses the old planned date in the status resolver. No automatic opening is inferred. Source snow timestamp now uses Pacific time, rather than the shared adapter's default Mountain time.
- **Bachelor inventory:** https://api.mtbachelor.com/api/v1/dor/lift-trail-report?alphabetical=true has16 entries, of which two are duplicate summer-only services. Complete14-entry winter inventory validated; all closed. Missing/incomplete supplemental inventory cannot discard independently parsed snow data. Existing dated snow report retains a5-inch base and0-inch24-hour value. Planned winter hours in the inventory: most lifts9–3:30; Little Pine/Pine Marten/Skyliner/Sunrise9–4; Summit9–3; Red Chair select days; Chipmunk Carpet school only. These are logged as plans, not current lift operations.
- **Cypress:** https://www.cypressmountain.com/api/reportpal?resortName=cy&useReportPal=true still carries November19 timestamps. The comment says the mountain typically opens mid-December, which is not a confirmed date or fresh operating report. https://www.cypressmountain.com/hours exposes preseason services and a Winter26/27 tab, but no verified current downhill lift schedule was recovered. Zero measurements and closed lift flags from the old feed are not represented as fresh observations.
- **SilverStar:** latest primary-plot report from https://api.skisilverstar.com/api/v1/dor/drupal/snow-reports?sort=date&direction=desc explicitly says Nordic terrain is open and December4 is tentative alpine opening. Dated alpine notice now yields preseason status and a confirmed zero when its complete eligible inventory is closed. Existing fresh snow data retained with its own observation date. https://api.skisilverstar.com/api/v1/dor/lift-trail-report?alphabetical=true contains10 entries: Tube Town transport and Nordic-only gondola are excluded from the eight-entry alpine set. Nordic gondola schedule9–4, last ride from top/bottom3:45, is logged separately. Hours pages https://www.skisilverstar.com/the-mountain/hours-of-operation/ and its mountain-hours child did not expose a readable alpine schedule in this capture.
- **Norquay:** https://banffnorquay.com/conditions/ explicitly lists3 open winter runs, early-season ski conditions and a complete six-entry lift table, with Cascade Chair and Sundance Carpet open. Positive winter-run evidence now confirms season status and accepts the two-lift daily report independently of time-of-day. Snow base and24-hour values appear on the page but lack a clear independent snow observation timestamp; they remain withheld rather than borrowing the weather timestamp. https://banffnorquay.com/hours-of-operation/ clearly separates Winter Daytime through April18,2027 from night and summer sightseeing schedules. Current daytime schedule connected, including the later Rundle Carpet opening.

## Remaining priorities

Cypress needs a fresh official operating source; Norquay needs a verified snow observation timestamp. Bachelor and SilverStar should be rechecked when their next official opening updates appear. Neither an elapsed planned date nor Nordic access proves alpine opening. RED Mountain, Le Massif and the six previously blocked/link-only resorts remain candidates for another batch.

## Validation

Thirteen focused checks passed: postponement/TBA precedence, timezone, summer duplicate exclusion, valid preseason zero, Nordic/alpine separation, snow timestamp protection, winter-trail status evidence, and related prior-batch safeguards. All four production handlers replay without errors; build and syntax checks passed. No new road API keys requested; existing requirements remain in `traffic-api-access-audit.md`.

Machine-readable report: `northwest-followup-audit.json`.
