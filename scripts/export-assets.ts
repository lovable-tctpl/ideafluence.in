import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";

export async function exportSiteAssets(
  pointerDirectory: string,
  outputDirectory: string,
  origin: string,
  fetchAsset: typeof fetch = fetch,
) {
  const files = (await readdir(pointerDirectory)).filter((file) => file.endsWith(".asset.json"));
  if (files.length === 0) throw new Error("No site asset pointers found.");

  for (const file of files) {
    const asset = JSON.parse(await readFile(join(pointerDirectory, file), "utf8"));
    if (
      typeof asset.url !== "string" ||
      !/^\/__l5e\/assets-v1\/[a-f0-9-]+\/[a-zA-Z0-9_-]+\.(png|webp|jpg)$/.test(asset.url) ||
      typeof asset.content_type !== "string" ||
      typeof asset.size !== "number"
    ) throw new Error(`Invalid asset pointer: ${file}`);

    const response = await fetchAsset(new URL(asset.url, origin));
    if (!response.ok) throw new Error(`Asset download failed for ${file}: HTTP ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    const contentType = response.headers.get("content-type")?.split(";")[0];
    if (contentType !== asset.content_type || bytes.length !== asset.size) {
      throw new Error(`Asset content mismatch for ${file}; refusing to publish broken media.`);
    }
    const destination = join(outputDirectory, asset.url.slice(1));
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, bytes);
    console.log(`Exported ${file} (${bytes.length} bytes)`);
  }
}

if (basename(process.argv[1] ?? "") === "export-assets.ts") {
  await exportSiteAssets(
    "src/assets",
    process.argv[2] ?? "dist/client",
    process.argv[3] ?? "https://five-page-screenshot-forge.lovable.app",
  );
}