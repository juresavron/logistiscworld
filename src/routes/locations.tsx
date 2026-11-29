import { useEdition } from "../components/edition";
import { translate } from "../domain/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "../components/layout";
import { DiscoveryLinks } from "../components/discovery";
import { pageHead } from "../domain/seo";

export const Route = createFileRoute("/locations")({
  head: ({ match }) => pageHead(translate(match.context.edition.locale, "Find Freight Forwarders by City in Slovenia"), translate(match.context.edition.locale, "Browse freight forwarders with local offices in Koper and Ljubljana. Choose a location, explore services and contact the company directly."), "/locations", match.context.edition),
  component: Page,
});
function Page() {
  const { t } = useEdition();
  return <PublicLayout><div className="wrap section"><span className="eyebrow">{t("BROWSE LOCAL OFFICES")}</span><h1>{t("Freight forwarders by city in Slovenia.")}</h1><p className="intro-text">{t("A local office and a service area describe different things. Start with where a provider is based, then confirm the route and service you need.")}</p></div><DiscoveryLinks/></PublicLayout>;
}
