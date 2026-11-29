export type EditionLocale = "en" | "de" | "it" | "hu" | "cs" | "sk" | "pl";
export type EditionStatus = "live" | "pending-translation-and-release";

export interface SiteEdition {
  readonly locale: EditionLocale;
  // The audience language never changes which country's companies are listed.
  readonly catalogCountry: "SI";
  readonly canonicalOrigin: `https://${string}`;
  readonly hostnames: readonly string[];
  readonly status: EditionStatus;
}

function defineEdition(locale: EditionLocale, hostname: string, status: EditionStatus): SiteEdition {
  return Object.freeze({
    locale,
    catalogCountry: "SI",
    canonicalOrigin: `https://${hostname}`,
    hostnames: Object.freeze([hostname, `www.${hostname}`]),
    status,
  });
}

export const liveEnglishEdition = defineEdition("en", "logisticsworld.eu", "live");

// Registered domains are planning entries: translations, DNS, TLS and routes
// still need release verification. Resolving one does not enable its publication.
export const pendingLanguageEditions: Readonly<Record<EditionLocale, SiteEdition>> = Object.freeze({
  en: defineEdition("en", "freightforwarderslovenia.eu", "pending-translation-and-release"),
  de: defineEdition("de", "spedition-slowenien.eu", "pending-translation-and-release"),
  it: defineEdition("it", "spedizionieri-slovenia.eu", "pending-translation-and-release"),
  hu: defineEdition("hu", "szallitmanyozas-szlovenia.eu", "pending-translation-and-release"),
  cs: defineEdition("cs", "spedice-slovinsko.eu", "pending-translation-and-release"),
  sk: defineEdition("sk", "spedicia-slovinsko.eu", "pending-translation-and-release"),
  pl: defineEdition("pl", "spedycja-slowenia.eu", "pending-translation-and-release"),
});

export const siteEditions: readonly SiteEdition[] = Object.freeze([
  liveEnglishEdition,
  ...Object.values(pendingLanguageEditions),
]);

// Deliberately accepts a URL rather than request headers. This is preparatory
// configuration only; runtime routing and SEO keep their current release rules.
export function resolveEdition(input: string | URL): SiteEdition | null {
  try {
    const url = new URL(input);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return siteEditions.find(edition => edition.hostnames.includes(url.hostname)) ?? null;
  } catch {
    return null;
  }
}
