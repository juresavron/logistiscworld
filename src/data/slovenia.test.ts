import { describe, expect, it } from "vitest";
import { companies, searchSloveniaCompanies } from "./slovenia";
import { companyDraftSchema, companySchema } from "../domain/company";

describe("real Slovenian directory", () => {
  it("contains all 32 real listings with unique identities and usable contacts", () => {
    expect(companies).toHaveLength(32);
    expect(new Set(companies.map(c => c.id)).size).toBe(32);
    expect(new Set(companies.map(c => c.slug)).size).toBe(32);
    for (const c of companies) {
      expect(companySchema.safeParse(c).success).toBe(true);
      expect(c.isSample).toBe(false);
      expect(c.website || c.email || c.phone).toBeTruthy();
      expect(c.offices.some(o => o.country === "SI")).toBe(true);
      expect(c.sourceUrl).toBeTruthy();
    }
  });
  it("shows Mediašped as a regular company without bypassing filters or alphabetical order", () => {
    expect(searchSloveniaCompanies({}).companies[0].slug).toBe("abc-logistika");
    expect(companies.find(c=>c.slug==="mediasped")?.featured).toBe(false);
    expect(searchSloveniaCompanies({ q: "Koper" }).companies.map(c => c.slug)).toContain("abc-logistika");
    expect(searchSloveniaCompanies({ q: "Cargomind" }).companies.map(c => c.slug)).toEqual(["cargomind"]);
    expect(searchSloveniaCompanies({ coverage: "HR" }).companies.map(c => c.slug).sort()).toEqual(["seg-koper", "tpg-express"]);
    expect(searchSloveniaCompanies({ sort: "name" }).companies[0].slug).toBe("abc-logistika");
  });
  it("keeps all listings reachable through pagination", () => {
    const first = searchSloveniaCompanies({});
    const ids = Array.from({ length: first.pages }, (_, i) => searchSloveniaCompanies({ page: i + 1 }).companies).flat().map(c => c.id);
    expect(new Set(ids).size).toBe(32);
    expect(ids).toHaveLength(32);
  });
  it("keeps both branch offices and their contacts when saved as a local draft", () => {
    for (const slug of ["spedicija-stori", "gebrueder-weiss"]) {
      const company = companies.find(c => c.slug === slug)!;
      expect(company.offices).toHaveLength(2);
      const draft = companyDraftSchema.parse(company);
      expect(draft.offices).toEqual(company.offices);
      expect(draft.isSample).toBe(false);
    }
  });
  it("keeps former names searchable and filters named country routes by service", () => {
    expect(searchSloveniaCompanies({ q: "2HM" }).companies[0].slug).toBe("2hm-logistics");
    expect(searchSloveniaCompanies({ q: "Schenker" }).companies.map(c => c.slug)).toContain("schenker");
    expect(searchSloveniaCompanies({ services: ["sea"], city: "Koper", coverage: "CZ" }).companies.map(c => c.slug).sort()).toEqual(["europacific", "seg-koper", "tpg-express"]);
    expect(searchSloveniaCompanies({ services: ["sea"], city: "Koper", coverage: "PL" }).companies.map(c => c.slug).sort()).toEqual(["seg-koper", "tpg-express"]);
    expect(searchSloveniaCompanies({ services: ["rail"], coverage: "SK" }).companies.map(c => c.slug)).toContain("rail-cargo-logistics");
    expect(searchSloveniaCompanies({ services: ["road"], q: "preza" }).total).toBe(0);
    expect(searchSloveniaCompanies({ services: ["vehicle-services"], q: "preza" }).total).toBe(1);
  });
  it("finds accented company names and street addresses", () => {
    expect(searchSloveniaCompanies({ q: "mediasped" }).companies[0].slug).toBe("mediasped");
    expect(searchSloveniaCompanies({ q: "Studljanska" }).companies[0].slug).toBe("starin-transport");
  });
});
