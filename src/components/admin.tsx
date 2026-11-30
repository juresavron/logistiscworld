import { emptySearch } from "../domain/search";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  CircleHelp,
  LayoutGrid,
  BarChart3,
  Plus,
  Search,
  Inbox,
  Globe,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DirectoryBrand } from "./layout";
import { signIn, signOut } from "../server/admin";
import type { AdminSession, CatalogEntry } from "../domain/catalog";
import { countryName } from "../domain/company";
import { EditionContext } from "../i18n/context";
import { defaultSettings, editions } from "../i18n/editions";

import { Monogram } from "./ui";

export function AdminLogin({ configured }: { configured: boolean }) {
  return <EditionContext.Provider value={defaultSettings}><AdminLoginForm configured={configured}/></EditionContext.Provider>;
}
function AdminLoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [error, setError] = useState(""), [busy, setBusy] = useState(false);
  return <main className="admin-signin" id="main-content">
    <DirectoryBrand />
    <h1>Company management</h1>
    {configured ? <form onSubmit={async event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      setBusy(true); setError("");
      try { await signIn({ data: { email: String(form.get("email")), password: String(form.get("password")) } }); await router.invalidate(); }
      catch (error) { setError(error instanceof Error ? error.message : "Sign-in failed. Please retry."); }
      finally { setBusy(false); }
    }}>
      <p>Sign in with your authorized editor account.</p>
      <label className="field"><span>Email</span><input name="email" type="email" autoComplete="username" required maxLength={254}/></label>
      <label className="field"><span>Password</span><input name="password" type="password" autoComplete="current-password" required maxLength={256}/></label>
      {error && <p role="alert">{error}</p>}
      <button className="button dark" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form> : <p>Company management is awaiting database setup. Existing company listings remain available in the directory.</p>}
    <Link to="/" search={emptySearch}>Return to the directory</Link>
  </main>;
}
export function AdminLayout({ children, user, analyticsFilter }: { children: React.ReactNode; user: NonNullable<AdminSession["user"]>; analyticsFilter?: {locale: "all" | "en" | "de" | "it" | "hu" | "cs" | "sk" | "pl"; onChange: (locale: "all" | "en" | "de" | "it" | "hu" | "cs" | "sk" | "pl") => void} }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const path = useRouterState({ select: state => state.location.pathname });
  const [collapsed, setCollapsed] = useState(false), [mobileOpen, setMobileOpen] = useState(false);
  const [selectedOrigin, setSelectedOrigin] = useState("all");
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const preferenceKey = "logistics-slovenia:admin-edition";
  const languageNames = { en: "English", de: "German", it: "Italian", hu: "Hungarian", cs: "Czech", sk: "Slovak", pl: "Polish" };
  const effectiveOrigin = analyticsFilter ? editions.find(e=>e.locale===analyticsFilter.locale)?.origin ?? "all" : selectedOrigin;
  const selectedEdition = editions.find(edition => edition.origin === effectiveOrigin);
  const pageTitle = path === "/admin/analytics" ? "Analytics" : path === "/admin/overview" ? "Overview" : path === "/admin/editions" ? "Language editions"
    : path === "/admin/submissions" ? "Company submissions" : path.startsWith("/admin/companies/") ? "Company editor" : "Company catalog";
  useEffect(() => { setMobileOpen(false); }, [path]);
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(preferenceKey);
      if (saved && editions.some(edition => edition.origin === saved)) setSelectedOrigin(saved);
    } catch { /* Selection is a convenience, not authorization or saved catalog state. */ }
  }, []);
  const changeEdition = (value: string) => {
    if (value !== "all" && !editions.some(edition => edition.origin === value)) return;
    setSelectedOrigin(value);
    if (analyticsFilter) analyticsFilter.onChange(editions.find(e=>e.origin===value)?.locale ?? "all");
    try { sessionStorage.setItem(preferenceKey, value); } catch { /* Private browsing may reject preferences. */ }
  };
  return (
    <EditionContext.Provider value={defaultSettings}><div lang="en" className={`admin-shell${collapsed ? " admin-shell--collapsed" : ""}`}>
      <aside className="admin-sidebar">
        <DirectoryBrand />
        <span className="workspace-label">Slovenia · Admin panel</span>
        <nav id="admin-navigation" aria-label="Admin navigation" data-open={mobileOpen} onClick={() => setMobileOpen(false)} onKeyDown={event => {
          if (event.key === "Escape") { setMobileOpen(false); mobileToggle.current?.focus(); }
        }}>
          <div className="admin-nav-group"><span className="admin-nav-label">Workspace</span>
            <Link to="/admin/overview" aria-label="Overview" title="Overview"><LayoutGrid size={18}/><span className="admin-nav-text">Overview</span></Link>
            {user.role === "administrator" && <Link to="/admin/analytics" search={{days:7,locale:"all"}} aria-label="Analytics" title="Analytics"><BarChart3 size={18}/><span className="admin-nav-text">Analytics</span></Link>}
          </div>
          <div className="admin-nav-group"><span className="admin-nav-label">Operations</span>
            <Link to="/admin/submissions" search={{ status: "pending", page: 1 }} aria-label="Company submissions" title="Company submissions"><Inbox size={18}/><span className="admin-nav-text">Company submissions</span></Link>
          </div>
          <div className="admin-nav-group"><span className="admin-nav-label">Content</span>
            <Link to="/admin" activeOptions={{ exact: true }} aria-label="Company catalog" title="Company catalog"><Building2 size={18}/><span className="admin-nav-text">Company catalog</span></Link>
            <Link to="/admin/companies/$id" params={{ id: "new" }} aria-label="Add company" title="Add company"><Plus size={18}/><span className="admin-nav-text">Add company</span></Link>
          </div>
          <div className="admin-nav-group"><span className="admin-nav-label">Site tools</span>
            <Link to="/admin/editions" aria-label="Language editions" title="Language editions"><Globe size={18}/><span className="admin-nav-text">Language editions</span></Link>
            <Link to="/methodology" aria-label="Publishing approach" title="Publishing approach"><CircleHelp size={18}/><span className="admin-nav-text">Publishing approach</span></Link>
          </div>
        </nav>
        <div className="admin-sidebar-bottom">
          <span className="sample-label">{user.role === "administrator" ? "ADMINISTRATOR" : "EDITOR"}</span>
          <p className="admin-account-email">{user.email}</p>
          <Link to="/" search={emptySearch} aria-label="View public directory" title="View public directory"><ArrowUpRight size={15}/><span className="admin-nav-text">View public directory</span></Link>
        </div>
      </aside>
      <div className="admin-main">
        <div className="admin-topbar">
          <button className="icon-button admin-sidebar-toggle" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen size={18}/> : <PanelLeftClose size={18}/>}</button>
          <button ref={mobileToggle} className="icon-button admin-mobile-nav-toggle" aria-label={mobileOpen ? "Close admin navigation" : "Open admin navigation"} aria-expanded={mobileOpen} aria-controls="admin-navigation" onClick={() => setMobileOpen(!mobileOpen)}><Menu size={19}/></button>
          <nav className="admin-breadcrumb" aria-label="Admin breadcrumbs"><Link to="/admin/overview">Admin</Link><ChevronRight size={14}/><span aria-current="page">{pageTitle}</span></nav>
          <label className="admin-edition-picker"><Globe size={15}/><select aria-label="Edition context" value={effectiveOrigin} onChange={event => changeEdition(event.target.value)}>
            <option value="all">{analyticsFilter ? "All editions · Analytics" : "All editions · Shared catalog"}</option>
            {editions.map(edition => <option key={edition.origin} value={edition.origin}>{languageNames[edition.locale]} — {new URL(edition.origin).hostname}</option>)}
          </select></label>
          <button className="text-link admin-signout" aria-label="Sign out" onClick={async () => { try { await signOut(); await router.invalidate(); } catch { setError("Could not sign out. Please retry."); } }}><LogOut size={15}/><span>Sign out</span></button>
        </div>
        <div className="admin-demo-note">
          <strong>{selectedEdition ? `${languageNames[selectedEdition.locale]} · ${new URL(selectedEdition.origin).hostname}` : "Shared Slovenian catalog"}</strong>
          <span>{analyticsFilter ? " Audience and quote activity for the selected language editions." : " Company edits apply across editions. Draft changes become public only after publication."}</span>
          {selectedEdition && !analyticsFilter && <span> The selected edition uses the shared catalog; this selector does not check domain health.</span>}
          {error && <span role="alert">{error}</span>}
        </div>
        <main id="main-content" className="admin-content">
          {children}
        </main>
      </div>
    </div></EditionContext.Provider>
  );
}
export function AdminCatalog({ entries }: { entries: CatalogEntry[] }) {
  const [q, setQ] = useState(""), [filter, setFilter] = useState("all");
  const rows = entries.filter(record => record.draft.name.toLowerCase().includes(q.toLowerCase()) &&
    (filter === "all" || (filter === "drafts" && !record.archived && (!record.published || JSON.stringify(record.draft) !== JSON.stringify(record.published))) ||
    (filter === "ready" && record.published && !record.archived) || (filter === "archived" && record.archived)))
    .map(record => ({ company: record.draft, record }));
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <h1>Company catalog</h1>
          <p>Manage Slovenian company profiles, services and contact details.</p>
        </div>
        <Link
          className="button dark"
          to="/admin/companies/$id"
          params={{ id: "new" }}
        >
          <Plus size={17} />
          Add company
        </Link>
      </div>
      <div className="admin-stats">
        <div>
          <span>Company catalog</span>
          <strong>{entries.length}</strong>
          <small>Listed Slovenian companies</small>
        </div>
        <div>
          <span>Saved drafts</span>
          <strong>{entries.filter(entry => !entry.archived && (!entry.published || JSON.stringify(entry.draft) !== JSON.stringify(entry.published))).length}</strong>
          <small>Awaiting publication</small>
        </div>
        <div>
          <span>Published listings</span>
          <strong>
            {entries.filter(entry => entry.published && !entry.archived).length}
          </strong>
          <small>Visible in the public directory</small>
        </div>
      </div>
      <div className="catalog-panel">
        <div className="catalog-toolbar">
          <label className="inline-search">
            <Search size={17} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search company catalog"
              placeholder="Find a company…"
            />
          </label>
          <select
            aria-label="Filter company status"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All companies</option>
            <option value="drafts">Saved drafts</option>
            <option value="ready">Published listings</option><option value="archived">Archived</option>
          </select>
        </div>
        <div className="table-scroll">
          <table className="catalog-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Office</th>
                <th>Services</th>
                <th>Workspace status</th>
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ company: c, record }) => (
                <tr key={c.id}>
                  <td>
                    <div className="table-company">
                      <Monogram company={c} />
                      <div>
                        <strong>{c.name || "Untitled company"}</strong>
                        <span>{c.types[0] ?? "Company type not set"}</span>
                      </div>
                    </div>
                  </td>
                  <td data-label="Office">
                    {c.offices[0]?.city || "Not set"}
                    <small>{countryName(c.offices[0]?.country ?? "")}</small>
                  </td>
                  <td data-label="Services">{c.services.length} services</td>
                  <td data-label="Status">
                    <span
                      className={`status-pill ${record?.published ? "approved" : ""}`}
                    >
                      {record.archived ? "Archived" : record.published ? "Published listing" : "Draft saved"}
                    </span>
                  </td>
                  <td>
                    <Link
                      className="text-link"
                      to="/admin/companies/$id"
                      params={{ id: c.id }}
                    >
                      Edit <ArrowUpRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="empty-state">
            <h2>No matching companies</h2>
            <button
              className="button outline"
              onClick={() => {
                setQ("");
                setFilter("all");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
        <div className="catalog-footer">
          <span>{rows.length} companies · Shared catalog</span><span></span>
        </div>
      </div>
    </>
  );
}
