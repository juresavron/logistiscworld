import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import { capabilityOptions, companyTypes, countries, countryName, services, serviceName, type CountryCode, type ServiceId } from "../domain/company";
import { type DirectorySearch, type searchCompanies } from "../domain/search";
import { CompanyCard } from "./company-card";
import { EmptyState } from "./ui";
import type { ReferralSource } from "../domain/referrals";
import { useEdition } from "./edition";

type Result = ReturnType<typeof searchCompanies>;
export function Directory({ result, onChange, title, subtitle, referralSource }: {
  result: Result;
  onChange: (patch: Partial<DirectorySearch>) => void;
  title?: ReactNode;
  subtitle?: string;
  referralSource?: ReferralSource;
}) {
  const { t, locale } = useEdition();
  const s = result.search;
  const [q, setQ] = useState(s.q);
  const [filtersOpen, setFiltersOpen] = useState(false);
  useEffect(() => setQ(s.q), [s.q]);
  const advancedCount = Number(!!s.coverage) + Number(!!s.city) + Number(!!s.type) + s.capabilities.length;
  const active = s.services.length + advancedCount + Number(!!s.q);
  const reset = () => onChange({ q: "", city: "", services: [], coverage: "", type: "", capabilities: [], page: 1 });
  const toggleService = (id: ServiceId) => onChange({ services: s.services.includes(id) ? s.services.filter(v => v !== id) : [...s.services, id], page: 1 });
  return <>
    <section className="directory-intro">
      <div className="wrap directory-intro-copy">
        <div className="directory-intro-text">
        <span className="eyebrow">{t("SLOVENIA / FREIGHT & LOGISTICS")}</span>
        <h1>{title ?? t("Freight forwarders in Slovenia.")}</h1>
        <p>{subtitle ?? t("Find the services you need. Contact the company directly.")}</p>
        </div>
      <form className="directory-search" role="search" onSubmit={e => { e.preventDefault(); onChange({ q, page: 1 }); }}>
        <Search size={21}/>
        <label className="sr-only" htmlFor="company-search">{t("Company, service, or city")}</label>
        <input id="company-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t("Company, service, or city")} maxLength={100}/>
        <button className="button dark" type="submit">{t("Search")} <ArrowRight size={17}/></button>
      </form>
      </div>
    </section>
    <section className="wrap directory-section" aria-label={t("Find logistics companies")}>
      <div className="directory-tools">
        <span className="filters-label">{t("Filter by service")}</span>
        <div className="service-shortcuts" role="group" aria-label={t("Services: match any selected")}>
          <button aria-pressed={!s.services.length} onClick={() => onChange({services:[],page:1})}>{t("All services")}</button>
          {services.map(service => <button key={service.id} aria-pressed={s.services.includes(service.id)} onClick={() => toggleService(service.id)}>{t(service.name)}</button>)}
        </div>
        <button className={`filter-toggle ${filtersOpen ? "is-open" : ""}`} aria-expanded={filtersOpen} aria-controls="extra-filters" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={17}/>{t("Filters")}{advancedCount > 0 && <span>{advancedCount}</span>}</button>
      </div>
      <div id="extra-filters" className="extra-filters" hidden={!filtersOpen}>
        <div className="extra-filter-fields">
          <label className="field"><span>{t("Office city")}</span><input value={s.city} maxLength={80} placeholder={t("For example Koper")} onChange={e => onChange({city:e.target.value,page:1})}/><small>{t("Matches the published office address.")}</small></label>
          <label className="field"><span>{t("Company type")}</span><select value={s.type} onChange={e => onChange({type:e.target.value,page:1})}><option value="">{t("Any type")}</option>{companyTypes.map(type => <option key={type} value={type}>{t(type)}</option>)}</select></label>
          <label className="field"><span>{t("Serves country")}</span><select value={s.coverage} onChange={e => onChange({coverage:e.target.value as CountryCode | "",page:1})}><option value="">{t("Any destination")}</option>{countries.map(c => <option value={c.code} key={c.code}>{t(c.name)}</option>)}</select><small>{t("Where the Slovenian provider offers services.")}</small></label>
        </div>
        <fieldset><legend>{t("Special capabilities")} <span>{t("Must include all selected")}</span></legend><div className="capability-options">{capabilityOptions.map(v => <label className="check-label" key={v}><input type="checkbox" checked={s.capabilities.includes(v)} onChange={() => onChange({capabilities:s.capabilities.includes(v) ? s.capabilities.filter(c => c !== v) : [...s.capabilities,v],page:1})}/><span>{t(v)}</span></label>)}</div></fieldset>
        <button className="filter-done" onClick={() => setFiltersOpen(false)}>{t("Done")} <ArrowRight size={16}/></button>
      </div>
      <div className="results">
        {locale !== "en" && <p className="section-caption">{t("Company descriptions and source notes are currently available in English.")}</p>}
        <div className="results-heading">
          <div role="status"><strong>{result.total}</strong> {t(result.total === 1 ? "company" : "companies")}<span>{t("Company directory · No quality ranking")}</span></div>
          <label className="sort-control"><span>{t("Sort")}</span><select aria-label={t("Sort companies")} value={s.sort} onChange={e => onChange({sort:e.target.value as DirectorySearch["sort"],page:1})}><option value="relevance">{t(s.q ? "Relevance" : "Default order")}</option><option value="name">{t("Name A–Z")}</option></select></label>
        </div>
        {active > 0 && <div className="active-filters">
          {s.q && <button onClick={() => onChange({q:"",page:1})} aria-label={t("Remove search {query}", { query: s.q })}>“{s.q}”<X size={13}/></button>}
          {s.city && <button onClick={() => onChange({city:"",page:1})} aria-label={t("Remove office city filter")}>{t("Office: {city}", { city: s.city })}<X size={13}/></button>}
          {s.services.map(v => <button key={v} onClick={() => toggleService(v)} aria-label={t("Remove {service} filter", { service: t(serviceName(v)) })}>{t(serviceName(v))}<X size={13}/></button>)}
          {s.coverage && <button onClick={() => onChange({coverage:"",page:1})}>{t("Serves: {country}", { country: t(countryName(s.coverage)) })}<X size={13}/></button>}
          {s.type && <button onClick={() => onChange({type:"",page:1})}>{t(s.type)}<X size={13}/></button>}
          {s.capabilities.map(v => <button key={v} onClick={() => onChange({capabilities:s.capabilities.filter(c => c !== v),page:1})}>{t(v)}<X size={13}/></button>)}
          <button className="clear-all" onClick={reset}>{t("Clear filters")}</button>
        </div>}
        {result.companies.length ? <div className="directory-results">{result.companies.map(c => <CompanyCard company={c} key={c.id} officeCountry={s.office || undefined} officeCity={s.city || undefined} referralSource={referralSource}/>)}</div> : <EmptyState title={t("No companies match this search.")}><p>{t("Try another service or city, or clear your filters.")}</p><button className="button dark" onClick={reset}>{t("Clear filters")}</button></EmptyState>}
        {result.pages > 1 && <nav className="pagination" aria-label={t("Results pages")}><button className="button outline small" disabled={result.page === 1} onClick={() => onChange({page:result.page-1})}><ArrowLeft size={15}/>{t("Previous")}</button><span>{t("Page {page} of {pages}", { page: result.page, pages: result.pages })}</span><button className="button outline small" disabled={result.page === result.pages} onClick={() => onChange({page:result.page+1})}>{t("Next")}<ArrowRight size={15}/></button></nav>}
      </div>
    </section>
  </>;
}
