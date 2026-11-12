# Internal traffic exclusions

Before any live-site browser testing, open
`https://goldilockslist.com/?analytics=off` in the testing browser/profile.
Confirm the notice: “Your visits are excluded from analytics on this browser.”
This persists in local storage and a first-party preference cookie. Use the same
link on each device/profile, and after clearing site data. The preference is not
an authentication credential or visitor identifier.

To restore collection in a browser, open `https://goldilockslist.com/?analytics=on`.
Automated browsers exposing `navigator.webdriver` are also excluded. Agents must
still use the exclusion link because some browser automation does not expose it.

Only production builds on goldilockslist.com/www.goldilockslist.com collect
analytics. Local development and preview hosts skip browser analytics and custom
portal/planning events. The server additionally rejects custom conversion events
with the exclusion cookie or a non-production hostname.

Cloudflare Web Analytics must use **Enable with JS Snippet installation**.
Automatic injection would bypass the exclusion. The controlled loader requests
`/api/analytics-config` only for eligible browsers. That endpoint returns the
public beacon token only on production hosts outside the EU, preserving the
previous EU exclusion; missing geolocation also disables the beacon. Responses
are private/no-store. Set `VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN` on the build machine.

This affects Web Analytics and the site's custom conversion events going forward.
It does not remove historical visits, erase completed submissions, or exclude
requests from Cloudflare's network/security/Workers counters.
