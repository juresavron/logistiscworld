import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { koperComparisons, type KoperComparison } from "../data/koper-comparisons";
import { officeMatchesCity } from "../domain/search";
import { safeContactHref, type Company } from "../domain/company";
import { KoperProviderLinks } from "./discovery";

function ComparisonProvider({ company, source, scope }: {
  company: Company;
  source: string;
  scope: string;
}) {
  const office = company.offices.find(candidate => officeMatchesCity(candidate, "Koper"))
    ?? company.offices.find(candidate => candidate.primary)
    ?? company.offices[0];
  const email = safeContactHref("email", office?.email || company.email);
  const phone = safeContactHref("phone", office?.phone || company.phone);

  return (
    <li className="company-card">
      <h3><Link to="/companies/$slug" params={{ slug: company.slug }}>{company.name}</Link></h3>
      <p>{scope}</p>
      <p>{office?.city}</p>
      <div className="koper-comparison-actions">
        {email && <a href={email}>Email</a>}
        {phone && <a href={phone}>Call</a>}
        <a href={source} target="_blank" rel="noopener noreferrer">
          Provider source <ArrowUpRight size={14} aria-hidden="true"/>
        </a>
      </div>
    </li>
  );
}

export function KoperComparisonList({ comparison, companies, heading = "Compare provider services" }: {
  comparison: KoperComparison;
  companies: readonly Company[];
  heading?: string;
}) {
  const bySlug = new Map(companies.map(company => [company.slug, company]));
  const rows = comparison.providers.flatMap(provider => {
    const company = bySlug.get(provider.slug);
    return company ? [{ company, provider }] : [];
  });
  if (!rows.length) return null;

  return (
    <section className="wrap seo-local-guide" aria-labelledby="koper-comparison-heading">
      <h2 id="koper-comparison-heading">{heading}</h2>
      {comparison.path === koperComparisons.customs.path && <p>{comparison.introduction}</p>}
      <ul className="company-grid koper-comparison-list">
        {rows.map(({ company, provider }) => (
          <ComparisonProvider key={company.id} company={company} source={provider.source} scope={provider.scope}/>
        ))}
      </ul>
      {rows.some(({ company }) => company.slug === "mediasped") && <p className="form-note">
        Mediašped is affiliated with this directory. <Link to="/methodology">Listing methodology</Link>
      </p>}
      {comparison.quoteDetails.length > 0 && <>
        <h3>What to send with your enquiry</h3>
        <ul>{comparison.quoteDetails.map(detail => <li key={detail}>{detail}</li>)}</ul>
      </>}
    </section>
  );
}

export function KoperComparisonPage({ comparison, companies }: {
  comparison: KoperComparison;
  companies: readonly Company[];
}) {
  return (
    <>
      <section className="wrap seo-local-guide">
        <h1>{comparison.title}</h1>
        <p>{comparison.introduction}</p>
      </section>
      <KoperComparisonList comparison={comparison} companies={companies}/>
      {comparison.path === koperComparisons.inland.path && <KoperProviderLinks/>}
    </>
  );
}
