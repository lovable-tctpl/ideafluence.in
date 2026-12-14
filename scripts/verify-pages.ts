// Fails the publication when any public page, including every episode, was not prerendered.
import { statSync } from "node:fs";
import { join } from "node:path";
import { episodes } from "../src/lib/episodes";

const output = process.argv[2] ?? "dist/client";
const pages = [
  "index.html",
  "about/index.html",
  "dialogues/index.html",
  "insights/index.html",
  "contact/index.html",
  ...episodes.map((episode) => `dialogues/${episode.slug}/index.html`),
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
}
console.log(`Verified ${pages.length} prerendered pages.`);
