// Copie dans vendor/ les bibliothèques utilisées par le navigateur (le site est statique, sans étape de build).
// À relancer après une mise à jour des dépendances : npm run vendor
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const nm = (...p) => path.join(root, "node_modules", ...p);
const out = (...p) => path.join(root, "vendor", ...p);

await fs.rm(out(), { recursive: true, force: true });
await fs.mkdir(out("katex", "fonts"), { recursive: true });
await fs.mkdir(out("marked"), { recursive: true });
await fs.mkdir(out("anthropic"), { recursive: true });

// KaTeX : script, feuille de style et polices woff2 (les navigateurs actuels n'ont besoin que de ce format).
await fs.copyFile(nm("katex", "dist", "katex.mjs"), out("katex", "katex.mjs"));
const css = await fs.readFile(nm("katex", "dist", "katex.min.css"), "utf8");
await fs.writeFile(out("katex", "katex.min.css"), css.replace(/,url\(fonts\/[^)]+\.woff\) format\("woff"\),url\(fonts\/[^)]+\.ttf\) format\("truetype"\)/g, ""));
for (const f of await fs.readdir(nm("katex", "dist", "fonts"))) {
  if (f.endsWith(".woff2")) await fs.copyFile(nm("katex", "dist", "fonts", f), out("katex", "fonts", f));
}

await fs.copyFile(nm("marked", "lib", "marked.esm.js"), out("marked", "marked.esm.js"));

// SDK officiel d'Anthropic, regroupé en un seul module pour le navigateur.
await build({
  stdin: { contents: 'export { default } from "@anthropic-ai/sdk";', resolveDir: root },
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  minify: true,
  legalComments: "none",
  outfile: out("anthropic", "anthropic.js"),
});

const size = async (dir) => {
  let total = 0;
  for (const e of await fs.readdir(dir, { withFileTypes: true, recursive: true })) {
    if (e.isFile()) total += (await fs.stat(path.join(e.parentPath, e.name))).size;
  }
  return total;
};
console.log(`vendor/ prêt (${Math.round((await size(out())) / 1024)} Ko)`);
