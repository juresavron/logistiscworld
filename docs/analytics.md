# Audience analytics and recent activity

`/admin/analytics` is restricted to active administrator memberships using the existing validated Auth session. Editors and unaffiliated users cannot call its server function. Responses remain private and no-store. The report filters seven language editions and today, 7 or 30 calendar days including the incomplete current UTC day.

## Metrics and the OnlyWorld reference

The visitor/session distinction, browser storage fallback, session attribution and automation signals follow the owner's OnlyWorld implementation. Freight Slovenia retains its own existing Analytics Engine pipeline and same-origin endpoint.

- **Visitors:** distinct random browser IDs for the selected range, scoped to a domain. A 90-day localStorage ID persists across pages and tabs. Blocked storage falls back to one in-memory ID per page. These are browsers, not verified people; devices, storage clearing and separate language domains can count one person again.
- **Sessions:** distinct session IDs, shared across tabs using localStorage, renewed after 30 minutes without measured activity.
- **Page views:** successful public page loads and SPA navigations. Refreshes count as page views without creating a visitor or session.
- **Quote clicks:** browser clicks on the Mediašped quote link, not confirmed enquiries.
- **Engagement:** sessions with at least 10 measured active seconds, two page views or a quote click. Average active time uses only visible, focused browsing. Short page exits flush their measured time without automatically marking engagement.
- **Acquisition:** direct, search, social, email, AI, referral and tagged campaigns. Session attribution survives internal navigation. Only referring hostnames and restricted campaign labels are collected; no full query strings, click identifiers, referrer paths, IPs or contact data are stored.

Range-wide distinct totals are queried directly and never calculated by adding daily visitors. Analytics Engine can sample data; observed distinct counts cannot reconstruct identities omitted by sampling. Dashboard figures may be estimated and delayed. Counts cannot certify every browser is human.

## Traffic quality

Known bot user agents, `navigator.webdriver`, server-available verified-bot/low-score signals, marked tests and admin browsers are excluded from audience metrics. Tests can use `?analytics_test=1`, `?preview=true` or `utm_medium=qa/test/preview`. Non-production hosts cannot collect production events. DNT/GPC opt-outs produce no event.

Visiting administration sets a one-year per-domain exclusion cookie and a browser storage marker, including public browsing after sign-out. The HTTP-only admin-session cookie is independently checked at the collection endpoint. Other devices and domains need their own exclusion. These mechanisms cannot retroactively identify the owner's earlier visits.

Excluded page-load attempts are stored separately with a reason and no browser/session identifier. Their dashboard count covers reported tracking attempts, not every bot request seen or blocked at the edge. Human-like automation can still evade these checks.

The request boundary requires a same-origin JSON POST, bounds body size, validates allowlisted public paths and dimensions, rejects missing external IDs, derives domain/language/country on the server and never accepts arbitrary SQL.

## Event encoding and history

Existing `page_view`, `quote_handoff` and `verification` encodings remain compatible. Older open tabs can still write legacy `page_view` counters. Legacy page views, tab visits and raw redirect handoffs are displayed separately and never converted into visitor identities.

New events use the existing `REFERRALS` dataset, `logisticsworld_referrals`:

| Field | Meaning |
| --- | --- |
| index1 | Language locale |
| blob1 | `page_view_v2`, `engagement_v2`, `quote_click_v2`, or `excluded_v2` |
| blob2 | Public path, without query or fragment |
| blob3 | Referring hostname or Direct / unknown |
| blob4 / blob5 | Canonical hostname / locale |
| blob6 / blob7 | Device category / coarse country |
| blob8 / blob9 | Anonymous browser / session UUID; blank for excluded attempts |
| blob10 | Acquisition source category |
| blob11 / blob12 | Restricted UTM medium / campaign label |
| blob13 | external, internal, test, automation |
| double1 | Page view or excluded page-load attempt |
| double2 | Quote click |
| double3 | Measured active seconds since last heartbeat |
| double4 | Session has met engagement criteria |

`ANALYTICS_SQL` is the account-scoped SQL binding. Report queries are fixed SELECTs with parameterized dates/locale and production-host allowlists. Native SQL applies weights to SUM automatically; do not multiply by sample intervals. Query failures show an unavailable state rather than invented zeros.

References: [SQL binding](https://developers.cloudflare.com/analytics/sql-api/workers-binding/), [SQL aggregates and DISTINCT](https://developers.cloudflare.com/analytics/sql-api/sql-reference/functions/).

## Mediašped ordering and activity

Mediašped retains the regular directory card/profile styling. Its live catalog priority flag is true at the owner's request, placing it first in default eligible results. Explicit A–Z sorting still follows company names. No quality ranking claim is made.

The activity card uses only a recent external `page_view_v2` on the Mediašped profile. Admin visits, tests, detected automation and legacy events cannot trigger it. No activity is invented. A shared rounded timestamp is cached for 60 seconds; the v2 cache key invalidates earlier results. The card's existing delay, close/mute controls and seven-language copy remain.

## Validation

Unit tests cover identifiers across pages, inactivity/session renewal, blocked storage, source attribution, active time, exclusion privacy, malformed requests, whole-range distinct aggregation and genuine recent activity. Existing built-server checks cover anonymous, editor, administrator and revoked-member access. Database, multilingual route, production Worker build and package checks remain in CI. The build artifact contains no credentials and is retained for seven days for reproducible deployment.
