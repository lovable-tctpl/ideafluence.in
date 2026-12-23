import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";
import { episodes } from "@/lib/episodes";
import { insights } from "@/lib/insights";

const BASE_URL = "https://ideafluence.in";

// Match the trailing-slash URLs served by GitHub Pages and used in canonical metadata.
function canonicalPagePath(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({
          path: canonicalPagePath(path),
        }));
        const episodeRouteId = "/dialogues_/$episodeSlug";
        if (isSitemapRouteIncluded(router.routesById[episodeRouteId])) {
          for (const episode of episodes) {
            const location = router.buildLocation({
              to: "/dialogues/$episodeSlug",
              params: { episodeSlug: episode.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, episodeRouteId);
            if (path) entries.push({ path: canonicalPagePath(path) });
          }
        }
        const insightRouteId = "/insights_/$articleSlug";
        if (isSitemapRouteIncluded(router.routesById[insightRouteId])) {
          for (const insight of insights) {
            const location = router.buildLocation({
              to: "/insights/$articleSlug",
              params: { articleSlug: insight.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, insightRouteId);
            if (path) entries.push({ path: canonicalPagePath(path) });
          }
        }
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
