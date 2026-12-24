# phoenixtrackdays.com

Public schedule of motorcycle track days, schools and kart track days within about a 6 hour drive of Phoenix, AZ.

- `data.js`: all events, tracks, organizers, skill levels and bike limits
- `index.html`: the page (map, filters, schedule)
- `build.js`: run `node build.js` after editing `data.js` to rebuild `calendar.ics` and `ics/*.ics`

Refreshed daily.

## Analytics page

https://phoenixtrackdays.com/analytics/ shows visits, booking clicks and audience from GoatCounter. It reads analytics/stats.json, which `GC_TOKEN=<token> node stats.js` rebuilds (the daily refresh runs it). The token is never written to the repo.
`node shot.js` (Playwright) then saves analytics/dashboard.jpg, the screenshot the weekly email shows by URL. The daily refresh runs it on Fridays.

## Chapel Hill page

https://phoenixtrackdays.com/chapelhill/ is the same page for tracks within about 6 hours of Chapel Hill, NC, in blue. It has its own `data.js`, icons, manifest and calendar files in `chapelhill/`. After editing `chapelhill/data.js`, run `cd chapelhill && node build.js`.
