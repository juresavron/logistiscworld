import type { EditionLocale } from "./editions";
import de from "../i18n/de";
import it from "../i18n/it";
import hu from "../i18n/hu";
import cs from "../i18n/cs";
import sk from "../i18n/sk";
import pl from "../i18n/pl";

export type TranslationValues = Record<string, string | number>;
export const dictionaries: Readonly<Record<Exclude<EditionLocale, "en">, Readonly<Record<string, string>>>> = { de, it, hu, cs, sk, pl };

// Locale is passed explicitly: concurrent server requests never share mutable language state.
// English source text is a deliberate fallback, not evidence of translation/release readiness.
export function translate(locale: EditionLocale, message: string, values: TranslationValues = {}): string {
  const dictionary = locale === "en" ? null : dictionaries[locale];
  const translated = dictionary && Object.hasOwn(dictionary, message) ? dictionary[message] : message;
  return translated.replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (placeholder, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : placeholder);
}
