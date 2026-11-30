import { describe, expect, it, vi } from "vitest";
import { analyticsFilterSchema, analyticsWindow, campaignLabel, publicAnalyticsPath, referrerHost, trafficSource } from "./analytics";
import { recordPageView } from "../server/traffic.server";
import { readAnalyticsReport, readRecentMediaSpedVisit } from "../server/analytics-report.server";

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
    expect(analyticsWindow(7,new Date("2026-11-30T13:00:00Z")).start).toBe("2026-11-24T00:00:00.000Z");
  });
  it("separates external browsers from admin, tests and detected bots without retaining excluded IDs",async()=>{
    const analytics={writeDataPoint:vi.fn()};
    const event={v:2,type:"page_view",path:"/companies/mediasped",device:"desktop",visitor:"b5de945e-43f6-4d99-8808-09dd60421b24",session:"c5de945e-43f6-4d99-8808-09dd60421b24",source:"search",referrer:"https://google.com/search?q=secret",quality:"external",seconds:0,engaged:false};
    expect((await recordPageView(request(event),analytics,true)).status).toBe(204);
    const point=analytics.writeDataPoint.mock.calls[0][0];
    expect(point.blobs).toEqual(["page_view_v2",event.path,"google.com","freightforwarderslovenia.eu","en","desktop","Unknown",event.visitor,event.session,"search","","","external"]);
    expect(point.doubles).toEqual([1,0,0,0]);
    for(const [quality,headers] of [["internal",{cookie:"lw-admin-session=token"}],["internal",{cookie:"freight-analytics-exclude=1"}],["automation",{"user-agent":"Googlebot"}],["test",{}]] as const){
      analytics.writeDataPoint.mockClear();
      await recordPageView(request({...event,quality:quality==="test"?"test":"external"},{...headers}),analytics,true);
      const saved=analytics.writeDataPoint.mock.calls[0][0];
      expect(saved.blobs[0]).toBe("excluded_v2");expect(saved.blobs[12]).toBe(quality);
      expect(JSON.stringify(saved)).not.toContain(event.visitor);expect(JSON.stringify(saved)).not.toContain(event.session);
    }
  });
  it("rejects missing external identifiers and respects privacy before collecting anything",async()=>{
    const analytics={writeDataPoint:vi.fn()};
    const event={v:2,type:"page_view",path:"/",device:"desktop",visitor:"",session:"",source:"direct",quality:"external"};
    expect((await recordPageView(request(event),analytics,true)).status).toBe(400);
    expect((await recordPageView(request(event,{dnt:"1"}),analytics,true)).status).toBe(204);
    expect(analytics.writeDataPoint).not.toHaveBeenCalled();
  });
  it("attributes search, social, AI, email and campaigns without storing query values",()=>{
    const host="freightforwarderslovenia.eu";
    for(const [referrer,source] of [["https://www.google.com/search?q=secret","search"],["https://chatgpt.com/","ai"],["https://mail.google.com/","email"],["https://linkedin.com/feed","social"],["https://spedition-slowenien.eu/","direct"]])expect(trafficSource(referrer,host,new URLSearchParams())).toBe(source);
    expect(trafficSource("",host,new URLSearchParams("utm_source=linkedin&utm_campaign=launch"))).toBe("campaign");
    expect(campaignLabel("launch-2026")).toBe("launch-2026");expect(campaignLabel("user@example.com")).toBe("");
    expect(analyticsFilterSchema.parse({days:1}).days).toBe(1);
  });
});
describe("private report aggregation and real activity",()=>{
  const now=new Date("2026-11-30T13:00:00Z");
  it("combines language totals, fills missing dates and keeps page views separate from handoffs",async()=>{
    const totals={views:"12",visits:"5",visitors:"4",clicks:"2",seconds:"60"};
    const query=vi.fn(async({query}:{query:string})=>({data:
      query.includes("AS engaged")?[{engaged:"2"}]:query.includes("sumIf")?[{views:"85",visits:"40",clicks:"515"}]:
      query.includes("GROUP BY day")?[{day:"2026-11-29",...totals},{day:"2026-11-30",...totals}]:
      query.includes("GROUP BY locale")?[{locale:"de",...totals}]:query.includes("AS visitors")?[totals]:[{label:"/companies/mediasped",value:"12"}]}));
    const report=await readAnalyticsReport({days:7,locale:"de"},query,now);
    expect(report.views).toBe(12);expect(report.visits).toBe(5);expect(report.visitors).toBe(4);expect(report.clicks).toBe(2);expect(report.engaged).toBe(2);expect(report.activeSeconds).toBe(60);expect(report.legacyViews).toBe(85);
    expect(report.daily).toHaveLength(7);expect(report.daily[0].views).toBe(0);
    expect(report.editions).toEqual([{locale:"de",views:12,visits:5,visitors:4,clicks:2}]);
    expect(report.daily.reduce((n,d)=>n+d.visitors,0)).toBe(8); // One browser on two days is counted once in the range total.
    for(const [statement] of query.mock.calls){expect(statement.query).toContain("timestamp >= $start");expect(statement.query).toContain("blob4 IN");expect(statement.query).toContain("= $locale");expect(statement.query).not.toContain("_sample_interval");}
  });
  it("does not turn service failures into invented zero totals",async()=>{
    await expect(readAnalyticsReport({days:7,locale:"all"},async()=>{throw Error("unavailable");},now)).rejects.toThrow("unavailable");
  });
  it("shows a rounded recent visit only when an actual event exists within six hours",async()=>{
    expect(await readRecentMediaSpedVisit(async()=>({data:[{viewed_at:"2026-11-30 12:58:39"}]}),now)).toEqual({viewedAt:"2026-11-30T12:58:00.000Z"});
    for(const viewed_at of ["1970-01-01 00:00:00","2026-11-29 12:00:00","2026-12-01 00:00:00",null])expect(await readRecentMediaSpedVisit(async()=>({data:[{viewed_at}]}),now)).toBeNull();
  });
});
