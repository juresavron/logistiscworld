import fs from 'node:fs';
import { catalogData } from './catalog-data.mjs';
import server from '../dist/server/server.js';
const companies = await catalogData();
const paths = ['/', '/companies', '/services', '/locations', '/methodology', '/blog',
  ...['rail','road','sea','air','customs','warehouse','forwarding'].map(id=>'/services/'+id),
  '/services/customs/koper', '/locations/koper', '/locations/ljubljana',
  ...companies.map(company=>'/companies/'+company.slug),
  ...['container-shipping-china-to-koper','shipping-through-koper','fcl-or-lcl-container-shipping','freight-quote-checklist'].map(slug=>'/blog/'+slug),
  '/companies?q=zzzznonexistent', '/companies?services=sea', '/companies?city=Koper', '/companies?type=Carrier', '/submit-company', '/blog/missing-guide'];
fs.mkdirSync('work/rendered-en', {recursive:true});
const pages = [];
for (const [index,path] of paths.entries()) {
  const response = await server.fetch(new Request('http://localhost'+path));
  const html = await response.text();
  if (response.status >= 500) throw Error(path+': '+response.status);
  const file = `work/rendered-en/${index}.html`;
  fs.writeFileSync(file,html);
  pages.push({path,file,status:response.status});
}
fs.writeFileSync('work/english-pages.json',JSON.stringify(pages));
console.log(`Rendered ${pages.length} English pages for complete translation coverage.`);
