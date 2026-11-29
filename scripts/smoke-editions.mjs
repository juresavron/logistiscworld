import assert from 'node:assert/strict';
import server from '../dist/server/server.js';

// Exercise the compiled SSR handler, not the registry or translation helpers.
// Run after npm run build:node. No database or external HTTP service is used.
assert.ok(!process.env.CATALOG_SUPABASE_URL && !process.env.CATALOG_SUPABASE_PUBLISHABLE_KEY,
  'Edition smoke checks require the static catalog; run without Supabase runtime settings.');

const editions = [
  { locale: 'en', host: 'freightforwarderslovenia.eu', nav: 'Find a company', heading: 'Freight forwarders in Slovenia.', homeTitle: 'Freight Forwarders in Slovenia', directoryTitle: 'Slovenia Logistics Company Directory' },
  { locale: 'de', host: 'spedition-slowenien.eu', nav: 'Unternehmen finden', heading: 'Speditionen in Slowenien.', homeTitle: 'Speditionen in Slowenien', directoryTitle: 'Verzeichnis slowenischer Logistikunternehmen' },
  { locale: 'it', host: 'spedizionieri-slovenia.eu', nav: "Trova un'azienda", heading: 'Spedizionieri in Slovenia.', homeTitle: 'Spedizionieri in Slovenia', directoryTitle: 'Directory delle aziende logistiche slovene' },
  { locale: 'hu', host: 'szallitmanyozas-szlovenia.eu', nav: 'Cég keresése', heading: 'Szállítmányozók Szlovéniában.', homeTitle: 'Szállítmányozók Szlovéniában', directoryTitle: 'Szlovén logisztikai cégjegyzék' },
  { locale: 'cs', host: 'spedice-slovinsko.eu', nav: 'Najít společnost', heading: 'Speditéři ve Slovinsku.', homeTitle: 'Speditéři ve Slovinsku', directoryTitle: 'Adresář slovinských logistických společností' },
  { locale: 'sk', host: 'spedicia-slovinsko.eu', nav: 'Nájsť spoločnosť', heading: 'Špeditéri v Slovinsku.', homeTitle: 'Špeditéri v Slovinsku', directoryTitle: 'Adresár slovinských logistických spoločností' },
  { locale: 'pl', host: 'spedycja-slowenia.eu', nav: 'Znajdź firmę', heading: 'Spedytorzy w Słowenii.', homeTitle: 'Spedytorzy w Słowenii', directoryTitle: 'Katalog firm logistycznych w Słowenii' },
];
const english = { ...editions[0], host: 'logisticsworld.eu' };
const foreignFixtures = ['Adriatic Connect', 'Karst Customs', 'Alpine Cargo', 'Portline Logistics', 'Sava Distribution', 'Danube Freight', 'Rijeka Link', 'Vienna Freight Studio', 'Friuli Transport', 'Pannon Storage'];
const mediaSpedSummary = 'Freight forwarding from Koper, with sea, road, air and intermodal transport, customs clearance and warehousing.';
const originalFetch = globalThis.fetch;
let requests = 0;
globalThis.fetch = async () => { throw Error('External fetch is forbidden in edition smoke checks.'); };

const decodeHtml = value => value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, entity) => {
  if (entity[0] === '#') return String.fromCodePoint(entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1)));
  return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[entity.toLowerCase()];
});
const textContent = value => decodeHtml(value.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w-]+)\s*=\s*"([^"]*)"/g)].map(([, name, value]) => [name.toLowerCase(), decodeHtml(value)]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map(match => attributes(match[0]));

async function fetchLocal(url) {
  requests++;
  return server.fetch(new Request(url));
}

async function render(url) {
  const response = await fetchLocal(url);
  assert.equal(response.status, 200, `${url}: SSR status`);
  return response.text();
}

function companySlugs(html) {
  return [...html.matchAll(/<article\b[^>]*class="company-card [^"]*"[^>]*>([\s\S]*?)<\/article>/g)]
    .map(([, article]) => {
      const match = article.match(/href="\/companies\/([a-z0-9-]+)"/);
      assert.ok(match, 'Every company card links to its profile');
      return match[1];
    });
}

function checkPage(html, edition, path, catalogSlugs, canonicalHost = edition.host) {
  const label = `${edition.locale} ${canonicalHost}${path}`;
  assert.ok(!html.includes('LogisticsWorld') && !html.includes('LOGISTICSWORLD'), `${label}: previous public brand is absent`);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(([, json]) => JSON.parse(json)).flatMap(schema => schema['@graph'] ?? [schema]);
  assert.ok(schemas.some(schema => schema['@type'] === 'Organization' && schema.name === 'Logistics Slovenia'), `${label}: organization schema uses the current brand`);
  assert.ok(schemas.some(schema => schema['@type'] === 'WebSite' && schema.name === 'Logistics Slovenia'), `${label}: website schema uses the current brand`);
  assert.equal(tags(html, 'html')[0]?.lang, edition.locale, `${label}: document language`);
  const titles = [...html.matchAll(/<title>([\s\S]*?)<\/title>/g)];
  assert.equal(titles.length, 1, `${label}: one resolved page title`);
  assert.equal(textContent(titles[0][1]), `${path === '/' ? edition.homeTitle : edition.directoryTitle} | Logistics Slovenia`, `${label}: localized title`);
  const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
  assert.ok(heading, `${label}: rendered primary heading`);
  assert.equal(textContent(heading[1]), edition.heading, `${label}: localized visible heading`);
  const nav = html.match(/<nav\b[^>]*id="main-navigation"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(nav && textContent(nav[1]).includes(edition.nav), `${label}: localized public navigation`);
  const canonical = tags(html, 'link').filter(link => link.rel === 'canonical');
  assert.deepEqual(canonical.map(link => link.href), [`https://${canonicalHost}${path}`], `${label}: one canonical on its approved apex`);
  const robots = tags(html, 'meta').filter(meta => meta.name === 'robots');
  assert.deepEqual(robots.map(meta => meta.content), ['noindex, follow'], `${label}: pending and unconfigured previews stay noindex`);
  for (const link of tags(html, 'link').filter(link => Object.hasOwn(link, 'hreflang'))) {
    const alternateHost = new URL(link.href).hostname;
    assert.ok(!editions.some(pending => [pending.host, `www.${pending.host}`].includes(alternateHost)), `${label}: unpublished edition excluded from hreflang`);
  }
  assert.ok(html.includes('Mediašped d.o.o.'), `${label}: real Slovenian catalog is rendered`);
  assert.deepEqual(companySlugs(html), catalogSlugs, `${label}: language does not change the listed Slovenian companies or their order`);
  for (const fixture of foreignFixtures) assert.ok(!html.includes(fixture), `${label}: excludes foreign fixture ${fixture}`);
  const summaries = [...html.matchAll(/<p\b([^>]*class="record-summary"[^>]*)>([\s\S]*?)<\/p>/g)];
  assert.equal(summaries.length, catalogSlugs.length, `${label}: every card retains its source summary`);
  assert.ok(summaries.some(([, , summary]) => textContent(summary) === mediaSpedSummary), `${label}: source content is not falsely translated`);
  if (edition.locale !== 'en') {
    for (const [, attrs] of summaries) assert.equal(attributes(attrs).lang, 'en', `${label}: English source summary declares its language`);
  }
}

try {
  const baseline = await render('https://logisticsworld.eu/companies');
  const catalogSlugs = companySlugs(baseline);
  assert.equal(catalogSlugs.length, 12, 'The selected catalog page has 12 real company cards');
  assert.equal(catalogSlugs[0], 'mediasped', 'Featured company keeps the first default placement');
  checkPage(baseline, english, '/companies', catalogSlugs);

  for (const edition of editions) {
    for (const path of ['/', '/companies']) {
      checkPage(await render(`https://${edition.host}${path}`), edition, path, catalogSlugs);
    }
    checkPage(await render(`https://www.${edition.host}/companies`), edition, '/companies', catalogSlugs);
    const sitemap = await fetchLocal(`https://${edition.host}/sitemap.xml`);
    assert.equal(sitemap.status, 404, `${edition.host}: pending sitemap is unavailable`);
    assert.ok(!(await sitemap.text()).includes('<urlset'), `${edition.host}: no unpublished sitemap URLs`);
    const robots = await fetchLocal(`https://${edition.host}/robots.txt`);
    assert.equal(robots.status, 200);
    const rules = await robots.text();
    assert.match(rules, /User-agent: \*\s+Disallow: \/\s*$/m, `${edition.host}: pending domain disallows crawling`);
    assert.ok(!rules.includes('Sitemap:'), `${edition.host}: robots does not advertise a pending sitemap`);
    const handoff = await fetchLocal(`https://${edition.host}/go/mediasped?placement=service&content=sea&url=https://attacker.test/`);
    assert.equal(handoff.status, 302, `${edition.host}: quotation remains a redirect`);
    const destination = new URL(handoff.headers.get('location'));
    assert.equal(destination.origin + destination.pathname, 'https://mediasped.com/en/request-quote/', `${edition.host}: quote destination stays fixed`);
    assert.equal(destination.searchParams.get('utm_source'), 'logisticsworld.eu', `${edition.host}: existing downstream source compatibility is preserved`);
    assert.equal(destination.searchParams.get('utm_content'), 'service:sea');
    assert.ok(!destination.searchParams.has('url'), `${edition.host}: arbitrary arguments are not forwarded`);
    console.log(`PASS ${edition.locale}: SSR language, localized copy, shared catalog, apex canonical, release gates and referral compatibility`);
  }

  const unknownHosts = ['unknown.example', 'spedition-slowenien.eu.attacker.test', 'attacker-spedition-slowenien.eu', 'sub.spedition-slowenien.eu', 'logisticsworld.worldfans.workers.dev'];
  for (const host of unknownHosts) {
    checkPage(await render(`https://${host}/`), english, '/', catalogSlugs, 'logisticsworld.eu');
    console.log(`PASS unapproved host ${host}: English fallback, approved canonical and noindex`);
  }

  // Multiple rounds interleave different locales and paths to expose mutable
  // module-level locale state or a shared router context leaking between requests.
  const mixedRequests = Array.from({ length: 3 }, (_, round) => editions.map((edition, index) => ({ edition, path: (round + index) % 2 ? '/companies' : '/' }))).flat();
  await Promise.all(mixedRequests.map(async ({ edition, path }) => {
    checkPage(await render(`https://${edition.host}${path}`), edition, path, catalogSlugs);
  }));
  console.log(`PASS ${mixedRequests.length} concurrent mixed-domain requests: locale and canonical isolation`);
  console.log(`${requests} compiled-handler requests passed for seven pending language editions; no external network was used.`);
} finally {
  globalThis.fetch = originalFetch;
}
