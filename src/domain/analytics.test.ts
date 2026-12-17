import { describe, expect, it, vi } from "vitest";
import { analyticsFilterSchema, analyticsWindow, publicAnalyticsPath, referrerHost } from "./analytics";
import { recordPageView } from "../server/traffic.server";
import { editions } from "../i18n/editions";
import { readAnalyticsReport, readMediaSpedVisitRank, readRecentMediaSpedVisit } from "../server/analytics-report.server";

describe("public analytics privacy and validation",()=>{
  const body={path:"/companies/mediasped",referrer:"https://www.google.com/search?q=private-email@example.com",device:"desktop",newVisit:true};
  const request=(value:unknown=body,headers:Record<string,string>={})=>new Request("https://freightforwarderslovenia.eu/_analytics",{method:"POST",headers:{origin:"https://freightforwarderslovenia.eu","user-agent":"Mozilla/5.0 Chrome/140","content-type":"application/json",...headers},body:JSON.stringify(value)});
  it("records only a fixed path, hostname and coarse browser dimensions",async()=>{
    const analytics={writeDataPoint:vi.fn()};
    expect((await recordPageView(request(),analytics,true)).status).toBe(204);
    expect(analytics.writeDataPoint).toHaveBeenCalledWith({indexes:["en"],blobs:["page_view","/companies/mediasped","google.com","freightforwarderslovenia.eu","en","desktop","Unknown"],doubles:[1,1]});
    expect(JSON.stringify(analytics.writeDataPoint.mock.calls)).not.toContain("private-email");
  });
  it("excludes admin pages, query strings, forged paths and oversized payloads",async()=>{
    const analytics={writeDataPoint:vi.fn()};
    for(const path of ["/admin","/admin/analytics","/companies?q=secret","/companies/a%40email.com","//other.example/"]){expect((await recordPageView(request({...body,path}),analytics,true)).status).toBe(400);}
    expect((await recordPageView(request({...body,referrer:"a".repeat(3000)}),analytics,true)).status).toBe(413);
    expect(analytics.writeDataPoint).not.toHaveBeenCalled();
  });
  it("ignores previews, privacy opt-outs and bots, and refuses cross-origin writes",async()=>{
    const analytics={writeDataPoint:vi.fn()};
    for(const headers of ([{dnt:"1"},{"sec-gpc":"1"},{"user-agent":"Googlebot"}] as Record<string,string>[]))await recordPageView(request(body,headers),analytics,true);
    await recordPageView(request(),analytics,false);
    expect((await recordPageView(request(body,{origin:"https://evil.example"}),analytics,true)).status).toBe(403);
    expect(analytics.writeDataPoint).not.toHaveBeenCalled();
  });
  it("normalizes referrers and only allows bounded report filters",()=>{
    expect(referrerHost("https://spedition-slowenien.eu/blog","freightforwarderslovenia.eu")).toBe("Direct / unknown");
    expect(referrerHost("https://user:password@host.example/","freightforwarderslovenia.eu")).toBe("Direct / unknown");
    expect(analyticsFilterSchema.safeParse({days:999,locale:"en' OR 1=1"}).success).toBe(false);
    expect(publicAnalyticsPath("/blog/container-shipping-china-to-koper")).toBe(true);
    expect(publicAnalyticsPath("/services/sea/koper-lcl")).toBe(true);
    expect(publicAnalyticsPath("/services/sea/koper-central-europe")).toBe(true);
    expect(analyticsWindow(7,new Date("2026-11-30T13:00:00Z")).start).toBe("2026-11-24T00:00:00.000Z");
  });
});
describe("private report aggregation and real activity",()=>{
  const now=new Date("2026-11-30T13:00:00Z");
  it("combines language totals, fills missing dates and keeps page views separate from handoffs",async()=>{
    const query=vi.fn(async({query}:{query:string})=>({data:query.includes("SUM(double2)")?[{day:"2026-11-30",locale:"de",views:"12",visits:"4"}]:query.includes("AS clicks")?[{day:"2026-11-30",locale:"de",clicks:"2"}]:[{label:"/companies/mediasped",value:"12"}]}));
    const report=await readAnalyticsReport({days:7,locale:"de"},query,now);
    expect(report.views).toBe(12);expect(report.visits).toBe(4);expect(report.clicks).toBe(2);
    expect(report.daily).toHaveLength(7);expect(report.daily[0].views).toBe(0);
    expect(report.editions).toEqual([{locale:"de",views:12,visits:4,clicks:2}]);
    for(const [statement] of query.mock.calls){expect(statement.query).toContain("timestamp >= $start");expect(statement.query).toContain("blob1 = '");expect(statement.query).toContain("blob4 IN");expect(statement.query).toContain("= $locale");expect(statement.query).not.toContain("_sample_interval");}
  });
  it("does not turn service failures into invented zero totals",async()=>{
    await expect(readAnalyticsReport({days:7,locale:"all"},async()=>{throw Error("unavailable");},now)).rejects.toThrow("unavailable");
  });
  it("shows a rounded recent visit only when an actual event exists within six hours",async()=>{
    expect(await readRecentMediaSpedVisit(async()=>({data:[{viewed_at:"2026-11-30 12:58:39"}]}),now)).toEqual({viewedAt:"2026-11-30T12:58:00.000Z"});
    for(const viewed_at of ["1970-01-01 00:00:00","2026-11-29 12:00:00","2026-12-01 00:00:00",null])expect(await readRecentMediaSpedVisit(async()=>({data:[{viewed_at}]}),now)).toBeNull();
  });
});

describe("Mediašped profile views", () => {
  const now = new Date("2026-12-17T20:00:00Z");
  const mediasped = { label: "/companies/mediasped", value: 3 };
  const competitor = { label: "/companies/acl-international", value: 2 };

  it("uses the current edition and discloses a tie", async () => {
    const query = vi.fn(async () => ({ data: [mediasped, { ...competitor, value: 3 }] }));
    await expect(readMediaSpedVisitRank(editions[0], query, now)).resolves.toBe("joint-first");
    expect(query).toHaveBeenCalledWith({
      query: expect.stringContaining("blob1 = 'page_view'"),
      params: {
        start: "2026-11-18T00:00:00.000Z",
        end: "2026-12-17T20:00:00.000Z",
        locale: "en",
        profile: mediasped.label,
      },
    });
  });

  it("requires a positive lead for the sole most-visited label", async () => {
    await expect(readMediaSpedVisitRank(editions[0], async () => ({ data: [mediasped, competitor] }), now)).resolves.toBe("first");
    for (const data of [[], [competitor], [{ ...mediasped, value: 0 }], [{ ...competitor, value: 4 }, mediasped]]) {
      await expect(readMediaSpedVisitRank(editions[0], async () => ({ data }), now)).resolves.toBeNull();
    }
  });
});
