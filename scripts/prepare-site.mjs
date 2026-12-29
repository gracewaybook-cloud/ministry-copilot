import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = join(root, ".deploy");
const studio = join(root, "studios/content");
const content = join(output, "content");
const contentOrigin = "https://codenword.net";
const routes = [
  "/",
  "/studio/illustration",
  "/studio/meditation",
  "/studio/infographic",
  "/studio/poster",
  "/studio/slides",
];

const { default: renderer } = await import("../studios/content/dist/server/index.js");

await rm(output, { recursive: true, force: true });
await cp(join(root, "public"), output, { recursive: true });
await cp(join(studio, "dist/client"), content, {
  recursive: true,
  filter: (entry) => !/(^|[\\/])(?:\.assetsignore|\.vite|_headers)(?:[\\/]|$)/.test(entry),
});

function prefixAssets(text) {
  return text
    .replace(/url\((['"]?)\/(?!\/)/g, "url($1/content/")
    .replace(/(["'`])\/(?=mirrors\/|fonts\/|poster\/|illustration-style-library\/|code-word-lab-[a-z-]+\.png)/g, "$1/content/");
}

// The studio shells use plain navigation; interactive tools run in their own pages.
// Export the shell markup without the server renderer's hydration bootstrap.
for (const route of routes) {
  const response = await renderer.fetch(
    new Request(new URL(route, contentOrigin), { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  if (!response.ok) throw new Error(`Cannot render content route ${route}: ${response.status}`);
  const body = (await response.text())
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b(?=[^>]*\brel="(?:modulepreload|preload)")(?=[^>]*(?:\bas="font"|\brel="modulepreload"))[^>]*>/gi, "")
    .replace(/\b(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, path) => `${attr}="/content/${path}"`);
  const file = resolve(content, `.${route}`, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, body);
}

for (const entry of await readdir(content, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const relative = file.slice(content.length + 1);
  if (relative === "poster/index.html") {
    const html = await readFile(file, "utf8");
    await writeFile(file, html.replace(/\b(src|href)="\/poster\//g, '$1="/content/poster/'));
  } else if (relative === "mirrors/slides/renewal.html") {
    const html = await readFile(file, "utf8");
    await writeFile(file, prefixAssets(html));
  } else if (relative === "mirrors/slides/index.html") {
    const html = await readFile(file, "utf8");
    const patched = html.replaceAll("https://slide-prompt-maker.leewha1207.chatgpt.site/fonts/", "/content/fonts/");
    await writeFile(file, patched);
  } else if (/\.css$/.test(relative) || /^(?:mirrors\/|poster\/|illustration-style-library\/).*\.js$/.test(relative)) {
    const text = await readFile(file, "utf8");
    const patched = prefixAssets(text);
    if (patched !== text) await writeFile(file, patched);
  }
}
