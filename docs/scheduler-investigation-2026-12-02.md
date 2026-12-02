# Scheduled collection investigation — December 2, 2026

## Verified observations

- Snowline default branch is main; its collector workflow is on main.
- Signed-in GitHub settings showed the collector enabled and Actions allowed.
- Collector manual run 46995508974 succeeded, including capture, validation and snapshot publication, at approximately 3:32–3:33 PM Pacific.
- The collector still had zero recorded schedule events as of approximately 3:36 PM Pacific.
- Temporary identical diagnostics were added to Snowline and gridiron-guide-next at approximately 3:28 PM Pacific, using cron */5 23 2 12 * and ubuntu-latest with no checkout or collection.
- GitHub recognized the Snowline diagnostic as a workflow.
- Snowline diagnostic manual control run 46995919107 succeeded.
- Neither diagnostic received a schedule event during the observation window, including the 3:30 and 3:35 PM Pacific slots.
- GG Next has an earlier successful schedule event (46847587675), so automatic triggering has worked on this account.
- Temporary diagnostic files were removed after the observation.

## Service incident evidence

GitHub status reported an Actions/Webhooks incident December 2, starting 16:26 UTC (8:26 AM Pacific), marked resolved at 20:51 UTC (12:51 PM Pacific). Updates described paused background work and some workflow-triggering events that were not processed.
Source: https://www.githubstatus.com/ (Incident with Webhooks and Actions).

This is relevant to the morning miss. It does not establish the cause of Snowline's missing 22:47 UTC (2:47 PM Pacific) trigger, which was after the incident was marked resolved.

## Conclusion and limits

The collector executes and publishes correctly once a run is created. No repository-side blocker was identified. The missing event occurs before collection starts.

The short diagnostic is not proof of a permanent GitHub scheduler fault: schedule delivery can be delayed. The exact cause remains unconfirmed; do not treat a manual/push success as validation of cron.

Keep the existing collector times unchanged: 15:17, 18:37 and 22:47 UTC (7:17 AM, 10:37 AM and 2:47 PM PST). Next confirmation must be an actual event=schedule run.

If omissions persist after service recovery, GitHub Support needs to inspect server-side cron registration/delivery for repository goosetickler/snowline, workflow ID 436656933, path .github/workflows/daily-resort-reports.yml. Include these run IDs and this timeline. No support message has been sent.
