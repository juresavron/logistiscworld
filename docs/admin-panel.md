# Logistics Slovenia administration

The administration layout follows the owner's OnlyWorld reference repository,
`juresavron/onlyworld`, inspected at commit
`9cb145f4b944a223c928c3acc9d285f2251a1678` on 29 November 2026. Its grouped
sidebar, collapsible desktop navigation, breadcrumb top bar, visible site context,
and action-oriented overview are adapted to the shared Slovenian logistics
catalog. The operator interface remains English on every language domain.

## Available workflows

| Route | Purpose |
| --- | --- |
| `/admin/overview` | Actual pending submissions, unpublished drafts, published/archived profile counts, recent draft work, and workflow links |
| `/admin` | Shared company catalog, search and draft/published/archive filters |
| `/admin/companies/new` | New private company draft |
| `/admin/companies/{id}` | Edit company facts, offices, services, contacts and source notes; administrator publication and archival |
| `/admin/submissions` | Private company-request inbox and review notes; review alone never publishes a listing |
| `/admin/editions` | Registered language-domain configuration, interface dictionary inventory, and outstanding translation/release checks |

Existing active membership checks, HttpOnly sessions, same-origin mutations,
version checks, publication roles and private no-store responses remain in place.
Anonymous or unassigned users cannot read the overview queues. Revoked sessions
lose access on their next request. The new routes reuse the existing authorized
server functions; no client-side flag grants access.

The edition selector is a per-browser-session context preference. It names the
selected language/domain and its release state; it does not create separate
company inventories or restrict company edits to one language. The visible
scope notice explains that company edits affect the shared catalog. Domain
assignments and interface translations are currently managed through source
review and deployment, not through a pretend save form.

The edition inventory describes application configuration, not live DNS, TLS,
availability, traffic, or Cloudflare activation. Dictionary key counts are not
translation completion percentages. The seven new editions remain nonindexable.
Company descriptions, source notes, articles and long guides still need their
remaining language translations and editorial review.

OnlyWorld features for creator promotion orders, billing and other unrelated
business workflows are not part of this logistics panel. Analytics are not
fabricated: the current supported quotation metrics remain aggregate handoffs,
with reporting documented in [the referral funnel](mediasped-referrals.md).

## Activation and validation

The owner must provision the first administrator in the independent Logisticsworld
Supabase project and configure its runtime settings before hosted administration
can be used. Follow [persistent catalog activation](persistent-catalog.md). Do not
reuse OnlyWorld's database or credentials, expose privileged keys, or introduce a
local authentication bypass.

Local automated validation uses a disposable PGlite database and emulated Supabase
HTTP boundary. It covers anonymous access, authenticated counts and queues,
publication behavior and membership revocation. This is development evidence,
not proof that production administrator activation has been completed.

Run `npm run smoke:database`, followed by `node scripts/smoke.mjs` and
`node scripts/smoke-editions.mjs` to reuse its Node build. Build commands share
`dist` and must run sequentially. The actual Workers deployment remains a
separate authenticated operation.
