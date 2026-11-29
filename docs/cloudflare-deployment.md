# Cloudflare Workers deployment

The application is configured for Cloudflare Workers with the official Cloudflare Vite plugin. Worker name: `logisticsworld`. The repository name remains `juresavron/logistiscworld`.

## Connect the GitHub repository

In Cloudflare's Workers & Pages dashboard, create a Worker using the existing GitHub repository:

- Repository: `juresavron/logistiscworld`
- Branch: `main`
- Root directory: repository root
- Worker/project name: `logisticsworld` (must match `wrangler.jsonc`)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Node.js version: 22.16.0 or newer supported version

No database settings are required for the sourced static preview. Authenticated editing remains unavailable until its separate database is configured; see [persistent catalog activation](persistent-catalog.md). Wrangler deployment authentication is supplied by Cloudflare's Git integration. Once connected, pushes to the production branch trigger a build/deploy.

After deployment, open the exact `workers.dev` URL Cloudflare returns and check the homepage, company directory, a profile, comparison, and demo admin editor. The account's Workers subdomain is assigned by Cloudflare and is not assumed in the source.

## CLI alternative

```sh
npm ci
npx wrangler login
npm run deploy
```

With multiple accounts, choose the intended account during setup. For noninteractive CI, supply a scoped `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as protected CI secrets. Never commit credentials or put them in client-side environment variables.

## Seven language domains — prepared deployment

The owner authorized connecting all seven registered language domains on
29 November 2026. `wrangler.jsonc` lists all seven apex/`www` pairs alongside
the existing two English-site routes, all on Worker `logisticsworld`.
See [the domain map and release gates](country-sites.md).

Before deploying, use an authenticated Cloudflare account with access to the
existing Worker and all relevant zones. Supply `CLOUDFLARE_API_TOKEN` securely
and `CLOUDFLARE_ACCOUNT_ID` through environment settings. A scoped Cloudflare
Workers deployment token must cover script/assets deployment and custom-domain
management for the relevant zones. Do not put token values in the repository,
chat or shell command text.

Inspect the current account's Worker bindings and domain list before applying
the configuration. Preserve existing Supabase plain/secret bindings, the
`REFERRALS` dataset and any additional existing domain attachments. Native
`npm run deploy` rebuilds the Workers artifact and applies the prepared custom
domains. A custom-domain conflict or inactive zone must be diagnosed rather
than deleting unrelated DNS records blindly. The alternate module uploader
does not apply the `routes` array and needs separate account API attachment calls.

Verify apex and `www` HTTPS responses, expected language/canonical origin,
static assets, real published catalog and protected administration after
deployment. New editions remain noindex, disallow crawling and withhold their
sitemaps until translation review and indexing release. Do not mark a pending
edition live merely because its hostname responds.

Current local validation is not proof of account access or a deployed release.
The running environment still needs the saved API/network requirements applied
and credentials entered before deployment can proceed.

## Local checks

```sh
npm run typecheck
npm test
npm run smoke
npm run deploy:check
```

`smoke` builds a Node-only version for direct server-handler route checks. `deploy:check` rebuilds for the actual Workers runtime and runs Wrangler's deployment dry run. Always deploy through `npm run deploy`, or run `npm run build` immediately before `npx wrangler deploy`; the Node smoke output is not the deployment artifact.

## Launch state

The site has 25 sourced company listings and a connected independent Supabase project. The SEO release permits indexing only on canonical public production pages and serves a publication-backed sitemap; previews and private/search-filter routes remain noindex. `PUBLIC_INDEXING_ENABLED` is part of the Worker config and both deployment transports. See [SEO launch controls](seo-strategy.md). The first administrator account and hosted editor verification remain pending; see [activation and verification](persistent-catalog.md).

## Verified first deployment

- URL: https://logisticsworld.worldfans.workers.dev/
- Worker: `logisticsworld`
- Source app commit: `325be50839cfb9d6b5b9ac0999c0dab31fafd723`
- Deployment ID: `3e2acbc6f4fc4b7ba64b56b073aaa2ed`
- Published: 11 October 2026 through the connected Cloudflare API.

The account had no configured build token and the target repository was unavailable to the Git build autofill API, so automatic Git deployments were not enabled. Native asset upload via the connector returned HTTP 401. The demo was therefore deployed through the supported multipart Worker module API, with the existing JS/CSS assets supplied as text modules and served by a small entry handler. This preserves server rendering and all app routes. Static requests on this fallback invoke the Worker and count toward Worker usage; native static-asset hosting remains the preferred normal deployment path.

To reproduce a connector-compatible package, run `npm run build && node scripts/package-worker-modules.mjs`. The generated `dist/worker-modules.json` contains `metadata` and `modules`; upload these using Cloudflare's multipart script API. No credentials are included. The initial deployment used content-hash ETags; the reproducible packager uses SHA-256 ETags with equivalent cache behavior. Running a normal authenticated `npm run deploy` replaces this transport with native asset storage.

GitHub commits alone will not update the live demo until its build connection is configured.
