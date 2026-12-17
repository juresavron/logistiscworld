import { z } from "zod";
import { analyticsFilterSchema, analyticsWindow, emptyAnalytics, type AnalyticsFilters, type AnalyticsReport } from "../domain/analytics";
import { editions, type Edition } from "../i18n/editions";

// This query surface is private and accepts only our fixed statements, never client-supplied SQL.
export type QueryAnalytics = (statement: {query: string; params: Record<string, string>}) => Promise<{data: Record<string, unknown>[]} >;
const count = z.coerce.number().finite().nonnegative();
const trafficRow = z.object({day:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),locale:z.string(),views:count,visits:count});
const clickRow = z.object({day:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),locale:z.string(),clicks:count});
const rankRow = z.object({label:z.string().max(300),value:count});
const table = "events.analyticsEngine.logisticsworld_referrals";
const localeSql = "CASE WHEN blob5 = '' THEN 'en' ELSE blob5 END";
const hosts = [...editions.map(e=>new URL(e.origin).hostname), "logisticsworld.eu"];
const hostSql = `blob4 IN (${hosts.flatMap(h=>[h,`www.${h}`]).map(h=>`'${h}'`).join(",")})`;

export async function readAnalyticsReport(input: AnalyticsFilters, query: QueryAnalytics, now = new Date()): Promise<AnalyticsReport> {
  const filters = analyticsFilterSchema.parse(input), report = emptyAnalytics(filters, "ready", now);
  const params = {start:report.start,end:report.end,locale:filters.locale};
  const where = `timestamp >= $start AND timestamp <= $end AND ${hostSql}${filters.locale === "all" ? "" : ` AND (${localeSql}) = $locale`}`;
  const run = async (sql:string) => (await query({query:sql,params})).data;
  const ranks = async (column:string,event="page_view", extra="") => z.array(rankRow).parse(await run(`SELECT ${column} AS label, SUM(double1) AS value FROM ${table} WHERE ${where} AND blob1 = '${event}' ${extra} GROUP BY label ORDER BY value DESC LIMIT 10`));
  const [traffic,clicks,pages,referrers,devices,countries,placements] = await Promise.all([
    run(`SELECT toDate(timestamp) AS day, ${localeSql} AS locale, SUM(double1) AS views, SUM(double2) AS visits FROM ${table} WHERE ${where} AND blob1 = 'page_view' GROUP BY day, locale ORDER BY day LIMIT 300`),
    run(`SELECT toDate(timestamp) AS day, ${localeSql} AS locale, SUM(double1) AS clicks FROM ${table} WHERE ${where} AND blob1 = 'quote_handoff' GROUP BY day, locale ORDER BY day LIMIT 300`),
    ranks("blob2"), ranks("blob3"), ranks("blob6"), ranks("blob7"), ranks("blob2", "quote_handoff"),
  ]);
  for (const row of z.array(trafficRow).parse(traffic)) {
    const day=report.daily.find(d=>d.day===row.day), edition=report.editions.find(e=>e.locale===row.locale);
    if (!day || !edition) continue;
    report.views += row.views; report.visits += row.visits;
    day.views += row.views; day.visits += row.visits; edition.views += row.views; edition.visits += row.visits;
  }
  for (const row of z.array(clickRow).parse(clicks)) {
    const day=report.daily.find(d=>d.day===row.day), edition=report.editions.find(e=>e.locale===row.locale);
    if (!day || !edition) continue;
    report.clicks += row.clicks; day.clicks += row.clicks; edition.clicks += row.clicks;
  }
  return {...report,pages,referrers,devices,countries,placements};
}

export async function readRecentMediaSpedVisit(query: QueryAnalytics, now = new Date()) {
  const result = await query({query:`SELECT timestamp AS viewed_at FROM ${table} WHERE ${hostSql} AND blob1 = 'page_view' AND blob2 = '/companies/mediasped' AND timestamp >= $start AND timestamp <= $end ORDER BY timestamp DESC LIMIT 1`,params:{start:new Date(now.getTime()-6*3600000).toISOString(),end:now.toISOString()}});
  const value=result.data[0]?.viewed_at;
  if (typeof value !== "string") return null;
  const timestamp=Date.parse(value.includes("T") ? value : value.replace(" ","T")+"Z");
  if (!Number.isFinite(timestamp) || timestamp>now.getTime() || timestamp<now.getTime()-6*3600000) return null;
  // Expose only a rounded activity time, with no visitor information.
  return {viewedAt:new Date(Math.floor(timestamp/60000)*60000).toISOString()};
}

export async function readMediaSpedVisitRank(edition: Edition, query: QueryAnalytics, now = new Date()) {
  const profile = "/companies/mediasped";
  const { data } = await query({
    query: `SELECT blob2 AS label, SUM(double1) AS value FROM ${table}
      WHERE ${hostSql} AND (${localeSql}) = $locale AND blob1 = 'page_view'
        AND blob2 LIKE '/companies/%' AND timestamp >= $start AND timestamp <= $end
      GROUP BY blob2 ORDER BY value DESC, CASE WHEN blob2 = $profile THEN 0 ELSE 1 END LIMIT 2`,
    params: { ...analyticsWindow(30, now), locale: edition.locale, profile },
  });
  const [first, second] = z.array(rankRow).parse(data);
  if (!first || first.label !== profile || first.value <= 0) return null;
  return first.value === second?.value ? "joint-first" : "first";
}
