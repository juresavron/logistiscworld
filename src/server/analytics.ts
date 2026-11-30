import { createServerFn } from "@tanstack/react-start";
import { analyticsFilterSchema, emptyAnalytics } from "../domain/analytics";
import { requireAdmin } from "./session";

export const getAnalytics = createServerFn({method:"GET"}).validator(analyticsFilterSchema).handler(async ({data}) => {
  const session = await requireAdmin();
  if (session.user.role !== "administrator") throw Error("Administrator access is required for analytics.");
  try {
    const {env} = await import("cloudflare:workers");
    const {readAnalyticsReport} = await import("./analytics-report.server");
    return await readAnalyticsReport(data, statement => env.ANALYTICS_SQL.query(statement));
  } catch {
    console.warn("Administration analytics temporarily unavailable");
    return emptyAnalytics(data,"unavailable");
  }
});
