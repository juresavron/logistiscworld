# Logistics Slovenia administration

This change adapts the owner's OnlyWorld reference to administration of one
shared Slovenian logistics catalog. The reference repository,
`juresavron/onlyworld`, was inspected at commit
`9cb145f4b944a223c928c3acc9d285f2251a1678` on 29 November 2026. Its grouped
sidebar, collapsible navigation, breadcrumb bar, visible site context and
action-oriented overview inform the local design.

The **Logistics Slovenia** display brand and new overview/edition screens are
local changes reconciled with the deployed seven-language source baseline
`b5eaec844c54c0c4505965f77c878b17e374dc1c`. They have not been published
by this local work. The operator interface remains English; public editions
retain their translated content.

## Available source workflows

| Route | Purpose |
| --- | --- |
| `/admin/overview` | Pending submissions, draft and publication counts, archived profiles, recent work and workflow links |
| `/admin` | Shared company catalog, search and draft/published/archive filters |
| `/admin/companies/new` | Create a private company draft |
| `/admin/companies/{id}` | Edit facts, offices, services, contacts and sources; authorized publication and archival |
| `/admin/submissions` | Private request inbox and review notes; review does not publish a listing |
| `/admin/editions` | Seven canonical language domains and translation/configuration inventory |

Overview numbers come from authorized catalog and submission queries, not
invented traffic or marketing metrics. OnlyWorld workflows for creator
promotion orders, billing and unrelated businesses are outside this panel.

Existing active-membership checks, HttpOnly sessions, same-origin mutations,
version checks, publication roles and private no-store responses remain the
authorization boundary. Anonymous and unassigned users cannot read private
queues; revoked members lose access on subsequent authorized requests. New
screens reuse the existing server functions rather than a client-side
permission flag.

## Edition context and translations

The authoritative registry is `src/i18n/editions.ts`. It describes seven active
language editions of the same Slovenian catalog. There is no separate eighth
English catalog: public legacy `logisticsworld.eu` pages redirect to
`freightforwarderslovenia.eu`. Administration and server functions retain
their original origins and session behavior.

The edition selector is a per-browser-session context preference. It identifies
the selected language/domain without duplicating company inventories or limiting
a company edit to one language. Draft changes become public only through the
existing publication workflow.

Domain assignments and translations are source-managed. The inventory does not
offer a save form that pretends to change Cloudflare, and it does not perform a
live DNS, certificate, availability or traffic check. Dictionary counts describe
coverage, not native-review quality or current domain health.

The deployed baseline already has a 745-key corpus and six corresponding
non-English dictionaries covering public interface and prose, illustrated
guides, canonical metadata, hreflang and per-language sitemaps. Earlier PR #12
statements that all new editions were pending/noindex or that their public
company descriptions and articles remained English are obsolete. Changes to
source copy still require updated translations and review.

## Activation, validation and publication

The first administrator Auth account and active membership in the independent
Logisticsworld Supabase project remain separate operational prerequisites unless
a later hosted receipt confirms completion. Follow
[persistent catalog activation](persistent-catalog.md). Do not reuse OnlyWorld
credentials, expose privileged keys or introduce an authentication bypass.

Local validation uses disposable PGlite and an emulated Supabase HTTP boundary.
It can exercise anonymous denial, authenticated queues and counts, publication
and revocation. Passing those checks is not proof of hosted account activation.

Run `npm run smoke:database`, followed by `node scripts/smoke.mjs` and
`node scripts/smoke-editions.mjs` to reuse its Node bundle. Build commands share
`dist` and must run sequentially. Check the actual Workers artifact separately.

The native Cloudflare CLI in the current environment is unauthenticated.
Provide authorized account access through secure environment settings while
independent validation continues. Record the new deployed version and verify
hosted admin behavior before claiming that these new screens or the display
brand are live. See [deployment](cloudflare-deployment.md).
