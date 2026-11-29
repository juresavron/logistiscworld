import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { dictionaries, translate } from "./i18n";
import { services, companyTypes, capabilityOptions, countries } from "./company";
import { homeTitle, homeDescription, pageHead, editionAlternates } from "./seo";
import { liveEnglishEdition, pendingLanguageEditions } from "./editions";
import { localizedSearch } from "./localized-search";
import { searchSloveniaCompanies } from "../data/slovenia";

// Public interface changes must not silently fall back to English on any edition.
function publicMessages() {
  const messages = new Set<string>([homeTitle, homeDescription, "DSV group — Schenker is now part of DSV"]);
  const literals = (node: ts.Node): string[] => ts.isStringLiteralLike(node) ? [node.text]
    : ts.isConditionalExpression(node) ? [...literals(node.whenTrue), ...literals(node.whenFalse)] : [];
  for (const directory of ["../components/", "../routes/"]) {
    const path = new URL(directory, import.meta.url);
    for (const name of readdirSync(path).filter(name => /\.tsx?$/.test(name))) {
      const file = fileURLToPath(new URL(name, path));
      const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const visit = (node: ts.Node) => {
        if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
          const argument = node.expression.text === "t" ? node.arguments[0]
            : node.expression.text === "translate" ? node.arguments[1] : undefined;
          if (argument) literals(argument).forEach(message => messages.add(message));
        }
        ts.forEachChild(node, visit);
      };
      visit(source);
    }
  }
  [...services.flatMap(service => [service.name, service.description]), ...companyTypes,
    ...capabilityOptions, ...countries.map(country => country.name)].forEach(message => messages.add(message));
  return [...messages];
}

describe("language edition content contracts", () => {
  it("keeps source names that match object prototype properties as literal fallback text", () => {
    for (const locale of ["de", "it", "hu", "cs", "sk", "pl"] as const) {
      for (const message of ["constructor", "toString", "__proto__", "hasOwnProperty"]) {
        expect(translate(locale, message)).toBe(message);
      }
    }
  });
  it.each(Object.entries(dictionaries))("covers every static public UI message in %s", (_locale, dictionary) => {
    expect(publicMessages().filter(message => !dictionary[message])).toEqual([]);
  });

  it("preserves interpolation fields and treats supplied values as literal text", () => {
    const fields = (value: string) => [...value.matchAll(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g)].map(match => match[1]).sort();
    for (const [locale, dictionary] of Object.entries(dictionaries)) {
      for (const [message, value] of Object.entries(dictionary)) {
        expect(fields(value), `${locale}: ${message}`).toEqual(fields(message));
      }
    }
    expect(translate("en", "Contact {name}", { name: "$& {count}" })).toBe("Contact $& {count}");
    expect(translate("de", "Untranslated source paragraph.")).toBe("Untranslated source paragraph.");
  });

  it("uses configured canonical origins and never advertises unreleased equivalents", () => {
    for (const edition of Object.values(pendingLanguageEditions)) {
      const head = pageHead(homeTitle, homeDescription, "/", edition);
      expect(head.links.find(link => link.rel === "canonical")?.href).toBe(`${edition.canonicalOrigin}/`);
      expect(editionAlternates("/", edition)).toEqual([]);
    }
    expect(editionAlternates("/companies", liveEnglishEdition)).toEqual([
      { rel: "alternate", hrefLang: "en", href: "https://logisticsworld.eu/companies" },
    ]);
    expect(editionAlternates("/admin", liveEnglishEdition)).toEqual([]);
  });

  it("searches translated vocabulary while keeping manual filters and source data intact", () => {
    const raw = { q: "Seefracht", services: ["road"], type: "Carrier", office: "DE" };
    const translated = localizedSearch(raw, "de");
    expect(translated).toMatchObject({ q: "Sea freight", services: ["road"], type: "Carrier", office: "SI" });
    expect(raw).toEqual({ q: "Seefracht", services: ["road"], type: "Carrier", office: "DE" });
    const actual = searchSloveniaCompanies(localizedSearch({ q: "Seefracht" }, "de"));
    const expected = searchSloveniaCompanies({ q: "Sea freight" });
    expect(actual.total).toBeGreaterThan(0);
    expect(actual.companies.map(company => company.id)).toEqual(expected.companies.map(company => company.id));
    expect(localizedSearch({ q: "Mediašped Koper" }, "pl").q).toBe("Mediašped Koper");
    expect(localizedSearch({ q: "Seefracht" }, "en").q).toBe("Seefracht");
  });
});
