import { EditionContext, useEdition } from "../i18n/context";
import { defaultSettings, editions } from "../i18n/editions";
import { emptySearch } from "../domain/search";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Globe2, Menu, X } from "lucide-react";

export function DirectoryBrand() {
  return <Link to="/" search={emptySearch} className="directory-wordmark" aria-label="Freight Slovenia home">
    <EditionContext.Provider value={defaultSettings}>
      <span className="wordmark-symbol" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M7 7h19v5H12v5h11v5H12v7H7V7Z" fill="currentColor"/><path d="M22 25h4v4h-4z" fill="currentColor"/></svg></span>
      <span className="wordmark-type">FREIGHT<span>SLOVENIA</span></span>
    </EditionContext.Provider>
  </Link>;
}
export function Brand() { return <DirectoryBrand/>; }

function LanguageSelect() {
  const { edition } = useEdition();
  return <label className="language-control"><Globe2 size={17} aria-hidden="true"/><span className="sr-only">Language</span>
    <select className="edition-language" aria-label="Language" value={edition.locale} onChange={event => {
      const target = editions.find(item => item.locale === event.target.value);
      if (target) window.location.assign(target.origin + window.location.pathname + window.location.search + window.location.hash);
    }}>{editions.map(item => <option key={item.locale} value={item.locale} lang={item.locale}>{item.language}</option>)}</select>
  </label>;
}

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { edition } = useEdition();
  const [menu, setMenu] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    if (!menu) return;
    header.current?.querySelector<HTMLElement>("#main-navigation a")?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenu(false); menuButton.current?.focus(); }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenu(false);
    };
    const desktop = window.matchMedia("(min-width: 1200px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenu(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menu]);
  const closeMenu = () => setMenu(false);
  return <div className="country-site">
    <div className="edition-utility"><div className="wrap"><span>SLOVENIA / FREIGHT & LOGISTICS</span><span>Slovenian companies · Direct contact</span></div></div>
    <header ref={header} className="site-header" data-menu-open={menu} onBlur={event => { if (menu && event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setMenu(false); }}><div className="nav-inner">
      <DirectoryBrand/>

      <nav id="main-navigation" className={menu ? "main-nav open" : "main-nav"} aria-label="Main navigation" onBlur={event => {
        if (menu && event.relatedTarget instanceof Node && !header.current?.contains(event.relatedTarget)) setMenu(false);
      }}>
        <Link to="/companies" search={{ ...emptySearch, office: "SI" }} data-active={path === "/" || path.startsWith("/companies")} aria-current={path === "/companies" ? "page" : path === "/" || path.startsWith("/companies") ? "true" : undefined} onClick={closeMenu}>Find a company</Link>
        <Link to="/services" data-active={path.startsWith("/services")} aria-current={path === "/services" ? "page" : path.startsWith("/services") ? "true" : undefined} onClick={closeMenu}>Services</Link>
        <Link to="/locations" data-active={path.startsWith("/locations")} aria-current={path === "/locations" ? "page" : path.startsWith("/locations") ? "true" : undefined} onClick={closeMenu}>Locations</Link>
        <Link to="/blog" data-active={path.startsWith("/blog")} aria-current={path === "/blog" ? "page" : path.startsWith("/blog") ? "true" : undefined} onClick={closeMenu}>Blog</Link>
        <Link className="mobile-listing-link" to="/submit-company" onClick={closeMenu}>List a company</Link>
      </nav>
      <div className="nav-actions"><LanguageSelect/><Link className="listing-link" to="/submit-company">List a company</Link><button ref={menuButton} type="button" className="icon-button mobile-menu" aria-expanded={menu} aria-controls="main-navigation" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}>{menu ? <X size={22}/> : <Menu size={22}/>}</button></div>
    </div></header>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="directory-footer"><div className="wrap">
      <div className="directory-footer-top">
        <div className="footer-identity"><DirectoryBrand/><p>A practical directory for finding<br/>logistics expertise in Slovenia.</p></div>
        <nav className="footer-links" aria-label="Company directory"><span>Find a company</span><Link to="/companies" search={emptySearch}>Company directory</Link><Link to="/services">Services</Link><Link to="/locations">Locations</Link></nav>
        <nav className="footer-links" aria-label="Resources"><span>Practical guides</span><Link to="/blog">All guides</Link><Link to="/methodology">Our approach</Link><Link to="/submit-company">List your company</Link></nav>
      </div>
      <nav className="footer-editions" aria-label="Language">{editions.map(item => <a key={item.locale} href={item.origin + path} hrefLang={item.locale} lang={item.locale} data-current={item.locale === edition.locale}>{item.language}</a>)}</nav>
      <div className="directory-footer-bottom"><span>© {new Date().getFullYear()} <EditionContext.Provider value={defaultSettings}>Freight Slovenia</EditionContext.Provider></span><span>Slovenia / {edition.language}</span></div>
    </div></footer>
  </div>;
}
