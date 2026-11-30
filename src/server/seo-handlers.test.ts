import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { databaseConfig, databaseRequest, runtimeValue } from "./database";
import { sitemapResponse, robotsResponse } from "./seo-handlers.server";

vi.mock("./database", () => ({ databaseConfig: vi.fn(), databaseRequest: vi.fn(), runtimeValue: vi.fn() }));

const origin = "https://spedice-slovinsko.eu";
const request = (path = "/sitemap.xml", method = "GET") => new Request(origin + path, { method });
let documents: Map<string, Response>;
let cache: { match: ReturnType<typeof vi.fn>; put: ReturnType<typeof vi.fn> };

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-11-30T22:00:00Z"));
  vi.mocked(databaseConfig).mockResolvedValue({ url: "https://example.supabase.co", key: "sb_publishable_test" });
  vi.mocked(runtimeValue).mockResolvedValue("true");
  vi.mocked(databaseRequest).mockReset().mockResolvedValue([{ slug: "example", published_at: "2026-11-29T12:00:00Z", services: ["sea", "customs"], offices: [{ city: "Koper", country: "SI" }] }]);
  documents = new Map();
  cache = {
    match: vi.fn(async (key: Request) => documents.get(key.url)?.clone()),
    put: vi.fn(async (key: Request, response: Response) => { documents.set(key.url, response.clone()); }),
  };
  vi.stubGlobal("caches", { open: vi.fn(async () => cache) });
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("public sitemaps", () => {
  it("serves identical published page URLs in XML and plain text", async () => {
    const xml = await sitemapResponse(request());
    const text = await sitemapResponse(request("/sitemap.txt"), "text");
    const pageUrls = [...(await xml.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    expect((await text.text()).trim().split("\n")).toEqual(pageUrls);
    expect(pageUrls).toContain(origin + "/companies/example");
    expect(text.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    expect(text.headers.get("Content-Language")).toBe("cs");
  });
  it("reuses a successful document and normalizes query strings and HEAD", async () => {
    const first = await sitemapResponse(request());
    const head = await sitemapResponse(request("/sitemap.xml?anything=1", "HEAD"));
    expect(first.status).toBe(200);
    expect(await head.text()).toBe("");
    expect(head.headers.get("X-Sitemap-Cache")).toBe("hit");
    expect(databaseRequest).toHaveBeenCalledTimes(1);
  });
  it("keeps editions and formats in separate cache entries", async () => {
    await sitemapResponse(request());
    const german = await sitemapResponse(new Request("https://spedition-slowenien.eu/sitemap.xml"));
    expect(await german.text()).not.toContain(origin);
    expect(documents.size).toBe(2);
  });
  it("uses a recent successful document when database refresh fails", async () => {
    const first = await sitemapResponse(request());
    const expected = await first.text();
    vi.advanceTimersByTime(301000);
    vi.mocked(databaseRequest).mockRejectedValue(new Error("Database timeout"));
    const response = await sitemapResponse(request());
    expect(response.status).toBe(200);
    expect(response.headers.get("X-Sitemap-Cache")).toBe("stale");
    expect(await response.text()).toBe(expected);
  });
  it("does not return an empty or expired sitemap when the database fails", async () => {
    await sitemapResponse(request());
    vi.advanceTimersByTime(3601000);
    vi.mocked(databaseRequest).mockRejectedValue(new Error("Database timeout"));
    const response = await sitemapResponse(request());
    expect(response.status).toBe(503);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(response.headers.get("Retry-After")).toBe("60");
  });
  it("continues serving when cache storage fails", async () => {
    cache.put.mockRejectedValue(new Error("Cache unavailable"));
    expect((await sitemapResponse(request())).status).toBe(200);
  });
  it("never serves cached public data on previews or when indexing is disabled", async () => {
    await sitemapResponse(request());
    expect((await sitemapResponse(new Request("https://preview.workers.dev/sitemap.txt"), "text")).status).toBe(404);
    vi.mocked(runtimeValue).mockResolvedValue("false");
    expect((await sitemapResponse(request())).status).toBe(404);
    expect(databaseRequest).toHaveBeenCalledTimes(1);
  });
  it("advertises both sitemap formats in robots.txt", async () => {
    const robots = await (await robotsResponse(request("/robots.txt"))).text();
    expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`);
    expect(robots).toContain(`Sitemap: ${origin}/sitemap.txt`);
  });
  it("rejects methods other than GET and HEAD", async () => {
    const response = await sitemapResponse(request("/sitemap.txt", "POST"), "text");
    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("GET, HEAD");
    expect(databaseRequest).not.toHaveBeenCalled();
  });
});
