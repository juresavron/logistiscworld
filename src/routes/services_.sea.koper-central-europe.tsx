import { createFileRoute, notFound } from "@tanstack/react-router";
import { BreadcrumbTrail, DiscoveryLinks } from "../components/discovery";
import { KoperComparisonPage } from "../components/koper-comparison";
import { PublicLayout } from "../components/layout";
import { koperComparisons } from "../data/koper-comparisons";
import { pageHead } from "../domain/seo";
import { settingsFromMatches } from "../i18n/editions";
import { getKoperComparisonCompanies } from "../server/catalog";

const comparison = koperComparisons.inland;

export const Route = createFileRoute("/services_/sea/koper-central-europe")({
  loader: async () => {
    const companies = await getKoperComparisonCompanies(comparison);
    if (!companies.length) throw notFound();
    return companies;
  },
  head: ({ matches }) => pageHead(comparison.title, comparison.introduction, comparison.path, settingsFromMatches(matches)),
  component: Page,
});

function Page() {
  const companies = Route.useLoaderData();
  return <PublicLayout>
    <BreadcrumbTrail items={[{ name: "Sea freight", path: "/services/sea" }, { name: comparison.title, path: comparison.path }]}/>
    <KoperComparisonPage comparison={comparison} companies={companies}/>
    <DiscoveryLinks/>
  </PublicLayout>;
}
