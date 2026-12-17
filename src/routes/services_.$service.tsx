import { settingsFromMatches } from "../i18n/editions";
import { useEdition } from "../i18n/context";
import { koperSeaCopy } from "../data/koper-sea";
import { pageHead } from "../domain/seo";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { PublicLayout } from "../components/layout";
import { Directory } from "../components/directory";
import { services } from "../domain/company";
import { getDirectory } from "../server/catalog";
import { BreadcrumbTrail, DiscoveryLinks, KoperProviderLinks, LocalGuide } from "../components/discovery";
export const Route = createFileRoute("/services_/$service")({
  loader: async ({ params }) => {
    const service = services.find((s) => s.id === params.service);
    if (!service) throw notFound();
    const result = await getDirectory({ data: { services: [service.id] } });
    if (!result.total) throw notFound();
    return {
      service,
      result,
    };
  },
  head: ({ loaderData, matches }) => {
    if (!loaderData) return {};
    const settings = settingsFromMatches(matches);
    const copy = koperSeaCopy[settings.edition.locale];
    const {service} = loaderData;
    return pageHead(
      service.id === "sea" ? copy.heading : `${service.name} Companies in Slovenia`,
      service.id === "sea" ? copy.description : `Find ${service.name.toLowerCase()} providers with offices in Slovenia. Compare published services, local offices and direct company contacts.`,
      `/services/${service.id}`, settings,
    );
  },
  component: Page,
});
function Page() {
  const { service, result } = Route.useLoaderData(),
    navigate = useNavigate();
  const { edition } = useEdition();
  const copy = koperSeaCopy[edition.locale];
  return (
    <PublicLayout>
      <BreadcrumbTrail items={[{name:"Services",path:"/services"},{name:service.name,path:`/services/${service.id}`}]}/>
      <Directory
        referralSource={{placement:"service",content:service.id}}
        result={result}
        title={service.id === "sea" ? copy.heading : `${service.name} companies in Slovenia.`}
        subtitle={service.id === "sea" ? copy.description : service.description}
        onChange={(patch) =>
          void navigate({
            to: "/companies",
            search: { ...result.search, ...patch },
          })
        }
      />
      {service.id === "sea" && <LocalGuide title="Sea freight through Koper: compare the full shipment" paragraphs={[
        "For container shipping in Slovenia, start with the loading port, destination address and cargo-ready date. Ask the forwarder which ocean freight service is proposed and who arranges the stages before loading and after discharge. If you need FCL or LCL advice, include package dimensions, gross weight and handling requirements.",
        "Koper’s container terminal publishes vessel, truck and rail information. Agree the onward movement with your provider at quotation stage, including any collection, storage, customs service and empty-container return that your shipment needs.",
        "Compare proposals on the same service scope. Ask for the currency, validity, destination charges and exclusions alongside the ocean freight. Confirm the available routing and dates directly; this directory does not publish live rates or booking availability.",
      ]} checklist={["Loading port and final delivery address", "Container or LCL cargo details and cargo-ready date", "Origin, ocean, destination and inland charges", "Free-time terms, handling requirements and the operational contact"]} source={{label:"Luka Koper: Container Terminal",url:"https://www.luka-kp.si/en/terminal/container-terminal/"}}/>}

      {service.id === "sea" && <>
        <div className="wrap"><Link className="text-link" to="/blog/$slug" params={{ slug: "shipping-through-koper" }}>{copy.guideLink}</Link></div>
        <KoperProviderLinks/>
      </>}
      <DiscoveryLinks/>
    </PublicLayout>
  );
}
