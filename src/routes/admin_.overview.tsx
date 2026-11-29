import { createFileRoute } from "@tanstack/react-router";
import { AdminLayout, AdminLogin } from "../components/admin";
import { AdminOverview } from "../components/admin-overview";
import { EditionProvider } from "../components/edition";
import { liveEnglishEdition } from "../domain/editions";
import { getAdminCatalog, getAdminSession } from "../server/admin";
import { getSubmissionInbox } from "../server/submissions";

export const Route = createFileRoute("/admin_/overview")({
  loader: async () => {
    const session = await getAdminSession();
    if (!session.user) return { session, entries: [], pendingSubmissions: null };
    // Existing server functions independently enforce active membership. Both
    // editors and administrators may review submissions under the SQL policies.
    const [entries, inbox] = await Promise.all([
      getAdminCatalog(),
      getSubmissionInbox({ data: { status: "pending", page: 1 } }),
    ]);
    return { session, entries, pendingSubmissions: inbox.total };
  },
  staleTime: 0,
  head: () => ({ meta: [{ title: "Overview | Logistics Slovenia" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: Page,
});

function Page() {
  const { session, entries, pendingSubmissions } = Route.useLoaderData();
  return <EditionProvider edition={liveEnglishEdition}><div lang="en">
    {session.user && pendingSubmissions !== null
      ? <AdminLayout user={session.user}><AdminOverview entries={entries} pendingSubmissions={pendingSubmissions} user={session.user}/></AdminLayout>
      : <AdminLogin configured={session.configured}/>}
  </div></EditionProvider>;
}
