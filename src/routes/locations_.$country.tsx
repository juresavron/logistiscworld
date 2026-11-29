import { translate } from "../domain/i18n";
import { useEdition } from "../components/edition";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { normalizeSloveniaSearch } from "../domain/search";
import { PublicLayout } from "../components/layout";
import { Directory } from "../components/directory";
import { DiscoveryLinks, BreadcrumbTrail, LocalGuide } from "../components/discovery";
import { locationBySlug } from "../data/locations";
import { getDirectory } from "../server/catalog";
import { pageHead } from "../domain/seo";
import { FeaturedPartner } from "../components/featured-partner";

export const Route = createFileRoute("/locations_/$country")({
  beforeLoad: ({ params }) => {
    if (params.country === "slovenia") throw redirect({ to: "/companies", search: normalizeSloveniaSearch({}), statusCode: 301 });
  },
  loader: async ({ params }) => {
    const location = locationBySlug(params.country);
    if (!location) throw notFound();
    const result = await getDirectory({ data: { city: location.name } });
    if (!result.total) throw notFound();
    return { location, result };
  },
  head: ({ loaderData, match }) => loaderData ? pageHead(translate(match.context.edition.locale, loaderData.location.title), translate(match.context.edition.locale, loaderData.location.description), `/locations/${loaderData.location.slug}`, match.context.edition) : {},
  component: Page,
});
function Page() {
  const { t } = useEdition();
  const { location, result } = Route.useLoaderData(), navigate = Route.useNavigate();
  return <PublicLayout><BreadcrumbTrail items={[{ name: t("Cities"), path: "/locations" }, { name: location.name, path: `/locations/${location.slug}` }]}/>
    <Directory result={result} title={t("Freight forwarders in {city}, Slovenia.", { city: location.name })} subtitle={t(location.description)} referralSource={{ placement: "location", content: location.slug }} onChange={patch => void navigate({ to: "/companies", search: { ...result.search, ...patch } })}/>
    <LocalGuide title={location.heading} paragraphs={location.paragraphs} checklist={location.checklist} source={location.source}/>
    <div className="wrap featured-partner-wrap"><FeaturedPartner source={{ placement: "location", content: location.slug }}/></div><DiscoveryLinks/>
  </PublicLayout>;
}
