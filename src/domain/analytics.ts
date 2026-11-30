import { z } from "zod";
import { editionForHost, editions } from "../i18n/editions";

export const analyticsFilterSchema = z.object({
  days: z.union([z.literal(1), z.literal(7), z.literal(30)]).default(7),
  locale: z.enum(["all", "en", "de", "it", "hu", "cs", "sk", "pl"]).default("all"),
});
export type AnalyticsFilters = z.infer<typeof analyticsFilterSchema>;
export const trafficSchema = z.object({
  path: z.string().max(180),
  referrer: z.string().max(255).default(""),
  device: z.enum(["mobile", "tablet", "desktop"]),
  newVisit: z.boolean(),
}).strict();
export const audienceSchema = z.object({
  v: z.literal(2),
  type: z.enum(["page_view", "engagement", "quote_click"]),
  path: z.string().max(180),
  referrer: z.string().max(255).default(""),
  device: z.enum(["mobile", "tablet", "desktop"]),
  visitor: z.string().uuid().or(z.literal("")),
  session: z.string().uuid().or(z.literal("")),
  source: z.enum(["direct", "search", "social", "email", "ai", "referral", "campaign"]),
  medium: z.string().max(80).default(""),
  campaign: z.string().max(80).default(""),
  quality: z.enum(["external", "internal", "test", "automation"]),
  seconds: z.number().int().min(0).max(60).default(0),
  engaged: z.boolean().default(false),
}).strict();
export const exclusionCookie = "freight-analytics-exclude";
export function internalAnalyticsRequest(request: Request) {
  return /(?:^|;\s*)(?:lw-admin-session=[^;]+|freight-analytics-exclude=1)(?:;|$)/.test(request.headers.get("cookie") ?? "");
}
export function campaignLabel(value: string | null | undefined) {
  return value && /^[a-z][a-z0-9_.-]{0,79}$/i.test(value) ? value : "";
}
export function trafficSource(referrer: string, host: string, params: URLSearchParams) {
  const tagged = params.get("utm_source")?.toLowerCase() ?? "";
  const medium = params.get("utm_medium")?.toLowerCase() ?? "";
  if (/email|newsletter/.test(tagged + " " + medium)) return "email" as const;
  if (tagged || ["gclid", "msclkid", "fbclid", "ttclid"].some(key => params.has(key))) return "campaign" as const;
  const source = referrerHost(referrer, host);
  if (source === "Direct / unknown") return "direct" as const;
  if (/(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/.test(source)) return "ai" as const;
  if (/(^|\.)(mail\.google\.com|outlook\.live\.com|outlook\.office\.com|mail\.yahoo\.com|mail\.proton\.me)$/.test(source)) return "email" as const;
  if (/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|ecosia\.org|search\.brave\.com|yandex\.[a-z.]+|kagi\.com|qwant\.com)$/.test(source)) return "search" as const;
  if (/(^|\.)(facebook\.com|instagram\.com|tiktok\.com|linkedin\.com|lnkd\.in|youtube\.com|youtu\.be|x\.com|twitter\.com|t\.co|pinterest\.[a-z.]+|reddit\.com|wa\.me|whatsapp\.com|t\.me)$/.test(source)) return "social" as const;
  return "referral" as const;
}
export function publicAnalyticsPath(path: string) {
  return ["/", "/companies", "/services", "/locations", "/methodology", "/blog", "/compare", "/submit-company", "/locations/koper", "/locations/ljubljana", "/services/customs/koper"].includes(path)
    || /^\/(companies|blog)\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path)
    || /^\/services\/(road|sea|air|customs|warehouse|forwarding|rail)$/.test(path);
}
export function analyticsBot(userAgent: string) {
  return !userAgent || /bot|crawler|spider|headless|lighthouse|curl|wget|python|node|facebookexternalhit|preview|slurp/i.test(userAgent);
}
export function referrerHost(value: string, ownHost: string) {
  if (!value) return "Direct / unknown";
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return "Direct / unknown";
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    // Treat navigation between our language domains as internal.
    if (host === ownHost.replace(/^www\./, "") || editionForHost(host)) return "Direct / unknown";
    return /^[a-z0-9.-]+\.[a-z]{2,}$/.test(host) ? host.slice(0, 160) : "Direct / unknown";
  } catch { return "Direct / unknown"; }
}
export function analyticsWindow(days: number, now = new Date()) {
  const first = new Date(now); first.setUTCHours(0, 0, 0, 0); first.setUTCDate(first.getUTCDate() - days + 1);
  return { start: first.toISOString(), end: now.toISOString() };
}
export type AnalyticsDay = { day: string; views: number; visits: number; visitors: number; clicks: number };
export type AnalyticsRank = { label: string; value: number };
export type AnalyticsReport = {
  state: "ready" | "unavailable";
  filters: AnalyticsFilters;
  start: string; end: string;
  views: number; visits: number; clicks: number;
  visitors: number; engaged: number; activeSeconds: number;
  legacyViews: number; legacyVisits: number; legacyClicks: number;
  daily: AnalyticsDay[];
  editions: { locale: string; views: number; visits: number; visitors: number; clicks: number }[];
  pages: AnalyticsRank[]; referrers: AnalyticsRank[]; devices: AnalyticsRank[]; countries: AnalyticsRank[]; placements: AnalyticsRank[];
  sources: AnalyticsRank[]; campaigns: AnalyticsRank[]; exclusions: AnalyticsRank[];
};
export function emptyAnalytics(filters: AnalyticsFilters, state: AnalyticsReport["state"] = "ready", now = new Date()): AnalyticsReport {
  const window = analyticsWindow(filters.days, now);
  return { state, filters, ...window, views: 0, visits: 0, visitors: 0, clicks: 0, engaged: 0, activeSeconds: 0, legacyViews: 0, legacyVisits: 0, legacyClicks: 0,
    daily: Array.from({length: filters.days}, (_, i) => ({ day: new Date(Date.parse(window.start) + i * 86400000).toISOString().slice(0, 10), views: 0, visits: 0, visitors: 0, clicks: 0 })),
    editions: editions.filter(e => filters.locale === "all" || e.locale === filters.locale).map(e => ({locale: e.locale, views: 0, visits: 0, visitors: 0, clicks: 0})),
    pages: [], referrers: [], devices: [], countries: [], placements: [], sources: [], campaigns: [], exclusions: [] };
}
