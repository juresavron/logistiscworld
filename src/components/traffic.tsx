import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";
import { analyticsBot, publicAnalyticsPath, referrerHost } from "../domain/analytics";
import { useContext } from "react";
import { EditionContext } from "../i18n/context";
import { CompanyLogo } from "./company-logo";
import type { Company } from "../domain/company";

const popupCopy = {
  en: ["Recent activity", "Someone viewed Mediašped", "Just now", "In the last hour", "A few hours ago", "View company", "Close notification", "Directory operator’s company"],
  de: ["Letzte Aktivität", "Jemand hat Mediašped besucht", "Gerade eben", "In der letzten Stunde", "Vor einigen Stunden", "Unternehmen ansehen", "Mitteilung schließen", "Unternehmen des Verzeichnisbetreibers"],
  it: ["Attività recente", "Qualcuno ha visitato Mediašped", "Poco fa", "Nell’ultima ora", "Qualche ora fa", "Vedi azienda", "Chiudi notifica", "Azienda del gestore della directory"],
  hu: ["Legutóbbi aktivitás", "Valaki megnézte a Mediašped profilját", "Épp most", "Az elmúlt órában", "Néhány órája", "Cég megtekintése", "Értesítés bezárása", "A címtár üzemeltetőjének cége"],
  cs: ["Nedávná aktivita", "Někdo si prohlédl Mediašped", "Právě teď", "V poslední hodině", "Před několika hodinami", "Zobrazit firmu", "Zavřít oznámení", "Společnost provozovatele katalogu"],
  sk: ["Nedávna aktivita", "Niekto si pozrel Mediašped", "Práve teraz", "V poslednej hodine", "Pred niekoľkými hodinami", "Zobraziť firmu", "Zavrieť oznámenie", "Spoločnosť prevádzkovateľa katalógu"],
  pl: ["Ostatnia aktywność", "Ktoś odwiedził profil Mediašped", "Przed chwilą", "W ciągu ostatniej godziny", "Kilka godzin temu", "Zobacz firmę", "Zamknij powiadomienie", "Firma operatora katalogu"],
} as const;
function storageGet(key:string) { try {return sessionStorage.getItem(key);} catch {return null;} }
function storageSet(key:string,value:string) {try {sessionStorage.setItem(key,value);}catch {/* Storage is optional. */}}
function muted() {try {return Number(localStorage.getItem("freight:activity-muted"))>Date.now();}catch{return false;}}
function mute() {try {localStorage.setItem("freight:activity-muted",String(Date.now()+86400000));}catch{/* Still close for this page. */}}
function optedOut() { return navigator.doNotTrack === "1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true); }

/** Browser navigation events include client-side routes and exclude administration, errors and opt-outs. */
export function PublicTraffic({enabled, company}:{enabled:boolean;company:Company|null}) {
  const {edition}=useContext(EditionContext);
  const path=useRouterState({select:s=>s.location.pathname});
  const ready=useRouterState({select:s=>s.matches.every(m=>m.status==="success")});
  const lastPath=useRef("");
  const [recent,setRecent]=useState<string|null>(null),[minimized,setMinimized]=useState(false),[closed,setClosed]=useState(false);
  const eligible=enabled && ready && publicAnalyticsPath(path);
  useEffect(()=>{
    if (!eligible || analyticsBot(navigator.userAgent) || optedOut() || lastPath.current===path) return;
    const record=()=>{
      if(document.visibilityState!=="visible" || lastPath.current===path)return;
      lastPath.current=path;
      if(path==="/companies/mediasped")storageSet("freight:viewed-mediasped","1");
      const now=Date.now(),last=Number(storageGet("freight:last-view")||0);
      const newVisit=!last || now-last>30*60000;
      storageSet("freight:last-view",String(now));
      const device=/iPad|Tablet|Android(?!.*Mobile)/i.test(navigator.userAgent)?"tablet":/Mobile|iPhone|iPod/i.test(navigator.userAgent)?"mobile":"desktop";
      void fetch("/_analytics",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path,device,newVisit,referrer:referrerHost(document.referrer,location.hostname)}),keepalive:true}).catch(()=>undefined);
    };
    record();document.addEventListener("visibilitychange",record);
    return()=>document.removeEventListener("visibilitychange",record);
  },[eligible,path]);
  useEffect(()=>{
    if(!eligible || closed || !company || path==="/companies/mediasped" || analyticsBot(navigator.userAgent) || optedOut() || muted() || storageGet("freight:activity-shown") || storageGet("freight:viewed-mediasped"))return;
    const controller=new AbortController();
    const timer=window.setTimeout(()=>{
      if(document.visibilityState!=="visible")return;
      void fetch("/_activity",{signal:controller.signal}).then(async response=>{
        if(!response.ok)return;
        const data:unknown=await response.json();
        if(!data || typeof data!=="object" || !("viewedAt" in data) || typeof data.viewedAt!=="string")return;
        const age=Date.now()-Date.parse(data.viewedAt);
        if(age<0 || age>6*3600000 || muted() || storageGet("freight:viewed-mediasped") || document.visibilityState!=="visible")return;
        storageSet("freight:activity-shown","1");setRecent(data.viewedAt);
      }).catch(()=>undefined);
    },6500);
    return()=>{window.clearTimeout(timer);controller.abort();};
  },[eligible,path,closed,company]);
  useEffect(()=>{if(!recent)return;const timer=window.setTimeout(()=>setMinimized(true),12000);return()=>window.clearTimeout(timer);},[recent]);
  if(!eligible || closed || !recent || !company || path==="/companies/mediasped" || storageGetSafeViewed())return null;
  const copy=popupCopy[edition.locale], minutes=(Date.now()-Date.parse(recent))/60000;
  if(minutes>360)return null;
  const age=minutes<5?copy[2]:minutes<60?copy[3]:copy[4];
  return <aside className={`freight-activity${minimized?" freight-activity--small":""}`} aria-label={copy[0]}>
    {minimized?<button className="activity-reopen" onClick={()=>setMinimized(false)} aria-label={copy[1]}><CompanyLogo company={company}/><span>Mediašped</span></button>:<>
      <div className="activity-logo"><CompanyLogo company={company}/></div>
      <div className="activity-copy"><span className="activity-eyebrow"><i aria-hidden="true"/>{copy[0]}</span><strong>{copy[1]}</strong><span className="activity-age">{age} · Koper, Slovenia</span><Link to="/companies/$slug" params={{slug:"mediasped"}} onClick={()=>{mute();setClosed(true);}}>{copy[5]} <ArrowUpRight size={13}/></Link><small>{copy[7]}</small></div>
    </>}
    <button className="activity-close" aria-label={copy[6]} onClick={()=>{mute();setClosed(true);}}><X size={15}/></button>
  </aside>;
}
function storageGetSafeViewed(){return typeof window!=="undefined" && Boolean(storageGet("freight:viewed-mediasped"));}
