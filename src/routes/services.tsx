import { useEdition } from "../components/edition";
import { translate } from "../domain/i18n";
import { pageHead } from "../domain/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PublicLayout } from "../components/layout";
import { ServiceIcon } from "../components/ui";
import { services } from "../domain/company";
import { FeaturedPartner } from "../components/featured-partner";
export const Route = createFileRoute("/services")({
  head: ({ match }) => pageHead(translate(match.context.edition.locale, "Freight Forwarding & Logistics Services in Slovenia"), translate(match.context.edition.locale, "Explore freight forwarding, road transport, sea and air freight, customs clearance, and warehousing services from Slovenian providers."), "/services", match.context.edition),
  component: Page,
});
function Page() {
  const { t } = useEdition();
  return (
    <PublicLayout>
      <div className="wrap section">
        <span className="eyebrow">{t("BROWSE BY SERVICE")}</span>
        <h1>{t("Find companies by service.")}</h1>
        <p className="intro-text">
          {t("From a single customs declaration to a complete transport operation, start with the service your business needs.")}
        </p>
        <div className="service-grid">
          {services.map((s, i) => (
            <Link
              className="service-tile"
              key={s.id}
              to="/services/$service"
              params={{ service: s.id }}
            >
              <div className="service-tile-top">
                <ServiceIcon service={s.id} size={29} />
                <span>0{i + 1}</span>
              </div>
              <h2>{t(s.name)}</h2>
              <p>{t(s.description)}</p>
              <ArrowUpRight className="tile-arrow" size={20} />
            </Link>
          ))}
        </div>
      </div>
      <div className="wrap featured-partner-wrap"><FeaturedPartner source={{placement:"service",content:"index"}}/></div>
    </PublicLayout>
  );
}
