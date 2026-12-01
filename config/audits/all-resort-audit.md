# Snowline full resort audit — November 30, 2026 Pacific

All 104 resorts replayed from fresh official-source captures. Report replay: 2026-12-01T03:59:22.944Z UTC. Capture start: 2026-12-01T03:58:23.999181+00:00. This replaces mixed-date full-directory totals; targeted historical audits remain separate.

| Measure | Fresh result |
|---|---:|
| Resorts | 104 |
| Accepted daily lift reports, including zero | 66 |
| Resolved operating statuses | 85 |
| Unconfirmed operating statuses | 19 |
| Returned hours schedules, including labeled plans | 33 |
| Current accepted base depth | 58 |
| Current accepted 24-hour snowfall | 55 |
| Open/limited resorts missing a current stat | 14 |
| Link-only report collectors | 3 |
| Terrain Info panel present | 104 |
| Resorts with usable mapped/published terrain data | 39 |
| Assembled local maps | 37 |
| Maps still to assemble | 67 |
| Official trail-map links | 101 |
| Missing official map links | 3 |
| Local map asset issues | 0 |

## Historical totals recovered

| Audit, Pacific date | Lift reports | Resolved status | Hours |
|---|---:|---:|---:|
| November 28 full collector audit | 44 | 50 | 6 |
| November 29 stats audit | 45 | 44 | 10 |
| November 30 fresh audit | 66 | 85 | 33 |

The recovered in-progress checkpoint is preserved in `history/recovered-full-audit-checkpoint.json`. The final fresh totals above are from a new complete replay, not a sum of targeted batches. Dates, source freshness and empty-cache timing can change a count between audits.

## Opening dates and status

Potential dates below are conditional resort targets or reopenings. Elapsed dates never automatically establish open status.

| Resort | Region | Status | Potential date/window |
|---|---|---|---|
| Snow Valley | CA | Temporarily closed · est. reopen Dec 4 | 2026-12-04 |
| June Mountain | CA | Estimated opening · Dec 19 | 2026-12-19 |
| Kirkwood | CA | Status needs confirmation | 2026-12-04 |
| The Summit at Snoqualmie | WA | Jib park only | TBA |
| Alpental | WA | Opening date TBA | TBA |
| Mt. Bachelor | OR | Opening date TBA | TBA |
| Stevens Pass | WA | Estimated opening · Dec 4 | 2026-12-04 |
| Dollar Mountain | ID | Opening date TBA | December 2026; exact day not announced |
| Deer Valley Resort | UT | Preseason · Dec 5 | 2026-12-05 |
| Aspen Highlands | CO | Preseason · Dec 12 | 2026-12-12 |
| Buttermilk | CO | Preseason · Dec 12 | 2026-12-12 |
| Blue Mountain Resort | PA | Estimated opening · Dec 4 | 2026-12-04 |
| Camelback Resort | PA | Status unconfirmed | No newly verified date |
| Boyne Mountain | MI | Opening date TBA | TBA |
| The Highlands | MI | Estimated opening · Dec 11 | 2026-12-11 |
| Snowriver Mountain Resort | MI | Preseason · Dec 5 | 2026-12-05 |
| Pico Mountain | VT | Estimated opening · Dec 11 | 2026-12-11 |
| Stratton | VT | Status unconfirmed | No newly verified date |
| Sugarbush Resort | VT | Opening date TBA | TBA |
| Loon Mountain | NH | Status unconfirmed | No newly verified date |
| Snowshoe | WV | Preseason · Dec 4 | 2026-12-04 |
| Blue Mountain | ON | Estimated opening · Dec 10 | 2026-12-10 |
| Cypress Mountain | BC | Status unconfirmed | No newly verified date |
| Panorama | BC | Preseason · Dec 4 | 2026-12-04 |
| RED Mountain | BC | Estimated opening · Dec 12 | 2026-12-12 |
| Revelstoke Mountain Resort | BC | Preseason · Dec 5 | 2026-12-05 |
| SilverStar Mountain | BC | Preseason · Dec 4 | 2026-12-04 |
| Le Massif de Charlevoix | QC | Estimated opening · Dec 5 | 2026-12-05 |
| Telluride | CO | Preseason · Dec 5 | 2026-12-05 |
| Attitash | NH | Opening date TBA | TBA |
| Crotched Mountain | NH | Opening date TBA | TBA |
| Wildcat | NH | Opening date TBA | TBA |
| Mount Sunapee | NH | Opening date TBA | TBA |
| Hunter Mountain | NY | Status unconfirmed | No newly verified date |
| Afton Alps | MN | Status unconfirmed | No newly verified date |
| Mt. Brighton | MI | Status unconfirmed | No newly verified date |
| Mad River Mountain | OH | Opening date TBA | TBA |
| Alpine Valley | OH | Opening date TBA | TBA |
| Boston Mills | OH | Opening date TBA | TBA |
| Brandywine | OH | Opening date TBA | TBA |
| Wilmot Mountain | WI | Opening date TBA | TBA |
| Snow Creek | MO | Opening date TBA | TBA |
| Hidden Valley | MO | Status unconfirmed | No newly verified date |
| Paoli Peaks | IN | Opening date TBA | TBA |
| Seven Springs | PA | Status unconfirmed | No newly verified date |
| Laurel Mountain | PA | Status unconfirmed | No newly verified date |
| Liberty Mountain | PA | Status unconfirmed | No newly verified date |
| Hidden Valley | PA | Status unconfirmed | No newly verified date |
| Jack Frost | PA | Status unconfirmed | No newly verified date |
| Big Boulder | PA | Status unconfirmed | No newly verified date |
| Roundtop Mountain | PA | Status unconfirmed | No newly verified date |
| Whitetail Resort | PA | Status unconfirmed | No newly verified date |
| Kicking Horse Mountain Resort | BC | Preseason · Dec 11 | 2026-12-11 |
| Kimberley Alpine Resort | BC | Preseason · Dec 11 | 2026-12-11 |
| Mont-Sainte-Anne | QC | Status unconfirmed | No newly verified date |
| Stoneham | QC | Status unconfirmed | No newly verified date |

## Hours and terrain findings

Returned schedules, source URLs and planned/current scope are in the CSV and JSON. Missing records remain explicit gaps; restaurant, ticket-office, tubing and summer scenic hours are not substituted for ski-lift hours. Supplemental investigations also found Loon’s published winter opening times (9 AM weekdays,8 AM weekends/holidays, lift-specific closing times); this remains an audit lead rather than a new automatic schedule. Snowshoe’s8:30–10 AM opening celebration is not full-day lift hours.

Terrain Info is included in every resort card. Data is connected for39:37 local mapped summaries plus25 published-fact records, with overlap. The other65 show a fallback message. Terrain statistics and local geometry are static; no live open-terrain layer is implied. All37 local map files and their renderer fields were checked with no asset issues.

Fifteen missing official-map links were recovered. Three still require usable map destinations: Stratton, Snowshoe and SilverStar. Official candidates were found, but current automated retrieval was blocked or did not expose actual winter-map content. The67-map local assembly backlog is independent of these links.

## Highest-value remaining work

- Repair numeric parsers for Sun Valley, Dollar Mountain and Snowbasin. Independent official status/hours now survive numeric parser failures; measurements remain blank.
- Resolve Kirkwood’s contradictory opening notice and live terrain feed.
- Restore source coverage at Alyeska and the individual Jack Frost/Big Boulder inventories; refresh Cypress’s stale feed.
- Complete missing/stale snow fields at open resorts, using their own observation dates.
- Assemble popular missing maps first: Big Sky, Jackson Hole, Schweitzer/Sun Valley, Taos, Whistler/Revelstoke, Banff/Lake Louise and major Vermont resorts.

## All resort coverage

| Resort | Region | Status | Accepted lifts | Hours | Terrain data | Local map |
|---|---|---|---|---|---|
| Mammoth Mountain | CA | Season open | 19/25 | Recorded | Connected | Ready |
| Bear Mountain | CA | Open · reported | 2/7 | Gap | Connected | Ready |
| Snow Summit | CA | Open · reported | 2/11 | Gap | Connected | Ready |
| Snow Valley | CA | Temporarily closed · est. reopen Dec 4 | 0/10 | Recorded | Connected | Ready |
| June Mountain | CA | Estimated opening · Dec 19 | 0/7 | Gap | Connected | Ready |
| Palisades Tahoe | CA | Season open | 7/39 | Recorded | Connected | Ready |
| Sierra-at-Tahoe | CA | Season open | 5/14 | Recorded | Connected | Ready |
| Heavenly | CA | Season open | 3/27 | Recorded | Connected | Ready |
| Kirkwood | CA | Status needs confirmation | 6/13 | Gap | Connected | Ready |
| Northstar California | CA | Season open | — | Recorded | Connected | Ready |
| Crystal Mountain | WA | Temporarily closed · est. reopen Dec 4 | — | Gap | Connected | Ready |
| The Summit at Snoqualmie | WA | Jib park only | 1 | Recorded | Connected | Ready |
| Alpental | WA | Opening date TBA | 0/6 | Gap | Connected | Ready |
| Mt. Bachelor | OR | Opening date TBA | 0/14 | Gap | Connected | Ready |
| Stevens Pass | WA | Estimated opening · Dec 4 | — | Gap | Connected | Ready |
| Alyeska Resort | AK | Season open | — | Gap | Fallback | Assemble |
| Schweitzer | ID | Season open | 2/10 | Gap | Connected | Assemble |
| Sun Valley | ID | Season open | — | Recorded | Fallback | Assemble |
| Dollar Mountain | ID | Opening date TBA | — | Recorded | Fallback | Assemble |
| Alta Ski Area | UT | Season open | — | Recorded | Connected | Ready |
| Brighton | UT | Closed · reported | — | Recorded | Connected | Ready |
| Deer Valley Resort | UT | Preseason · Dec 5 | 0/32 | Gap | Connected | Ready |
| Snowbasin | UT | Season open | — | Gap | Connected | Ready |
| Snowbird | UT | Season open | 5 | Gap | Connected | Ready |
| Solitude Mountain Resort | UT | Open · reported | 4/9 | Recorded | Connected | Ready |
| Arapahoe Basin | CO | Season open | 4/9 | Gap | Connected | Ready |
| Aspen Mountain | CO | Open · reported | 2/6 | Gap | Connected | Ready |
| Aspen Highlands | CO | Preseason · Dec 12 | 0/5 | Gap | Connected | Ready |
| Buttermilk | CO | Preseason · Dec 12 | 0/5 | Gap | Connected | Ready |
| Snowmass | CO | Open · reported | 4/20 | Gap | Connected | Ready |
| Copper Mountain Resort | CO | Season open | 5/23 | Recorded | Connected | Ready |
| Eldora Mountain Resort | CO | Season open | 1 | Recorded | Connected | Ready |
| Steamboat | CO | Open · reported | 6/23 | Gap | Connected | Ready |
| Winter Park Resort | CO | Open · reported | 7/24 | Gap | Connected | Ready |
| Big Sky Resort | MT | Closed · reported | 10/40 | Recorded | Fallback | Assemble |
| Jackson Hole Mountain Resort | WY | Season open | — | Recorded | Fallback | Assemble |
| Taos Ski Valley | NM | Season open | 4/13 | Recorded | Connected | Assemble |
| Blue Mountain Resort | PA | Estimated opening · Dec 4 | — | Gap | Fallback | Assemble |
| Camelback Resort | PA | Status unconfirmed | — | Gap | Fallback | Assemble |
| Boyne Mountain | MI | Opening date TBA | 0/10 | Recorded | Fallback | Assemble |
| The Highlands | MI | Estimated opening · Dec 11 | 0/8 | Gap | Fallback | Assemble |
| Snowriver Mountain Resort | MI | Preseason · Dec 5 | — | Gap | Fallback | Assemble |
| Granite Peak Resort | WI | Season open | 2/7 | Recorded | Fallback | Assemble |
| Killington | VT | Season open | 3/19 | Recorded | Fallback | Assemble |
| Pico Mountain | VT | Estimated opening · Dec 11 | 0/7 | Recorded | Fallback | Assemble |
| Stratton | VT | Status unconfirmed | — | Gap | Fallback | Assemble |
| Sugarbush Resort | VT | Opening date TBA | 0/16 | Gap | Fallback | Assemble |
| Loon Mountain | NH | Status unconfirmed | — | Gap | Fallback | Assemble |
| Lutsen Mountains | MN | Beginner terrain only | 1 | Recorded | Fallback | Assemble |
| Snowshoe | WV | Preseason · Dec 4 | — | Gap | Fallback | Assemble |
| Sugarloaf | ME | Season open | 2/15 | Recorded | Fallback | Assemble |
| Sunday River | ME | Season open | 1/19 | Recorded | Fallback | Assemble |
| Blue Mountain | ON | Estimated opening · Dec 10 | 0/11 | Gap | Fallback | Assemble |
| Cypress Mountain | BC | Status unconfirmed | — | Gap | Fallback | Assemble |
| Panorama | BC | Preseason · Dec 4 | 0/10 | Gap | Fallback | Assemble |
| RED Mountain | BC | Estimated opening · Dec 12 | — | Recorded | Fallback | Assemble |
| Revelstoke Mountain Resort | BC | Preseason · Dec 5 | — | Gap | Fallback | Assemble |
| SilverStar Mountain | BC | Preseason · Dec 4 | 0/8 | Gap | Fallback | Assemble |
| Sun Peaks Resort | BC | Season open | — | Gap | Fallback | Assemble |
| Le Massif de Charlevoix | QC | Estimated opening · Dec 5 | 0/8 | Recorded | Fallback | Assemble |
| Tremblant | QC | Open · reported | 3/15 | Gap | Fallback | Assemble |
| Banff Sunshine | AB | Season open | 5/12 | Recorded | Fallback | Assemble |
| Lake Louise Ski Resort | AB | Season open | 7 | Recorded | Fallback | Assemble |
| Mt. Norquay | AB | Season open | 2/6 | Recorded | Fallback | Assemble |
| Vail | CO | Season open | 7/34 | Gap | Connected | Ready |
| Beaver Creek | CO | Season open | 4 | Gap | Connected | Ready |
| Breckenridge | CO | Season open | 18/35 | Gap | Connected | Ready |
| Keystone | CO | Season open | 9/21 | Recorded | Connected | Ready |
| Crested Butte | CO | Season open | 3/15 | Gap | Connected | Ready |
| Telluride | CO | Preseason · Dec 5 | 0/16 | Gap | Connected | Ready |
| Park City | UT | Season open | 8/44 | Gap | Connected | Ready |
| Stowe | VT | Temporarily closed | 0/12 | Gap | Fallback | Assemble |
| Okemo | VT | Season open | 2/21 | Recorded | Fallback | Assemble |
| Mount Snow | VT | Preseason | 0/19 | Gap | Fallback | Assemble |
| Attitash | NH | Opening date TBA | 0/8 | Gap | Fallback | Assemble |
| Crotched Mountain | NH | Opening date TBA | 0/5 | Gap | Fallback | Assemble |
| Wildcat | NH | Opening date TBA | 0/5 | Gap | Fallback | Assemble |
| Mount Sunapee | NH | Opening date TBA | 0/2 | Gap | Fallback | Assemble |
| Hunter Mountain | NY | Status unconfirmed | — | Gap | Fallback | Assemble |
| Afton Alps | MN | Status unconfirmed | 4/20 | Recorded | Fallback | Assemble |
| Mt. Brighton | MI | Status unconfirmed | — | Gap | Fallback | Assemble |
| Mad River Mountain | OH | Opening date TBA | 0/11 | Gap | Fallback | Assemble |
| Alpine Valley | OH | Opening date TBA | 0/5 | Gap | Fallback | Assemble |
| Boston Mills | OH | Opening date TBA | — | Gap | Fallback | Assemble |
| Brandywine | OH | Opening date TBA | — | Gap | Fallback | Assemble |
| Wilmot Mountain | WI | Opening date TBA | 0/12 | Gap | Fallback | Assemble |
| Snow Creek | MO | Opening date TBA | 0/6 | Gap | Fallback | Assemble |
| Hidden Valley | MO | Status unconfirmed | — | Gap | Fallback | Assemble |
| Paoli Peaks | IN | Opening date TBA | 0/8 | Gap | Fallback | Assemble |
| Seven Springs | PA | Status unconfirmed | — | Gap | Fallback | Assemble |
| Laurel Mountain | PA | Status unconfirmed | — | Gap | Fallback | Assemble |
| Liberty Mountain | PA | Status unconfirmed | — | Gap | Fallback | Assemble |
| Hidden Valley | PA | Status unconfirmed | — | Gap | Fallback | Assemble |
| Jack Frost | PA | Status unconfirmed | — | Gap | Fallback | Assemble |
| Big Boulder | PA | Status unconfirmed | — | Gap | Fallback | Assemble |
| Roundtop Mountain | PA | Status unconfirmed | — | Gap | Fallback | Assemble |
| Whitetail Resort | PA | Status unconfirmed | — | Gap | Fallback | Assemble |
| Whistler Blackcomb | BC | Season open | 12 | Gap | Fallback | Assemble |
| Fernie Alpine Resort | BC | Temporarily closed | — | Recorded | Fallback | Assemble |
| Kicking Horse Mountain Resort | BC | Preseason · Dec 11 | — | Gap | Fallback | Assemble |
| Kimberley Alpine Resort | BC | Preseason · Dec 11 | — | Gap | Fallback | Assemble |
| Nakiska Ski Area | AB | Open · reported | 4/6 | Gap | Fallback | Assemble |
| Mont-Sainte-Anne | QC | Status unconfirmed | — | Gap | Fallback | Assemble |
| Stoneham | QC | Status unconfirmed | — | Gap | Fallback | Assemble |

## Files and validation

- `all-resort-audit.csv`: sortable 104-resort status, hours, opening and gap details.
- `all-resort-audit.json`: source timestamps, provider errors, evidence scope and per-resort records.
- `terrain-map-audit.json`: every local asset, feature count and terrain connection.
- `map-assembly-backlog.md`: every missing local map by region.
- Twelve focused status-recovery/expiry checks passed; build and syntax checks passed.

Road API credential needs remain documented in `traffic-api-access-audit.md`.

## Interpretation limits

- Empty daily-report cache used for replay; production may retain prior daytime lift counts. Unknown is not closed.
- Lift counts include accepted zero reports. Resolved statuses include open, limited, temporary closure and preseason/TBA; they are not all confirmed opening dates.
- Hours include explicitly labeled future/conditional winter schedules, not a guarantee that every lift is operating today.
- Mapped/published terrain facts are static and are not a live open-trail layer.
- Official trail-map links are separate from assembled local geometry; older official map editions can remain linked by the resort.
- Alyeska and Snowshoe contain time-bounded manual official-page status checks; these are not complete automated numeric feeds.
- Earlier supplemental source investigations are retained in the dated audit trail; historical findings are not silently refreshed.
- No road API credentials or live traffic conditions were changed in this pass.

## November 30 targeted follow-up

All 19 previously unresolved resorts investigated. Five status gaps resolved, 14 remain without accepted direct resort confirmation. Liberty planned hours and Hunter terrain facts added. See [detailed follow-up](unresolved-19-followup.md). Full-audit snapshot above is preserved rather than relabeled as a fresh all-resort run.

## Open resort hours follow-up

Investigated the 20 open/limited resorts lacking hours: connected 16 published schedules; four remain unresolved. Pending/TBA resorts skipped. See [hours investigation](open-resort-hours-audit.md). Historical full-audit counts above remain unchanged.
