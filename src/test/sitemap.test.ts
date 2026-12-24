import { describe, expect, it } from "vitest";
import { isSitemapRouteIncluded, sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { getRouter } from "@/router";

const publicPaths = [
  "/",
  "/about/",
  "/contact/",
  "/dialogues/",
  "/dialogues/episode-001-ai-in-bfsi/",
  "/dialogues/episode-002-ai-for-environmental-resilience/",
  "/insights/",
  "/insights/harnessing-ai-for-environmental-resilience/",
  "/insights/navigating-ai-impact-banking-financial-services/",
  "/privacy/",
];

describe("sitemap XML", () => {
  it("includes every static public route and excludes the sitemap endpoint", () => {
    const router = getRouter();
    expect(sitemapStaticPaths(router)).toEqual([
      "/",
      "/about",
      "/contact",
      "/dialogues",
      "/insights",
      "/privacy",
    ]);
    expect(isSitemapRouteIncluded(router.routesById["/dialogues_/$episodeSlug"])).toBe(true);
    expect(isSitemapRouteIncluded(router.routesById["/insights_/$articleSlug"])).toBe(true);
    expect(isSitemapRouteIncluded(router.routesById["/sitemap.xml"])).toBe(false);
  });

  it("publishes one absolute ideafluence.in URL for each public page", () => {
    const xml = sitemapXML(
      "https://ideafluence.in",
      publicPaths.map((path) => ({ path })),
    );

    expect(xml.match(/<url>/g)).toHaveLength(publicPaths.length);
    for (const path of publicPaths) {
      expect(xml).toContain(`<url><loc>https://ideafluence.in${path}</loc></url>`);
    }
    expect(xml).not.toContain("<lastmod>");
  });

  it("deduplicates paths and rejects non-public base URLs", () => {
    const xml = sitemapXML("https://ideafluence.in", [{ path: "/about/" }, { path: "/about/" }]);
    expect(xml.match(/<url>/g)).toHaveLength(1);
    expect(() => sitemapXML("https://ideafluence.in/about", [{ path: "/" }])).toThrow(
      "public site origin",
    );
  });
});
