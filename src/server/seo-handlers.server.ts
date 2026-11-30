import { editionForHost, editions } from "../i18n/editions";
import { z } from "zod";
import { databaseConfig, databaseRequest, runtimeValue } from "./database";
import { blogImage } from "../data/blog-images";
import { blogPosts } from "../data/blog";
import { locations } from "../data/locations";
import { serviceIds } from "../domain/company";
import { officeMatchesCity } from "../domain/search";
import { xmlEscape } from "../domain/seo";

export async function indexingEnabled(request: Request) {
  const url = new URL(request.url);
  const edition = editionForHost(url.hostname);
  return Boolean(edition && url.origin === edition.origin) && await runtimeValue("PUBLIC_INDEXING_ENABLED") === "true" && Boolean(await databaseConfig());
}

const sitemapRow = z.object({ slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), published_at: z.string().datetime({ offset: true }), services: z.array(z.enum(serviceIds)), offices: z.array(z.object({ city: z.string(), country: z.string() })) });
export async function sitemapResponse(request: Request, format: "xml" | "text" = "xml") {
  const edition = editionForHost(new URL(request.url).hostname) ?? editions[0];
  const origin = edition.origin;
  const headers = { "Content-Type": format === "text" ? "text/plain; charset=utf-8" : "application/xml; charset=utf-8", "Cache-Control": "public, max-age=300", "X-Robots-Tag": "noindex", "X-Content-Type-Options": "nosniff", "Content-Language": edition.locale };
  const respond = (response: Response) => request.method === "HEAD" ? new Response(null, { status: response.status, headers: response.headers }) : response;
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { ...headers, "Cache-Control": "no-store", Allow: "GET, HEAD" } });
  if (!await indexingEnabled(request)) return respond(new Response("Sitemap unavailable on previews.", { status: 404, headers: { ...headers, "Cache-Control": "no-store" } }));
  // Keep the last successful document for an hour. Refresh after five minutes;
  // transient database failures can then use that document at a warm edge.
  const key = new Request(`${origin}/sitemap.${format === "text" ? "txt" : "xml"}`);
  let cache: Cache | undefined;
  let cached: Response | undefined;
  try { cache = await caches.open("freight-sitemaps-v1"); cached = await cache.match(key); } catch { /* Cache is an optimization, not an availability dependency. */ }
  const generatedAt = Number(cached?.headers.get("X-Sitemap-Generated-At"));
  if (cached && Date.now() - generatedAt < 300000) return respond(new Response(cached.body, { headers: { ...headers, "X-Sitemap-Cache": "hit" } }));
  try {
    const config = (await databaseConfig())!;
    const records: z.infer<typeof sitemapRow>[] = [];
    for (let offset = 0; offset < 50000; offset += 1000) {
      const rows = z.array(sitemapRow).parse(await databaseRequest(config, `/rest/v1/company_publications?select=slug,published_at,services:payload->services,offices:payload->offices&order=slug.asc&limit=1000&offset=${offset}`));
      records.push(...rows);
      if (rows.length < 1000) break;
      if (offset === 49000) throw Error("Split the sitemap before reaching 50,000 companies.");
    }
    const urls: { path: string; modified?: string }[] = ["/", "/companies", "/services", "/locations", "/blog", "/methodology"].map(path => ({ path }));
    for (const service of serviceIds) if (records.some(company => company.services.includes(service))) urls.push({ path: `/services/${service}` });
    for (const location of locations) if (records.some(company => company.offices.some(office => officeMatchesCity(office, location.name)))) urls.push({ path: `/locations/${location.slug}` });
    if (records.some(company => company.services.includes("customs") && company.offices.some(office => office.country === "SI" && office.city.toLowerCase() === "koper"))) urls.push({ path: "/services/customs/koper" });
    for (const company of records) urls.push({ path: `/companies/${company.slug}`, modified: company.published_at });
    for (const post of blogPosts) urls.push({ path: `/blog/${post.slug}`, modified: `${post.publishedAt}T00:00:00+01:00` });
    // Language alternatives remain in every page's HTML head. Keeping XHTML
    // elements out of the sitemap lets browsers display the native XML tree.
    const body = format === "text" ? urls.map(entry => origin + entry.path).join("\n") + "\n" : '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + urls.map(entry => {
      const post = blogPosts.find(post => entry.path === `/blog/${post.slug}`);
      const [changefreq, priority] = entry.path === "/" ? ["daily", "1.0"]
        : post ? ["monthly", "0.6"]
        : entry.path === "/blog" ? ["weekly", "0.7"]
        : entry.path === "/methodology" ? ["yearly", "0.3"]
        : entry.path.startsWith("/companies/") ? ["monthly", "0.7"]
        : ["weekly", "0.8"];
      return [
        "  <url>",
        `    <loc>${xmlEscape(origin + entry.path)}</loc>`,
        ...(entry.modified ? [`    <lastmod>${xmlEscape(entry.modified)}</lastmod>`] : []),
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        ...(post ? [
          "    <image:image>",
          `      <image:loc>${xmlEscape(new URL(blogImage(post).src, origin).href)}</image:loc>`,
          "    </image:image>",
        ] : []),
        "  </url>",
      ].join("\n");
    }).join("\n") + '\n</urlset>\n';
    if (cache) await cache.put(key, new Response(body, { headers: { ...headers, "Cache-Control": "public, max-age=3600", "X-Sitemap-Generated-At": String(Date.now()) } })).catch(() => undefined);
    return respond(new Response(body, { headers: { ...headers, "X-Sitemap-Cache": "miss" } }));
  } catch {
    if (cached && Date.now() - generatedAt < 3600000) return respond(new Response(cached.body, { headers: { ...headers, "Cache-Control": "public, max-age=60", "X-Sitemap-Cache": "stale" } }));
    return respond(new Response("Sitemap temporarily unavailable.", { status: 503, headers: { ...headers, "Cache-Control": "no-store", "Retry-After": "60" } }));
  }
}
export async function robotsResponse(request: Request) {
  const enabled = await indexingEnabled(request);
  const origin = (editionForHost(new URL(request.url).hostname) ?? editions[0]).origin;
  const body = enabled ? `User-agent: *\nAllow: /\nDisallow: /_serverFn/\nSitemap: ${origin}/sitemap.xml\nSitemap: ${origin}/sitemap.txt\n` : "User-agent: *\nDisallow: /\n";
  return new Response(request.method === "HEAD" ? null : body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
