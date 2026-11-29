import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowUpRight, ClipboardList, Container, Ship } from "lucide-react";
import { useState } from "react";
import harbourImage from "../assets/koper-harbour.jpg";
import { blogPosts, readingMinutes, type BlogCategory, type BlogPost } from "../data/blog";
import { emptySearch } from "../domain/search";
import { useEdition } from "./edition";
import { FeaturedPartner } from "./featured-partner";
import { DiscoveryLinks } from "./discovery";

function BlogArtwork({ post, eager = false }: { post: BlogPost; eager?: boolean }) {
  const { t } = useEdition();
  const Icon = post.artwork === "containers" ? Container : ClipboardList;
  return <div className={`blog-artwork blog-artwork--${post.artwork}`} aria-hidden="true">
    {post.artwork === "port" ? <img src={harbourImage} alt="" loading={eager ? "eager" : "lazy"} width="1200" height="800" /> : <><div className="blog-artwork-lines"/><Icon size={90} strokeWidth={1}/><span>{post.artwork === "containers" ? "FCL / LCL" : t("THE SHIPMENT BRIEF")}</span></>}
    <span className="blog-artwork-label">{t("LOGISTICS SLOVENIA / FIELD NOTES")}</span>
  </div>;
}

function PostMeta({ post }: { post: BlogPost }) {
  const { locale, t } = useEdition();
  const date = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${post.publishedAt}T12:00:00Z`));
  return <div className="blog-meta"><span>{t(post.category)}</span><span aria-hidden="true">/</span><time dateTime={post.publishedAt}>{date}</time><span aria-hidden="true">/</span><span>{t("{minutes} min read", { minutes: readingMinutes(post) })}</span></div>;
}

function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  const { t } = useEdition();
  return <article className={`blog-card${featured ? " blog-card--featured" : ""}`}>
    <Link className="blog-card-image" to="/blog/$slug" params={{ slug: post.slug }} aria-label={t("Read: {title}", { title: post.title })} tabIndex={-1}><BlogArtwork post={post} eager={featured}/></Link>
    <div className="blog-card-copy"><PostMeta post={post}/><h2 lang="en"><Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link></h2><p lang="en">{post.description}</p><Link className="blog-read-link" to="/blog/$slug" params={{ slug: post.slug }}>{t("Read the guide")} <ArrowUpRight size={18}/></Link></div>
  </article>;
}

export function BlogListing() {
  const { t } = useEdition();
  const [category, setCategory] = useState<"All" | BlogCategory>("All");
  const posts = blogPosts.filter(post => category === "All" || post.category === category);
  return <>
    <section className="blog-intro"><div className="wrap"><span className="eyebrow">{t("THE LOGISTICS SLOVENIA BLOG")}</span><div className="blog-intro-row"><h1>{t("A clearer view")}<br/>{t("of your next shipment")}<span>.</span></h1><p>{t("Practical guides for moving goods, choosing a partner and understanding the journey. From Slovenia to wherever business takes you.")}</p></div><a className="blog-jump" href="#latest-guides">{t("Explore the guides")} <ArrowDown size={17}/></a></div></section>
    <section className="wrap blog-library" id="latest-guides" aria-labelledby="latest-guides-title"><div className="blog-library-heading"><h2 id="latest-guides-title">{t("Notes for the journey")}</h2><span aria-live="polite">{posts.length} {t(posts.length === 1 ? "guide" : "guides")}</span></div><div className="blog-filters" role="group" aria-label={t("Filter guides by topic")}>{(["All", "Slovenia", "Ocean freight", "Planning"] as const).map(topic => <button key={topic} type="button" aria-pressed={category === topic} onClick={() => setCategory(topic)}>{t(topic === "All" ? "All guides" : topic)}</button>)}</div><div className="blog-grid">{posts.map((post, index) => <BlogCard key={post.slug} post={post} featured={index === 0 && category === "All"}/>)}</div></section>
    <div className="wrap featured-partner-wrap"><FeaturedPartner source={{placement:"blog",content:"index"}}/></div><DirectoryCallout/>
  </>;
}

export function LatestGuides() {
  const { t } = useEdition();
  return <section className="wrap blog-latest" aria-labelledby="home-guides-title"><div className="blog-section-heading"><div><span className="eyebrow">{t("FROM THE BLOG")}</span><h2 id="home-guides-title">{t("A little clarity before you ship.")}</h2></div><Link className="blog-read-link" to="/blog">{t("All guides")} <ArrowUpRight size={18}/></Link></div><div className="blog-preview-grid">{blogPosts.slice(0, 3).map(post => <BlogCard key={post.slug} post={post}/>)}</div></section>;
}

function DirectoryCallout() {
  const { t } = useEdition();
  return <section className="wrap blog-directory-callout"><div><span className="eyebrow">{t("PUT THE PLAN IN MOTION")}</span><h2>{t("Your next step.")}<br/>{t("The right logistics partner.")}</h2><p>{t("Find companies in Slovenia by service and contact them directly.")}</p></div><Link className="button orange" to="/companies" search={{ ...emptySearch, office: "SI" }}>{t("Find a company")} <ArrowUpRight size={18}/></Link></section>;
}

export function BlogArticle({ post }: { post: BlogPost }) {
  const { edition, locale, t } = useEdition();
  const siteOrigin = edition.canonicalOrigin;
  const related = blogPosts.filter(article => article.slug !== post.slug).slice(0, 2);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: `${post.publishedAt}T00:00:00+01:00`,
    author: { "@type": "Organization", name: "Logistics Slovenia", url: siteOrigin },
    publisher: { "@type": "Organization", name: "Logistics Slovenia", url: siteOrigin },
    mainEntityOfPage: `${siteOrigin}/blog/${post.slug}`,
    inLanguage: "en",
    articleSection: post.category,
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}/>
    <article className="blog-article"><header className="wrap blog-article-header"><Link className="blog-back" to="/blog"><ArrowLeft size={16}/> {t("All guides")}</Link><PostMeta post={post}/><h1 lang="en">{post.title}</h1><p className="blog-standfirst" lang="en">{post.description}</p><span className="blog-byline">{t("By Logistics Slovenia")}</span><BlogArtwork post={post} eager/>{locale !== "en" && <p className="notice-panel">{t("This guide is currently available in English.")}</p>}</header>
      <div className="wrap blog-reading-layout"><aside className="blog-contents" aria-label={t("In this guide")}><span className="eyebrow">{t("IN THIS GUIDE")}</span><nav lang="en">{post.sections.map((section, index) => <a key={section.id} href={`#${section.id}`}><span>0{index + 1}</span>{section.title}</a>)}</nav><div className="blog-contents-note"><Ship size={22}/><p>{t("Practical knowledge.")}<br/>{t("Direct connections.")}</p></div></aside><div className="blog-prose" lang="en"><div className="blog-takeaway"><span className="eyebrow" lang={locale}>{t("THE TAKEAWAY")}</span><p>{post.takeaway}</p></div>{post.sections.map(section => <section id={section.id} key={section.id}><h2>{section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}</section>)}<section className="blog-sources" aria-labelledby="sources-heading"><h2 id="sources-heading" lang={locale}>{t("Sources & further reading")}</h2><ul>{post.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} <ArrowUpRight size={14}/><span className="sr-only" lang={locale}> {t("(opens in a new tab)")}</span></a></li>)}</ul></section></div></div>
    </article><DiscoveryLinks/>
    <div className="wrap featured-partner-wrap"><FeaturedPartner source={{placement:"blog",content:post.slug}}/></div><section className="wrap blog-related" aria-labelledby="related-guides-title"><div className="blog-section-heading"><div><span className="eyebrow">{t("KEEP EXPLORING")}</span><h2 id="related-guides-title">{t("More for the journey.")}</h2></div><Link className="blog-read-link" to="/blog">{t("All guides")} <ArrowUpRight size={18}/></Link></div><div className="blog-grid">{related.map(article => <BlogCard key={article.slug} post={article}/>)}</div></section><DirectoryCallout/>
  </>;
}
