import { translate } from "../domain/i18n";
import { pageHead } from "../domain/seo";
import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { PublicLayout } from "../components/layout";
import { Directory } from "../components/directory";
import { normalizeSloveniaSearch } from "../domain/search";
import { getDirectory } from "../server/catalog";
export const Route = createFileRoute("/companies")({
  validateSearch: normalizeSloveniaSearch,
  search: { middlewares: [stripSearchParams(normalizeSloveniaSearch({}))] },
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => getDirectory({ data: deps }),
  head: ({ match }) => pageHead(translate(match.context.edition.locale, "Slovenia Logistics Company Directory"), translate(match.context.edition.locale, "Search Slovenian logistics companies by service, office city and international coverage. View published company profiles and contact providers directly."), "/companies", match.context.edition),
  component: Page,
});
function Page() {
  const result = Route.useLoaderData(),
    navigate = Route.useNavigate();
  return (
    <PublicLayout>
      <Directory
        result={result}
        onChange={(patch) =>
          void navigate({ search: (prev) => ({ ...prev, ...patch }) })
        }
      />
    </PublicLayout>
  );
}
