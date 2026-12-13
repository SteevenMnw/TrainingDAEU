// Vérifie que chaque lien externe des contenus répond. Usage : node scripts/check-links.mjs
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const { subjects, annales, examInfo } = await import(pathToFileURL(path.join(here, "..", "content", "index.js")).href);

const urls = new Map(); // url -> endroits où elle est citée
const add = (url, where) => urls.set(url, [...(urls.get(url) || []), where]);
for (const s of subjects) {
  if (s.exam?.source) add(s.exam.source.url, s.id);
  for (const ch of s.chapters) for (const src of ch.sources || []) add(src.url, `${s.id}/${ch.id}`);
}
annales.forEach((a) => add(a.url, "annales"));
examInfo.sources.forEach((x) => add(x.url, "examInfo"));

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
async function probe(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, { method, redirect: "follow", headers: { "User-Agent": UA, Accept: "*/*" }, signal: AbortSignal.timeout(20000) });
      if (res.ok) return { ok: true, status: res.status };
      if (method === "GET") return { ok: false, status: res.status };
    } catch (e) {
      if (method === "GET") return { ok: false, status: e.cause?.code || e.name };
    }
  }
}

const list = [...urls.keys()];
const bad = [];
let i = 0;
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (i < list.length) {
      const url = list[i++];
      const r = await probe(url);
      if (!r.ok) bad.push({ url, status: r.status, where: [...new Set(urls.get(url))] });
    }
  }),
);
console.log(`${list.length} liens vérifiés, ${bad.length} en échec.`);
for (const b of bad.sort((a, c) => a.url.localeCompare(c.url))) console.log(`[${b.status}] ${b.url}\n    cité dans : ${b.where.join(", ")}`);
