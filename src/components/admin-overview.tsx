import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import type { AdminSession, CatalogEntry } from "../domain/catalog";
import { siteEditions } from "../domain/editions";

export function AdminOverview({ entries, pendingSubmissions, user }: {
  entries: CatalogEntry[];
  pendingSubmissions: number;
  user: NonNullable<AdminSession["user"]>;
}) {
  const drafts = entries.filter(entry => !entry.archived &&
    (!entry.published || JSON.stringify(entry.draft) !== JSON.stringify(entry.published)));
  const published = entries.filter(entry => entry.published && !entry.archived).length;
  const archived = entries.filter(entry => entry.archived).length;
  const pendingEditions = siteEditions.filter(edition => edition.status !== "live").length;
  const recentDrafts = [...drafts].sort((a, b) => b.savedAt.localeCompare(a.savedAt)).slice(0, 5);
  const savedDate = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Ljubljana",
  });

  return <>
    <div className="admin-page-heading">
      <div><span className="workspace-label">WORKSPACE</span><h1>Overview</h1><p>The work that needs your attention.</p></div>
      <Link className="button dark" to="/admin/companies/$id" params={{ id: "new" }}><Plus size={17} aria-hidden="true"/>Add company</Link>
    </div>
    <section className="admin-overview-grid" aria-label="Catalog and submission counts">
      <Link className="admin-overview-card" to="/admin/submissions" search={{ status: "pending", page: 1 }}>
        <h2>Pending submissions</h2><strong>{pendingSubmissions}</strong><p>Review requests and prepare private company drafts.</p><span>Open review inbox <ArrowUpRight size={15} aria-hidden="true"/></span>
      </Link>
      <Link className="admin-overview-card" to="/admin">
        <h2>Drafts to review</h2><strong>{drafts.length}</strong><p>Unpublished profiles and saved changes awaiting publication.</p><span>Open company catalog <ArrowUpRight size={15} aria-hidden="true"/></span>
      </Link>
      <Link className="admin-overview-card" to="/admin">
        <h2>Published listings</h2><strong>{published}</strong><p>Company profiles available to public directory searches.</p><span>Manage published companies <ArrowUpRight size={15} aria-hidden="true"/></span>
      </Link>
      <Link className="admin-overview-card" to="/admin">
        <h2>Archived profiles</h2><strong>{archived}</strong><p>Retained in the shared catalog and removed from publication.</p><span>Review company catalog <ArrowUpRight size={15} aria-hidden="true"/></span>
      </Link>
    </section>
    <p className="admin-overview-role">{user.role === "administrator"
      ? "You can save drafts, review submissions, publish companies and archive listings."
      : "You can save drafts and review submissions. An administrator must publish or archive company listings."} All language editions use this shared Slovenian company catalog.</p>

    <div className="admin-overview-work">
      <section className="catalog-panel" aria-labelledby="overview-drafts">
        <div className="catalog-toolbar"><div><h2 id="overview-drafts">Recent draft work</h2><p>Latest saved unpublished changes in the shared catalog.</p></div><Link className="text-link" to="/admin">View catalog <ArrowUpRight size={15} aria-hidden="true"/></Link></div>
        {recentDrafts.length ? <div className="table-scroll"><table className="catalog-table">
          <thead><tr><th>Company</th><th>Saved</th><th>Status</th><th><span className="sr-only">Action</span></th></tr></thead>
          <tbody>{recentDrafts.map(entry => <tr key={entry.draft.id}>
            <td data-label="Company"><strong>{entry.draft.name || "Untitled company"}</strong></td>
            <td data-label="Saved"><time dateTime={entry.savedAt}>{savedDate.format(new Date(entry.savedAt))}</time></td>
            <td data-label="Status"><span className="status-pill">{entry.published ? "Unpublished changes" : "Not yet published"}</span></td>
            <td><Link className="text-link" to="/admin/companies/$id" params={{ id: entry.draft.id }}>Review draft <ArrowUpRight size={15} aria-hidden="true"/></Link></td>
          </tr>)}</tbody>
        </table></div> : <div className="empty-state"><h3>No drafts awaiting review</h3><p>Review incoming submissions or add a company to start a private draft.</p></div>}
      </section>
      <section className="catalog-panel" aria-labelledby="overview-editions">
        <div className="catalog-toolbar"><div><h2 id="overview-editions">Language editions</h2><p>{pendingEditions} registered domains in preparation.</p></div></div>
        <div className="admin-overview-checklist">
          <p>Review the interface dictionaries, English source content and release requirements before enabling a new edition.</p>
          <ul><li>All editions list companies in Slovenia.</li><li>New domains remain excluded from indexing in the application.</li><li>Registration does not confirm DNS, TLS or deployment readiness.</li></ul>
          <Link className="button outline" to="/admin/editions">Review language editions <ArrowUpRight size={15} aria-hidden="true"/></Link>
        </div>
      </section>
    </div>
  </>;
}
