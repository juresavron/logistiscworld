import { createFileRoute, Link } from "@tanstack/react-router";
import { AdminLayout, AdminLogin } from "../components/admin";
import { EditionContext } from "../i18n/context";
import { defaultSettings, editions, type Locale } from "../i18n/editions";
import corpus from "../i18n/corpus.json";
import cs from "../i18n/messages/cs.json";
import de from "../i18n/messages/de.json";
import hu from "../i18n/messages/hu.json";
import it from "../i18n/messages/it.json";
import pl from "../i18n/messages/pl.json";
import sk from "../i18n/messages/sk.json";
import { getAdminSession } from "../server/admin";

const dictionaries: Readonly<Record<Exclude<Locale, "en">, Readonly<Record<string, string>>>> = { cs, de, hu, it, pl, sk };

export const Route = createFileRoute("/admin_/editions")({
  loader: async () => ({ session: await getAdminSession() }),
  staleTime: 0,
  head: () => ({ meta: [
    { title: "Language editions | Logistics Slovenia" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: Page,
});

function Page() {
  const { session } = Route.useLoaderData();
  return <EditionContext.Provider value={defaultSettings}><div lang="en">
    {session.user ? <AdminLayout user={session.user}>
      <div className="admin-page-heading">
        <div><span className="workspace-label">SOURCE-MANAGED EDITIONS</span><h1>Language editions</h1><p>One Slovenian company catalog, presented for different language audiences.</p></div>
        <Link className="button outline" to="/admin/overview">Overview</Link>
      </div>

      <div className="admin-stats" aria-label="Configuration inventory">
        <div><span>Production editions</span><strong>{editions.length}</strong><small>Canonical domains in application source</small></div>
        <div><span>Translation dictionaries</span><strong>{Object.keys(dictionaries).length}</strong><small>Full public-content message catalogs</small></div>
        <div><span>English source corpus</span><strong>{corpus.length}</strong><small>Source messages in the content inventory</small></div>
      </div>

      <section className="submission-review" aria-labelledby="edition-status-notes">
        <h2 id="edition-status-notes">Production policy and domain checks</h2>
        <p>All seven language domains are configured as active production editions. Public pages on their canonical origins are eligible for indexing when <code>PUBLIC_INDEXING_ENABLED</code> is enabled and the company database is configured. Private routes and filtered search pages retain their indexing restrictions.</p>
        <p>This describes application policy. DNS, TLS certificate, Cloudflare route and current service health are not polled by this page. Domain assignments and indexing policy are source-managed; changes take effect through code review and deployment.</p>
      </section>

      <div className="catalog-panel">
        <div className="catalog-toolbar"><span>{editions.length} configured production editions</span><Link className="text-link" to="/admin">Company catalog</Link></div>
        <div className="table-scroll"><table className="catalog-table">
          <caption>Configured language domains and public-content message inventory</caption>
          <thead><tr><th>Language edition</th><th>Domain aliases</th><th>Company catalog</th><th>Content message inventory</th><th>Application policy</th></tr></thead>
          <tbody>{editions.map(edition => {
            const dictionaryKeys = edition.locale === "en" ? null : Object.keys(dictionaries[edition.locale]).length;
            const apex = new URL(edition.origin).hostname;
            return <tr key={edition.origin}>
              <td data-label="Language edition"><strong>{edition.language}</strong><small>Locale: {edition.locale}</small></td>
              <td data-label="Domain aliases"><div><code>{apex}</code></div><div><code>www.{apex}</code></div></td>
              <td data-label="Company catalog">Slovenia (SI)<small>Shared catalog</small></td>
              <td data-label="Content message inventory">{dictionaryKeys === null ? <><span>{corpus.length} English source messages</span><small>No separate English translation dictionary</small></> : <><span>{dictionaryKeys} dictionary keys</span><small>Full public-content message catalog</small></>}</td>
              <td data-label="Application policy"><span className="status-pill approved">Active production edition</span><small>Canonical public pages index eligible; runtime checks required</small></td>
            </tr>;
          })}</tbody>
        </table></div>
      </div>

      <section className="submission-review" aria-labelledby="content-inventory">
        <h2 id="content-inventory">Content inventory and the legacy English domain</h2>
        <p>Dictionary key counts inventory the public-content message catalogs, including interface and editorial content. They are not translation completion percentages, quality scores or evidence of a current language review. English uses the source corpus without a separate translation dictionary.</p>
        <p>The canonical English origin is <code>{defaultSettings.edition.origin}</code>. Public requests to <code>logisticsworld.eu</code> redirect there with HTTP 301. The legacy domain retains its administrator and server-function paths to preserve sessions on their original host; it is not an eighth language edition.</p>
        <Link className="text-link" to="/admin">Return to the company catalog</Link>
      </section>
    </AdminLayout> : <AdminLogin configured={session.configured}/>}
  </div></EditionContext.Provider>;
}
