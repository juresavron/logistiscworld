# Administration analytics and recent activity

`/admin/analytics` is available to active administrator memberships. It uses the same validated Auth session as company administration and returns private, no-store responses. Editors and unaffiliated Auth users cannot call its server function. The edition selector filters traffic, and the date control offers 7 or 30 calendar days including the current, incomplete UTC day.

The dashboard shows browser page views, browser-tab visits, Mediašped quote handoffs, daily totals, language editions, popular pages, referring sites, countries, devices and handoff placements. A visit starts on the first recorded page in a tab or after 30 minutes of inactivity; this is not a unique-person count. Traffic measurement starts when this release is deployed. Historical quote handoffs remain available and can contain automated checks; a handoff is not a confirmed enquiry.

## Collection and query boundary

The public browser component measures successful public router navigations, including client-side navigation. It does not run on private routes, previews, hidden tabs, known automation user agents, or browsers signalling DNT/GPC. It sends only the public path, referring hostname, a coarse device category and a new-visit boolean to a same-origin endpoint. Query strings and fragments are excluded. A timestamp in sessionStorage supports tab-visit counting; no cookie or identifier is sent. The server restricts payload sizes, validates paths and fields, and adds only country and canonical language/domain dimensions. No IP address, email, referrer path or visitor identity is written.

Events use the existing `REFERRALS` Analytics Engine binding (`logisticsworld_referrals`). Existing `quote_handoff` and `verification` events retain their original encoding. New events use:

| Field | page_view meaning |
| --- | --- |
| index1 | Language locale |
| blob1 | `page_view` |
| blob2 | Public path without query or fragment |
| blob3 | Referring hostname or `Direct / unknown` |
| blob4 | Canonical hostname |
| blob5 | Language locale |
| blob6 | mobile, tablet or desktop |
| blob7 | Country code or Unknown |
| double1 | One page view |
| double2 | One for a new tab visit, otherwise zero |

`ANALYTICS_SQL` is a native, account-scoped Analytics SQL binding. No API token is created or shipped. Server code issues only fixed statements against this dataset, with parameterized time and language bounds and a fixed production-host allowlist. The Analytics SQL API applies sampling weights to SUM automatically; multiplying by `_sample_interval` would count them twice. The dashboard shows a service-unavailable state when queries fail, rather than substituting zero figures.

Official API references: [SQL binding](https://developers.cloudflare.com/analytics/sql-api/workers-binding/), [Analytics Engine datasets and sampling](https://developers.cloudflare.com/analytics/sql-api/datasets/).

## Mediašped presentation and activity popup

Mediašped uses the regular directory card and profile layout. Featured badges, large promotional banners and its separate shipment section are removed. Its `featured` flag must also be false in the live catalog, using the existing publication workflow, so default ordering is alphabetical. Ownership is disclosed in the listing source note and methodology. Its optional quote contact remains a tracked outbound link.

The bottom-right activity card follows the owner's OnlyWorld reference but uses only a real recent Mediašped profile view. The public `/_activity` response exposes a rounded timestamp from the preceding six hours, shared across editions, with a 60-second cache and no visitor information. There is no invented count, location, person, fallback event or random activity. With no recent event, nothing is displayed. The copy says someone viewed the company profile, not that an enquiry was submitted.

The card waits 6.5 seconds, minimizes after 12 seconds, respects reduced motion, and is shown at most once per tab session. Closing or following it mutes it for 24 hours. Private pages and Mediašped's own profile suppress it. All seven languages have explicit activity copy.

## Validation

Unit checks cover payload privacy, public-route exclusions, oversized and cross-origin writes, opt-outs, bounded filters, time windows, aggregation and actual/stale activity. Built-server checks cover anonymous, editor, administrator and revoked-member access. Existing database, translated-page and rendering checks remain required. Hosted checks regenerate binding types and compile the production Worker; local Node smoke checks do not provide a Cloudflare Analytics SQL binding.
