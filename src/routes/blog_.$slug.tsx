import { useEdition } from "../components/edition";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BlogArticle } from "../components/blog";
import { PublicLayout } from "../components/layout";
import { getBlogPost } from "../data/blog";
import { pageHead } from "../domain/seo";

export const Route = createFileRoute("/blog_/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: post, match }) => {
    if (!post) return {};
    const head = pageHead(post.title, post.description, `/blog/${post.slug}`, match.context.edition);
    return { ...head, meta: [...head.meta.filter(meta => !("property" in meta && meta.property === "og:type")), { property: "og:type", content: "article" }, { property: "article:published_time", content: `${post.publishedAt}T00:00:00+01:00` }] };
  },
  component: Page,
  notFoundComponent: BlogNotFound,
});

function Page() {
  const post = Route.useLoaderData();
  return <PublicLayout><BlogArticle post={post}/></PublicLayout>;
}

function BlogNotFound() {
  const { t } = useEdition();
  return <PublicLayout><div className="wrap section blog-not-found"><span className="eyebrow">{t("GUIDE NOT FOUND")}</span><h1>{t("This guide isn’t here.")}</h1><p>{t("Explore our latest articles for practical shipping advice.")}</p><Link className="button dark" to="/blog">{t("Back to the blog")}</Link></div></PublicLayout>;
}
