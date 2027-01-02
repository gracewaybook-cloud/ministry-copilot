import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const folder = new URL("../studios/content/public/mirrors/slides/worship/", import.meta.url);
const manifest = JSON.parse(await readFile(new URL("assets.json", folder), "utf8"));

await Promise.all(Object.entries(manifest.sha256).map(async ([name, expected]) => {
  const path = new URL(name, folder);
  const matches = bytes => createHash("sha256").update(bytes).digest("hex") === expected;
  const saved = await readFile(path).catch(error => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  if (saved && matches(saved)) return;

  const response = await fetch(new URL(name, manifest.origin), { signal: AbortSignal.timeout(45_000) });
  if (!response.ok) throw new Error(`Worship asset ${name} returned HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!matches(bytes)) throw new Error(`Worship asset ${name} failed its integrity check`);
  await writeFile(path, bytes);
}));
