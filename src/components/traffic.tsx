import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";
import { analyticsBot, publicAnalyticsPath } from "../domain/analytics";
import { useContext } from "react";
import { EditionContext } from "../i18n/context";
import { CompanyLogo } from "./company-logo";
import type { Company } from "../domain/company";
import { excludeThisBrowser, browserExcluded, sendAudience } from "../domain/audience-client";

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
  const navigation=useRouterState({select:s=>s.location.href});
  const ready=useRouterState({select:s=>s.matches.every(m=>m.status==="success")});
  const lastPath=useRef("");
  const [recent,setRecent]=useState<string|null>(null),[minimized,setMinimized]=useState(false),[closed,setClosed]=useState(false);
  const eligible=enabled && ready && publicAnalyticsPath(path);
  useEffect(()=>{ if (/^\/admin(?:\/|$)/.test(path)) excludeThisBrowser(true); },[path]);
  useEffect(()=>{
    if (!eligible || analyticsBot(navigator.userAgent) || optedOut() || lastPath.current===navigation) return;
    const record=()=>{
      if(document.visibilityState!=="visible" || lastPath.current===navigation)return;
      lastPath.current=navigation;
      if(path==="/companies/mediasped")storageSet("freight:viewed-mediasped","1");
      sendAudience("page_view",path);
    };
    record();document.addEventListener("visibilitychange",record);
    return()=>document.removeEventListener("visibilitychange",record);
  },[eligible,path,navigation]);
  useEffect(()=>{
    if(!eligible || analyticsBot(navigator.userAgent) || navigator.webdriver || optedOut() || browserExcluded())return;
    let seconds=0,last=performance.now();
    const flush=()=>{if(seconds>0){sendAudience("engagement",path,Math.min(60,seconds));seconds=0;}};
    const timer=window.setInterval(()=>{
      const now=performance.now(),elapsed=Math.min(2,(now-last)/1000);last=now;
      if(document.visibilityState==="visible" && document.hasFocus())seconds+=elapsed;
      if(seconds>=10){seconds=Math.floor(seconds);flush();}
    },1000);
    const hide=()=>{seconds=Math.floor(seconds);flush();last=performance.now();};
    const click=(event:MouseEvent)=>{
      const target=event.target instanceof Element?event.target.closest("a[href]"):null;
      if(target instanceof HTMLAnchorElement && new URL(target.href).origin===location.origin && new URL(target.href).pathname==="/go/mediasped")sendAudience("quote_click",path);
    };
    document.addEventListener("click",click,true);document.addEventListener("visibilitychange",hide);window.addEventListener("pagehide",hide);
    return()=>{window.clearInterval(timer);hide();document.removeEventListener("click",click,true);document.removeEventListener("visibilitychange",hide);window.removeEventListener("pagehide",hide);};
  },[eligible,path,navigation]);
  useEffect(()=>{
    if(!eligible || closed || !company || path==="/companies/mediasped" || analyticsBot(navigator.userAgent) || navigator.webdriver || browserExcluded() || optedOut() || muted() || storageGet("freight:activity-shown") || storageGet("freight:viewed-mediasped"))return;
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
