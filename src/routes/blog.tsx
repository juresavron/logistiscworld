import { translate } from "../domain/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { BlogListing } from "../components/blog";
import { PublicLayout } from "../components/layout";
import { pageHead } from "../domain/seo";

export const Route = createFileRoute("/blog")({
  head: ({ match }) => pageHead(translate(match.context.edition.locale, "Logistics Blog & Shipping Guides"), translate(match.context.edition.locale, "Practical freight and logistics guides: plan shipments through Koper, compare FCL and LCL, and prepare a clear freight quote request."), "/blog", match.context.edition),
  component: () => <PublicLayout><BlogListing/></PublicLayout>,
});
