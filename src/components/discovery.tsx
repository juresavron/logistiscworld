import { useEdition } from "../i18n/context";
import { translate } from "../i18n/editions";
import { Link } from "@tanstack/react-router";
import { jsonLd, siteOrigin } from "../domain/seo";
import { locations } from "../data/locations";
import { countryName, type CountryCode } from "../domain/company";
import { emptySearch } from "../domain/search";
import { koperSeaCopy } from "../data/koper-sea";
import { koperComparisons } from "../data/koper-comparisons";

export function DiscoveryLinks() {
  return <section className="wrap seo-discovery" aria-labelledby="discover-local"><h2 id="discover-local">Explore logistics in Slovenia</h2><p>Start with a local office, a service or a practical shipping guide.</p><nav aria-label="Local logistics guides">
    {locations.map(location => <Link key={location.slug} to="/locations/$country" params={{ country: location.slug }}>Freight forwarders in {location.name}</Link>)}
    <KoperComparisonLinks/>
    <Link to="/services/$service" params={{ service: "sea" }}>Sea freight and container shipping in Slovenia</Link>
    <Link to="/blog/$slug" params={{ slug: "container-shipping-china-to-koper" }}>Container shipping from China to Koper</Link>
  </nav></section>;
}
export function KoperComparisonLinks() {
  return <>
    <Link to={koperComparisons.lcl.path}>{koperComparisons.lcl.title}</Link>
    <Link to={koperComparisons.inland.path}>{koperComparisons.inland.title}</Link>
    <Link to="/services/customs/koper">Customs clearance in Koper</Link>
  </>;
}

export function BreadcrumbTrail({ items }: { items: { name: string; path: string }[] }) {
  const { edition, messages } = useEdition();
  const siteOrigin = edition.origin;
  return <div className="wrap seo-breadcrumbs"><nav aria-label="Breadcrumb"><a href="/">Slovenia logistics</a>{items.map(item => <span key={item.path}><span aria-hidden="true"> / </span><a href={item.path}>{item.name}</a></span>)}</nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Slovenia logistics", path: "/" }, ...items].map((item, index) => ({ "@type": "ListItem", position: index + 1, name: translate(item.name, messages), item: siteOrigin + item.path })) }) }}/>
  </div>;
}
export function LocalGuide({ title, paragraphs, checklist, source }: { title: string; paragraphs: readonly string[]; checklist: readonly string[]; source?: { label: string; url: string } | null }) {
  return <section className="wrap seo-local-guide"><h2>{title}</h2>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<h3>What to send with your enquiry</h3><ul>{checklist.map(item => <li key={item}>{item}</li>)}</ul>{source && <p className="form-note">Official reference: <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></p>}</section>;
}

const koperDestinations: CountryCode[] = ["CZ", "SK", "PL", "AT", "HU", "DE", "IT"];

export function KoperProviderLinks() {
  const { edition } = useEdition();
  const copy = koperSeaCopy[edition.locale];
  const destinations = copy.destination ? [copy.destination, ...koperDestinations.filter(code => code !== copy.destination)] : koperDestinations;
  return <section className="wrap seo-discovery" aria-labelledby="koper-provider-destinations">
    <h2 id="koper-provider-destinations">Compare sea freight by destination</h2>
    <p>Find Koper providers that publish onward coverage for your destination.</p>
    <nav aria-label="Koper sea freight destinations">
      {destinations.map(coverage =>
        <Link key={coverage} to="/companies" search={{ ...emptySearch, city: "Koper", services: ["sea"], coverage }}>
          {countryName(coverage)}
        </Link>
      )}
    </nav>
  </section>;
}
