// Petit serveur statique pour essayer le site en local : npm start
// En production, le site est servi tel quel par GitHub Pages (aucun serveur, aucune clé côté dépôt).
import http from "node:http";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 5173;
const HIDDEN = /^\/(node_modules|scripts|\.git|\.claude|\.env|package(-lock)?\.json|server\.mjs)/;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".md": "text/markdown; charset=utf-8",
};

http
  .createServer(async (req, res) => {
    try {
      let pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      if (pathname.endsWith("/")) pathname += "index.html";
      const file = path.resolve(root, "." + pathname);
      if (HIDDEN.test(pathname) || !file.startsWith(root + path.sep)) throw new Error("refusé");
      const stat = await fsp.stat(file);
      if (!stat.isFile()) throw new Error("introuvable");
      res.writeHead(200, { "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream", "Content-Length": stat.size, "Cache-Control": "no-cache" });
      fs.createReadStream(file).pipe(res);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Page introuvable");
    }
  })
  .listen(PORT, "127.0.0.1", () => console.log(`Cap DAEU B : http://localhost:${PORT}`));
