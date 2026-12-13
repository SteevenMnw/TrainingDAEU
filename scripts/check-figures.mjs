// Vérifie que chaque figure se dessine sans valeur invalide et que sa section d'accroche existe.
import { subjects } from "../content/index.js";
import { figureKeys, figuresOf, withFigures } from "../js/figures.js";

let errors = 0;
let count = 0;
for (const key of figureKeys()) {
  const [sid, cid] = key.split("/");
  const ch = subjects.find((s) => s.id === sid)?.chapters.find((c) => c.id === cid);
  if (!ch) { console.log(`chapitre introuvable : ${key}`); errors++; continue; }
  figuresOf(key).forEach((fig, k) => {
    count++;
    if (!ch.lesson.includes(`\n${fig.after}`) && !ch.lesson.startsWith(fig.after)) { console.log(`section « ${fig.after} » absente : ${key}`); errors++; }
    const out = fig.draw();
    if (/NaN|undefined|Infinity/.test(out)) { console.log(`valeur invalide dans ${key}/${k}`); errors++; }
  });
  const merged = withFigures(ch.lesson, key);
  if ((merged.match(/```figure/g) || []).length !== figuresOf(key).length) { console.log(`insertion incomplète : ${key}`); errors++; }
}
console.log(`${count} figures, ${errors} erreur(s).`);
process.exit(errors ? 1 : 0);
