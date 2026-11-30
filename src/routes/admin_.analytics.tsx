import { createFileRoute } from "@tanstack/react-router";
import { AdminLayout, AdminLogin } from "../components/admin";
import { AdminAnalytics } from "../components/admin-analytics";
import { getAdminSession } from "../server/admin";
import { getAnalytics } from "../server/analytics";
import { analyticsFilterSchema } from "../domain/analytics";
import { EditionContext } from "../i18n/context";
import { defaultSettings } from "../i18n/editions";
import { useRouter, useRouterState } from "@tanstack/react-router";

export const Route=createFileRoute("/admin_/analytics")({
  validateSearch:(search)=>analyticsFilterSchema.parse({days:Number(search.days??7),locale:search.locale??"all"}),
  loaderDeps:({search})=>search,
  loader:async({deps})=>{const session=await getAdminSession();return {session,report:session.user?.role==="administrator"?await getAnalytics({data:deps}):null};},
  staleTime:0,
  head:()=>({meta:[{title:"Analytics | Freight Slovenia"},{name:"robots",content:"noindex, nofollow"}]}),
  component:Page,
});
function Page(){
  const {session,report}=Route.useLoaderData(),router=useRouter();
  const busy=useRouterState({select:s=>s.isLoading});
  const navigate=Route.useNavigate();
  return <EditionContext.Provider value={defaultSettings}><div lang="en">{session.user?
    <AdminLayout user={session.user} analyticsFilter={report?{locale:report.filters.locale,onChange:locale=>void navigate({search:{...report.filters,locale}})}:undefined}>
      {report?<AdminAnalytics report={report} onChange={filters=>void navigate({search:filters})} onRefresh={()=>void router.invalidate()} busy={busy}/>:<p>Administrator access is required for analytics.</p>}
    </AdminLayout>:<AdminLogin configured={session.configured}/>}</div></EditionContext.Provider>;
}
