import { EditionContext, useEdition } from "../i18n/context";
import { defaultSettings, editions, translate } from "../i18n/editions";
import { emptySearch } from "../domain/search";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, MoveUpRight } from "lucide-react";

export function Brand() {
  return (
    <Link to="/" search={emptySearch} className="brand" aria-label="Logistics Slovenia home">
      <EditionContext.Provider value={defaultSettings}>
      <span className="brand-icon">
        <MoveUpRight size={23} strokeWidth={2.5} />
      </span>
      logistics<span className="brand-light">slovenia</span>
      <span className="brand-dot">.</span>
      </EditionContext.Provider>
    </Link>
  );
}
export function DirectoryBrand() {
  // The proper brand stays constant; the surrounding link label still uses the
  // request's language through the automatic JSX translation runtime.
  return <Link to="/" search={emptySearch} className="directory-wordmark" aria-label="Logistics Slovenia home"><EditionContext.Provider value={defaultSettings}><span className="wordmark-symbol" aria-hidden="true"><i/><i/><i/></span><span>LOGISTICS<span>SLOVENIA</span></span></EditionContext.Provider></Link>;
}
export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { edition, messages } = useEdition();
  const [menu, setMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => setMenu(false), [path]);
  return <div className="country-site">
    <div className="edition-utility"><span data-edition-label={translate("Slovenia", messages)}>LOGISTICS SLOVENIA <span className="utility-slash">/</span> SLOVENIA</span><span>Slovenian companies · Direct contact</span></div>
    <header className="site-header"><div className="nav-inner">
      <DirectoryBrand />
      <nav id="main-navigation" className={menu ? "main-nav open" : "main-nav"} aria-label="Main navigation" onKeyDown={e => { if (e.key === "Escape") { setMenu(false); menuButton.current?.focus(); } }}>
        <Link to="/companies" search={{...emptySearch, office:"SI"}} data-active={path === "/" || path.startsWith("/companies")} onClick={()=>setMenu(false)}>Find a company</Link>
        <Link to="/services" data-active={path.startsWith("/services")} onClick={()=>setMenu(false)}>Services</Link>
        <Link to="/locations" data-active={path.startsWith("/locations")} onClick={()=>setMenu(false)}>Locations</Link>
        <Link to="/blog" data-active={path.startsWith("/blog")} onClick={()=>setMenu(false)}>Blog</Link>
      </nav>
      <div className="nav-actions"><select className="edition-language" aria-label="Language" value={edition.locale} onChange={event => { const target = editions.find(item => item.locale === event.target.value); if (target) window.location.assign(target.origin + window.location.pathname + window.location.search + window.location.hash); }}>{editions.map(item => <option key={item.locale} value={item.locale} lang={item.locale}>{item.language}</option>)}</select><Link className="listing-link" to="/submit-company">List a company <ArrowUpRight size={16}/></Link><button ref={menuButton} className="icon-button mobile-menu" aria-expanded={menu} aria-controls="main-navigation" aria-label={menu?"Close menu":"Open menu"} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
    </div></header>
    <main id="main-content">{children}</main>
    <footer className="directory-footer"><div className="wrap"><div className="directory-footer-top"><DirectoryBrand/><p>A practical directory for finding<br/>logistics expertise in Slovenia.</p><Link to="/submit-company">List your company <ArrowUpRight size={18}/></Link></div><div className="directory-footer-bottom"><span>© {new Date().getFullYear()} Logistics Slovenia</span><div><Link to="/methodology">Our approach</Link><Link to="/services">Services</Link><Link to="/blog">Blog</Link></div><span>Slovenia / {edition.language}</span></div></div></footer>
  </div>;
}
