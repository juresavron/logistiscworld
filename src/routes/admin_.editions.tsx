import { createFileRoute, Link } from "@tanstack/react-router";
import { AdminLayout, AdminLogin } from "../components/admin";
import { EditionProvider } from "../components/edition";
import { liveEnglishEdition, siteEditions, type EditionLocale } from "../domain/editions";
import { dictionaries } from "../domain/i18n";
import { getAdminSession } from "../server/admin";

const languageNames: Readonly<Record<EditionLocale, string>> = {
  en: "English",
  de: "German",
  it: "Italian",
  hu: "Hungarian",
  cs: "Czech",
  sk: "Slovak",
  pl: "Polish",
};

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
  return <EditionProvider edition={liveEnglishEdition}><div lang="en">
    {session.user ? <AdminLayout user={session.user}>
      <div className="admin-page-heading">
        <div><span className="workspace-label">SOURCE-MANAGED EDITIONS</span><h1>Language editions</h1><p>One Slovenian company catalog, presented for different language audiences.</p></div>
        <Link className="button outline" to="/admin/overview">Overview</Link>
      </div>

      <div className="admin-stats" aria-label="Configuration inventory">
        <div><span>Configured editions</span><strong>{siteEditions.length}</strong><small>Domain entries in application source</small></div>
        <div><span>Live baseline</span><strong>{siteEditions.filter(edition => edition.status === "live").length}</strong><small>Existing English edition; current health unverified</small></div>
        <div><span>Release pending</span><strong>{siteEditions.filter(edition => edition.status !== "live").length}</strong><small>Translation, review and domain checks remain</small></div>
      </div>

      <section className="submission-review" aria-labelledby="edition-status-notes">
        <h2 id="edition-status-notes">Release status and domain checks</h2>
        <p>The seven new domains are registered according to the owner’s supplied list. Their DNS, TLS certificates and Cloudflare routes have not been verified here. The existing English site is shown as the live baseline; this page does not perform a current availability or health check.</p>
        <p>Domain assignments and release status are source-managed. Changes take effect through code review and deployment.</p>
      </section>

      <div className="catalog-panel">
        <div className="catalog-toolbar"><span>{siteEditions.length} configured editions</span><Link className="text-link" to="/admin">Company catalog</Link></div>
        <div className="table-scroll"><table className="catalog-table">
          <caption>Configured language domains and interface draft inventory</caption>
          <thead><tr><th>Language edition</th><th>Configured domain aliases</th><th>Company catalog</th><th>Interface draft inventory</th><th>Release status</th></tr></thead>
          <tbody>{siteEditions.map(edition => {
            const dictionaryKeys = edition.locale === "en" ? null : Object.keys(dictionaries[edition.locale]).length;
            return <tr key={edition.canonicalOrigin}>
              <td data-label="Language edition"><strong>{languageNames[edition.locale]}</strong><small>Locale: {edition.locale}</small></td>
              <td data-label="Configured domain aliases">{edition.hostnames.map(hostname => <div key={hostname}><code>{hostname}</code></div>)}</td>
              <td data-label="Company catalog">Slovenia ({edition.catalogCountry})<small>Shared catalog</small></td>
              <td data-label="Interface draft inventory">{dictionaryKeys === null ? <><span>English source interface</span><small>No separate translation dictionary</small></> : <><span>{dictionaryKeys} dictionary keys</span><small>Draft interface messages; review pending</small></>}</td>
              <td data-label="Release status"><span className={`status-pill ${edition.status === "live" ? "approved" : ""}`}>{edition.status === "live" ? "Live English baseline" : "Translation and release pending"}</span><small>{edition.status === "live" ? "Current health unverified" : "Noindex until release approval"}</small></td>
            </tr>;
          })}</tbody>
        </table></div>
      </div>

      <section className="submission-review" aria-labelledby="translation-review">
        <h2 id="translation-review">What still needs translation and review</h2>
        <p>Dictionary key counts describe the interface draft inventory. They are not a translation completion percentage, a quality score or evidence of native-language review. English uses the source interface messages, including on its pending new domain.</p>
        <p>Company descriptions, source notes, blog articles, shipping guides and methodology content remain English and need a separate translation and editorial review. Contact details, addresses and source facts must be preserved.</p>
        <p>All seven new editions remain behind noindex release gates. Registration and an interface dictionary do not establish that an edition is ready for search indexing or public release.</p>
        <Link className="text-link" to="/admin">Return to the company catalog</Link>
      </section>
    </AdminLayout> : <AdminLogin configured={session.configured}/>}
  </div></EditionProvider>;
}
