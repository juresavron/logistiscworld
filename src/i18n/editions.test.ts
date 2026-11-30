import { describe, expect, it } from "vitest";
import { editionForHost, editions, textKey, translate, type Messages } from "./editions";

describe("language domain selection", () => {
  it("maps the seven canonical domains and their www aliases without changing the shared catalog", () => {
    expect(editions).toHaveLength(7);
    expect(new Set(editions.map(edition => edition.locale)).size).toBe(7);
    for (const edition of editions) {
      const host = new URL(edition.origin).hostname;
      expect(editionForHost(host)).toBe(edition);
      expect(editionForHost(`WWW.${host.toUpperCase()}`)).toBe(edition);
      expect(editionForHost(`${host}.attacker.test`)).toBeUndefined();
    }
    expect(editionForHost("logisticsworld.eu")).toBe(editions[0]);
    expect(editionForHost("www.logisticsworld.eu")).toBe(editions[0]);
  });

  it.each(["localhost", "preview.example", "logisticsworld.worldfans.workers.dev", "sub.spedition-slowenien.eu", "notspedition-slowenien.eu"])("keeps unconfigured host %s outside the edition allowlist", hostname => {
    expect(editionForHost(hostname)).toBeUndefined();
  });
});

describe("dictionary lookup", () => {
  it("normalizes lookup whitespace while preserving rendered surrounding whitespace", () => {
    expect(textKey("\n Road\t transport ")).toBe("Road transport");
    expect(translate("\n Road\t transport ", { "Road transport": "Straßentransport" })).toBe("\n Straßentransport ");
    expect(translate(" ", {})).toBe(" ");
  });

  it("returns untranslated input for ordinary missing messages", () => {
    expect(translate("A newly edited company description.", {})).toBe("A newly edited company description.");
    expect(translate("Road transport", { "Road transport": "" })).toBe("Road transport");
  });

  it.each(["constructor", "toString", "__proto__", "hasOwnProperty"])("does not interpret inherited Object member %s as a translation", message => {
    expect(translate(message, {})).toBe(message);
  });

  it("ignores custom inherited translations but accepts an explicitly owned message", () => {
    const messages = Object.assign(Object.create({ "Road transport": "Inherited value" }), { "Sea freight": "Seefracht" }) as Messages;
    expect(translate("Road transport", messages)).toBe("Road transport");
    expect(translate("Sea freight", messages)).toBe("Seefracht");
    const ownPrototypeKey = JSON.parse('{"__proto__":"Explicit source message"}') as Messages;
    expect(translate("__proto__", ownPrototypeKey)).toBe("Explicit source message");
  });

  it("joins translated display labels only when every part is an owned string", () => {
    const messages = { "Road transport": "Straßentransport", "Sea freight": "Seefracht" };
    expect(translate("Road transport · Sea freight", messages)).toBe("Straßentransport · Seefracht");
    expect(translate("Road transport, Sea freight", messages)).toBe("Straßentransport, Seefracht");
    expect(translate("Road transport · constructor", messages)).toBe("Road transport · constructor");
    const inherited = Object.assign(Object.create({ "Sea freight": "Inherited value" }), { "Road transport": "Straßentransport" }) as Messages;
    expect(translate("Road transport, Sea freight", inherited)).toBe("Road transport, Sea freight");
  });
});
