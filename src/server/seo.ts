import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { liveEnglishEdition, resolveEdition } from "../domain/editions";

export const getSeoSettings = createServerFn({ method: "GET" }).handler(async () => {
  const { indexingEnabled } = await import("./seo-handlers.server");
  const request = getRequest();
  return {
    edition: resolveEdition(request.url) ?? liveEnglishEdition,
    indexingEnabled: await indexingEnabled(request),
  };
});
