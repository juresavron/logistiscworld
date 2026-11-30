import { audienceSchema, campaignLabel, exclusionCookie, referrerHost, trafficSource } from "./analytics";
import type { z } from "zod";

type Session = { id: string; last: number; pages: number; seconds: number; source: z.infer<typeof audienceSchema>["source"]; referrer: string; medium: string; campaign: string };
type Visitor = { id: string; expires: number };
const visitorKey = "freight:visitor:v2", sessionKey = "freight:session:v2";
const timeout = 30 * 60_000;
let memoryVisitor: Visitor | null = null, memorySession: Session | null = null;
const uuid = () => crypto.randomUUID();
function read<T>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback; } catch { return fallback; } }
function write(key: string, value: unknown) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* In-memory fallback is scoped to this page. */ } }
export function excludeThisBrowser(excluded: boolean) {
  document.cookie = `${exclusionCookie}=${excluded ? "1" : "0"}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  try { if (excluded) localStorage.setItem("freight:internal", "1"); else localStorage.removeItem("freight:internal"); } catch { /* Cookie also preserves the exclusion. */ }
}
export function browserExcluded() {
  try { return localStorage.getItem("freight:internal") === "1" || document.cookie.split(/;\s*/).includes(`${exclusionCookie}=1`); }
  catch { return document.cookie.split(/;\s*/).includes(`${exclusionCookie}=1`); }
}
export function browserQuality(): z.infer<typeof audienceSchema>["quality"] {
  if (browserExcluded()) return "internal";
  if (navigator.webdriver) return "automation";
  const params = new URLSearchParams(location.search);
  if (params.has("analytics_test") || params.get("preview") === "true" || /^(qa|test|preview)$/i.test(params.get("utm_medium") ?? "")) return "test";
  return "external";
}
export function audienceEvent(type: z.infer<typeof audienceSchema>["type"], path: string, seconds = 0, now = Date.now()) {
  const quality = browserQuality();
  const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(navigator.userAgent) ? "tablet" : /Mobile|iPhone|iPod/i.test(navigator.userAgent) ? "mobile" : "desktop";
  if (quality !== "external") return { v: 2 as const, type, path, device, quality, visitor: "", session: "", source: "direct" as const, referrer: "", medium: "", campaign: "", seconds: 0, engaged: false };
  let visitor = read<Visitor | null>(visitorKey, memoryVisitor);
  if (!visitor || !audienceSchema.shape.visitor.safeParse(visitor.id).success || visitor.expires <= now) visitor = { id: uuid(), expires: now + 90 * 86400_000 };
  memoryVisitor = visitor; write(visitorKey, visitor);
  let session = read<Session | null>(sessionKey, memorySession);
  if (!session || !audienceSchema.shape.session.safeParse(session.id).success || now - session.last > timeout || session.last > now) {
    const params = new URLSearchParams(location.search);
    session = { id: uuid(), last: now, pages: 0, seconds: 0, source: trafficSource(document.referrer, location.hostname, params), referrer: referrerHost(document.referrer, location.hostname), medium: campaignLabel(params.get("utm_medium")), campaign: campaignLabel(params.get("utm_campaign")) };
  }
  if (type === "page_view") session.pages++;
  session.seconds += seconds; session.last = now;
  memorySession = session; write(sessionKey, session);
  return { v: 2 as const, type, path, device, quality, visitor: visitor.id, session: session.id, source: session.source, referrer: session.referrer, medium: session.medium, campaign: session.campaign, seconds, engaged: session.pages >= 2 || session.seconds >= 10 || type === "quote_click" };
}
export function sendAudience(type: z.infer<typeof audienceSchema>["type"], path: string, seconds = 0) {
  try {
    const event = audienceEvent(type, path, seconds);
    // Do not repeatedly report excluded browsing as engagement.
    if (event.quality !== "external" && type !== "page_view") return;
    const body = JSON.stringify(event);
    if (navigator.sendBeacon?.("/_analytics", new Blob([body], { type: "application/json" }))) return;
    void fetch("/_analytics", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => undefined);
  } catch { /* Analytics must never interrupt browsing. */ }
}
