import { emptySearch } from "../domain/search";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, MoveUpRight } from "lucide-react";
import { useEdition } from "./edition";

export function Brand() {
  const { t } = useEdition();
  return (
    <Link to="/" search={emptySearch} className="brand" aria-label={t("Logistics Slovenia home")}>
      <span className="brand-icon">
        <MoveUpRight size={23} strokeWidth={2.5} />
      </span>
      logistics<span className="brand-light">slovenia</span>
      <span className="brand-dot">.</span>
    </Link>
  );
}
export function DirectoryBrand() {
  const { t } = useEdition();
  return <Link to="/" search={emptySearch} className="directory-wordmark" aria-label={t("Logistics Slovenia home")}><span className="wordmark-symbol" aria-hidden="true"><i/><i/><i/></span><span>LOGISTICS<span>SLOVENIA</span></span></Link>;
}
export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { t, locale } = useEdition();
  const languageName = { en: "English", de: "German", it: "Italian", hu: "Hungarian", cs: "Czech", sk: "Slovak", pl: "Polish" }[locale];
  const [menu, setMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => setMenu(false), [path]);
  return <div className="country-site">
    <div className="edition-utility"><span data-edition-label={t("Slovenia")}>LOGISTICS SLOVENIA <span className="utility-slash">/</span> {t("Slovenia").toLocaleUpperCase(locale)}</span><span>{t("Slovenian companies · Direct contact")}</span></div>
    <header className="site-header"><div className="nav-inner">
      <DirectoryBrand />
      <nav id="main-navigation" className={menu ? "main-nav open" : "main-nav"} aria-label={t("Main navigation")} onKeyDown={e => { if (e.key === "Escape") { setMenu(false); menuButton.current?.focus(); } }}>
        <Link to="/companies" search={{...emptySearch, office:"SI"}} data-active={path === "/" || path.startsWith("/companies")} onClick={()=>setMenu(false)}>{t("Find a company")}</Link>
        <Link to="/services" data-active={path.startsWith("/services")} onClick={()=>setMenu(false)}>{t("Services")}</Link>
        <Link to="/locations" data-active={path.startsWith("/locations")} onClick={()=>setMenu(false)}>{t("Locations")}</Link>
        <Link to="/blog" data-active={path.startsWith("/blog")} onClick={()=>setMenu(false)}>{t("Blog")}</Link>
      </nav>
      <div className="nav-actions"><Link className="listing-link" to="/submit-company">{t("List a company")} <ArrowUpRight size={16}/></Link><button ref={menuButton} className="icon-button mobile-menu" aria-expanded={menu} aria-controls="main-navigation" aria-label={t(menu ? "Close menu" : "Open menu")} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
    </div></header>
    <main id="main-content">{children}</main>
    <footer className="directory-footer"><div className="wrap"><div className="directory-footer-top"><DirectoryBrand/><p>{t("A practical directory for finding logistics expertise in Slovenia.")}</p><Link to="/submit-company">{t("List your company")} <ArrowUpRight size={18}/></Link></div><div className="directory-footer-bottom"><span>© {new Date().getFullYear()} Logistics Slovenia</span><div><Link to="/methodology">{t("Our approach")}</Link><Link to="/services">{t("Services")}</Link><Link to="/blog">{t("Blog")}</Link></div><span>{t("Slovenia")} / {t(languageName)}</span></div></div></footer>
  </div>;
}
