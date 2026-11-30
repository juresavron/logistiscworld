# Seven language domains for the Slovenian directory

All seven editions present the same 25 Slovenian company profiles, translated
for buyers in different markets. They are language editions, not separate
catalogs of German, Italian or other foreign companies. One German edition
serves German-speaking buyers, including Germany and Austria.

## Deployed baseline and local changes

The deployed source baseline is
`b5eaec844c54c0c4505965f77c878b17e374dc1c` (30 November 2026), which includes
the seven active translated domains and readable sitemaps. The earlier PR #12
notes that called these domains pending, withheld their sitemaps, or described
public prose as untranslated are obsolete.

The current working change reconciles that release with an OnlyWorld-style
administration workspace and the **Logistics Slovenia** display brand. Those
new brand/admin changes are local and awaiting deployment. Do not describe
them as published until the new deployed version is recorded and checked.

The single authoritative domain registry is `src/i18n/editions.ts`.

| Language | Canonical origin |
| --- | --- |
| English | https://freightforwarderslovenia.eu |
| German | https://spedition-slowenien.eu |
| Italian | https://spedizionieri-slovenia.eu |
| Hungarian | https://szallitmanyozas-szlovenia.eu |
| Czech | https://spedice-slovinsko.eu |
| Slovak | https://spedicia-slovinsko.eu |
| Polish | https://spedycja-slowenia.eu |

## Shared catalog and request handling

Company identity, addresses, contacts, evidence, office scope and stored service
identifiers are maintained once. Each edition continues to list providers with
Slovenian offices. Language selection never implies a new service destination
or a separate national company inventory.

`src/server.ts` is the Worker entry. Public requests to `logisticsworld.eu`
and configured `www` aliases receive a permanent redirect to the equivalent
canonical page, preserving the path and query. Administration and server
functions retain their original origins; public redirects do not migrate
sessions between unrelated domains.

The hostname allowlist selects a request-scoped edition. Server rendering and
hydration share its settings rather than relying on a mutable global locale.
Unknown preview hosts stay nonindexable.

## Translation and search presentation

The baseline corpus contains 745 keys, with a corresponding static dictionary
for every non-English locale under `src/i18n/messages/`. It covers the public
interface, company and source prose, guides, methodology and image alternatives.
Company names and source facts retain their meaning. New or changed public copy
requires dictionary updates and coverage verification. There is no external
translation API request in the visitor path.

Each edition has its own HTML language, canonical metadata, translated social
and article metadata, and reciprocal hreflang links. All four blog guides use
photographs and language-appropriate structured data.

With the configured persistent catalog and `PUBLIC_INDEXING_ENABLED=true`,
each approved canonical origin serves an XML sitemap containing 45 public URLs.
Entries include available modification dates, change frequency, priority and
four blog images. Hreflang stays in HTML heads; the sitemap omits XHTML child
elements so browsers retain their native XML tree display. Private, filtered
and preview routes remain excluded from indexing.

## Verification and release operations

Run `npm run build:node` followed by `node scripts/smoke-editions.mjs`.
The suite checks 315 public pages, translation corpus coverage, canonical
origins, hreflang, photograph metadata, concurrent language isolation,
legacy/alias redirects and preview exclusions. The Workers artifact can be
checked with `node scripts/smoke-editions.mjs --worker` after a Workers build.

These checks use a controlled database boundary. They do not prove current DNS,
certificate health, Google indexing, demand or a new deployment. Verify the
actual domains and record the deployed version after publishing local changes.
Keep the existing 16 custom-domain routes, Supabase bindings and analytics
dataset intact.

See [deployment](cloudflare-deployment.md), [administration](admin-panel.md),
and [referral evidence](mediasped-referrals.md). Dated early country-expansion
plans are historical; this release requires no foreign-company catalog.
