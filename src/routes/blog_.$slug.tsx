import { blogImage } from "../data/blog-images";
import { settingsFromMatches, translate } from "../i18n/editions";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BlogArticle } from "../components/blog";
import { useEdition } from "../i18n/context";
import { koperSeaCopy } from "../data/koper-sea";
import { KoperComparisonLinks, KoperProviderLinks } from "../components/discovery";
import { PublicLayout } from "../components/layout";
import { getBlogPost } from "../data/blog";
import { pageHead } from "../domain/seo";

export const Route = createFileRoute("/blog_/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: post, matches }) => {
    if (!post) return {};
    const head = pageHead(post.title, post.description, `/blog/${post.slug}`, settingsFromMatches(matches),);
    const settings = settingsFromMatches(matches);
    const image = new URL(blogImage(post).src, settings.edition.origin).href;
    return { ...head, meta: [{ property: "og:image", content: image }, { property: "og:image:alt", content: translate(blogImage(post).alt, settings.messages) }, { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:image", content: image }, ...head.meta.filter(meta => !("property" in meta && meta.property === "og:type")), { property: "og:type", content: "article" }, { property: "article:published_time", content: `${post.publishedAt}T00:00:00+01:00` }] };
  },
  component: Page,
  notFoundComponent: () => <PublicLayout><div className="wrap section blog-not-found"><span className="eyebrow">GUIDE NOT FOUND</span><h1>This guide isn’t here.</h1><p>Explore our latest articles for practical shipping advice.</p><Link className="button dark" to="/blog">Back to the blog</Link></div></PublicLayout>,
});

function Page() {
  const post = Route.useLoaderData();
  const { edition } = useEdition();
  const copy = koperSeaCopy[edition.locale];
  const hasComparisons = post.slug === "shipping-through-koper" || post.slug === "container-shipping-china-to-koper";
  return <PublicLayout><BlogArticle post={post}/>{post.slug === "shipping-through-koper" && <>
    <section className="wrap seo-local-guide" aria-labelledby="koper-onward-route">
      <h2 id="koper-onward-route">{copy.heading}</h2>
      <p>{copy.description}</p>
      <Link className="blog-read-link" to="/services/$service" params={{ service: "sea" }}>{copy.directoryLink}</Link>
    </section>
    <KoperProviderLinks/>
  </>}
    {hasComparisons && <section className="wrap seo-discovery" aria-labelledby="koper-guide-comparisons">
      <h2 id="koper-guide-comparisons">Compare provider services</h2>
      <nav aria-labelledby="koper-guide-comparisons"><KoperComparisonLinks/></nav>
    </section>}
  </PublicLayout>;
}
