# Cloudflare Workers deployment

Worker name: `logisticsworld`. Repository: `juresavron/logistiscworld`.
The public display brand in the pending local change is **Logistics Slovenia**;
that rename does not change infrastructure, database or analytics identifiers.

## Current production baseline and pending release

The deployed seven-language baseline is source
`b5eaec844c54c0c4505965f77c878b17e374dc1c` (30 November 2026). It includes
seven active translated domains, illustrated articles, reciprocal hreflang and
45 sitemap URLs per language. The canonical English origin is
`https://freightforwarderslovenia.eu`.

The local reconciliation of PR #12 adds the OnlyWorld-style admin overview and
edition inventory and updates the display brand. These local changes have not
been deployed by this work. Existing translation/indexing behavior must be
preserved; the domains are not pending untranslated launches.

The Worker entry is `src/server.ts`. Its public redirects preserve equivalent
paths and queries from `logisticsworld.eu` and `www` aliases. Administration
and server-function requests retain their original origins and session behavior.

## Configuration to preserve

`wrangler.jsonc` keeps the existing 16 custom-domain routes: apex and `www`
for the seven language domains plus the legacy English domain. The domain map
has one source of truth in `src/i18n/editions.ts`; see
[language editions](country-sites.md).

Preserve `keep_vars: true`, the configured Supabase runtime bindings and any
secret bindings, `PUBLIC_INDEXING_ENABLED`, the `REFERRALS` analytics binding,
and the `logisticsworld_referrals` dataset. The pending brand/admin release
does not require replacing domain assignments, clearing variables or creating
another Worker.

Before deployment, inspect the intended account's Worker bindings and domain
attachments. Preserve any additional existing attachments. Diagnose custom-domain
conflicts or zone issues without deleting unrelated DNS records.

## Authenticate securely

The current native Cloudflare CLI session is unauthenticated. Use authorized
account access supplied through secure environment settings: a scoped
`CLOUDFLARE_API_TOKEN` and the non-secret `CLOUDFLARE_ACCOUNT_ID`, or an
authorized interactive login where available. Deployment-token permissions must
cover the existing Worker, assets and any required custom-domain operations for
the relevant zones.

Never put token values in chat, source files, client-side variables or shell
command text. Reuse existing secure bindings rather than adding duplicate
credential requirements. Saving environment requirements alone does not inject
a credential or deploy a release. Continue independent installation and checks
while account access is being configured.

## Validate and deploy

Requires Node.js 22.12+; CI pins 22.23.4.

```sh
npm ci
npm run check
npm run smoke:database
node scripts/smoke.mjs
node scripts/smoke-editions.mjs
npm run deploy:check
node scripts/smoke-editions.mjs --worker
```

Build commands share and clean `dist`; run them sequentially. Node smoke output
is not a deployment artifact. `deploy:check` rebuilds the Workers bundle and
runs a dry run without publication. The edition checks exercise 315 public
pages and the corpus, origins, hreflang, photographs, redirects and isolation
against a controlled database boundary.

After checks pass and account access is verified:

```sh
npm run deploy
```

This builds the current Workers artifact and deploys through Wrangler. Inspect
the exact account, Worker and resulting version rather than assuming a
successful local build changed production.

Verify all canonical apex HTTPS origins, `www` and legacy redirects, static
assets, the real catalog, language metadata, sitemaps, private responses and
authorized admin workflows. Approved canonical public pages remain indexable;
filtered/private and preview routes remain excluded. Record the deployed source
and Worker version for the new brand/admin release.

## Optional GitHub build integration

If the existing Worker does not already have a verified automatic build
connection, configure the existing `juresavron/logistiscworld` repository rather
than creating a duplicate Worker:

- Branch: `main`
- Root: repository root
- Worker/project name: `logisticsworld`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Node.js: 22.23.4, matching CI

Cloudflare's Git integration supplies its deployment authentication once
configured. A GitHub commit alone does not prove deployment; verify the build
connection and resulting Worker version. The 11 October receipt below records
that this connection was not enabled then, not its current state.

## Historical first deployment — 11 October 2026

- Preview URL: https://logisticsworld.worldfans.workers.dev/
- Worker: `logisticsworld`
- App source: `325be50839cfb9d6b5b9ac0999c0dab31fafd723`
- Deployment ID: `3e2acbc6f4fc4b7ba64b56b073aaa2ed`

The connected API published this first demo. At that time, the account had no
configured build token, the repository was unavailable to Git build autofill,
and native asset upload through the connector returned HTTP 401. The demo used
multipart Worker modules with JS/CSS text modules instead of native assets.
These are historical observations, not a diagnosis of the current CLI session.

The alternate package command remains
`npm run build && node scripts/package-worker-modules.mjs`. Its output
`dist/worker-modules.json` contains metadata and modules, without credentials.
An alternate uploader must use the current server entry and preserve bindings;
it does not apply Wrangler's routes automatically. Prefer the normal
authenticated deployment path when available.

See [persistent catalog](persistent-catalog.md), [launch receipts](launch-verification.md)
and [referral evidence](mediasped-referrals.md) for separately dated operational
history. Local checks, publication receipts and Google indexing are distinct.
