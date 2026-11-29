import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";
import { editionForHost } from "./i18n/editions";
const handler = createStartHandler(defaultStreamHandler);
export default {
  async fetch(request: Request, ...args: Parameters<typeof handler> extends [unknown, ...infer Rest] ? Rest : never) {
    const url = new URL(request.url);
    const edition = editionForHost(url.hostname);
    // Preserve the old site's public URLs when moving to the English edition.
    // Administration and server functions retain their existing session origin.
    if (edition && url.origin !== edition.origin && !/^\/(admin|_serverFn)(\/|$)/.test(url.pathname)) {
      return Response.redirect(edition.origin + url.pathname + url.search, 301);
    }
    const response = await handler(request, ...args);
    if (edition) response.headers.set("Content-Language", edition.locale);
    return response;
  },
};
