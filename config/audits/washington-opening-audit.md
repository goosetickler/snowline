# Washington opening estimates — November 30, 2026 Pacific

| Resort | Display | Evidence |
|---|---|---|
| Stevens Pass | Estimated opening · Dec 4 | Official Vail Winter2026/27 press kit targets Friday, December4, conditions permitting |
| Crystal Mountain | Temporarily closed · est. reopen Dec 4 | Closed Monday–Thursday after November28–29 limited opening; potential December4 reopening |
| Summit at Snoqualmie | Jib park only; main-area opening TBA | Current dated report and limited Latitude47 conveyor event; no main-area date announced |
| Alpental | Opening date TBA | Its own dated Alpental comment says preparations for opening continue; no date supplied |

## Official sources

- Stevens: https://news.vailresorts.com/stevens-pass-winter-2026-27 . Source target replaces the expired third-party projection in the displayed status. Target dates expire at the opening day and never become automatic open claims.
- Crystal: https://www.crystalmountainresort.com/media/news/opening-day-2627 . Current banner explicitly states Monday–Thursday closure and potential Friday December4 reopening. Official page was read through web retrieval, while direct automated requests returned HTTP200 challenge HTML. Bounded status fallback records the official finding and expires December4 at midnight Pacific; dynamic notice checking is also configured. No new live lift count is fabricated from the blocked page.
- Summit and Alpental: https://www.summitatsnoqualmie.com/api/reportpal?resortName=ss&useReportPal=true . Current comments are handled separately: `Comment` for Summit and `Alpental Comment` for Alpental. A fresh preopening comment plus closed inventory establishes preseason/TBA; it does not estimate an exact day. Summit's active special park remains distinct from main-area operations. https://www.summitatsnoqualmie.com/events/jib-zone

## Unused estimates

https://www.onthesnow.com/washington/projected-openings lists December26 for Summit and Alpental, explicitly warning that dates may be projected and unofficial. These dates were not substituted for resort announcements, consistent with official-source reporting. Old Alpental opening-day event pages relate to2025/26 and were not reused for2026/27.

## Validation

All four report handlers replay without errors. Twelve focused checks passed, including estimated-date labels, closure/reopening distinction, expiry without automatic opening, separate Alpental/Summit comments, and stale evidence. Build and syntax checks passed. Machine-readable details: `washington-opening-audit.json`.
