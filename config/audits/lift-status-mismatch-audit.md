# Lift counts with unconfirmed skiing status — November 30 follow-up

Seven resorts had positive accepted lift counts but unconfirmed status in the preceding November 29 audit. Fresh official inputs for those seven were captured November 30 Pacific, 2026: all 12 requests succeeded. This is a targeted follow-up, not a fresh full-directory audit.

## Result

- Three collector/status fixes: Snowbird, Sierra-at-Tahoe, Eldora.
- Two resolved from changed official source data without code changes: Killington, Afton Alps.
- Two still lack sufficient evidence: Stowe and the Summit at Snoqualmie (the Summit now reports zero lifts).
- Confirmed statuses on identical fresh captures: 2 before the fixes, 5 after. Accepted lift counts remain 7, including the Summit’s zero.

## Evidence by resort

| Resort | Reported lifts | Status | Finding |
|---|---:|---|---|
| [Sierra-at-Tahoe](https://sierraattahoe.com/weather-snow-report/) | 5/14 | Season open | Fixed: dated report confirms 30 open winter runs; collector previously discarded run evidence. |
| [The Summit at Snoqualmie](https://www.summitatsnoqualmie.com/mountain-report) | 0/19 | Status unconfirmed | Remains unconfirmed: current scoped feed has zero open lifts; report discusses tubing and a jib park, not verified downhill operations. Earlier positive count does not establish skiing. |
| [Snowbird](https://www.snowbird.com/the-mountain/mountain-report/current-conditions-weather/) | 5 | Season open | Fixed: fresh daily report schedules five known ski lifts with explicit early-season skiing conditions. Uphill travel closure does not close downhill skiing. |
| [Eldora Mountain Resort](https://www.eldora.com/the-mountain/current-conditions/snow-report-weather/) | 1 | Season open | Fixed: dated report schedules Alpenglow serving downhill terrain with early-season ski conditions. |
| [Killington](https://killington.com/mountain-report) | 3/19 | Season open | Current daily report now confirms season status without a code change. |
| [Stowe](https://www.stowe.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx) | 1/12 | Status unconfirmed | Remains unconfirmed: current feed reports one lift but zero open ski trails. Do not infer skiing from a possible transport/scenic lift. |
| [Afton Alps](https://www.aftonalps.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx) | 4/20 | Season open | Current dated ski-trail inventory now confirms season status without a code change. |

## Rules and verification

- Dated named ski-lift schedules require ski-season context; generic lift counts, sightseeing mentions and unknown lift names do not confirm skiing.
- Sierra uses dated open winter-run evidence. Zero/missing runs do not establish opening.
- Stale reports, failed refreshes and explicit no-service language retain their status guards.
- Unconfirmed status with a positive count now explains that lift-served skiing has not been confirmed.
- Browser report caches were versioned so older unconfirmed results are refreshed after this update.
- 22 focused parser, cache and status checks passed; Worker build and syntax checks passed.

[Machine-readable follow-up](lift-status-mismatch-audit.json). Prior full coverage totals remain in [the November 29 audit](open-resort-stats-audit.md).
