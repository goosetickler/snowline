# Priority resort coverage audit

Checked November 28, 2026 Pacific (November 29 UTC). Scope: the 25 resorts in the agreed priority queue.

Report sources were freshly captured and replayed through production parsers. Road responses were checked against the deployed authenticated service. Accepted lift counts describe official reports, not current spinning lifts. Unknown does not mean closed.

| Resort | Lifts reported | Status | Terrain facts | Roads | Map |
|---|---|---|---|---|---|
| Mammoth Mountain | 19/25 | Season open | Verified | Live | Basic + official |
| Palisades Tahoe | 17/39 | Season open | Needed | Live | Basic + official |
| Schweitzer | 2/10 | Season open | Verified | Live | Official link |
| Sun Valley | 2/12 | Status unconfirmed | Needed | Live | Official link |
| Alta Ski Area | Gap | Status unconfirmed | Verified | Live | Basic + official |
| Brighton | Gap | Status unconfirmed | Verified | Live | Basic + official |
| Deer Valley Resort | Gap | Status unconfirmed | Verified | Live | Basic + official |
| Copper Mountain Resort | Gap | Status unconfirmed | Verified | Live | Basic + official |
| Big Sky Resort | Link only | Status unconfirmed | Needed | Official link | Official link |
| Jackson Hole Mountain Resort | Link only | Status unconfirmed | Needed | Official link | Official link |
| Taos Ski Valley | Link only | Status unconfirmed | Verified | Official link | Official link |
| Killington | 3/19 | Season open | Needed | Official link | Official link |
| Revelstoke Mountain Resort | Link only | Status unconfirmed | Needed | Official link | Official link |
| Tremblant | 4/15 | Open · reported | Needed | Official link | Official link |
| Banff Sunshine | 5/12 | Status unconfirmed | Needed | Official link | Official link |
| Lake Louise Ski Resort | 6 | Status unconfirmed | Needed | Official link | Official link |
| Vail | 7/34 | Season open | Verified | Live | Basic + official |
| Breckenridge | 19/35 | Season open | Verified | Live | Basic + official |
| Telluride | Gap | Status unconfirmed | Verified | Live | Basic + official |
| Park City | 8/44 | Season open | Verified | Live | Basic + official |
| Heavenly | 10/27 | Season open | Needed | Live | Basic + official |
| Stowe | 4/12 | Season open | Needed | Official link | Official link |
| Okemo | 2/21 | Season open | Needed | Official link | Official link |
| Mount Snow | Gap | Status unconfirmed | Needed | Official link | Official link |
| Whistler Blackcomb | 12 | Season open | Needed | Official link | Official link |

## Remaining work

- Lift-report gaps: Alta, Brighton, Deer Valley, Copper, Telluride, and Mount Snow. Preserve prior daytime reports; do not replace missing values with guessed zeroes.
- Collectors still needed: Big Sky, Jackson Hole, Taos, and Revelstoke. Taos now points to its actual weather/report page.
- Basic map backlog remains 67 across the full 104-resort directory; 14 of this priority set lack a local basic map. All 25 priority resorts now have official map links.
- Twelve priority resorts use official road-service links rather than connected live reports. No empty route response is treated as road clearance.
- Big Sky official map link is verified from its indexed official page; direct audit request returned HTTP 403.
- Killington daily update and scheduled lifts are fresh, while its snow observation is dated November 15; the two dates remain separate.
- Terrain facts remain separate from community-mapped segments and live open-terrain totals.

Full per-resort source URLs, timestamps, findings and pending items: `config/audits/priority-resort-audit.json`.
