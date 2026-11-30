import { analyticsBot, publicAnalyticsPath, referrerHost, trafficSchema } from "../domain/analytics";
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
  if (request.headers.get("dnt") === "1" || request.headers.get("sec-gpc") === "1" || analyticsBot(request.headers.get("user-agent") ?? "")) return done();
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
    const parsed = trafficSchema.safeParse(JSON.parse(text));
    if (!parsed.success || !publicAnalyticsPath(parsed.data.path)) return done(400);
    const event = parsed.data;
    const country = typeof request.cf?.country === "string" && /^[A-Z]{2}$/.test(request.cf.country) ? request.cf.country : "Unknown";
    analytics.writeDataPoint({indexes:[edition.locale], blobs:["page_view", event.path, referrerHost(event.referrer, url.hostname), new URL(edition.origin).hostname, edition.locale, event.device, country], doubles:[1, event.newVisit ? 1 : 0]});
    return done();
  } catch { return done(400); }
  finally { reader.releaseLock(); }
}
