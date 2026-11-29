import { services, companyTypes, capabilityOptions } from "./company";
import { normalizeSloveniaSearch, normalizeText } from "./search";
import type { EditionLocale } from "./editions";
import { translate } from "./i18n";

// Translate exact display vocabulary back to the existing catalog's search text.
// Free-text company names, places, and non-exact queries keep their existing semantics.
export function localizedSearch(raw: unknown, locale: EditionLocale) {
  const search = normalizeSloveniaSearch(raw);
  if (locale === "en" || !search.q) return search;
  const query = normalizeText(search.q);
  const matches = (label: string) => query === normalizeText(translate(locale, label));
  const service = services.find(service => matches(service.name));
  if (service) return { ...search, q: service.name };
  const type = companyTypes.find(matches);
  if (type) return { ...search, q: type };
  const capability = capabilityOptions.find(matches);
  if (capability) return { ...search, q: capability };
  return search;
}
