import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";
import { recordPageView } from "./server/traffic.server";
import { readRecentMediaSpedVisit } from "./server/analytics-report.server";
import { editionForHost } from "./i18n/editions";
import { exclusionCookie } from "./domain/analytics";
const handler = createStartHandler(defaultStreamHandler);
export default {
  async fetch(request: Request, ...args: Parameters<typeof handler> extends [unknown, ...infer Rest] ? Rest : never) {
    const url = new URL(request.url);
    const edition = editionForHost(url.hostname);
    if (url.pathname === "/_analytics") {
      try { const {env}=await import("cloudflare:workers"); return recordPageView(request,env.REFERRALS,env.PUBLIC_INDEXING_ENABLED === "true"); }
      catch { return recordPageView(request); }
    }
    if (url.pathname === "/_activity") {
      const headers={"Cache-Control":"public, max-age=60", "X-Robots-Tag":"noindex, nofollow"};
      if(request.method !== "GET" || !edition)return new Response(null,{status:404,headers});
      try {
        const {env}=await import("cloudflare:workers");
        if(env.PUBLIC_INDEXING_ENABLED !== "true")return Response.json(null,{headers});
        const key=new Request("https://freightforwarderslovenia.eu/_activity?v=2");
        const cache=await caches.open("freight-public-activity");
        const cached=await cache.match(key); if(cached)return cached;
        const activity=await readRecentMediaSpedVisit(statement=>env.ANALYTICS_SQL.query(statement));
        const response=Response.json(activity,{headers});
        await cache.put(key,response.clone()); return response;
      } catch {return Response.json(null,{status:503,headers:{...headers,"Cache-Control":"no-store"}});}
    }
    // Preserve the old site's public URLs when moving to the English edition.
    // Administration and server functions retain their existing session origin.
    if (edition && url.origin !== edition.origin && !/^\/(admin|_serverFn)(\/|$)/.test(url.pathname)) {
      return Response.redirect(edition.origin + url.pathname + url.search, 301);
    }
    const response = await handler(request, ...args);
    if (/^\/admin(?:\/|$)/.test(url.pathname)) {
      response.headers.append("Set-Cookie",`${exclusionCookie}=1; Path=/; Max-Age=31536000; SameSite=Lax${url.protocol === "https:" ? "; Secure" : ""}`);
    }
    if (edition) response.headers.set("Content-Language", edition.locale);
    return response;
  },
};
