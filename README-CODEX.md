# Snowline — Codex handoff: resort report reliability

Audit baseline: December 14, 2026, 02:16 PST. This is a backlog, not a record of implemented fixes.

[Exact audited snapshot](https://github.com/goosetickler/snowline/blob/dd3626b7426d3f4dc5b76a32665853a1c68df1cc/public/data/daily-resort-report.json)

## Baseline
| Metric | Accepted | Missing |
|---|---:|---:|
| Lift counts | 56 | 49 |
| Confirmed status | 61 | 44 |
| Verified hours | 23 | 82 |

105 resorts; five collector warnings; three link-only resorts. Empty-cache overnight replay, not necessarily what production displays with retained data. Re-audit current data before implementing. Live official pages were not independently verified in this audit.

## P0 — status and lift reliability
- [ ] Big Sky: closed with 29/40 lifts and 09:00–16:00 hours. Investigate ReportPal overnight status versus seasonal status.
- [ ] Positive lift count but unconfirmed status: Schweitzer 4/10, Taos 5/13, Afton Alps 5/20, Norquay 4/6, Stoneham 3/6, Granite Peak 2/7, Le Massif 2/8, Lutsen 1/9. These are evidence conflicts, not proof of open skiing.
- [ ] Review existing retained daytime reports and expiry rules before changing them. Preserve original source timestamps; never replace unknown with zero or refresh stale timestamps. Distinguish daily lift counts, currently running lifts, season status and temporary closures.
- [ ] Preserve explicit weather/emergency closures. Require corroborated current winter ski operations (not transport, sightseeing, testing or mixed seasonal records) before using lift evidence to confirm season status. Do not automatically open on an elapsed tentative date.

## P1 — shared collectors and opening status
- [ ] MtnPowder: Bear Mountain, Snow Summit, Snow Valley, Crystal, Deer Valley, Snowshoe, Blue Mountain ON. Investigate stale observations and missing status/lifts.
- [ ] Vail: Northstar, Stevens Pass, Wildcat, Hunter, Mount Sunapee; inspect shared parser and retention.
- [ ] DOR Markdown: Mt. Bachelor, Snowbird, Copper, Eldora all lack accepted lift counts and confirmed status.
- [ ] ReportPal: Big Sky, Alpental, Cypress, Snoqualmie; verify overnight/season distinctions.
- [ ] Boyne: Loon, Boyne Mountain, The Highlands; investigate stale reports.
- [ ] RCR: Fernie temporarily closed; Kicking Horse and Kimberley season closed; verify classification. Nakiska needs hours.
- [ ] Six confirmed open resorts lack lift counts: Northstar, Deer Valley, Crystal, Alta, Loon, Wildcat. Lake Louise and Whistler lack totals; verify official inventories, never invent totals.
- [ ] Expired tentative opening dates: Sun Peaks Nov 26; Snowbird and SilverStar Nov 27; Bachelor, Stevens Pass and Panorama Dec 4; Telluride and Revelstoke Dec 5; RED Dec 12. Recheck official sources. June Mountain Dec 19 tentative is lower priority.
- [ ] Verify Willamette Pass and Cypress closed labels; do not assume incorrect.
- [ ] Explicit failures: Dollar Mountain (format changed), Blue Mountain PA (season notice unavailable), Panorama (operations report unavailable), Revelstoke (season notice unavailable), Banff Sunshine (HTTP 503). Prioritize Banff and Revelstoke; retry transient failures with bounded retained fallback.

## P2 — operating hours
- [ ] Shared Epic schedules: Vail, Breckenridge, Beaver Creek, Park City, Kirkwood, Crested Butte, Whistler, Stowe, Okemo, Mount Snow, Wildcat.
- [ ] Aspen Mountain, Aspen Highlands, Buttermilk, Snowmass.
- [ ] Steamboat, Winter Park, Arapahoe Basin, Deer Valley, Snowbasin, Brighton, Crystal, Tremblant, Stratton, Sugarbush, Loon, Nakiska.
- [ ] Normalize missing spaces in Solitude, Keystone and Pico labels.
- [ ] Distinguish regular lift hours, early-season phases, holidays/weekends, night skiing and transport gondolas. Keep planned schedules labeled planned. Defer unopened resorts unless official schedules are useful and clearly labeled.

## P3 — remaining sources
- [ ] Connect Alyeska, Jack Frost and Big Boulder using verified first-party sources. Do not duplicate combined mountain totals.

## Implementation guidance
Prefer shared parser/resolver improvements over per-resort exceptions. Official resort sources only for this pass. Prioritize open resorts and popular western resorts; do not expand directory scope. Keep UI, road services, maps, cameras and unrelated workflows unchanged unless necessary and explicitly agreed.

Relevant files:
- [Report adapters](worker/report-adapters.js)
- [Status resolver](public/resort-status.js)
- [Frontend report handling](public/report.js)
- [Resort services config](config/resort-services.json)
- [Daily workflow](.github/workflows/daily-resort-reports.yml)
- [Capture script](scripts/capture-resort-reports.py)
- [Audit replay](scripts/audit-all-resorts.mjs)
- [Existing audits](config/audits/)
- [Tests and fixtures](tests/)
- [Package commands](package.json)

Before changes, inspect package scripts, current configuration, existing tests and workflow. Replay fresh official captures, add regression fixtures for each shared rule, and test unknown vs explicit zero, overnight vs seasonal closure, stale timestamps, separate mountain IDs, and hours phases. Compare before/after coverage by provider and resort; document unresolved cases and source limitations. Do not edit generated JSON manually to hide collector defects. Follow root README build instructions if canonical frontend/config changes require generated Pages assets. Never commit credentials or raw private captures.

Suggested milestones (not guaranteed): 80/105 accepted lift counts, 90/105 confirmed statuses, 50/105 verified hours. Accuracy takes precedence over coverage. Report actual test results and remaining gaps after each batch.
