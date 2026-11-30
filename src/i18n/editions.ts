export const editions = [
  { locale: "en", language: "English", origin: "https://freightforwarderslovenia.eu" },
  { locale: "de", language: "Deutsch", origin: "https://spedition-slowenien.eu" },
  { locale: "it", language: "Italiano", origin: "https://spedizionieri-slovenia.eu" },
  { locale: "hu", language: "Magyar", origin: "https://szallitmanyozas-szlovenia.eu" },
  { locale: "cs", language: "Čeština", origin: "https://spedice-slovinsko.eu" },
  { locale: "sk", language: "Slovenčina", origin: "https://spedicia-slovinsko.eu" },
  { locale: "pl", language: "Polski", origin: "https://spedycja-slowenia.eu" },
] as const;
export type Edition = (typeof editions)[number];
export type Locale = Edition["locale"];
export function editionForHost(hostname: string): Edition | undefined {
  const host = hostname.toLowerCase().replace(/^www\./, "");
  if (host === "logisticsworld.eu") return editions[0];
  return editions.find(edition => new URL(edition.origin).hostname === host);
}
export type Messages = Record<string, string>;
export interface EditionSettings { edition: Edition; messages: Messages }
export const defaultSettings: EditionSettings = { edition: editions[0], messages: {} };
export function textKey(value: string) { return value.replace(/\s+/g, " ").trim(); }
export function translate(value: string, messages: Messages): string {
  const key = textKey(value);
  const translated = Object.hasOwn(messages, key) ? messages[key] : undefined;
  if (translated) return value.replace(/\S[\s\S]*\S|\S/, () => translated);
  // Joined service/country labels keep their literal, stable form values.
  for (const separator of [" · ", ", "]) {
    if (key.includes(separator)) {
      const parts = key.split(separator);
      if (parts.every(part => Object.hasOwn(messages, part) && messages[part])) return parts.map(part => messages[part]).join(separator);
    }
  }
  return value;
}
export function settingsFromMatches(matches: readonly { loaderData?: unknown }[]): EditionSettings {
  for (const match of matches) {
    const data = match.loaderData as Partial<EditionSettings> | undefined;
    if (data?.edition && data.messages) return { edition: data.edition, messages: data.messages };
  }
  return defaultSettings;
}
