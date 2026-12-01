# Priority resort coverage audit

Latest fourteen-resort investigation: `all-remaining-followup-audit.md` (November30 Pacific). Six status improvements and two planned-hours connections; individual blockers and all follow-ups documented. Earlier full-directory totals retain their original date.

Washington opening/reopening follow-up: `washington-opening-audit.md` (November 30 Pacific). Official December4 targets for Stevens/Crystal; main-area TBA for Summit/Alpental.

Latest four-resort follow-up: `northwest-followup-audit.md` (November 30 Pacific). Bachelor postponement, SilverStar alpine preseason, and Norquay winter status/count/hours recovered; Cypress remains stale. Earlier audit tables retain their original dates.

Latest targeted follow-up: `tahoe-next-batch-audit.md` (November 30, 2026 Pacific). Eight new hours connections across nine investigated resorts; Kirkwood source conflict flagged. Earlier tables retain their original audit scope and timestamps.

Latest November 30 follow-up: see `next-priority-resort-audit.md`. Alta, Copper and Jackson Hole now have confirmed season status and hours; Mount Snow is confirmed preseason. Historical table below retains its original November 28 audit date.

Status follow-up: November 28, 2026 Pacific (November 29 UTC). Scope: 25 priority resorts.

Fresh official sources were replayed through production parsers. Road, terrain and map checks retain the preceding audit. Counts describe reports, not a guarantee of currently spinning lifts. Unknown does not mean closed.

| Resort | Ski lifts reported | Status | Terrain facts | Roads | Map |
|---|---|---|---|---|---|
| Mammoth Mountain | 19/25 | Season open | Verified | Live | Basic + official |
| Palisades Tahoe | 17/39 | Season open | Needed | Live | Basic + official |
| Schweitzer | 2/10 | Season open | Verified | Live | Official link |
| Sun Valley | 2/12 | Season open | Needed | Live | Official link |
| Alta Ski Area | Gap | Status unconfirmed | Verified | Live | Basic + official |
| Brighton | Gap | Season open | Verified | Live | Basic + official |
| Deer Valley Resort | 0/32 | Preseason · Dec 5 | Verified | Live | Basic + official |
| Copper Mountain Resort | Gap | Status unconfirmed | Verified | Live | Basic + official |
| Big Sky Resort | Gap | Season open | Needed | Official link | Official link |
| Jackson Hole Mountain Resort | Connected · count unavailable | Status unconfirmed | Needed | Official link | Official link |
| Taos Ski Valley | 4/13 | Season open | Verified | Official link | Official link |
| Killington | 3/19 | Season open | Needed | Official link | Official link |
| Revelstoke Mountain Resort | Gap | Preseason · Dec 5 | Needed | Official link | Official link |
| Tremblant | 4/15 | Open · reported | Needed | Official link | Official link |
| Banff Sunshine | 5/12 | Season open | Needed | Official link | Official link |
| Lake Louise Ski Resort | 6 | Season open | Needed | Official link | Official link |
| Vail | 7/34 | Season open | Verified | Live | Basic + official |
| Breckenridge | 19/35 | Season open | Verified | Live | Basic + official |
| Telluride | 0/16 | Preseason · Dec 5 | Verified | Live | Basic + official |
| Park City | 8/44 | Season open | Verified | Live | Basic + official |
| Heavenly | 10/27 | Season open | Needed | Live | Basic + official |
| Stowe | 4/12 | Season open | Needed | Official link | Official link |
| Okemo | 2/21 | Season open | Needed | Official link | Official link |
| Mount Snow | Gap | Status unconfirmed | Needed | Official link | Official link |
| Whistler Blackcomb | 12 | Season open | Needed | Official link | Official link |

## Status improvements

- Sun Valley, Brighton, Banff Sunshine and Lake Louise use positive dated winter-trail reports for season status.
- Deer Valley public opening December 5 is separate from passholder preview December 2–4; no automatic open claim after those dates.
- Big Sky and Revelstoke now have status collectors; Taos has a checked lift-summary collector. Undated Taos snow measurements stay blank.
- Telluride validates its complete lift table and excludes the free town-to-village gondola. Current preopening report shows zero ski lifts.

## Remaining work

- Operating status: Alta, Copper, Jackson Hole and Mount Snow. Do not infer opening from an elapsed date, a race event or lift counts alone.
- Lift counts: Alta Ski Area, Brighton, Copper Mountain Resort, Big Sky Resort, Jackson Hole Mountain Resort, Revelstoke Mountain Resort, Mount Snow.
- Brightons evening print report lists open trails but zero spinning lifts; retain a previous daytime lift report when available.
- Basic map backlog is unchanged at 67 across the full 104-resort directory; 14 priority resorts still lack a local basic map.
- Twelve priority resorts use official road links instead of live feeds; eleven have verified static terrain facts.

Full source URLs, timestamps and per-resort gaps: `config/audits/priority-resort-audit.json`.

## Collector source follow-up

The 22 formerly link-only sources have been reviewed: 16 collectors connected and 6 still blocked. Jackson Hole now uses its official JSON feed; the current capture still lacks an accepted daily lift count. See [the full audit](all-resort-audit.md) for corrected report links, direct collector endpoints and each blocked request. This follow-up does not repeat road, terrain or map checks.
