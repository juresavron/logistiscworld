import { z } from "zod";
import { analyticsFilterSchema, emptyAnalytics, type AnalyticsFilters, type AnalyticsReport } from "../domain/analytics";
import { editions } from "../i18n/editions";

export type QueryAnalytics = (statement: {query: string; params: Record<string, string>}) => Promise<{data: Record<string, unknown>[]} >;
const count = z.coerce.number().finite().nonnegative();
const metrics = z.object({views:count,visits:count,visitors:count,clicks:count,seconds:count});
const dayRow = metrics.extend({day:z.string().regex(/^\d{4}-\d{2}-\d{2}$/)});
const editionRow = metrics.extend({locale:z.string()});
const rankRow = z.object({label:z.string().max(300),value:count});
const table = "events.analyticsEngine.logisticsworld_referrals";
const hosts = [...editions.map(e=>new URL(e.origin).hostname), "logisticsworld.eu"];
const hostSql = `blob4 IN (${hosts.flatMap(h=>[h,`www.${h}`]).map(h=>`'${h}'`).join(",")})`;
const audienceSql = "blob13 = 'external' AND blob1 IN ('page_view_v2','engagement_v2','quote_click_v2') AND blob8 != '' AND blob9 != ''";
const totals = "SUM(double1) AS views, COUNT(DISTINCT blob9) AS visits, COUNT(DISTINCT blob8) AS visitors, SUM(double2) AS clicks, SUM(double3) AS seconds";

export async function readAnalyticsReport(input: AnalyticsFilters, query: QueryAnalytics, now = new Date()): Promise<AnalyticsReport> {
  const filters = analyticsFilterSchema.parse(input), report = emptyAnalytics(filters, "ready", now);
  const params = {start:report.start,end:report.end,locale:filters.locale};
  const where = `timestamp >= $start AND timestamp <= $end AND ${hostSql}${filters.locale === "all" ? "" : " AND blob5 = $locale"}`;
  const run = async (sql:string) => (await query({query:sql,params})).data;
  const ranks = async (column:string,event="page_view_v2",extra="") => z.array(rankRow).parse(await run(`SELECT ${column} AS label, SUM(double1) AS value FROM ${table} WHERE ${where} AND blob13 = 'external' AND blob1 = '${event}' ${extra} GROUP BY label ORDER BY value DESC LIMIT 10`));
  const [summary,daily,editionTotals,engagement,legacy,pages,referrers,devices,countries,sources,campaigns,placements,exclusions] = await Promise.all([
    run(`SELECT ${totals} FROM ${table} WHERE ${where} AND ${audienceSql}`),
    run(`SELECT toDate(timestamp) AS day, ${totals} FROM ${table} WHERE ${where} AND ${audienceSql} GROUP BY day ORDER BY day LIMIT 31`),
    run(`SELECT blob5 AS locale, ${totals} FROM ${table} WHERE ${where} AND ${audienceSql} GROUP BY locale LIMIT 7`),
    run(`SELECT COUNT(DISTINCT blob9) AS engaged FROM ${table} WHERE ${where} AND ${audienceSql} AND double4 = 1`),
    run(`SELECT sumIf(double1,blob1 = 'page_view') AS views, sumIf(double2,blob1 = 'page_view') AS visits, sumIf(double1,blob1 = 'quote_handoff') AS clicks FROM ${table} WHERE ${where} AND blob1 IN ('page_view','quote_handoff')`),
    ranks("blob2"), ranks("blob3"), ranks("blob6"), ranks("blob7"), ranks("blob10"),
    ranks("blob12","page_view_v2","AND blob12 != ''"),
    run(`SELECT blob2 AS label, SUM(double2) AS value FROM ${table} WHERE ${where} AND ${audienceSql} AND blob1 = 'quote_click_v2' GROUP BY label ORDER BY value DESC LIMIT 10`).then(rows=>z.array(rankRow).parse(rows)),
    run(`SELECT blob13 AS label, SUM(double1) AS value FROM ${table} WHERE ${where} AND blob1 = 'excluded_v2' GROUP BY label ORDER BY value DESC LIMIT 10`).then(rows=>z.array(rankRow).parse(rows)),
  ]);
  // Range-wide visitors/sessions are distinct over the entire range, never summed from daily rows.
  const total = metrics.parse(summary[0] ?? {views:0,visits:0,visitors:0,clicks:0,seconds:0});
  Object.assign(report,{views:total.views,visits:total.visits,visitors:total.visitors,clicks:total.clicks,activeSeconds:total.seconds});
  report.engaged=Math.min(report.visits,z.object({engaged:count}).parse(engagement[0]??{engaged:0}).engaged);
  const historical=z.object({views:count,visits:count,clicks:count}).parse(legacy[0]??{views:0,visits:0,clicks:0});
  report.legacyViews=historical.views;report.legacyVisits=historical.visits;report.legacyClicks=historical.clicks;
  for (const row of z.array(dayRow).parse(daily)) {
    const day=report.daily.find(d=>d.day===row.day);
    if(day)Object.assign(day,{views:row.views,visits:row.visits,visitors:row.visitors,clicks:row.clicks});
  }
  for (const row of z.array(editionRow).parse(editionTotals)) {
    const edition=report.editions.find(e=>e.locale===row.locale);
    if(edition)Object.assign(edition,{views:row.views,visits:row.visits,visitors:row.visitors,clicks:row.clicks});
  }
  return {...report,pages,referrers,devices,countries,sources,campaigns,placements,exclusions};
}

export async function readRecentMediaSpedVisit(query: QueryAnalytics, now = new Date()) {
  const result = await query({query:`SELECT timestamp AS viewed_at FROM ${table} WHERE ${hostSql} AND blob1 = 'page_view_v2' AND blob13 = 'external' AND blob2 = '/companies/mediasped' AND timestamp >= $start AND timestamp <= $end ORDER BY timestamp DESC LIMIT 1`,params:{start:new Date(now.getTime()-6*3600000).toISOString(),end:now.toISOString()}});
  const value=result.data[0]?.viewed_at;
  if (typeof value !== "string") return null;
  const timestamp=Date.parse(value.includes("T") ? value : value.replace(" ","T")+"Z");
  if (!Number.isFinite(timestamp) || timestamp>now.getTime() || timestamp<now.getTime()-6*3600000) return null;
  return {viewedAt:new Date(Math.floor(timestamp/60000)*60000).toISOString()};
}
