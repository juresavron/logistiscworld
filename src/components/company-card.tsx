import { CompanyLogo } from "./company-logo";
import { Link } from "@tanstack/react-router";
import { MapPin, ArrowRight } from "lucide-react";
import { countryName, serviceName, type Company, type CountryCode } from "../domain/company";
import { FeaturedBadge, MediaSpedQuoteLink } from "./featured-partner";
import type { ReferralSource } from "../domain/referrals";
import { officeMatchesCity } from "../domain/search";
import { useEdition } from "./edition";

export function CompanyCard({ company: c, compact = false, officeCountry, officeCity, referralSource = {placement:"directory",content:"listing"} }: { company: Company; compact?: boolean; officeCountry?: CountryCode; officeCity?: string; referralSource?: ReferralSource }) {
  const { t, locale } = useEdition();
  const primary = (officeCity ? c.offices.find(o => officeMatchesCity(o, officeCity)) : undefined) ?? c.offices.find(o => o.country === officeCountry) ?? c.offices.find(o => o.primary) ?? c.offices[0];
  const coverage = [...new Set(c.coverage.flatMap(x => x.countries))];
  return <article className={`company-card freight-record ${compact ? "compact" : ""} ${c.featured ? "freight-record--featured" : ""}`}>
    <div className="record-main">
    <div className="record-identity">
      <CompanyLogo company={c}/>
      <div className="record-name">{c.featured && <FeaturedBadge/>}<span className="record-type">{t(c.types[0])}</span><h3><Link to="/companies/$slug" params={{slug:c.slug}}>{c.name}</Link></h3><span className="record-location"><MapPin size={14}/>{primary.city}, {t(countryName(primary.country))}</span></div>

    </div>
    <p className="record-summary" lang={locale === "en" ? undefined : "en"}>{c.summary}</p>
    <div className="record-data">
      <div><span>{t("Services")}</span><ul className="record-services">{c.services.map(s => <li key={s}>{t(serviceName(s))}</li>)}</ul></div>
      <div className="record-coverage"><span>{t("Service coverage")}</span><p>{coverage.map(code => t(countryName(code))).join(" · ") || t("Ask company for destinations")}</p></div>
    </div>
    </div>
    <div className="record-bottom">{c.slug === "mediasped" && c.featured && <MediaSpedQuoteLink className="record-quote-link" source={referralSource}>{t("Request a quote from Mediašped")}</MediaSpedQuoteLink>}<Link to="/companies/$slug" params={{slug:c.slug}}>{t("View company")} <ArrowRight size={17}/></Link>{c.featured && <span className="record-featured-note">{t("Promotional placement")} · <Link to="/methodology" hash="featured-placements">{t("About featured partners")}</Link></span>}</div>
  </article>;
}
