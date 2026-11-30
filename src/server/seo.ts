import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

export const getSeoSettings = createServerFn({ method: "GET" }).handler(async () => {
  const { indexingEnabled } = await import("./seo-handlers.server");
  const request = getRequest();
  const { editionForHost, editions } = await import("../i18n/editions");
  const edition = editionForHost(new URL(request.url).hostname) ?? editions[0];
  const catalogs = import.meta.glob<{ default: Record<string, string> }>("../i18n/messages/*.json");
  const messages = edition.locale === "en" ? {} : (await catalogs[`../i18n/messages/${edition.locale}.json`]()).default;
  return { indexingEnabled: await indexingEnabled(request), edition, messages };
});
