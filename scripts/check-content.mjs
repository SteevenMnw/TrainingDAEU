// Vérifie la structure des contenus et le rendu des formules.
// Usage : node scripts/check-content.mjs [fichier.js ...]   (sans argument : tout content/index.js)
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import katex from "katex";

const here = path.dirname(fileURLToPath(import.meta.url));
const errors = [];
const warn = [];
const err = (where, msg) => errors.push(`${where} : ${msg}`);

function checkMath(where, text) {
  if (typeof text !== "string") return;
  // Caractères de contrôle : signe d'un \t, \f, \b ou \n avalé dans une chaîne non String.raw.
  if (/[\u0008\u0009\u000b\u000c]/.test(text)) err(where, "caractère de contrôle (utiliser String.raw pour le LaTeX)");
  const formulas = [];
  let rest = text.replace(/```[\s\S]*?```|`[^`\n]+`/g, "");
  rest = rest.replace(/\$\$([\s\S]+?)\$\$/g, (_, f) => (formulas.push(f), ""));
  rest = rest.replace(/(?<![\\\w$])\$(?!\s)([^$\n]+?)(?<!\s)\$(?!\d)/g, (_, f) => (formulas.push(f), ""));
  if (/\$/.test(rest)) err(where, `signe $ isolé près de « ${rest.slice(Math.max(0, rest.indexOf("$") - 30), rest.indexOf("$") + 30).replace(/\n/g, " ")} »`);
  for (const f of formulas) {
    try {
      katex.renderToString(f, { throwOnError: true, strict: "ignore" });
    } catch (e) {
      err(where, `formule invalide « ${f.slice(0, 60)} » (${e.message.slice(0, 80)})`);
    }
  }
}

const isStr = (v) => typeof v === "string" && v.trim().length > 0;

function checkChapter(ch, where, ids) {
  const w = `${where}/${ch?.id}`;
  if (!ch || !/^[a-z0-9-]+$/.test(ch.id || "")) return err(w, "id manquant ou invalide");
  if (ids.has(ch.id)) err(w, "id en double");
  ids.add(ch.id);
  for (const k of ["title", "summary", "lesson", "part"]) if (!isStr(ch[k])) err(w, `champ « ${k} » manquant`);
  if (!Number.isFinite(ch.minutes)) err(w, "minutes manquant");
  if (isStr(ch.lesson) && ch.lesson.length < 1500) warn.push(`${w} : cours court (${ch.lesson.length} caractères)`);
  checkMath(`${w} lesson`, ch.lesson);
  for (const k of ["objectives", "keyPoints", "pitfalls"]) {
    if (!Array.isArray(ch[k]) || !ch[k].length) err(w, `liste « ${k} » vide`);
    else ch[k].forEach((t, i) => checkMath(`${w} ${k}[${i}]`, t));
  }
  if (!Array.isArray(ch.sources) || !ch.sources.length) err(w, "aucune source");
  else ch.sources.forEach((s, i) => {
    if (!isStr(s.label) || !/^https?:\/\//.test(s.url || "")) err(w, `source ${i} invalide`);
  });
  if (!Array.isArray(ch.quiz) || ch.quiz.length < 6) err(w, `quiz trop court (${ch.quiz?.length || 0})`);
  (ch.quiz || []).forEach((q, i) => {
    const qw = `${w} quiz[${i}]`;
    if (!isStr(q.q)) err(qw, "énoncé manquant");
    checkMath(qw, q.q);
    checkMath(`${qw} explain`, q.explain);
    if (!isStr(q.explain)) err(qw, "explication manquante");
    if (q.type === "input") {
      if (!(typeof q.answer === "number" || isStr(q.answer))) err(qw, "réponse manquante");
    } else {
      if (!Array.isArray(q.choices) || q.choices.length < 2) err(qw, "choix manquants");
      else {
        q.choices.forEach((c, j) => checkMath(`${qw} choix ${j}`, c));
        if (new Set(q.choices).size !== q.choices.length) err(qw, "choix en double");
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) err(qw, "indice de réponse invalide");
      }
    }
  });
  if (!Array.isArray(ch.flashcards) || ch.flashcards.length < 4) err(w, "moins de 4 cartes mémoire");
  (ch.flashcards || []).forEach((c, i) => {
    if (!isStr(c.q) || !isStr(c.a)) err(`${w} carte ${i}`, "recto ou verso manquant");
    checkMath(`${w} carte ${i}`, `${c.q}\n${c.a}`);
  });
  if (!Array.isArray(ch.exercises) || !ch.exercises.length) err(w, "aucun exercice");
  (ch.exercises || []).forEach((e, i) => {
    if (!isStr(e.statement) || !isStr(e.solution)) err(`${w} exercice ${i}`, "énoncé ou corrigé manquant");
    checkMath(`${w} exercice ${i} énoncé`, e.statement);
    checkMath(`${w} exercice ${i} corrigé`, e.solution);
  });
}

function checkExam(ex, where, ids) {
  const w = `${where}/${ex?.id}`;
  if (!ex || !/^[a-z0-9-]+$/.test(ex.id || "")) return err(w, "id manquant ou invalide");
  if (ids.has(ex.id)) err(w, "id en double");
  ids.add(ex.id);
  for (const k of ["subject", "title", "intro"]) if (!isStr(ex[k])) err(w, `champ « ${k} » manquant`);
  if (!Number.isFinite(ex.duration)) err(w, "duration manquant");
  if (!Array.isArray(ex.sections) || !ex.sections.length) return err(w, "aucune partie");
  checkMath(`${w} intro`, ex.intro);
  ex.sections.forEach((s, i) => {
    if (!isStr(s.title) || !Number.isFinite(s.points)) err(`${w} partie ${i}`, "titre ou points manquants");
    if (!isStr(s.statement) || !isStr(s.solution)) err(`${w} partie ${i}`, "énoncé ou corrigé manquant");
    checkMath(`${w} partie ${i} énoncé`, s.statement);
    checkMath(`${w} partie ${i} corrigé`, s.solution);
  });
}

const load = async (file) => (await import(pathToFileURL(path.resolve(file)).href));
const args = process.argv.slice(2);
let summary = "";

if (args.length) {
  for (const file of args) {
    const list = (await load(file)).default;
    if (!Array.isArray(list)) {
      err(file, "l'export par défaut doit être un tableau");
      continue;
    }
    const ids = new Set();
    const isExam = list[0]?.sections !== undefined;
    list.forEach((item) => (isExam ? checkExam(item, file, ids) : checkChapter(item, file, ids)));
    summary += `${file} : ${list.length} ${isExam ? "examen(s)" : "chapitre(s)"}\n`;
  }
} else {
  const { subjects, mockExams, annales } = await load(path.join(here, "..", "content", "index.js"));
  const subjectIds = new Set(subjects.map((s) => s.id));
  for (const s of subjects) {
    const ids = new Set();
    s.chapters.forEach((ch) => checkChapter(ch, s.id, ids));
    const q = s.chapters.reduce((a, c) => a + (c.quiz?.length || 0), 0);
    summary += `${s.name} : ${s.chapters.length} chapitres, ${q} questions\n`;
  }
  const examIds = new Set();
  mockExams.forEach((e) => {
    checkExam(e, "examens", examIds);
    if (!subjectIds.has(e.subject)) err(`examens/${e.id}`, `matière inconnue « ${e.subject} »`);
  });
  annales.forEach((a, i) => {
    if (!isStr(a.title) || !/^https?:\/\//.test(a.url || "")) err(`annales[${i}]`, "titre ou URL manquant");
  });
  summary += `${mockExams.length} examens blancs, ${annales.length} annales\n`;
}

process.stdout.write(summary);
if (warn.length) console.log(`\n${warn.length} avertissement(s) :\n- ${warn.join("\n- ")}`);
if (errors.length) {
  console.error(`\n${errors.length} erreur(s) :\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("\nContenus valides.");
