import { emptySearch } from "../domain/search";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { countryName, serviceName, safeContactHref, type Company } from "../domain/company";
import { Monogram, ServiceIcon } from "./ui";
import { CompanyCard } from "./company-card";
import { FeaturedBadge, MediaSpedQuoteLink, MediaSpedShipmentNeeds } from "./featured-partner";
import { useEdition } from "./edition";

function ContactLink({ channel, value, label, primary = false }: { channel: "website" | "email" | "phone"; value?: string; label?: string; primary?: boolean }) {
  const href = safeContactHref(channel, value ?? "");
  if (!href) return null;
  return <a className={primary ? "button dark company-contact-primary" : "company-contact-link"} href={href} {...(channel === "website" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label ?? value}{channel === "website" && <ArrowUpRight size={17}/>}</a>;
}
export function ContactPanel({ company }: { company: Company }) {
  const { t } = useEdition();
  return <aside className="contact-panel" id="contact" aria-label={t("Contact {name}", { name: company.name })}>
    <h2>{t("Contact company")}</h2>
    {company.isSample ? <p>{t("This is a fictional sample. Contact details are not available.")}</p> : <>
      <p>{t("Speak directly with {name} about your shipment.", { name: company.name })}</p>
      {company.slug === "mediasped" && <MediaSpedQuoteLink className="company-contact-quote" source={{placement:"profile",content:"mediasped"}}>{t("Request a quote")}</MediaSpedQuoteLink>}
      <ContactLink channel="website" value={company.website} label={t("Visit website")} primary/>
      <ContactLink channel="email" value={company.email}/>
      <ContactLink channel="phone" value={company.phone}/>
    </>}
  </aside>;
}

export function Profile({ company: c, similar }: { company: Company; similar: Company[] }) {
  const { locale, t } = useEdition();
  const sourceLanguage = locale === "en" ? undefined : "en";
  const office = c.offices.find((o) => o.primary) ?? c.offices[0];
  return <div className="company-profile">
    <section className="profile-top">
      <div className="wrap">
        <Link className="back-link" to="/companies" search={emptySearch}>
          <ArrowLeft size={16}/> {t("All companies")}
        </Link>
        <div className="profile-identity">
          <Monogram company={c} large/>
          <div className="profile-heading">
            {c.featured && <FeaturedBadge/>}
            <span className="eyebrow">{c.types.map(type => t(type)).join(" · ")}</span>
            <h1>{c.name}</h1>
            <div className="profile-meta">
              <span><MapPin size={16}/>{office.city}, {t(countryName(office.country))}</span>
              {c.isSample && <span className="sample-label">{t("Sample company")}</span>}
            </div>
            <p className="profile-summary" lang={sourceLanguage}>{c.summary}</p>
            {c.featured && <div className="profile-featured-disclosure">{t("Promotional placement. Mediašped is affiliated with the directory operator.")} <Link to="/methodology" hash="featured-placements">{t("About featured placements")}</Link></div>}
          </div>
        </div>
      </div>
    </section>
    <div className="wrap profile-layout">
      <ContactPanel company={c}/>
      <div className="profile-body">
        {c.slug === "mediasped" && <MediaSpedShipmentNeeds/>}
        <section id="services" className="profile-section profile-services">
          {locale !== "en" && <p className="section-caption">{t("Company descriptions and source notes are currently available in English.")}</p>}
          <h2>{t("Services & coverage")}</h2>
          <p className="section-caption">{t("Confirm availability and destinations with the company.")}</p>
          <ul className="profile-service-list">
            {c.services.map(service => <li key={service}>
              <span className="service-icon"><ServiceIcon service={service}/></span>
              <div>
                <h3>{t(serviceName(service))}</h3>
                <p>{c.coverage.find(v => v.service === service)?.countries.map(country => t(countryName(country))).join(" · ") || t("Ask company for destinations")}</p>
              </div>
            </li>)}
          </ul>
          {c.capabilities.length > 0 && <div className="profile-capabilities">
            <h3>{t("Special capabilities")}</h3>
            <div className="tag-list">{c.capabilities.map(v => <span key={v}>{t(v)}</span>)}</div>
          </div>}
        </section>
        <div className="profile-company-info">
          <section id="overview" className="profile-section">
            <h2>{t("Company details")}</h2>
            {c.description && <p lang={sourceLanguage}>{c.description}</p>}
            {!!c.serviceDetails?.length && <ul className="profile-service-details" lang={sourceLanguage}>{c.serviceDetails.map(detail => <li key={detail}>{detail}</li>)}</ul>}
            <dl className="profile-facts">
              <div><dt>{t("Company name")}</dt><dd>{c.legalName}</dd></div>
              <div><dt>{t("Company type")}</dt><dd>{c.types.map(type => t(type)).join(", ")}</dd></div>
            </dl>
          </section>
          <section id="offices" className="profile-section">
            <h2>{t(c.offices.length === 1 ? "Office" : "Offices")}</h2>
            {c.offices.map((o, i) => <div className="profile-office" key={i}>
              <MapPin size={20}/>
              <div>
                <h3>{o.city}, {t(countryName(o.country))}</h3>
                {o.address && <p>{o.address}<br/>{o.postalCode} {o.city}</p>}
                <ContactLink channel="phone" value={o.phone}/>
                <ContactLink channel="email" value={o.email}/>
                {o.fax && <p>{t("Fax:")} {o.fax}</p>}
                {o.country === "SI" && <Link className="text-link" to="/companies" search={{...emptySearch,q:o.city}}>
                  {t("Companies in {name}", { name: o.city })} <ArrowUpRight size={16}/>
                </Link>}
              </div>
            </div>)}
          </section>
        </div>
        <details id="details" className="profile-listing-note">
          <summary>{t("Sources & listing information")} <ChevronDown size={18}/></summary>
          {c.isSample ? <p>{t("This profile is fictional and does not represent a real business.")}</p> : <p lang={sourceLanguage}>{c.listingNote}</p>}
          {!c.isSample && <>
            <p>{t("Source review:")} <time dateTime={c.checkedAt}>{c.checkedAt}</time>. {t("This is not a service-quality rating.")}</p>
            {[c.sourceUrl, ...(c.additionalSources ?? [])].filter(Boolean).map((source, i) => <ContactLink key={source} channel="website" value={source} label={t("Source {count}: {name}", { count: i + 1, name: new URL(source).hostname })}/>)}
          </>}
          <Link className="text-link" to="/methodology">{t("How we check listings")} <ArrowUpRight size={16}/></Link>
        </details>
      </div>
    </div>
    {similar.length > 0 && <section className="section profile-related">
      <div className="wrap">
        <div className="section-heading"><h2>{t("Similar companies in Slovenia")}</h2></div>
        <div className="company-grid">{similar.map(x => <CompanyCard key={x.id} company={x} compact/>)}</div>
      </div>
    </section>}
  </div>;
}
