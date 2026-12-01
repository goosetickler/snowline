# Eight-resort data and hours improvements

Investigated November 30 Pacific, 2026. All eight named resorts reviewed using their official pages and feeds; lift hours logged for all eight (seven automatic schedules plus Stowe’s closure-only finding). This is a targeted update; previous full-directory audit totals are unchanged.

## Coverage in this group

| Measure | Previous adapters | Revised adapters |
|---|---:|---:|
| Accepted lift counts (zero included) | 7 | 8 |
| Confirmed statuses | 7 | 8 |
| Automatic hours schedules | 2 | 7 |
| Current accepted base depths | 2 | 4 |
| Current accepted 24-hour snow values | 1 | 5 |
| Open/limited resorts missing a current stat | 6 | 3 |

The source pages update while the investigation runs. Replay uses recorded source dates for snow/status and independent checked times for live lift inventories; it does not fabricate daytime history or treat successful requests as complete coverage.

## Resort findings and hours

| Resort | Data improvement | Hours / limits |
|---|---|---|
| [Big Sky Resort](https://www.bigskyresort.com/current-conditions) | Replaced opening-notice-only collector with official ReportPal JSON. 22-inch base, 5-inch 24-hour snow, 9 ski-serving lifts/39. One scenic-only lift excluded from the published all-lift 10/40 total. | 9 AM–4 PM; Powder Seeker 6 starts 9:30 AM. Individual lift availability varies. [Hours evidence](https://www.bigskyresort.com/winter-tickets/lift-ticket) |
| [Sun Peaks Resort](https://www.sunpeaksresort.com/ski-ride/weather-conditions-cams/weather-snow-report) | Connected separate complete 13-lift inventory, with independent checked lift time and dated snow time. 5/13 lifts. Per-lift hours connected; February schedule changes retained. | Sunburst/Elevation 9:30 AM–4 PM; open lower/upper carpets 9 AM–7 PM; Village Platter 8:15 AM–7 PM. Other lift schedules and February 1 changes logged in source table. [Hours evidence](https://www.sunpeaksresort.com/ski-ride/weather-conditions-cams/lifts-trail-status) |
| [Stowe](https://www.stowe.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx) | Dated narrative establishes temporary closure and overrides stray positive lift feed with zero, bounded by the stated Monday–Thursday window. No automatic Friday opening inferred. | Closed Monday November 30–Thursday December 3. Tentative reopening Friday December 4; reopening lift hours not confirmed. [Hours evidence](https://www.stowe.com/explore-the-resort/about-the-resort/hours-of-operation.aspx) |
| [Brighton](https://www.brightonresort.com/conditions) | Replaced printed report with official ReportPal JSON: true 24-hour snow, base and lift status. 4/8 lifts, 30-inch base, 0-inch 24-hour snow; uphill closure is not a downhill closure. | Daily 9 AM–4 PM. Night riding is a separate future schedule and is not treated as currently active. [Hours evidence](https://www.brightonresort.com/winter-operations) |
| [Taos Ski Valley](https://www.skitaos.com/weather) | Connected winter-only lift hours from serialized page data. Embedded 18-inch base and 0-inch 24-hour snow have no independent snow observation timestamp; withheld rather than borrowing the current weather timestamp. | Open ski lifts Lift 1, Pioneers, Zipper 1 and Zipper 2: 9 AM–4 PM daily. [Hours evidence](https://www.skitaos.com/lifts) |
| [Granite Peak Resort](https://www.skigranitepeak.com/mountain-info/mountain-report) | Connected explicitly dated Snowfall section: 36-inch base, 0-inch 24-hour snow. Added date-specific official operating schedule. | Early season Nov 28–29 & Dec 4–6 (tentative): 10 AM–4 PM. From Dec 11: Mon–Tue 10 AM–8 PM; Wed–Thu 10 AM–9 PM; Fri/Sat/holidays 9 AM–9 PM; Sun/holiday Mondays 9 AM–8 PM. Christmas and other holiday exceptions apply; night skiing starts Dec 11. [Hours evidence](https://www.skigranitepeak.com/mountain-info/hours-of-operation) |
| [Lutsen Mountains](https://www.lutsen.com/mountain-info/mountain-report) | Connected explicitly dated 0-inch 24-hour snow. Zero-base placeholder remains unknown. Conveyor-only report explicitly covers today and tomorrow; keep original publication date and enforce expiration at local midnight after Nov 30, including cached lift count/hours. | Flapjack Conveyor 9 AM–4 PM for Nov 29–30, explicitly covered by the Nov 29 report. General planned lift schedules: Raptor from Dec 4 9 AM–4 PM; Ullr from Dec 11 9 AM–4 PM with listed Family Fest dates until 7 PM; Summit Gondola and Caribou from Dec 11 9 AM–3:30 PM, gondola downloading only until 4 PM; Mystery from Dec 25 noon–3 PM; Timberwolf as needed. Target dates may change. [Hours evidence](https://www.lutsen.com/mountain-info/hours-of-operation) |
| [Okemo](https://www.okemo.com/the-mountain/mountain-conditions/snow-and-weather-report.aspx) | Dated November 30 narrative recovers 2 daily lifts despite June 23 snow-data timestamp. Preserved stale snow date so numeric snow stays hidden; connected daily early lift-closing exceptions. | November 30 override: Sunburst Six stops uploading 3 PM; Glades Peak closes about 3:30 PM. Published general winter hours: Mon–Fri 9 AM–4 PM; weekends/holidays 8 AM–4 PM, with Dec 25 opening 9 AM and listed holiday-date exceptions. Daily report takes priority. [Hours evidence](https://www.okemo.com/explore-the-resort/about-the-resort/hours-of-operation) |

## Remaining numeric gaps

- **Taos:** base depth and 24-hour snow lack a verified snow observation date. Published weather time cannot make those snow fields current.
- **Lutsen:** base depth remains unavailable; the official secondary page publishes 0 despite beginner skiing on a manufactured base.
- **Okemo:** numeric snow report remains dated June 23; current narrative proves operations and lift counts independently.
- **Stowe:** current closure is confirmed. Its old numeric snow observations also remain hidden, but it is not counted as an open-resort stat gap.

## Validation

- All eight replay through the production handlers without provider errors.
- 41 focused parser, status, lift-cache and schedule checks passed.
- Tests cover identity mismatches, scenic-only exclusion, complete inventory validation, phased lift hours, undated snow, temporary-closure boundaries, stale reports, and expiration of two-day surface-lift evidence.
- Build and Worker/browser-script syntax checks passed.

[Machine-readable evidence and schedules](resort-improvements-audit.json).
