import { Link } from "@tanstack/react-router";
import { jsonLd } from "../domain/seo";
import { locations } from "../data/locations";
import { useEdition } from "./edition";

export function DiscoveryLinks() {
  const { t } = useEdition();
  return <section className="wrap seo-discovery" aria-labelledby="discover-local"><h2 id="discover-local">{t("Explore logistics in Slovenia")}</h2><p>{t("Start with a local office, a service or a practical shipping guide.")}</p><nav aria-label={t("Local logistics guides")}>
    {locations.map(location => <Link key={location.slug} to="/locations/$country" params={{ country: location.slug }}>{t("Freight forwarders in {name}", { name: location.name })}</Link>)}
    <Link to="/services/customs/koper">{t("Customs clearance in Koper")}</Link>
    <Link to="/services/$service" params={{ service: "sea" }}>{t("Sea freight and container shipping in Slovenia")}</Link>
    <Link to="/blog/$slug" params={{ slug: "container-shipping-china-to-koper" }}>{t("Container shipping from China to Koper")}</Link>
  </nav></section>;
}
export function BreadcrumbTrail({ items }: { items: { name: string; path: string }[] }) {
  const { edition, t } = useEdition();
  const breadcrumbs = [{ name: "Slovenia logistics", path: "/" }, ...items].map(item => ({ ...item, name: t(item.name) }));
  return <div className="wrap seo-breadcrumbs"><nav aria-label={t("Breadcrumb")}><a href="/">{breadcrumbs[0].name}</a>{breadcrumbs.slice(1).map(item => <span key={item.path}><span aria-hidden="true"> / </span><a href={item.path}>{item.name}</a></span>)}</nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbs.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: edition.canonicalOrigin + item.path })) }) }}/>
  </div>;
}
export function LocalGuide({ title, paragraphs, checklist, source }: { title: string; paragraphs: readonly string[]; checklist: readonly string[]; source?: { label: string; url: string } | null }) {
  const { locale, t } = useEdition();
  const editorialLanguage = locale === "en" ? undefined : "en";
  return <section className="wrap seo-local-guide"><h2>{t(title)}</h2>{paragraphs.map(paragraph => <p key={paragraph} lang={editorialLanguage}>{paragraph}</p>)}<h3>{t("What to send with your enquiry")}</h3><ul lang={editorialLanguage}>{checklist.map(item => <li key={item}>{item}</li>)}</ul>{source && <p className="form-note">{t("Official reference:")} <a href={source.url} target="_blank" rel="noopener noreferrer" lang={editorialLanguage}>{source.label}</a></p>}</section>;
}
