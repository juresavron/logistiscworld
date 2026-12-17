import assert from 'node:assert/strict';
import fs from 'node:fs';
import { build } from 'esbuild';
import { catalogData } from './catalog-data.mjs';
const { default: server } = await import(process.argv.includes('--worker') ? '../dist/server/index.js' : '../dist/server/server.js');
const compiled = await build({stdin:{contents:'export * from "./src/i18n/editions"; export * from "./src/domain/search";',resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',write:false});
const { editions, searchCompanies, normalizeSloveniaSearch } = await import('data:text/javascript;base64,'+Buffer.from(compiled.outputFiles[0].text).toString('base64'));
const companies = await catalogData();
const comparisons = {
  "/services/sea/koper-lcl": ["europacific", "intereuropa", "seg-koper", "tpg-express"],
  "/services/sea/koper-central-europe": ["europacific", "rail-cargo-logistics", "seg-koper", "tpg-express"],
  "/services/customs/koper": ["alfa-sp", "europacific", "mediasped", "rcm-koper"],
};
const originalFetch = globalThis.fetch;
process.env.CATALOG_SUPABASE_URL='https://catalog.supabase.co';
process.env.CATALOG_SUPABASE_PUBLISHABLE_KEY='sb_publishable_test';
process.env.PUBLIC_INDEXING_ENABLED='true';
globalThis.fetch = async (input, init) => {
  const url = new URL(typeof input === 'string' ? input : input.url);
  assert.equal(url.origin,'https://catalog.supabase.co');
  if (url.pathname === '/rest/v1/rpc/search_companies') return Response.json(searchCompanies(companies,normalizeSloveniaSearch(JSON.parse(init.body).p_search),12));
  if (url.pathname === '/rest/v1/company_publications') {
    const slug=url.searchParams.get('slug');
    return Response.json(slug ? companies.filter(company=>company.slug===slug.slice(3)).map(payload=>({payload})) : companies.map(company=>({slug:company.slug,published_at:'2026-11-22T12:00:00Z',services:company.services,offices:company.offices})));
  }
  throw Error('Unexpected database request: '+url);
};
fs.mkdirSync('.output/edition-audit',{recursive:true});
const results=[];
try {
  for (const edition of editions) {
    if (edition.locale !== 'en') {
      const messages=JSON.parse(fs.readFileSync(`src/i18n/messages/${edition.locale}.json`,'utf8'));
      const corpus=JSON.parse(fs.readFileSync('src/i18n/corpus.json','utf8'));
      for(const key of corpus) assert.ok(Object.hasOwn(messages,key) && typeof messages[key]==='string' && messages[key].trim(),`${edition.locale}: missing translation for ${key}`);
    }
    const map=await server.fetch(new Request(edition.origin+'/sitemap.xml'));
    assert.equal(map.status,200);
    const xml=await map.text();
    const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>match[1]);
    assert.equal(urls.length,55);
    for (const path of Object.keys(comparisons)) assert.ok(urls.includes(edition.origin + path), edition.locale + ': ' + path + ' is in the sitemap');
    assert.equal((xml.match(/<image:image>/g)||[]).length,4);
    assert.ok(!xml.includes('<xhtml:link'), 'Sitemap retains native XML tree rendering');
    assert.equal((xml.match(/<changefreq>/g)||[]).length,urls.length);
    assert.equal((xml.match(/<priority>/g)||[]).length,urls.length);
    for (const [index,url] of urls.entries()) {
      assert.equal(new URL(url).origin,edition.origin);
      const response=await server.fetch(new Request(url));
      assert.equal(response.status,200,url);
      const html=await response.text();
      assert.ok(html.includes(`<html lang="${edition.locale}">`),url+': language');
      assert.ok(html.includes(`rel="canonical" href="${url}"`),url+': canonical');
      for (const other of editions) assert.ok(html.includes(`rel="alternate" hrefLang="${other.locale}" href="${other.origin}${new URL(url).pathname}"`),url+': reciprocal language link');
      assert.ok(html.includes('content="index, follow"'),url+': indexability');
      assert.equal((html.match(/<title>/g)||[]).length,1,url+': one title');
      assert.ok((/<main\b[^>]*\bid="main-content"/.test(html)),url+': public page rendered without the root error boundary');
      assert.equal(response.headers.get('Content-Language'),edition.locale);
      const visible=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
      const providerSlugs = comparisons[new URL(url).pathname];
      if (providerSlugs) {
        const comparison = visible.match(/<section[^>]*aria-labelledby="koper-comparison-heading"[^>]*>([\s\S]*?)<\/section>/)?.[1];
        assert.ok(comparison, url + ': provider comparison is rendered');
        for (const slug of providerSlugs) assert.ok(comparison.includes('href="/companies/' + slug + '"'), url + ': ' + slug);
        assert.equal((comparison.match(/target="_blank"/g) ?? []).length, providerSlugs.length, url + ': primary provider sources');
        if (edition.locale !== 'en') assert.ok(!comparison.includes('Compare provider services'), url + ': localized comparison heading');
      }
      if (new URL(url).pathname === '/services' && (edition.locale === 'sk' || edition.locale === 'hu')) {
        const heading = edition.locale === 'sk' ? 'Špedícia a logistické služby v Slovinsku' : 'Szállítmányozás és logisztika Szlovéniában';
        assert.ok(html.includes(`<title>${heading} | Freight Slovenia</title>`), url + ': localized services title');
        assert.ok(visible.includes(`<h1>${heading}</h1>`), url + ': localized services heading');
      }
      assert.ok(!/LogisticsWorld|Logistics\s+Slovenia/i.test(visible),url+': retired brand is absent from rendered public content');
      const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([,json])=>JSON.parse(json)).flatMap(schema=>schema['@graph']??[schema]);
      assert.ok(schemas.some(schema=>schema['@type']==='Organization' && schema.name==='Freight Slovenia'),url+': proper organization brand');
      assert.ok(schemas.some(schema=>schema['@type']==='WebSite' && schema.name==='Freight Slovenia'),url+': proper website brand');
      assert.ok(/FREIGHT\s*SLOVENIA/i.test(visible.replace(/<[^>]+>/g,'')),url+': proper public wordmark');
      if (edition.locale !== 'en' && new URL(url).pathname !== '/companies/mediasped') assert.ok(!html.includes('<title>Freight Forwarders in Slovenia | Freight Slovenia</title>'),url+': translated title');
      if (['/locations/koper', '/blog/shipping-through-koper', '/blog/container-shipping-china-to-koper'].includes(new URL(url).pathname)) {
        for (const path of Object.keys(comparisons)) assert.ok(visible.includes('href="' + path + '"'), url + ': links to ' + path);
      }
      if (new URL(url).pathname.startsWith('/blog/')) {
        const schema=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(match=>JSON.parse(match[1])).find(value=>value['@type']==='BlogPosting');
        assert.equal(schema.inLanguage,edition.locale);
        assert.equal(schema.author.name,'Freight Slovenia');
        assert.equal(schema.publisher.name,'Freight Slovenia');
        assert.equal(schema.mainEntityOfPage,url);
        assert.equal(new URL(schema.image).origin,edition.origin);
        assert.ok(html.includes('<img src="/assets/blog-')||html.includes('<img src="/assets/koper-'),url+': photograph');
      }
      fs.writeFileSync(`.output/edition-audit/${edition.locale}-${index}.html`,html);
      results.push({locale:edition.locale,url,status:response.status});
    }
    console.log(`PASS ${edition.locale}: 55 indexable pages, four illustrated blogs, canonical URLs and hreflang`);
  }
  // Parallel SSR requests must never inherit another edition's language.
  const parallel=await Promise.all(editions.map(async edition=>({edition,html:await(await server.fetch(new Request(edition.origin+'/'))).text()})));
  for(const {edition,html} of parallel) assert.ok(html.includes(`<html lang="${edition.locale}">`));
  for (const path of ['/', '/sitemap.xml', '/blog/shipping-through-koper?source=old', '/services/sea/koper-lcl']) {
    const old=await server.fetch(new Request('https://logisticsworld.eu'+path));
    assert.equal(old.status,301);assert.equal(old.headers.get('location'),editions[0].origin+path);
  }
  for(const edition of editions) {
    const alias=await server.fetch(new Request(edition.origin.replace('https://','https://www.')+'/blog'));
    assert.equal(alias.status,301);assert.equal(alias.headers.get('location'),edition.origin+'/blog');
  }
  const preview=await server.fetch(new Request('https://unapproved.example/'));
  assert.ok((await preview.text()).includes('noindex, follow'));
  fs.writeFileSync('.output/edition-audit/results.json',JSON.stringify(results,null,2));
  console.log(`PASS ${results.length} public pages; concurrent language isolation, aliases and preview exclusions`);
} finally {globalThis.fetch=originalFetch;delete process.env.CATALOG_SUPABASE_URL;delete process.env.CATALOG_SUPABASE_PUBLISHABLE_KEY;delete process.env.PUBLIC_INDEXING_ENABLED;}
