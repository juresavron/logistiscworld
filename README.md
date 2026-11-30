# Logistics Slovenia

A directory for finding and directly contacting Slovenian logistics companies.
Built with React, TypeScript, TanStack Start, Tailwind and Cloudflare Workers,
with one shared Supabase catalog.

## Current release and pending changes

The deployed seven-language baseline is source commit
`b5eaec844c54c0c4505965f77c878b17e374dc1c` (30 November 2026). It presents
25 sourced companies on seven active language domains. The canonical English
site is https://freightforwarderslovenia.eu; public URLs on
`logisticsworld.eu` redirect permanently to their English equivalents.

This working change reconciles the earlier PR #12 administration work with that
release. **Logistics Slovenia** is the proposed display brand in this change,
and the OnlyWorld-style administration overview and edition inventory are local
changes awaiting validation and deployment. Their presence in source does not
mean the new brand or administration screens have been published. Worker,
repository, database and analytics identifiers retain their existing names.

The existing independent Supabase project supplies the public catalog.
Without database runtime settings, local development uses the sourced static
preview and administration remains locked. The first administrator Auth account,
membership and hosted editing/review verification remain separate activation
items; see [persistent catalog](docs/persistent-catalog.md).

## Public workflow

- Search and filter companies by services, offices, coverage and capabilities,
  with URL state, sorting and pagination.
- View company profiles, branch contacts, source notes and direct website,
  email and telephone links.
- Discover service and city pages for Koper, Ljubljana and customs in Koper.
- Read four illustrated shipping guides with sources and related articles.
- Follow labelled Mediašped promotional placements to its own quotation form.
  Default placement does not override explicit alphabetical sorting.
- Submit a private company request with a reference receipt and duplicate-safe
  retries. Editorial review does not publish a listing automatically.

Company identity, addresses, contacts, evidence and stored service identifiers
are maintained once. Drafts remain private until publication. No reviews,
traffic figures or quality rankings are invented.

## Seven language editions

English, German, Italian, Hungarian, Czech, Slovak and Polish editions all show
the same Slovenian providers. The authoritative domain registry is
`src/i18n/editions.ts`; see [language editions](docs/country-sites.md) for the map.

The deployed baseline includes a 745-key translation corpus per non-English
locale, covering interface and public prose, photographs and alternative text,
per-domain metadata, reciprocal hreflang and 45 sitemap URLs per language.
Company names, addresses, contact details and source facts retain their meaning.
Unknown preview hosts, administration and filtered/private routes remain
nonindexable.

Public URLs on the old English domain and `www` aliases redirect page by page.
Administration and server-function requests retain their original origins so
existing sessions are not moved by public redirects.

## Run locally

Requires Node.js 22.12+; CI uses Node.js 22.23.4.

```sh
npm ci
npm run dev
```

The development server binds to all interfaces on port 4173. Use a trusted
development environment.

```sh
npm run check
npm run smoke:database
node scripts/smoke.mjs
node scripts/smoke-editions.mjs
npm run deploy:check
node scripts/smoke-editions.mjs --worker
```

`check` runs type generation, TypeScript, behavior and database tests, and the
Workers build. `smoke:database` builds a separate Node bundle and exercises
authenticated/catalog workflows against an emulated Supabase boundary. The
following smoke scripts reuse that bundle. `deploy:check` rebuilds the Workers
artifact for a dry run. Build commands share `dist` and must run sequentially.
Local checks do not establish hosted administrator activation or publication.

## Administration in this change

The local panel adapts OnlyWorld's grouped navigation, site context and overview
to the shared Slovenian catalog. It adds `/admin/overview` and
`/admin/editions` alongside the catalog/editor and private submission inbox.
The panel remains English. Edition selection describes context; it does not
create separate inventories or limit a company edit to one language.
See [administration](docs/admin-panel.md).

## Deployment and operations

The Worker is `logisticsworld`, with entry `src/server.ts`. The 16 configured
custom-domain routes, existing runtime bindings and referral analytics must be
preserved. See [deployment](docs/cloudflare-deployment.md).

The current development environment has no authenticated native Cloudflare CLI
session. Deployment needs authorized account access provided through secure
environment settings. No token belongs in chat, source files or command text.
The new brand/admin release has not been deployed by the current local work.

Search Console submission and indexing-request receipts are documented in
[launch verification](docs/launch-verification.md). They do not demonstrate
current indexing, ranking or traffic. Mediašped/SavSale submission attribution
has separate [referral evidence](docs/mediasped-referrals.md); submitted enquiries
and won revenue remain different measures.

## Content and architecture

Published guides live in `src/data/blog.ts`; illustrations are mapped in
`src/data/blog-images.ts`. Company seed data originates in
`src/data/slovenian-companies.ts`. Update the translation corpus and each
locale dictionary when public copy changes, then run edition coverage checks.

Design and earlier planning references remain under `docs/`. Dated planning
documents describe their historical scope; current source and release receipts
take precedence over obsolete single-domain or untranslated-content notes.
Commercial pricing, shipment booking, intermediary messaging and public reviews
remain outside the implemented direct-contact workflow.
