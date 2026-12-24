// Fails the publication when any public page, including every episode, was not prerendered.
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { episodes } from "../src/lib/episodes";
import { insights } from "../src/lib/insights";

const output = process.argv[2] ?? "dist/client";
const pages = [
  "index.html",
  "about/index.html",
  "dialogues/index.html",
  "insights/index.html",
  "contact/index.html",
  "privacy/index.html",
  ...episodes.map((episode) => `dialogues/${episode.slug}/index.html`),
  ...insights.map((insight) => `insights/${insight.slug}/index.html`),
];
for (const page of pages) {
  let size = 0;
  try {
    size = statSync(join(output, page)).size;
  } catch {
    /* reported below */
  }
  if (size === 0) {
    console.error(`Missing prerendered page: ${page}`);
    process.exit(1);
  }
  // Every page must name its own ideafluence.in address exactly once for search engines.
  const address = `https://ideafluence.in/${page.replace(/index\.html$/, "")}`;
  const html = readFileSync(join(output, page), "utf8");
  const canonicals = html.match(/<link rel="canonical"[^>]*>/g) ?? [];
  if (canonicals.length !== 1 || !canonicals[0]!.includes(`href="${address}"`)) {
    console.error(`Wrong or missing canonical address on ${page}; expected ${address}`);
    process.exit(1);
  }
  const shareImages = html.match(/<meta property="og:image"[^>]*>/g) ?? [];
  // Privacy shows no picture, so it names none for sharing.
  if (shareImages.length !== (page === "privacy/index.html" ? 0 : 1)) {
    console.error(`Wrong or missing sharing image on ${page}`);
    process.exit(1);
  }
}
const sitemap = (() => {
  try {
    return readFileSync(join(output, "sitemap.xml"), "utf8");
  } catch {
    return "";
  }
})();
const publicPaths = [
  "/",
  "/about/",
  "/dialogues/",
  "/insights/",
  "/contact/",
  "/privacy/",
  ...episodes.map((episode) => `/dialogues/${episode.slug}/`),
  ...insights.map((insight) => `/insights/${insight.slug}/`),
];
const missingUrls = publicPaths.filter(
  (path) => !sitemap.includes(`<loc>https://ideafluence.in${path}</loc>`),
);
if (missingUrls.length > 0 || (sitemap.match(/<url>/g)?.length ?? 0) !== publicPaths.length) {
  console.error(`Invalid sitemap.xml; missing or unexpected URLs: ${missingUrls.join(", ")}`);
  process.exit(1);
}
console.log(`Verified ${pages.length} prerendered pages and ${publicPaths.length} sitemap URLs.`);
