// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { episodes } from "./src/lib/episodes";
import { insights } from "./src/lib/insights";

export default defineConfig({
  // Keep the static output path identical in Lovable and on GitHub's runner.
  nitro: {
    output: {
      dir: "dist",
      serverDir: "dist/server",
      publicDir: "dist/client",
    },
  },
  tanstackStart: {
    pages: [
      { path: "/" },
      { path: "/about" },
      { path: "/dialogues" },
      { path: "/insights" },
      { path: "/contact" },
      { path: "/privacy" },
      // Every episode and Insight in the central lists gets its own static page.
      ...episodes.map((episode) => ({ path: `/dialogues/${episode.slug}` })),
      ...insights.map((insight) => ({ path: `/insights/${insight.slug}` })),
      // GitHub Pages needs the XML emitted as a static file too.
      { path: "/sitemap.xml" },
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
