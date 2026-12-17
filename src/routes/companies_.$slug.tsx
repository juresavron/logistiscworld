import { useEdition } from "../i18n/context";
import { settingsFromMatches } from "../i18n/editions";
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
    const [related, relatedProfiles] = await Promise.all([
      getDirectory({ data: { services: c.services } }),
      Promise.all((c.relatedSlugs ?? []).filter(slug => slug !== c.slug).map(slug => getCompany({ data: slug }))),
    ]);
    const confirmedProfiles = relatedProfiles.filter(profile => profile !== null);
    return {
      company: c,
      relatedProfiles: confirmedProfiles,
      similar: related.companies.filter(company => company.id !== c.id && !confirmedProfiles.some(profile => profile.id === company.id)).slice(0, 3),
    };
  },
  head: ({ loaderData, matches }) => loaderData ? pageHead(
    `${loaderData.company.name} | Logistics in Slovenia`,
    loaderData.company.summary,
    `/companies/${loaderData.company.slug}`, settingsFromMatches(matches),
  ) : {},
  component: Page,
});
function Page() {
  const data = Route.useLoaderData(), company = data.company;
  const { edition } = useEdition();
  const siteOrigin = edition.origin;
  return (
    <PublicLayout>
      <BreadcrumbTrail items={[{name:"Company directory",path:"/companies"},{name:company.name,path:`/companies/${company.slug}`}]}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"Organization",name:company.name,legalName:company.legalName,...(company.aliases?.length?{alternateName:company.aliases}:{}),url:`${siteOrigin}/companies/${company.slug}`,...(company.website?{sameAs:[company.website]}:{}),address:company.offices.map(office=>({"@type":"PostalAddress",addressLocality:office.city,addressCountry:office.country,...(office.address?{streetAddress:office.address}:{}),...(office.postalCode?{postalCode:office.postalCode}:{})}))})}}/>
      <Profile {...data} />
    </PublicLayout>
  );
}
