import {profilePlugin} from "./profile-tools.mjs";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";

const settings = {
  absWorkingDir: fileURLToPath(new URL("..", import.meta.url)),
  bundle: true,
  plugins: [profilePlugin],
  format: "esm",
  jsx: "automatic",
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
};

await Promise.all([
  build({ ...settings, entryPoints: ["components/poster/entry.tsx"], outfile: "public/poster/editor.js" }),
  build({ ...settings, entryPoints: ["components/meditation/entry.tsx"], outfile: "public/meditation/editor.js" }),
  build({
    ...settings,
    entryPoints: ["../sermon/entry.mjs"],
    outfile: "../../public/sermon/assets/editor.js",
    nodePaths: [fileURLToPath(new URL("../node_modules", import.meta.url))],
  }),
]);
