import { koperComparisonPaths } from "../data/koper-comparisons";
import { z } from "zod";
import { editionForHost, editions } from "../i18n/editions";

export const analyticsFilterSchema = z.object({
  days: z.union([z.literal(7), z.literal(30)]).default(7),
  locale: z.enum(["all", "en", "de", "it", "hu", "cs", "sk", "pl"]).default("all"),
});
export type AnalyticsFilters = z.infer<typeof analyticsFilterSchema>;
export const trafficSchema = z.object({
  path: z.string().max(180),
  referrer: z.string().max(255).default(""),
  device: z.enum(["mobile", "tablet", "desktop"]),
  newVisit: z.boolean(),
}).strict();
export function publicAnalyticsPath(path: string) {
  return ["/", "/companies", "/services", "/locations", "/methodology", "/blog", "/compare", "/submit-company", "/locations/koper", "/locations/ljubljana", "/services/customs/koper", ...koperComparisonPaths].includes(path)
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
export type AnalyticsDay = { day: string; views: number; visits: number; clicks: number };
export type AnalyticsRank = { label: string; value: number };
export type AnalyticsReport = {
  state: "ready" | "unavailable";
  filters: AnalyticsFilters;
  start: string; end: string;
  views: number; visits: number; clicks: number;
  daily: AnalyticsDay[];
  editions: { locale: string; views: number; visits: number; clicks: number }[];
  pages: AnalyticsRank[]; referrers: AnalyticsRank[]; devices: AnalyticsRank[]; countries: AnalyticsRank[]; placements: AnalyticsRank[];
};
export function emptyAnalytics(filters: AnalyticsFilters, state: AnalyticsReport["state"] = "ready", now = new Date()): AnalyticsReport {
  const window = analyticsWindow(filters.days, now);
  return { state, filters, ...window, views: 0, visits: 0, clicks: 0,
    daily: Array.from({length: filters.days}, (_, i) => ({ day: new Date(Date.parse(window.start) + i * 86400000).toISOString().slice(0, 10), views: 0, visits: 0, clicks: 0 })),
    editions: editions.filter(e => filters.locale === "all" || e.locale === filters.locale).map(e => ({locale: e.locale, views: 0, visits: 0, clicks: 0})),
    pages: [], referrers: [], devices: [], countries: [], placements: [] };
}
