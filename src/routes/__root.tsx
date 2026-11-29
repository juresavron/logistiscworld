import { emptySearch } from "../domain/search";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  Link,
} from "@tanstack/react-router";
import stylesheet from "../styles.css?url";
import countryStylesheet from "../country-site.css?url";
import adminStylesheet from "../admin-site.css?url";
import blogStylesheet from "../blog.css?url";
import featuredStylesheet from "../featured-partner.css?url";
import { getCompany } from "../server/catalog";
import { FeaturedPartnerContext } from "../components/featured-partner";
import { getSeoSettings } from "../server/seo";
import { jsonLd, robotsDirective } from "../domain/seo";
import { EditionProvider, useEdition } from "../components/edition";
import { liveEnglishEdition } from "../domain/editions";
import { translate } from "../domain/i18n";
export const Route = createRootRoute({
  beforeLoad: () => getSeoSettings(),
  loader: async ({ context }) => ({ partner: await getCompany({ data: "mediasped" }), ...context }),
  head: ({ loaderData, matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: translate(loaderData?.edition.locale ?? "en", "Logistics Slovenia — find your logistics partner") },
      {
        name: "description",
        content:
          translate(loaderData?.edition.locale ?? "en", "Find local freight forwarders and logistics providers in Slovenia. Browse services, coverage, and company details."),
      },
      { name: "robots", content: robotsDirective(loaderData?.indexingEnabled ?? false, matches.at(-1)?.pathname ?? "/", matches.at(-1)?.search ?? {}, matches.every(match => match.status === "success")) },
      { name: "theme-color", content: "#252c2f" },
    ],
    links: [{ rel: "stylesheet", href: stylesheet }, { rel: "stylesheet", href: countryStylesheet }, { rel: "stylesheet", href: adminStylesheet }, { rel: "stylesheet", href: blogStylesheet }, { rel: "stylesheet", href: featuredStylesheet }],
  }),
  component: Root,
  notFoundComponent: RootNotFound,
  errorComponent: RootError,
});

function RootNotFound() {
  const { edition } = Route.useRouteContext();
  const t = (message: string) => translate(edition?.locale ?? "en", message);
  return (
    <div className="empty-state">
      <h1>{t("That page isn’t here.")}</h1>
      <p>{t("Find the right partner in the company directory.")}</p>
      <Link className="button dark" to="/companies" search={emptySearch}>
        {t("Browse companies")}
      </Link>
    </div>
  );
}
function RootError({ error, reset }: { error: unknown; reset: () => void }) {
  const context = Route.useRouteContext();
  const t = (message: string) => translate(context?.edition?.locale ?? "en", message);
  return (
    <div className="empty-state">
      <h1>{t("We couldn’t load this page.")}</h1>
      <p>
        {import.meta.env.DEV && error instanceof Error
          ? error.message
          : t("Please try again.")}
      </p>
      <button className="button dark" onClick={reset}>
        {t("Try again")}
      </button>
    </div>
  );
}
function Root() {
  const { partner, edition } = Route.useLoaderData();
  return <EditionProvider edition={edition ?? liveEnglishEdition}><RootDocument partner={partner}/></EditionProvider>;
}
function RootDocument({ partner }: { partner: Awaited<ReturnType<typeof getCompany>> }) {
  const { edition, locale, t } = useEdition();
  const origin = edition.canonicalOrigin;
  return (
    <html lang={locale}>
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@graph": [{ "@type": "Organization", "@id": `${origin}/#organization`, name: "Logistics Slovenia", url: origin }, { "@type": "WebSite", "@id": `${origin}/#website`, name: "Logistics Slovenia", url: origin, inLanguage: locale, publisher: { "@id": `${origin}/#organization` } }] }) }}/>
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          {t("Skip to content")}
        </a>
        <FeaturedPartnerContext.Provider value={partner}><Outlet /></FeaturedPartnerContext.Provider>
        <Scripts />
      </body>
    </html>
  );
}
