import { describe, expect, it } from "vitest";
import { liveEnglishEdition, pendingLanguageEditions, resolveEdition, siteEditions } from "./editions";
import { readFileSync } from "node:fs";

const plannedDomains = [
  ["en", "freightforwarderslovenia.eu"],
  ["de", "spedition-slowenien.eu"],
  ["it", "spedizionieri-slovenia.eu"],
  ["hu", "szallitmanyozas-szlovenia.eu"],
  ["cs", "spedice-slovinsko.eu"],
  ["sk", "spedicia-slovinsko.eu"],
  ["pl", "spedycja-slowenia.eu"],
] as const;

describe("language edition planning", () => {
  it("deploys every approved apex and www alias while retaining runtime bindings and release gates", () => {
    const config = JSON.parse(readFileSync(new URL("../../wrangler.jsonc", import.meta.url), "utf8"));
    const hostnames = siteEditions.flatMap(edition => [...edition.hostnames]);
    expect(config.routes.map((route: { pattern: string }) => route.pattern).sort()).toEqual([...hostnames].sort());
    expect(new Set(config.routes.map((route: { pattern: string }) => route.pattern)).size).toBe(hostnames.length);
    expect(config.routes.every((route: { custom_domain: boolean }) => route.custom_domain === true)).toBe(true);
    expect(config.keep_vars).toBe(true);
    expect(config.analytics_engine_datasets).toContainEqual({ binding: "REFERRALS", dataset: "logisticsworld_referrals" });
    expect(config.vars).not.toHaveProperty("CATALOG_SUPABASE_URL");
    expect(config.vars).not.toHaveProperty("CATALOG_SUPABASE_PUBLISHABLE_KEY");
    expect(Object.values(pendingLanguageEditions).every(edition => edition.status !== "live")).toBe(true);
  });
  it.each(plannedDomains)("maps %s to its registered domain and keeps the Slovenian catalog", (locale, hostname) => {
    const edition = pendingLanguageEditions[locale];
    expect(edition.locale).toBe(locale);
    expect(edition.catalogCountry).toBe("SI");
    expect(edition.canonicalOrigin).toBe(`https://${hostname}`);
    expect(edition.status).toBe("pending-translation-and-release");
    expect(resolveEdition(`https://${hostname}/companies?q=Koper`)).toBe(edition);
    expect(resolveEdition(`https://www.${hostname}/`)).toBe(edition);
  });

  it("keeps the existing English site live separately from the pending English domain", () => {
    expect(siteEditions).toHaveLength(8);
    expect(siteEditions.filter(edition => edition.status === "live")).toEqual([liveEnglishEdition]);
    expect(liveEnglishEdition).toMatchObject({ locale: "en", canonicalOrigin: "https://logisticsworld.eu", catalogCountry: "SI" });
    expect(resolveEdition("https://logisticsworld.eu/")).toBe(liveEnglishEdition);
    expect(resolveEdition("https://www.logisticsworld.eu/")).toBe(liveEnglishEdition);
    expect(pendingLanguageEditions.en).not.toBe(liveEnglishEdition);
  });

  it("uses URL hostname normalization and accepts URL objects without changing locale globally", () => {
    expect(resolveEdition(new URL("https://WWW.SPEDICE-SLOVINSKO.EU/companies"))).toBe(pendingLanguageEditions.cs);
    expect(resolveEdition("https://spedition-slowenien.eu/")).toBe(pendingLanguageEditions.de);
    expect(resolveEdition("https://logisticsworld.eu/")).toBe(liveEnglishEdition);
  });

  it.each([
    "https://spedition-slowenien.eu.attacker.test/",
    "https://www.logisticsworld.eu.attacker.test/",
    "https://attacker-spedition-slowenien.eu/",
    "https://sub.spedition-slowenien.eu/",
    "https://spedition-slowenien.eu@attacker.test/",
    "https://attacker.test/?host=spedition-slowenien.eu",
    "https://logisticsworld.worldfans.workers.dev/",
    "https://preview.example/",
    "http://localhost:4173/",
    "https://unknown.eu/",
    "ftp://logisticsworld.eu/",
    "not a URL",
    "/companies",
    "//logisticsworld.eu/",
    "https://",
    "",
  ])("does not resolve unconfigured or invalid URL %s", input => {
    expect(resolveEdition(input)).toBeNull();
  });

  it("freezes the registry, entries and hostname aliases", () => {
    expect(Object.isFrozen(pendingLanguageEditions)).toBe(true);
    expect(Object.isFrozen(siteEditions)).toBe(true);
    for (const edition of siteEditions) {
      expect(Object.isFrozen(edition)).toBe(true);
      expect(Object.isFrozen(edition.hostnames)).toBe(true);
    }
  });
});
