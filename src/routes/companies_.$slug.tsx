import { translate } from "../domain/i18n";
import { useEdition } from "../components/edition";
import { pageHead } from "../domain/seo";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { getCompany, getDirectory } from "../server/catalog";
import { PublicLayout } from "../components/layout";
import { Profile } from "../components/profile";
import { BreadcrumbTrail } from "../components/discovery";
import { jsonLd } from "../domain/seo";
export const Route = createFileRoute("/companies_/$slug")({
  loader: async ({ params }) => {
    const c = await getCompany({ data: params.slug });
    if (!c) throw notFound();
    const related = await getDirectory({ data: { services: c.services } });
    return { company: c, similar: related.companies.filter(company => company.id !== c.id).slice(0, 3) };
  },
  head: ({ loaderData, match }) => loaderData ? pageHead(
    translate(match.context.edition.locale, "{name} | Logistics in Slovenia", { name: loaderData.company.name }),
    loaderData.company.summary,
    `/companies/${loaderData.company.slug}`,
    match.context.edition,
  ) : {},
  component: Page,
});
function Page() {
  const { edition, t } = useEdition();
  const data = Route.useLoaderData(), company = data.company;
  return (
    <PublicLayout>
      <BreadcrumbTrail items={[{name:t("Company directory"),path:"/companies"},{name:company.name,path:`/companies/${company.slug}`}]}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"Organization",name:company.name,legalName:company.legalName,url:`${edition.canonicalOrigin}/companies/${company.slug}`,...(company.website?{sameAs:[company.website]}:{}),address:company.offices.map(office=>({"@type":"PostalAddress",addressLocality:office.city,addressCountry:office.country,...(office.address?{streetAddress:office.address}:{}),...(office.postalCode?{postalCode:office.postalCode}:{})}))})}}/>
      <Profile {...data} />
    </PublicLayout>
  );
}
