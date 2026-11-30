import { analyticsBot, audienceSchema, campaignLabel, internalAnalyticsRequest, publicAnalyticsPath, referrerHost, trafficSchema } from "../domain/analytics";
import { editionForHost } from "../i18n/editions";
import type { ReferralAnalytics } from "../domain/referrals";

/** Only fixed public paths and coarse dimensions are recorded; never queries, IPs, emails or visitor IDs. */
export async function recordPageView(request: Request, analytics?: ReferralAnalytics, enabled = false) {
  const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
  const done = (status = 204) => new Response(null, {status, headers});
  if (request.method !== "POST") return done(405);
  const url = new URL(request.url), edition = editionForHost(url.hostname);
  if (!enabled || !edition || !analytics) return done();
  if (request.headers.get("origin") !== url.origin || (request.headers.has("sec-fetch-site") && request.headers.get("sec-fetch-site") !== "same-origin")) return done(403);
  if (request.headers.get("dnt") === "1" || request.headers.get("sec-gpc") === "1") return done();
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return done(415);
  if (Number(request.headers.get("content-length") ?? 0) > 2048) return done(413);
  if (!request.body) return done(400);
  const reader = request.body.getReader(); let bytes = 0, text = ""; const decoder = new TextDecoder();
  try {
    while (true) {
      const {done: ended, value} = await reader.read(); if (ended) break;
      bytes += value.byteLength;
      if (bytes > 2048) { await reader.cancel(); return done(413); }
      text += decoder.decode(value, {stream:true});
    }
    text += decoder.decode();
    const value: unknown = JSON.parse(text);
    const audience = audienceSchema.safeParse(value);
    const country = typeof request.cf?.country === "string" && /^[A-Z]{2}$/.test(request.cf.country) ? request.cf.country : "Unknown";
    if (audience.success) {
      const event = audience.data;
      if (!publicAnalyticsPath(event.path)) return done(400);
      const signals = request.cf?.botManagement as { verifiedBot?: boolean; score?: number } | undefined;
      const bot = analyticsBot(request.headers.get("user-agent") ?? "") || signals?.verifiedBot === true || (typeof signals?.score === "number" && signals.score < 30);
      const quality = internalAnalyticsRequest(request) ? "internal" : bot ? "automation" : event.quality;
      if (quality !== "external") {
        if (event.type === "page_view") analytics.writeDataPoint({ indexes:[edition.locale], blobs:["excluded_v2",event.path,"",new URL(edition.origin).hostname,edition.locale,"","","","","","","",quality], doubles:[1] });
        return done();
      }
      if (!event.visitor || !event.session) return done(400);
      analytics.writeDataPoint({ indexes:[edition.locale], blobs:[`${event.type}_v2`,event.path,referrerHost(event.referrer,url.hostname),new URL(edition.origin).hostname,edition.locale,event.device,country,event.visitor,event.session,event.source,campaignLabel(event.medium),campaignLabel(event.campaign),"external"], doubles:[event.type === "page_view" ? 1 : 0,event.type === "quote_click" ? 1 : 0,event.seconds,event.engaged ? 1 : 0] });
      return done();
    }
    // Older open tabs can still submit v1 events; keep them historical.
    if (internalAnalyticsRequest(request) || analyticsBot(request.headers.get("user-agent") ?? "")) return done();
    const parsed = trafficSchema.safeParse(value);
    if (!parsed.success || !publicAnalyticsPath(parsed.data.path)) return done(400);
    const event = parsed.data;
    analytics.writeDataPoint({indexes:[edition.locale], blobs:["page_view", event.path, referrerHost(event.referrer, url.hostname), new URL(edition.origin).hostname, edition.locale, event.device, country], doubles:[1, event.newVisit ? 1 : 0]});
    return done();
  } catch { return done(400); }
  finally { reader.releaseLock(); }
}
