import { useState } from "react";
import { Activity, ArrowUpRight, BarChart3, Eye, MousePointer2, RefreshCw, Users } from "lucide-react";
import { editions } from "../i18n/editions";
import type { AnalyticsFilters, AnalyticsReport, AnalyticsRank } from "../domain/analytics";

const number=(value:number)=>Math.round(value).toLocaleString("en-GB");
function countryLabel(code:string) {try{return code==="Unknown"?code:new Intl.DisplayNames(["en"],{type:"region"}).of(code)??code;}catch{return code;}}
function Ranking({title,subtitle,rows,kind}:{title:string;subtitle:string;rows:AnalyticsRank[];kind?:"country"}) {
  const max=Math.max(1,...rows.map(r=>r.value));
  return <section className="analytics-panel"><div className="analytics-panel-heading"><h2>{title}</h2><p>{subtitle}</p></div>
    {rows.length?<ol className="analytics-ranking">{rows.map(row=><li key={row.label}><div className="analytics-rank-label"><span title={row.label}>{kind==="country"?countryLabel(row.label):row.label}</span><strong>{number(row.value)}</strong></div><div className="analytics-rank-track"><span style={{width:`${row.value/max*100}%`}}/></div></li>)}</ol>:<p className="analytics-empty">No recorded activity in this period.</p>}
  </section>;
}
export function AdminAnalytics({report,onChange,onRefresh,busy}:{report:AnalyticsReport;onChange:(filters:AnalyticsFilters)=>void;onRefresh:()=>void;busy:boolean}) {
  const [metric,setMetric]=useState<"views"|"visits"|"clicks">("views");
  const maximum=Math.max(1,...report.daily.map(d=>d[metric]));
  const selected=editions.find(e=>e.locale===report.filters.locale);
  return <>
    <div className="admin-page-heading"><div><span className="analytics-kicker"><Activity size={14}/> Audience & activity</span><h1>Analytics</h1><p>{selected?new URL(selected.origin).hostname:"Your seven language editions, in one view."}</p></div><div className="analytics-controls">
      <label><span className="sr-only">Analytics date range</span><select aria-label="Analytics date range" value={report.filters.days} disabled={busy} onChange={e=>onChange({...report.filters,days:Number(e.target.value) as 7|30})}><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option></select></label>
      <button className="button outline" onClick={onRefresh} disabled={busy}><RefreshCw size={15} className={busy?"analytics-refreshing":""}/>{busy?"Refreshing…":"Refresh"}</button>
    </div></div>
    {report.state==="unavailable"?<section className="analytics-panel analytics-unavailable" role="status"><BarChart3 size={28}/><h2>Analytics is temporarily unavailable</h2><p>Your data could not be loaded. Refresh to try again.</p></section>:<>
      <div className="analytics-metrics">{[
        {label:"Page views",value:report.views,caption:"Public pages viewed in a browser",icon:Eye},
        {label:"Visits",value:report.visits,caption:"Browser-tab visits · 30-minute inactivity window",icon:Users},
        {label:"Mediašped handoffs",value:report.clicks,caption:"Outbound quote clicks, not confirmed enquiries",icon:MousePointer2},
      ].map(({label,value,caption,icon:Icon})=><div className="analytics-metric" key={label}><div><span>{label}</span><Icon size={18}/></div><strong>{number(value)}</strong><small>{caption}</small></div>)}</div>
      <section className="analytics-panel analytics-trend"><div className="analytics-panel-heading analytics-trend-heading"><div><h2>Activity over time</h2><p>Daily totals · UTC · today is still in progress</p></div><div className="analytics-metric-tabs" role="group" aria-label="Chart metric">{(["views","visits","clicks"] as const).map(key=><button key={key} aria-pressed={metric===key} onClick={()=>setMetric(key)}>{key==="views"?"Page views":key==="visits"?"Visits":"Handoffs"}</button>)}</div></div>
        <div className="analytics-chart" role="img" aria-label={`Daily ${metric}, ${number(report.daily.reduce((n,d)=>n+d[metric],0))} total. Daily values are available in the table below.`}>
          <div className="analytics-axis"><span>{number(maximum)}</span><span>{number(maximum/2)}</span><span>0</span></div><div className="analytics-bars">{report.daily.map(day=><div className="analytics-bar-slot" key={day.day} title={`${day.day}: ${number(day[metric])} ${metric}`}><span style={{height:`${day[metric]/maximum*100}%`}}/></div>)}</div>
        </div><div className="analytics-chart-dates"><span>{report.daily[0]?.day}</span><span>{report.daily.at(-1)?.day}</span></div>
        <details className="analytics-data-table"><summary>View daily figures</summary><div className="table-scroll"><table><thead><tr><th>Date (UTC)</th><th>Page views</th><th>Visits</th><th>Handoffs</th></tr></thead><tbody>{report.daily.map(day=><tr key={day.day}><td>{day.day}</td><td>{number(day.views)}</td><td>{number(day.visits)}</td><td>{number(day.clicks)}</td></tr>)}</tbody></table></div></details>
      </section>
      <section className="analytics-panel"><div className="analytics-panel-heading"><h2>Language editions</h2><p>Compare the audience and outbound quote activity for each market.</p></div><div className="table-scroll"><table className="analytics-edition-table"><thead><tr><th>Edition</th><th>Page views</th><th>Visits</th><th>Handoffs</th></tr></thead><tbody>{report.editions.map(row=>{const edition=editions.find(e=>e.locale===row.locale)!;return <tr key={row.locale}><td><a href={edition.origin} target="_blank" rel="noopener noreferrer"><strong>{edition.language}</strong><span>{new URL(edition.origin).hostname} <ArrowUpRight size={12}/></span></a></td><td>{number(row.views)}</td><td>{number(row.visits)}</td><td>{number(row.clicks)}</td></tr>;})}</tbody></table></div></section>
      <div className="analytics-grid"><Ranking title="Top pages" subtitle="Public page views · query strings excluded" rows={report.pages}/><Ranking title="Referrers" subtitle="Referring websites · internal links excluded" rows={report.referrers}/><Ranking title="Countries" subtitle="Coarse location supplied at the edge" rows={report.countries} kind="country"/><Ranking title="Devices" subtitle="Based on the browser device type" rows={report.devices}/></div>
      <Ranking title="Mediašped referral placements" subtitle="Where visitors opened the quote page" rows={report.placements}/>
      <div className="analytics-footnote"><strong>About these numbers</strong><p>Traffic collection starts with this release. Visits are browser-tab sessions, not unique people. No analytics cookies, IP addresses or visitor identifiers are stored. Known bots, private pages and privacy opt-outs are excluded from new traffic tracking. Older handoffs can include automated checks. Figures may be estimated by the analytics service and can take a few minutes to appear.</p><span>Updated {new Intl.DateTimeFormat("en-GB",{dateStyle:"medium",timeStyle:"short",timeZone:"UTC"}).format(new Date(report.end))} UTC</span></div>
    </>}
  </>;
}
