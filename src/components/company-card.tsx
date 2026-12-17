import { useEffect, useState } from "react";
import { CompanyLogo } from "./company-logo";
import { Link } from "@tanstack/react-router";
import { MapPin, ArrowRight, TrendingUp } from "lucide-react";
import { countryName, serviceName, type Company, type CountryCode } from "../domain/company";
import type { ReferralSource } from "../domain/referrals";
import { officeMatchesCity } from "../domain/search";

export function CompanyCard({ company: c, compact = false, officeCountry, officeCity, referralSource = {placement:"directory",content:"listing"} }: { company: Company; compact?: boolean; officeCountry?: CountryCode; officeCity?: string; referralSource?: ReferralSource }) {
  const primary = (officeCity ? c.offices.find(o => officeMatchesCity(o, officeCity)) : undefined) ?? c.offices.find(o => o.country === officeCountry) ?? c.offices.find(o => o.primary) ?? c.offices[0];
  const coverage = [...new Set(c.coverage.flatMap(x => x.countries))];
  const highlight = !compact && c.slug === "mediasped";
  return <article className={`company-card freight-record${compact ? " compact" : ""}${highlight ? " freight-record--mediasped" : ""}`}>
    <div className="record-main">
    <div className="record-identity">
      <CompanyLogo company={c}/>
      <div className="record-name">
        {highlight && <MediaSpedVisitBadge/>}
        <span className="record-type">{c.types[0]}</span><h3><Link to="/companies/$slug" params={{slug:c.slug}}>{c.name}</Link></h3><span className="record-location"><MapPin size={14}/>{primary.city}, {countryName(primary.country)}</span></div>

    </div>
    <p className="record-summary">{c.summary}</p>
    <div className="record-data">
      <div><span>Services</span><ul className="record-services">{c.services.map(s => <li key={s}>{serviceName(s)}</li>)}</ul></div>
      <div className="record-coverage"><span>Service coverage</span><p>{coverage.map(countryName).join(" · ") || "Ask company for destinations"}</p></div>
    </div>
    </div>
    <div className="record-bottom"><Link to="/companies/$slug" params={{slug:c.slug}}>View company <ArrowRight size={17}/></Link></div>
  </article>;
}

function MediaSpedVisitBadge() {
  const [rank, setRank] = useState<"first" | "joint-first" | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    void fetch("/_profile-visits?edition=en", { signal: controller.signal }).then(async response => {
      if (!response.ok) return;
      const result: unknown = await response.json();
      if (result === "first" || result === "joint-first") setRank(result);
    }).catch(() => undefined);
    return () => controller.abort();
  }, []);

  if (!rank) return <span className="record-visit-badge">Freight forwarding since 1990</span>;
  return <span className="record-visit-badge">
    <TrendingUp size={15} aria-hidden="true"/>
    <span>{rank === "joint-first" ? "Joint most visited profile" : "Most visited profile"}</span>
    <span className="record-visit-window">English edition · Last 30 days</span>
  </span>;
}
