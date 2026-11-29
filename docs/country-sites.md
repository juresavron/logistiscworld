# Slovenia directory: language editions on separate domains

User direction confirmed on 29 November 2026: every edition lists the same
Slovenian logistics providers, translated for buyers in its target markets.
These are language editions, not separate catalogs of foreign companies.
Croatia is outside the selected rollout.

The user reports registering all seven domains in Cloudflare. Registration is
not evidence of active nameservers, DNS, Worker custom-domain bindings, or TLS.
Those account settings have not been independently verified from this task.

| Domain | Language | Audience |
| --- | --- | --- |
| `freightforwarderslovenia.eu` | English (`en`) | International buyers, including the UK |
| `spedition-slowenien.eu` | German (`de`) | Germany and Austria |
| `spedizionieri-slovenia.eu` | Italian (`it`) | Italy |
| `szallitmanyozas-szlovenia.eu` | Hungarian (`hu`) | Hungary |
| `spedice-slovinsko.eu` | Czech (`cs`) | Czechia |
| `spedicia-slovinsko.eu` | Slovak (`sk`) | Slovakia |
| `spedycja-slowenia.eu` | Polish (`pl`) | Poland |

## Current application and release state

The existing English site uses `https://logisticsworld.eu`, including canonical
metadata, sitemap, indexing eligibility, structured data, and referral attribution.
`wrangler.jsonc` now declares that domain, its `www` alias, and all seven new
apex/`www` pairs for the existing Worker. These are prepared deployment settings;
their presence in source does not confirm live Cloudflare attachment. The registry in
`src/domain/editions.ts` now drives request-scoped route context, React rendering,
HTML language, canonical metadata, and structured-data origins. Public UI
dictionaries cover German, Italian, Hungarian, Czech, Slovak, and Polish. English
remains the fallback for unrecognized preview hosts.

All seven new entries remain pending and nonindexable; no translated edition has
been published. Company descriptions, source notes, article bodies, and long
editorial guidance remain English with explicit language markers. The interface
explains the remaining English company and article text. Administration and the
methodology body remain English. Translation drafts have not had native-language
editorial review. This is the first implementation stage, not launch completion.

Published-edition alternate links exclude every pending domain. Their sitemaps
return 404 and robots disallows crawling, even when the shared database and global
indexing setting are configured. New hostnames are allowed explicitly for local
development; unknown names never supply a canonical origin. No Cloudflare route
or live deployment was changed.

`npm run smoke:editions` builds a Node bundle and checks the compiled handler for
all seven domains, aliases, language/canonical isolation under concurrent requests,
catalog consistency, release gates, and existing quotation attribution. CI reuses
the Node build from `smoke:database` and runs `node scripts/smoke-editions.mjs`
before rebuilding the Workers deployment bundle. Do not run different build modes
concurrently: they share `dist`.

Exact translated service, company-type, and capability search terms are mapped
to the existing English search vocabulary on the server. The URL and displayed
query retain what the visitor typed, and explicit filter values remain unchanged.
Company names and free-text queries otherwise retain their existing behavior.

Keep the existing English canonical origin during preparation. Before releasing
the new English domain, explicitly decide its relationship to the existing site.
If moving the English site, use page-to-page permanent redirects and update
internal URLs, metadata, sitemap, Search Console, and downstream referral
allowlists together. Do not serve two independently indexable copies of the
same English site. Registration alone does not authorize an English-site migration.

## Shared application and catalog

Keep one repository, one application, one Supabase catalog, and one deliberate
administration origin. Maintain company facts once: legal names, addresses,
contacts, sources, publication status, offices, and coverage. All editions retain
the Slovenian-office filter. Translate display labels and editorial text without
changing stored service/type/capability identifiers or claiming that a company
serves a new country merely because a translation exists.

Resolve editions on the server from an explicit hostname allowlist and pass the
result through router data/context so SSR and hydration agree. Never use mutable
global locale state or construct canonical origins from arbitrary Host or
forwarded headers. Recognize only explicit apex/www aliases. Local and preview
hosts remain nonindexable. A recognized hostname is not proof of release readiness.

Translations should use stable company/article IDs and source revisions. Source
edits should identify translations needing review. Cover navigation, filters,
taxonomy labels, company descriptions, landing pages, guides, forms,
validation/errors, source explanations, and promotional disclosures. Preserve
proper names and source facts. One German edition serves Germany and Austria;
useful route guidance can address each buyer market.

## Release sequence

1. Request-scoped edition routing and public interface translation selection are
   implemented. Keep unfinished editions unpublished and preserve English behavior.
2. Translate the remaining company/editorial content and review German and Italian
   first, alongside the English-domain decision, then Hungarian, Czech, Slovak,
   and Polish. Introduce source-revision tracking before publishing translated
   catalog prose; current English company facts are not copied or rewritten.
3. Generate self-canonicals, the actual HTML language, localized metadata/schema,
   reciprocal hreflang, and a sitemap on each released origin. List only real,
   reviewed equivalent pages. Do not present English fallback as a completed
   translation. Stable paths can remain initially; localized slugs are a
   separate URL decision.
4. Coordinate edition attribution with Mediašped/SavSale. The existing source is
   fixed to LogisticsWorld; new domains must not silently break downstream
   allowlists or change the approved quotation destination.
5. Test approved/unknown hosts, aliases, preview isolation, concurrent requests,
   SSR/hydration agreement, Slovenian catalog scope, translated search labels,
   canonical URLs, sitemap/hreflang membership, missing translations, and referrals.
6. Verify activation in the intended Cloudflare account. Attach completed
   editions as custom domains on the existing `logisticsworld` Worker and verify
   DNS, HTTPS, rendered language, redirects, and private/error routes. Preserve
   existing production routes; do not publish unfinished translations.
7. Verify Search Console properties and submit each sitemap. Measure actual
   index coverage and enquiries; domain names alone do not establish rankings.

## Access and evidence

This chat exposes no Cloudflare connector or desktop control tool. Raw DNS
checks from the current machine returned refusals/timeouts; that does not
establish whether domain configuration is correct. Account routing and TLS
remain unverified. Use an authenticated Cloudflare connection or secure
environment settings for later account changes; never put API tokens in chat
or repository files.

The owner authorized making all seven domains reachable on 29 November 2026.
The source configuration and deployment dry run are prepared. Actual deployment
and domain attachment remain blocked by missing Cloudflare authentication and
the running environment's API network grant. Requirements for
`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, API access and HTTPS domain checks
were saved in the environment draft. Saving that draft does not apply access or
deploy the site. Enter credentials through secure environment settings only.

Before applying the prepared routes, inspect the authenticated account's existing
Worker domain attachments and runtime binding names/types. Preserve unrelated
existing attachments, Supabase settings and referral analytics. Native Wrangler
deployment applies custom-domain routes; the alternative module API uploader does
not attach domains and requires separate domain-binding API operations.

Making a domain reachable is separate from approving it for search indexing.
Keep every new edition pending/noindex while its remaining content is English
or unreviewed. Existing English indexing remains on `logisticsworld.eu`; migrating
that indexable English origin is a separate decision. Verify all 14 new HTTPS
hostnames, localized rendering and assets, public catalog, private routes,
canonical origins and noindex/robots/sitemap gates after deployment.

No live DNS records, Worker routes, deployed application, or domain redirects
have been changed by these local configuration edits.

See [deployment](cloudflare-deployment.md), [current SEO controls](seo-strategy.md),
and [referral integration](mediasped-referrals.md) for the existing release.
