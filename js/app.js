// Cap DAEU B : routeur et écrans de l'application.
import { subjects, mockExams, annales, examInfo } from "../content/index.js";
import { md, mdi, esc, h, toast, icons, fmtDuration, fmtClock } from "./render.js";
import { store, today } from "./store.js";
import { initZoom, initSketch } from "./tools.js";
import { withFigures } from "./figures.js";
import { createChat, askClaude, tutorStatus, setApiKey, testApiKey, MODELS, setModel } from "./chat.js";

const main = document.getElementById("main");
const nav = document.getElementById("nav");
const drawer = document.getElementById("tutor-drawer");
const backdrop = document.getElementById("drawer-backdrop");
const fab = document.getElementById("tutor-fab");

const subjectById = Object.fromEntries(subjects.map((s) => [s.id, s]));
const findChapter = (sid, cid) => subjectById[sid]?.chapters.find((c) => c.id === cid);
const DAY = 86_400_000;

let cleanup = null; // fonction appelée en quittant un écran (minuteurs, etc.)
let tutorThread = { key: "global", title: "" }; // la conversation du tuteur propre à la leçon ouverte
let tutorContext = ""; // ce que l'élève a sous les yeux, transmis au tuteur
let drawerChat = null;

/* ---------- Outils ---------- */

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function ring(pct, color, size = 56) {
  const r = 15.9155;
  return `<svg class="ring" viewBox="0 0 36 36" width="${size}" height="${size}" role="img" aria-label="${pct} %">
    <circle cx="18" cy="18" r="${r}" fill="none" stroke="var(--line)" stroke-width="3.2"/>
    <circle cx="18" cy="18" r="${r}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"
      stroke-dasharray="${pct} ${100 - pct}" transform="rotate(-90 18 18)"/>
    <text x="18" y="21.200" text-anchor="middle">${pct}</text></svg>`;
}

const bar = (pct, color = "var(--accent)") =>
  `<div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%;background:${color}"></span></div>`;

const badge = (s, cls = "") => `<span class="subject-badge ${cls}" style="--c:${s.color}">${esc(s.short)}</span>`;

function masteryLabel(pct) {
  if (pct >= 85) return ["Maîtrisé", "ok"];
  if (pct >= 50) return ["En bonne voie", "mid"];
  if (pct > 0) return ["Commencé", "low"];
  return ["À découvrir", "none"];
}

function daysToExam() {
  const d = store.get().profile.examDate;
  if (!d) return null;
  const target = new Date(d + "T00:00:00");
  const now = new Date(today() + "T00:00:00");
  return Math.round((target - now) / DAY);
}

function globalMastery() {
  const all = subjects.flatMap((s) => s.chapters.map((c) => store.mastery(s.id, c.id)));
  return all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : 0;
}

// Prochain chapitre conseillé : la matière la moins avancée, son premier chapitre non maîtrisé.
function nextChapter() {
  const ranked = subjects
    .filter((s) => s.chapters.length)
    .map((s) => ({ s, m: store.subjectMastery(s) }))
    .sort((a, b) => a.m - b.m);
  for (const { s } of ranked) {
    const ch = s.chapters.find((c) => store.mastery(s.id, c.id) < 70);
    if (ch) return { subject: s, chapter: ch };
  }
  return null;
}

function parseKey(key) {
  const m = key.match(/^([^/]+)\/([^?#]+)[?#](\d+)$/);
  return m ? { sid: m[1], cid: m[2], index: Number(m[3]) } : null;
}

function setTitle(text) {
  document.title = text ? `${text} · Cap DAEU B` : "Cap DAEU B · Université d'Artois";
}

/* ---------- Navigation ---------- */

const NAV = [
  ["#/", "Accueil", icons.home, (p) => p === ""],
  ["#/cours", "Cours", icons.book, (p) => ["cours", "matiere"].includes(p)],
  ["#/revisions", "Révisions", icons.repeat, (p) => p === "revisions"],
  ["#/examens", "Examens", icons.exam, (p) => ["examens", "examen"].includes(p)],
  ["#/tuteur", "Tuteur", icons.chat, (p) => p === "tuteur"],
  ["#/planning", "Planning", icons.calendar, (p) => p === "planning", "desktop"],
  ["#/reglages", "Réglages", icons.gear, (p) => p === "reglages", "desktop"],
];

function renderNav(first) {
  const dueCount = store.due("mistakes").length + store.due("cards").length;
  nav.innerHTML = NAV.map(
    ([href, label, icon, match, only]) =>
      `<a href="${href}" class="nav-link${match(first) ? " is-active" : ""}${only ? " only-desktop" : ""}"${match(first) ? ' aria-current="page"' : ""}>
        <span class="nav-icon">${icon}</span><span class="nav-label">${label}</span>
        ${href === "#/revisions" && dueCount ? `<span class="pill">${dueCount}</span>` : ""}</a>`,
  ).join("");
  const days = daysToExam();
  document.getElementById("sidebar-foot").innerHTML =
    days === null
      ? `<a class="foot-card" href="#/reglages"><strong>Date d'examen</strong><span>Indique-la pour obtenir ton planning</span></a>`
      : `<a class="foot-card" href="#/planning"><strong>${days > 0 ? `J-${days}` : days === 0 ? "Jour J" : "Examen passé"}</strong><span>avant les épreuves</span></a>`;
}

function route() {
  cleanup?.();
  cleanup = null;
  tutorContext = "";
  tutorThread = { key: "global", title: "" };
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  const [first = "", a, b, c] = parts;
  renderNav(first);
  fab.hidden = first === "tuteur";
  main.className = "main";
  const views = {
    "": viewHome,
    cours: a ? () => viewChapter(a, b, c) : viewCourses,
    matiere: () => viewSubject(a),
    revisions: viewRevisions,
    examens: viewExams,
    examen: () => viewExam(a),
    tuteur: viewTutor,
    planning: viewPlanning,
    reglages: viewSettings,
  };
  (views[first] || viewNotFound)();
  window.scrollTo(0, 0);
}

function viewNotFound() {
  setTitle("Page introuvable");
  main.innerHTML = `<div class="page"><h1>Page introuvable</h1><p><a class="btn" href="#/">Retour à l'accueil</a></p></div>`;
}

/* ---------- Accueil ---------- */

function viewHome() {
  setTitle("");
  const st = store.get();
  const days = daysToExam();
  const gm = globalMastery();
  const streak = store.streak();
  const mins = Math.round(st.activity[today()] || 0);
  const goal = st.profile.dailyGoal || 30;
  const due = store.due("mistakes").length + store.due("cards").length;
  const next = nextChapter();
  const hello = st.profile.name ? `Bonjour ${esc(st.profile.name)}` : "Bonjour";
  const doneExams = mockExams.filter((e) => store.exam(e.id)?.finishedAt).length;

  main.innerHTML = `<div class="page">
    <header class="hero">
      <div>
        <p class="eyebrow">DAEU B · option scientifique · Université d'Artois</p>
        <h1>${hello}, on avance&nbsp;?</h1>
        <p class="lead">${
          days === null
            ? `Indique ta date d'examen dans les <a href="#/reglages">Réglages</a> pour obtenir un planning de révision.`
            : days > 0
              ? `Il reste <strong>${days} jour${days > 1 ? "s" : ""}</strong> avant les épreuves. Un peu chaque jour vaut mieux qu'une longue séance par semaine.`
              : `Les épreuves sont là. Relis tes fiches, dors bien, et fais-toi confiance.`
        }</p>
      </div>
      <div class="hero-ring">${ring(gm, "var(--accent)", 112)}<span>maîtrise globale</span></div>
    </header>

    <nav class="quick only-mobile" aria-label="Raccourcis">
      <a class="btn" href="#/planning">${icons.calendar} Planning</a>
      <a class="btn" href="#/reglages">${icons.gear} Réglages</a>
    </nav>

    <section class="stats">
      <div class="stat"><span class="stat-icon">${icons.flame}</span><div><strong>${streak}</strong><span>jour${streak > 1 ? "s" : ""} d'affilée</span></div></div>
      <div class="stat"><span class="stat-icon">${icons.clock}</span><div><strong>${mins} / ${goal} min</strong><span>objectif du jour</span>${bar(Math.min(100, Math.round((mins / goal) * 100)))}</div></div>
      <a class="stat stat-link" href="#/revisions"><span class="stat-icon">${icons.repeat}</span><div><strong>${due}</strong><span>élément${due > 1 ? "s" : ""} à réviser</span></div></a>
      <a class="stat stat-link" href="#/examens"><span class="stat-icon">${icons.exam}</span><div><strong>${doneExams} / ${mockExams.length}</strong><span>examens blancs faits</span></div></a>
    </section>

    ${
      next
        ? `<section class="next card" style="--c:${next.subject.color}">
            <div>
              <p class="eyebrow">À faire maintenant</p>
              <h2>${esc(next.chapter.title)}</h2>
              <p>${badge(next.subject)} ${esc(next.subject.name)} · ${fmtDuration(next.chapter.minutes || 20)} · ${esc(next.chapter.summary || "")}</p>
            </div>
            <a class="btn btn-primary" href="#/cours/${next.subject.id}/${next.chapter.id}">${store.chapter(next.subject.id, next.chapter.id).read ? "Reprendre" : "Commencer"} ${icons.arrow}</a>
          </section>`
        : `<section class="next card"><div><p class="eyebrow">Bravo</p><h2>Tous les chapitres sont bien avancés</h2><p>Passe aux examens blancs pour te mettre en conditions réelles.</p></div><a class="btn btn-primary" href="#/examens">Examens blancs ${icons.arrow}</a></section>`
    }

    <section>
      <div class="section-head"><h2>Tes matières</h2><a href="#/cours">Tout voir</a></div>
      <div class="grid subjects">${subjects.map(subjectCard).join("")}</div>
    </section>
  </div>`;
}

function subjectCard(s) {
  const m = store.subjectMastery(s);
  const done = s.chapters.filter((c) => store.mastery(s.id, c.id) >= 70).length;
  return `<a class="card subject-card" href="#/matiere/${s.id}" style="--c:${s.color}">
    <div class="subject-card-top">${badge(s, "lg")}${ring(m, s.color, 52)}</div>
    <h3>${esc(s.name)}</h3>
    <p>${esc(s.tagline || "")}</p>
    <p class="meta">${done} / ${s.chapters.length} chapitres validés${s.mandatory ? " · obligatoire" : ""}</p>
  </a>`;
}

/* ---------- Cours ---------- */

function viewCourses() {
  setTitle("Cours");
  main.innerHTML = `<div class="page">
    <header class="page-head"><h1>Cours</h1><p class="lead">Le programme du DAEU B, matière par matière. Chaque chapitre comprend le cours, une fiche, un quiz, des cartes mémoire, des exercices corrigés et les liens vers les cours de référence.</p></header>
    <div class="grid subjects">${subjects.map(subjectCard).join("")}</div>
  </div>`;
}

function viewSubject(sid) {
  const s = subjectById[sid];
  if (!s) return viewNotFound();
  setTitle(s.name);
  tutorContext = `Matière : ${s.name} (DAEU B). Épreuve : ${s.exam?.format || ""}`;
  const m = store.subjectMastery(s);
  const groups = [];
  s.chapters.forEach((c) => {
    const g = c.part || "Chapitres";
    let entry = groups.find((x) => x.name === g);
    if (!entry) groups.push((entry = { name: g, items: [] }));
    entry.items.push(c);
  });
  let n = 0;
  main.innerHTML = `<div class="page" style="--c:${s.color}">
    <a class="back" href="#/cours">${icons.back} Toutes les matières</a>
    <header class="subject-head">
      ${badge(s, "xl")}
      <div><h1>${esc(s.name)}</h1><p class="lead">${esc(s.intro || s.tagline || "")}</p></div>
      <div class="hero-ring">${ring(m, s.color, 92)}<span>maîtrise</span></div>
    </header>
    ${
      s.exam
        ? `<section class="card exam-box">
            <h2>L'épreuve</h2>
            <dl class="facts">
              ${s.exam.duration ? `<div><dt>Durée</dt><dd>${esc(s.exam.duration)}</dd></div>` : ""}
              ${s.exam.coefficient ? `<div><dt>Coefficient</dt><dd>${esc(s.exam.coefficient)}</dd></div>` : ""}
              ${s.exam.calculator ? `<div><dt>Calculatrice</dt><dd>${esc(s.exam.calculator)}</dd></div>` : ""}
            </dl>
            <div class="prose">${md(s.exam.format || "")}</div>
            ${s.exam.tips?.length ? `<ul class="ticks">${s.exam.tips.map((t) => `<li>${mdi(t)}</li>`).join("")}</ul>` : ""}
            ${s.exam.source ? `<p class="meta">Source : <a href="${esc(s.exam.source.url)}" target="_blank" rel="noopener noreferrer">${esc(s.exam.source.label)}</a></p>` : ""}
          </section>`
        : ""
    }
    ${groups
      .map(
        (g) => `<section><h2 class="part-title">${esc(g.name)}</h2><ol class="chapter-list">${g.items
          .map((c) => {
            const pct = store.mastery(s.id, c.id);
            const [label, cls] = masteryLabel(pct);
            return `<li><a class="chapter-row" href="#/cours/${s.id}/${c.id}">
              <span class="chapter-num">${++n}</span>
              <span class="chapter-main"><strong>${esc(c.title)}</strong><small>${esc(c.summary || "")}</small></span>
              <span class="chapter-meta"><span class="tag tag-${cls}">${label}</span><small>${fmtDuration(c.minutes || 20)} · ${c.quiz?.length || 0} questions</small>${bar(pct, s.color)}</span>
            </a></li>`;
          })
          .join("")}</ol></section>`,
      )
      .join("")}
  </div>`;
}

const TABS = [
  ["cours", "Cours"],
  ["quiz", "Quiz"],
  ["cartes", "Cartes mémoire"],
  ["exercices", "Exercices"],
  ["sources", "Sources"],
];

function viewChapter(sid, cid, tab = "cours") {
  const s = subjectById[sid];
  if (!s) return viewNotFound();
  if (!cid) return viewSubject(sid);
  const ch = findChapter(sid, cid);
  if (!ch) return viewNotFound();
  setTitle(ch.title);
  const idx = s.chapters.indexOf(ch);
  const prev = s.chapters[idx - 1];
  const next = s.chapters[idx + 1];
  const counts = { quiz: ch.quiz?.length, cartes: ch.flashcards?.length, exercices: ch.exercises?.length, sources: ch.sources?.length };
  tutorContext = chapterContext(s, ch);
  tutorThread = { key: `${s.id}/${ch.id}`, title: ch.title };

  main.innerHTML = `<div class="page page-narrow" style="--c:${s.color}">
    <a class="back" href="#/matiere/${s.id}">${icons.back} ${esc(s.name)}</a>
    <header class="chapter-head">
      <p class="eyebrow">${badge(s)} Chapitre ${idx + 1} sur ${s.chapters.length} · ${fmtDuration(ch.minutes || 20)}</p>
      <h1>${esc(ch.title)}</h1>
      ${ch.summary ? `<p class="lead">${esc(ch.summary)}</p>` : ""}
    </header>
    <div class="tabs" role="tablist">${TABS.filter(([id]) => id === "cours" || counts[id])
      .map(
        ([id, label]) =>
          `<a role="tab" aria-selected="${id === tab}" class="tab${id === tab ? " is-active" : ""}" href="#/cours/${s.id}/${ch.id}/${id}">${label}${counts[id] ? ` <span class="count">${counts[id]}</span>` : ""}</a>`,
      )
      .join("")}</div>
    <div id="tab-body"></div>
    <nav class="pager">
      ${prev ? `<a class="btn" href="#/cours/${s.id}/${prev.id}">${icons.back} ${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a class="btn" href="#/cours/${s.id}/${next.id}">${esc(next.title)} ${icons.arrow}</a>` : ""}
    </nav>
  </div>`;
  const body = main.querySelector("#tab-body");
  const base = `#/cours/${s.id}/${ch.id}`;

  if (tab === "quiz") {
    const items = (ch.quiz || []).map((q, index) => ({ sid, cid, index, q }));
    runQuiz(body, shuffle(items), {
      onDone(score) {
        const cur = store.chapter(sid, cid);
        store.touchChapter(sid, cid, { quizBest: Math.max(cur.quizBest ?? 0, score), quizLast: score, tries: (cur.tries || 0) + 1 });
        renderNav("cours");
      },
      after: `<a class="btn" href="${base}/cartes">Cartes mémoire</a>${next ? `<a class="btn btn-primary" href="#/cours/${s.id}/${next.id}">Chapitre suivant ${icons.arrow}</a>` : `<a class="btn btn-primary" href="#/matiere/${s.id}">Retour à la matière</a>`}`,
    });
  } else if (tab === "cartes") {
    const keys = (ch.flashcards || []).map((_, i) => `${sid}/${cid}#${i}`);
    runCards(body, keys, { after: `<a class="btn btn-primary" href="${base}/quiz">Passer au quiz ${icons.arrow}</a>` });
  } else if (tab === "exercices") {
    body.innerHTML = (ch.exercises || [])
      .map(
        (ex, i) => `<article class="card exercise">
          <h2>Exercice ${i + 1}${ex.title ? ` · ${esc(ex.title)}` : ""}</h2>
          <div class="prose">${md(ex.statement)}</div>
          <div class="row">
            <button class="btn" data-hint="${i}">${icons.spark} Un indice du tuteur</button>
          </div>
          <details class="solution"><summary>Voir le corrigé</summary><div class="prose">${md(ex.solution)}</div></details>
        </article>`,
      )
      .join("");
    body.querySelectorAll("[data-hint]").forEach((btn) => {
      btn.onclick = () => {
        const ex = ch.exercises[Number(btn.dataset.hint)];
        askTutor(`Je travaille cet exercice du chapitre « ${ch.title} ». Donne-moi un indice pour démarrer, sans me donner la solution.\n\n${ex.statement}`);
      };
    });
  } else if (tab === "sources") {
    body.innerHTML = `<div class="card"><h2>Cours de référence</h2>
      <p class="meta">Ces ressources gratuites, publiées par des enseignants ou des organismes publics, couvrent ce chapitre en détail. La fiche de cette application en est une synthèse alignée sur le programme.</p>
      <ul class="source-list">${(ch.sources || [])
        .map(
          (src) => `<li><a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer"><span class="source-icon">${icons.link}</span><span><strong>${esc(src.label)}</strong><small>${esc(src.site || new URL(src.url).hostname.replace(/^www\./, ""))}</small></span></a></li>`,
        )
        .join("")}</ul></div>`;
  } else {
    const state = store.chapter(sid, cid);
    body.innerHTML = `
      ${ch.objectives?.length ? `<section class="card objectives"><h2>Objectifs</h2><ul class="ticks">${ch.objectives.map((o) => `<li>${mdi(o)}</li>`).join("")}</ul></section>` : ""}
      <article class="lesson prose">${md(withFigures(ch.lesson, `${s.id}/${ch.id}`))}</article>
      ${ch.keyPoints?.length ? `<section class="card keypoints"><h2>À retenir</h2><ul>${ch.keyPoints.map((k) => `<li>${mdi(k)}</li>`).join("")}</ul></section>` : ""}
      ${ch.pitfalls?.length ? `<section class="card pitfalls"><h2>Pièges fréquents</h2><ul>${ch.pitfalls.map((k) => `<li>${mdi(k)}</li>`).join("")}</ul></section>` : ""}
      ${
        ch.sources?.length
          ? `<section class="card"><h2>Pour aller plus loin</h2><ul class="source-list compact">${ch.sources
              .slice(0, 3)
              .map((src) => `<li><a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer"><span class="source-icon">${icons.link}</span><span><strong>${esc(src.label)}</strong><small>${esc(src.site || "")}</small></span></a></li>`)
              .join("")}</ul></section>`
          : ""
      }
      <div class="cta-row">
        <button class="btn" id="ask-lesson">${icons.spark} Je n'ai pas compris un point</button>
        <button class="btn btn-primary" id="mark-read">${state.read ? `${icons.check} Cours lu · passer au quiz` : "J'ai terminé ce cours"}</button>
      </div>`;
    body.querySelector("#mark-read").onclick = () => {
      if (!state.read) {
        store.touchChapter(sid, cid, { read: true });
        store.addActivity(ch.minutes || 20);
      }
      location.hash = ch.quiz?.length ? `${base}/quiz` : `#/matiere/${sid}`;
    };
    body.querySelector("#ask-lesson").onclick = () => openTutor();
  }
}

function chapterContext(s, ch, extra = "") {
  return `Matière : ${s.name}\nChapitre : ${ch.title}\n\nCours affiché :\n${(ch.lesson || "").slice(0, 14000)}${extra ? `\n\n${extra}` : ""}`;
}

/* ---------- Quiz ---------- */

function normalizeNumber(text) {
  const t = String(text).trim().replace(/\s/g, "").replace(",", ".").replace(/[−–]/g, "-");
  if (/^-?\d+\/-?\d+$/.test(t)) {
    const [a, b] = t.split("/").map(Number);
    return b ? a / b : NaN;
  }
  return t === "" ? NaN : Number(t);
}

function checkInput(q, value) {
  if (typeof q.answer === "number") {
    const v = normalizeNumber(value);
    return Number.isFinite(v) && Math.abs(v - q.answer) <= (q.tolerance ?? 1e-9);
  }
  const norm = (x) => String(x).trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[\s.’']+/g, " ").trim();
  const accepted = [q.answer, ...(q.accept || [])].map(norm);
  return accepted.includes(norm(value));
}

// items : [{ sid, cid, index, q }]. Une question est un QCM (choices + answer) ou une saisie (type "input").
function runQuiz(container, items, { onDone, after = "", review = false } = {}) {
  if (!items.length) {
    container.innerHTML = `<div class="card empty"><p>Aucune question pour le moment.</p></div>`;
    return;
  }
  let pos = 0;
  let good = 0;
  const wrong = [];

  function show() {
    const item = items[pos];
    const { q } = item;
    const s = subjectById[item.sid];
    const ch = findChapter(item.sid, item.cid);
    const isInput = q.type === "input";
    const order = isInput ? [] : shuffle(q.choices.map((_, i) => i));
    container.innerHTML = `<div class="card quiz" style="--c:${s.color}">
      <div class="quiz-top"><span>Question ${pos + 1} / ${items.length}</span>${review ? `<span>${badge(s)} ${esc(ch.title)}</span>` : ""}</div>
      ${bar(Math.round((pos / items.length) * 100), s.color)}
      <div class="quiz-q prose">${md(q.q)}</div>
      ${
        isInput
          ? `<form class="quiz-input"><input type="text" inputmode="${typeof q.answer === "number" ? "decimal" : "text"}" autocomplete="off" placeholder="Ta réponse${q.unit ? ` (en ${q.unit})` : ""}" aria-label="Ta réponse"><button class="btn btn-primary" type="submit">Valider</button></form>`
          : `<div class="choices">${order.map((i, k) => `<button type="button" class="choice" data-i="${i}"><span class="choice-key">${"ABCDEF"[k]}</span><span class="choice-text">${mdi(q.choices[i])}</span></button>`).join("")}</div>`
      }
      <div class="quiz-feedback" hidden></div>
    </div>`;
    const fb = container.querySelector(".quiz-feedback");

    function answer(ok, given) {
      const key = `${item.sid}/${item.cid}?${item.index}`;
      if (ok) {
        good++;
        if (review) store.review("mistakes", key, true);
      } else {
        wrong.push(item);
        store.addMistake(key);
      }
      const right = isInput ? `${q.answer}${q.unit ? " " + q.unit : ""}` : q.choices[q.answer];
      fb.hidden = false;
      fb.className = `quiz-feedback ${ok ? "is-ok" : "is-ko"}`;
      fb.innerHTML = `<p class="verdict">${ok ? "Bonne réponse" : "Pas tout à fait"}</p>
        ${ok ? "" : `<p>La bonne réponse : <strong>${mdi(String(right))}</strong></p>`}
        ${q.explain ? `<div class="prose">${md(q.explain)}</div>` : ""}
        <div class="row">
          <button class="btn" id="why">${icons.spark} Je n'ai pas compris</button>
          <button class="btn btn-primary" id="next">${pos + 1 < items.length ? "Question suivante" : "Voir mon résultat"} ${icons.arrow}</button>
        </div>`;
      fb.querySelector("#next").onclick = () => {
        pos++;
        pos < items.length ? show() : finish();
      };
      fb.querySelector("#why").onclick = () => {
        tutorContext = chapterContext(s, ch);
        tutorThread = { key: `${s.id}/${ch.id}`, title: ch.title };
        askTutor(
          `Je n'ai pas compris cette question du quiz « ${ch.title} ».\n\nQuestion : ${q.q}\n${isInput ? "" : `Propositions : ${q.choices.join(" | ")}\n`}Ma réponse : ${given}\nBonne réponse : ${right}\n\nExplique-moi pas à pas pourquoi c'est la bonne réponse${ok ? "" : " et où est mon erreur"}.`,
        );
      };
      fb.querySelector("#next").focus();
    }

    if (isInput) {
      const form = container.querySelector(".quiz-input");
      const input = form.querySelector("input");
      input.focus();
      form.onsubmit = (e) => {
        e.preventDefault();
        if (!input.value.trim()) return;
        const ok = checkInput(q, input.value);
        input.disabled = true;
        form.querySelector("button").disabled = true;
        input.classList.add(ok ? "is-ok" : "is-ko");
        answer(ok, input.value);
      };
    } else {
      const buttons = [...container.querySelectorAll(".choice")];
      buttons.forEach((btn) => {
        btn.onclick = () => {
          const i = Number(btn.dataset.i);
          buttons.forEach((b) => {
            b.disabled = true;
            if (Number(b.dataset.i) === q.answer) b.classList.add("is-ok");
          });
          if (i !== q.answer) btn.classList.add("is-ko");
          answer(i === q.answer, q.choices[i]);
        };
      });
    }
  }

  function finish() {
    const score = Math.round((good / items.length) * 100);
    store.addActivity(Math.max(1, Math.round(items.length * 0.8)));
    onDone?.(score);
    const msg = score >= 85 ? "Excellent, ce chapitre est acquis." : score >= 60 ? "C'est en bonne voie. Les questions manquées reviendront dans tes révisions." : "Ce chapitre demande encore du travail. Relis le cours, puis retente le quiz.";
    container.innerHTML = `<div class="card result">
      ${ring(score, score >= 60 ? "var(--ok)" : "var(--warn)", 120)}
      <h2>${good} bonne${good > 1 ? "s" : ""} réponse${good > 1 ? "s" : ""} sur ${items.length}</h2>
      <p>${msg}</p>
      ${wrong.length ? `<div class="wrong-list"><h3>À revoir</h3><ul>${wrong.map((w) => `<li>${mdi(w.q.q.split("\n")[0])}</li>`).join("")}</ul></div>` : ""}
      <div class="row center"><button class="btn" id="retry">Refaire le quiz</button>${after}</div>
    </div>`;
    container.querySelector("#retry").onclick = () => runQuiz(container, shuffle(items), { onDone, after, review });
  }

  show();
}

/* ---------- Cartes mémoire ---------- */

function runCards(container, keys, { after = "" } = {}) {
  const cards = keys.map((key) => ({ key, ...parseKey(key) })).filter((c) => findChapter(c.sid, c.cid)?.flashcards?.[c.index]);
  if (!cards.length) {
    container.innerHTML = `<div class="card empty"><p>Aucune carte pour le moment.</p></div>`;
    return;
  }
  let pos = 0;
  let known = 0;

  function show() {
    const c = cards[pos];
    const s = subjectById[c.sid];
    const card = findChapter(c.sid, c.cid).flashcards[c.index];
    container.innerHTML = `<div class="cards" style="--c:${s.color}">
      <div class="quiz-top"><span>Carte ${pos + 1} / ${cards.length}</span><span>${badge(s)} ${esc(findChapter(c.sid, c.cid).title)}</span></div>
      <button type="button" class="flashcard" aria-label="Retourner la carte">
        <div class="flash-face flash-front"><span class="flash-label">Question</span><div class="prose">${md(card.q)}</div><span class="flash-hint">Clique pour voir la réponse</span></div>
        <div class="flash-face flash-back" hidden><span class="flash-label">Réponse</span><div class="prose">${md(card.a)}</div></div>
      </button>
      <div class="row center flash-actions" hidden>
        <button class="btn btn-ko" data-ok="0">À revoir</button>
        <button class="btn btn-ok" data-ok="1">Je savais</button>
      </div>
    </div>`;
    const fc = container.querySelector(".flashcard");
    const actions = container.querySelector(".flash-actions");
    fc.onclick = () => {
      fc.querySelector(".flash-front").hidden = true;
      fc.querySelector(".flash-back").hidden = false;
      fc.classList.add("is-flipped");
      actions.hidden = false;
    };
    actions.querySelectorAll("button").forEach((b) => {
      b.onclick = () => {
        const ok = b.dataset.ok === "1";
        if (ok) known++;
        store.review("cards", c.key, ok);
        pos++;
        pos < cards.length ? show() : finish();
      };
    });
  }

  function finish() {
    store.addActivity(Math.max(1, Math.round(cards.length * 0.4)));
    renderNav(location.hash.split("/")[1] || "");
    container.innerHTML = `<div class="card result">
      <h2>${known} carte${known > 1 ? "s" : ""} sue${known > 1 ? "s" : ""} sur ${cards.length}</h2>
      <p>Les cartes reviendront dans tes révisions à intervalles croissants : 1, 3, 7, 16 puis 35 jours.</p>
      <div class="row center"><button class="btn" id="again">Recommencer</button>${after}</div>
    </div>`;
    container.querySelector("#again").onclick = () => runCards(container, keys, { after });
  }

  show();
}

/* ---------- Révisions ---------- */

function viewRevisions() {
  setTitle("Révisions");
  const mistakes = store.due("mistakes").map(parseKey).filter((k) => k && findChapter(k.sid, k.cid)?.quiz?.[k.index]);
  const cardKeys = store.due("cards").filter((k) => {
    const p = parseKey(k);
    return p && findChapter(p.sid, p.cid)?.flashcards?.[p.index];
  });
  const totalMistakes = Object.keys(store.get().mistakes).length;
  const totalCards = Object.keys(store.get().cards).length;
  const weak = subjects
    .flatMap((s) => s.chapters.map((c) => ({ s, c, m: store.mastery(s.id, c.id), st: store.chapter(s.id, c.id) })))
    .filter((x) => x.st.tries && x.m < 70)
    .sort((a, b) => a.m - b.m)
    .slice(0, 6);

  main.innerHTML = `<div class="page page-narrow">
    <header class="page-head"><h1>Révisions</h1><p class="lead">La mémoire retient mieux ce qu'elle revoit juste avant de l'oublier. Les questions manquées et les cartes reviennent ici à intervalles croissants.</p></header>
    <div class="grid two">
      <section class="card review-card">
        <h2>Questions manquées</h2>
        <p class="big">${mistakes.length}</p>
        <p class="meta">à revoir aujourd'hui · ${totalMistakes} en tout</p>
        <button class="btn btn-primary" id="go-mistakes" ${mistakes.length ? "" : "disabled"}>Réviser mes erreurs</button>
      </section>
      <section class="card review-card">
        <h2>Cartes mémoire</h2>
        <p class="big">${cardKeys.length}</p>
        <p class="meta">à revoir aujourd'hui · ${totalCards} en tout</p>
        <button class="btn btn-primary" id="go-cards" ${cardKeys.length ? "" : "disabled"}>Réviser mes cartes</button>
      </section>
    </div>
    <div id="session"></div>
    <section class="card">
      <h2>Quiz éclair</h2>
      <p class="meta">Dix questions tirées au hasard dans les chapitres que tu as déjà lus, toutes matières confondues.</p>
      <button class="btn" id="go-mix">Lancer un quiz éclair</button>
    </section>
    ${
      weak.length
        ? `<section><h2>Chapitres à consolider</h2><ol class="chapter-list">${weak
            .map(
              ({ s, c, m }) => `<li><a class="chapter-row" href="#/cours/${s.id}/${c.id}" style="--c:${s.color}">
                ${badge(s)}<span class="chapter-main"><strong>${esc(c.title)}</strong><small>${esc(s.name)}</small></span>
                <span class="chapter-meta"><small>${m} %</small>${bar(m, s.color)}</span></a></li>`,
            )
            .join("")}</ol></section>`
        : ""
    }
  </div>`;
  const session = main.querySelector("#session");
  const start = (fn) => {
    session.scrollIntoView({ behavior: "smooth", block: "start" });
    fn();
  };
  main.querySelector("#go-mistakes").onclick = () =>
    start(() =>
      runQuiz(
        session,
        shuffle(mistakes).slice(0, 15).map((k) => ({ ...k, q: findChapter(k.sid, k.cid).quiz[k.index] })),
        { review: true, onDone: () => renderNav("revisions") },
      ),
    );
  main.querySelector("#go-cards").onclick = () => start(() => runCards(session, shuffle(cardKeys).slice(0, 25)));
  main.querySelector("#go-mix").onclick = () => {
    let pool = subjects.flatMap((s) => s.chapters.filter((c) => store.chapter(s.id, c.id).read).flatMap((c) => (c.quiz || []).map((q, index) => ({ sid: s.id, cid: c.id, index, q }))));
    if (pool.length < 10) pool = subjects.flatMap((s) => s.chapters.flatMap((c) => (c.quiz || []).map((q, index) => ({ sid: s.id, cid: c.id, index, q }))));
    start(() => runQuiz(session, shuffle(pool).slice(0, 10), { review: true }));
  };
}

/* ---------- Examens blancs ---------- */

function viewExams() {
  setTitle("Examens blancs");
  const bySubject = subjects.map((s) => ({ s, mocks: mockExams.filter((e) => e.subject === s.id), real: annales.filter((a) => a.subject === s.id) }));
  const others = annales.filter((a) => !subjectById[a.subject]);
  main.innerHTML = `<div class="page">
    <header class="page-head"><h1>Examens blancs</h1>
      <p class="lead">Entraîne-toi en conditions réelles : durée limitée, sans tes notes, puis corrige ta copie avec le corrigé détaillé ou avec le tuteur.</p></header>
    ${
      examInfo
        ? `<section class="card exam-box"><h2>${esc(examInfo.title)}</h2><div class="prose">${md(examInfo.body)}</div>
          ${examInfo.sources?.length ? `<p class="meta">Sources : ${examInfo.sources.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.label)}</a>`).join(" · ")}</p>` : ""}</section>`
        : ""
    }
    ${bySubject
      .filter((x) => x.mocks.length || x.real.length)
      .map(
        ({ s, mocks, real }) => `<section style="--c:${s.color}">
          <h2 class="part-title">${badge(s)} ${esc(s.name)}</h2>
          <div class="grid exams">
            ${mocks
              .map((e) => {
                const st = store.exam(e.id);
                const total = e.sections.reduce((a, x) => a + (x.points || 0), 0);
                const status = st?.finishedAt ? `<span class="tag tag-ok">Fait${st.total != null ? ` · ${st.total} / ${total}` : ""}</span>` : st?.startedAt ? `<span class="tag tag-mid">En cours</span>` : `<span class="tag tag-none">Sujet d'entraînement</span>`;
                return `<a class="card exam-card" href="#/examen/${e.id}">
                  ${status}
                  <h3>${esc(e.title)}</h3>
                  <p>${esc(e.subtitle || "")}</p>
                  <p class="meta">${icons.clock} ${fmtDuration(e.duration)} · ${e.sections.length} partie${e.sections.length > 1 ? "s" : ""} · sur ${total} points</p>
                </a>`;
              })
              .join("")}
          </div>
          ${
            real.length
              ? `<h3 class="sub-title">Sujets réels des années précédentes</h3><ul class="source-list">${real
                  .map(
                    (a) => `<li><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer"><span class="source-icon">${icons.link}</span><span><strong>${esc(a.title)}</strong><small>${esc([a.origin, a.year, a.duration, a.note].filter(Boolean).join(" · "))}</small></span></a></li>`,
                  )
                  .join("")}</ul>`
              : ""
          }
        </section>`,
      )
      .join("")}
    ${others.length ? `<section><h2 class="part-title">Autres ressources d'annales</h2><ul class="source-list">${others.map((a) => `<li><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer"><span class="source-icon">${icons.link}</span><span><strong>${esc(a.title)}</strong><small>${esc([a.origin, a.year, a.note].filter(Boolean).join(" · "))}</small></span></a></li>`).join("")}</ul></section>` : ""}
  </div>`;
}

function viewExam(id) {
  const exam = mockExams.find((e) => e.id === id);
  if (!exam) return viewNotFound();
  const s = subjectById[exam.subject];
  setTitle(exam.title);
  main.classList.add("exam-mode");
  const total = exam.sections.reduce((a, x) => a + (x.points || 0), 0);
  const state = () => store.exam(id) || {};
  let timer = null;
  cleanup = () => clearInterval(timer);

  const head = `<a class="back" href="#/examens">${icons.back} Examens blancs</a>
    <header class="chapter-head"><p class="eyebrow">${badge(s)} ${esc(s.name)} · ${fmtDuration(exam.duration)} · sur ${total} points</p><h1>${esc(exam.title)}</h1></header>`;

  function intro() {
    main.innerHTML = `<div class="page page-narrow" style="--c:${s.color}">${head}
      <section class="card">
        <h2>Avant de commencer</h2>
        <dl class="facts">
          <div><dt>Durée</dt><dd>${fmtDuration(exam.duration)}</dd></div>
          <div><dt>Barème</dt><dd>${total} points</dd></div>
          <div><dt>Calculatrice</dt><dd>${esc(exam.calculator || "Selon les consignes")}</dd></div>
        </dl>
        <div class="prose">${md(exam.intro || "")}</div>
        ${exam.basedOn ? `<p class="meta">${mdi(exam.basedOn)}</p>` : ""}
        <ul class="ticks">
          <li>Installe-toi au calme, téléphone éloigné, avec du brouillon.</li>
          <li>Rédige sur papier comme le jour J, puis recopie ou résume tes réponses dans les cases pour pouvoir les faire corriger.</li>
          <li>Le chronomètre continue même si tu fermes la page.</li>
        </ul>
        <div class="row"><button class="btn btn-primary" id="start">Démarrer le chronomètre ${icons.arrow}</button></div>
      </section></div>`;
    main.querySelector("#start").onclick = () => {
      store.setExam(id, { startedAt: Date.now(), finishedAt: null, answers: {}, scores: {}, feedback: {}, total: null });
      paper();
    };
  }

  function paper() {
    const st = state();
    main.innerHTML = `<div class="page page-narrow" style="--c:${s.color}">${head}
      <div class="timer" id="timer"><span>${icons.clock} Temps restant</span><strong></strong><button class="btn btn-primary" id="finish">Rendre ma copie</button></div>
      ${exam.intro ? `<div class="prose exam-intro">${md(exam.intro)}</div>` : ""}
      ${exam.sections
        .map(
          (sec, i) => `<article class="card exam-section">
            <h2>${esc(sec.title)} <span class="points">${sec.points} pts</span></h2>
            <div class="prose">${md(sec.statement)}</div>
            <label class="answer-label" for="ans-${i}">Ta réponse</label>
            <textarea id="ans-${i}" data-i="${i}" rows="${Math.min(sec.rows || 8, 12)}" placeholder="Rédige ou recopie ta réponse ici…">${esc(st.answers?.[i] || "")}</textarea>
          </article>`,
        )
        .join("")}
      <div class="cta-row"><span></span><button class="btn btn-primary" id="finish2">Rendre ma copie</button></div>
    </div>`;
    const clock = main.querySelector("#timer strong");
    const tick = () => {
      const left = exam.duration * 60 - (Date.now() - state().startedAt) / 1000;
      clock.textContent = left > 0 ? fmtClock(left) : `Temps écoulé (+${fmtClock(-left)})`;
      main.querySelector("#timer").classList.toggle("is-late", left <= 0);
      main.querySelector("#timer").classList.toggle("is-soon", left > 0 && left < 600);
    };
    tick();
    timer = setInterval(tick, 1000);
    main.querySelectorAll("textarea").forEach((ta) => {
      ta.oninput = () => {
        const answers = { ...(state().answers || {}), [ta.dataset.i]: ta.value };
        store.setExam(id, { answers });
      };
    });
    const done = () => {
      if (!confirm("Rendre ta copie et voir le corrigé ?")) return;
      clearInterval(timer);
      const spent = Math.round((Date.now() - state().startedAt) / 60000);
      store.setExam(id, { finishedAt: Date.now(), spent });
      store.addActivity(Math.min(spent, exam.duration));
      correction();
      window.scrollTo(0, 0);
    };
    main.querySelector("#finish").onclick = done;
    main.querySelector("#finish2").onclick = done;
  }

  function correction() {
    const st = state();
    main.innerHTML = `<div class="page page-narrow" style="--c:${s.color}">${head}
      <section class="card result-bar"><div><p class="eyebrow">Ta note (auto-évaluation)</p><p class="big" id="total"></p><p class="meta">Temps utilisé : ${fmtDuration(st.spent ?? 0)} sur ${fmtDuration(exam.duration)}</p></div>
        <div class="row"><button class="btn" id="redo">Refaire ce sujet</button></div></section>
      <p class="meta">Compare ta copie au corrigé, puis attribue-toi les points honnêtement. Tu peux aussi demander une correction détaillée au tuteur.</p>
      ${exam.sections
        .map(
          (sec, i) => `<article class="card exam-section">
            <h2>${esc(sec.title)} <span class="points">${sec.points} pts</span></h2>
            <details><summary>Revoir l'énoncé</summary><div class="prose">${md(sec.statement)}</div></details>
            <h3>Ta réponse</h3>
            <div class="answer-view">${st.answers?.[i]?.trim() ? esc(st.answers[i]).replace(/\n/g, "<br>") : "<em>Pas de réponse saisie.</em>"}</div>
            <h3>Corrigé</h3>
            <div class="prose solution-body">${md(sec.solution)}</div>
            <div class="score-row">
              <label for="score-${i}">Ta note pour cette partie</label>
              <input id="score-${i}" data-i="${i}" type="number" min="0" max="${sec.points}" step="0.5" value="${st.scores?.[i] ?? ""}" placeholder="0"> <span>/ ${sec.points}</span>
              <button class="btn" data-grade="${i}">${icons.spark} Correction par le tuteur</button>
            </div>
            <div class="feedback prose" id="fb-${i}" ${st.feedback?.[i] ? "" : "hidden"}>${st.feedback?.[i] ? md(st.feedback[i]) : ""}</div>
          </article>`,
        )
        .join("")}
    </div>`;
    const totalEl = main.querySelector("#total");
    const refresh = () => {
      const scores = state().scores || {};
      const filled = Object.values(scores).filter((v) => v !== "" && v != null);
      const sum = filled.reduce((a, b) => a + Number(b), 0);
      totalEl.textContent = filled.length ? `${sum} / ${total}${total !== 20 ? ` · soit ${Math.round((sum / total) * 200) / 10} / 20` : ""}` : `— / ${total}`;
      store.setExam(id, { total: filled.length ? sum : null });
    };
    refresh();
    main.querySelectorAll("input[type=number]").forEach((inp) => {
      inp.oninput = () => {
        const max = Number(inp.max);
        const v = inp.value === "" ? "" : Math.max(0, Math.min(max, Number(inp.value)));
        store.setExam(id, { scores: { ...(state().scores || {}), [inp.dataset.i]: v } });
        refresh();
      };
    });
    main.querySelector("#redo").onclick = () => {
      if (!confirm("Effacer cette copie et recommencer le sujet ?")) return;
      store.clearExam(id);
      intro();
    };
    main.querySelectorAll("[data-grade]").forEach((btn) => {
      btn.onclick = async () => {
        const i = Number(btn.dataset.grade);
        const sec = exam.sections[i];
        const answer = state().answers?.[i]?.trim();
        const out = main.querySelector(`#fb-${i}`);
        if (!answer) return toast("Saisis d'abord ta réponse pour cette partie.");
        out.hidden = false;
        out.innerHTML = `<span class="typing"><i></i><i></i><i></i></span>`;
        btn.disabled = true;
        try {
          const text = await askClaude({
            mode: "grader",
            messages: [
              {
                role: "user",
                content: `Épreuve : ${exam.title} (${s.name}, DAEU B)\nPartie : ${sec.title}\nBarème : ${sec.points} points\n\n## Énoncé\n${sec.statement}\n\n## Corrigé de référence\n${sec.solution}\n\n## Copie du candidat\n${answer}`,
              },
            ],
            onDelta: (full) => (out.innerHTML = md(full)),
          });
          out.innerHTML = md(text);
          store.setExam(id, { feedback: { ...(state().feedback || {}), [i]: text } });
        } catch (err) {
          out.innerHTML = `<p class="error">${esc(err.message)}</p>`;
        } finally {
          btn.disabled = false;
        }
      };
    });
  }

  const st = state();
  if (st.finishedAt) correction();
  else if (st.startedAt) paper();
  else intro();
}

/* ---------- Tuteur ---------- */

const ICON_EXPAND = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>`;

function viewTutor() {
  setTitle("Tuteur");
  main.classList.add("tutor-page");
  // Les leçons où une conversation existe déjà : un appui rouvre la leçon et sa discussion.
  const threads = store.chatKeys().map((k) => {
    const [sid, cid] = k.split("/");
    const ch = subjectById[sid]?.chapters.find((c) => c.id === cid);
    return ch ? `<a class="chip" href="#/cours/${sid}/${cid}">${esc(ch.title)}</a>` : "";
  }).filter(Boolean);
  main.innerHTML = `<div class="page page-chat">
    <header class="page-head row-between"><div><h1>Tuteur</h1><p class="lead">Conversation générale. Dans une leçon, le bouton Tuteur ouvre une conversation propre à cette leçon, que tu retrouves en y revenant.</p></div>
      <div class="row"><button class="btn" id="full-chat">${ICON_EXPAND} <span>Plein écran</span></button>
      <button class="btn" id="clear-chat">${icons.trash} Nouvelle conversation</button></div></header>
    ${threads.length ? `<div class="thread-list"><span>Tes conversations par leçon :</span>${threads.join("")}</div>` : ""}
    <div class="chat-mount card"></div></div>`;
  const chat = createChat({
    mount: main.querySelector(".chat-mount"),
    getContext: () => "L'élève est sur la page générale du tuteur, sans chapitre ouvert.",
    suggestions: [
      "Par où commencer pour réviser les maths ?",
      "Explique-moi la méthode du résumé de texte",
      "Interroge-moi sur la dérivation",
      "Fais-moi un plan de révision pour cette semaine",
    ],
  });
  main.querySelector("#clear-chat").onclick = () => chat.clear();
  const page = main.querySelector(".page-chat");
  const fullBtn = main.querySelector("#full-chat");
  fullBtn.onclick = () => {
    const on = page.classList.toggle("is-full");
    document.body.classList.toggle("chat-full", on);
    fullBtn.querySelector("span").textContent = on ? "Réduire" : "Plein écran";
  };
  cleanup = () => document.body.classList.remove("chat-full");
  chat.focus();
}

function openTutor() {
  if (location.hash.startsWith("#/tuteur")) return null;
  if (!drawerChat) {
    drawer.innerHTML = `<header class="drawer-head"><div><strong>Tuteur</strong><small id="drawer-sub"></small></div>
      <div class="row"><button class="btn icon-btn" id="drawer-wide" aria-label="Agrandir ou réduire la discussion" title="Plein écran">${ICON_EXPAND}</button>
      <button class="btn icon-btn" id="drawer-clear" aria-label="Nouvelle conversation" title="Nouvelle conversation">${icons.trash}</button>
      <button class="btn icon-btn" id="drawer-close" aria-label="Fermer">${icons.close}</button></div></header><div class="drawer-body"></div>`;
    drawerChat = createChat({ mount: drawer.querySelector(".drawer-body"), storeKey: tutorThread.key, getContext: () => tutorContext });
    drawer.querySelector("#drawer-close").onclick = closeTutor;
    drawer.querySelector("#drawer-clear").onclick = () => drawerChat.clear();
    drawer.querySelector("#drawer-wide").onclick = () => drawer.classList.toggle("is-wide");
  } else drawerChat.setKey(tutorThread.key);
  drawer.querySelector("#drawer-sub").textContent = tutorThread.title ? `Conversation de la leçon : ${tutorThread.title}` : "Conversation générale";
  clearTimeout(closeTutor.timer);
  drawer.hidden = false;
  backdrop.hidden = false;
  drawer.getBoundingClientRect(); // applique l'état de départ avant de lancer l'animation
  drawer.classList.add("is-open");
  drawerChat.focus();
  return drawerChat;
}

function closeTutor() {
  drawer.classList.remove("is-open");
  backdrop.hidden = true;
  closeTutor.timer = setTimeout(() => (drawer.hidden = true), 220);
}

function askTutor(text) {
  const chat = openTutor();
  if (chat) chat.send(text);
}

/* ---------- Planning ---------- */

function viewPlanning() {
  setTitle("Planning");
  const days = daysToExam();
  const todo = subjects.map((s) => s.chapters.filter((c) => store.mastery(s.id, c.id) < 70).map((c) => ({ s, c })));
  const queue = [];
  for (let i = 0; todo.some((l) => l[i]); i++) todo.forEach((l) => l[i] && queue.push(l[i]));
  const minutes = queue.reduce((a, x) => a + (x.c.minutes || 20) + 15, 0);

  let body;
  if (days === null) {
    body = `<section class="card"><h2>Quelle est ta date d'examen ?</h2><p>Le planning répartit les chapitres restants jusqu'aux épreuves et garde les dernières semaines pour les examens blancs.</p>
      <form class="row" id="date-form"><input type="date" required min="${today()}"><button class="btn btn-primary">Créer mon planning</button></form>
      <p class="meta">Les dates officielles sont communiquées par le service de formation continue de l'Université d'Artois.</p></section>`;
  } else if (days <= 0) {
    body = `<section class="card"><h2>La date d'examen est passée</h2><p>Modifie-la dans les <a href="#/reglages">Réglages</a> pour préparer une nouvelle session.</p></section>`;
  } else {
    const weeks = Math.max(1, Math.ceil(days / 7));
    const reserve = weeks >= 8 ? 2 : weeks >= 3 ? 1 : 0;
    const study = Math.max(1, weeks - reserve);
    const per = Math.ceil(queue.length / study) || 0;
    const start = new Date(today() + "T00:00:00");
    const fmt = (d) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
    const blocks = [];
    for (let w = 0; w < weeks; w++) {
      const from = new Date(start.getTime() + w * 7 * DAY);
      const to = new Date(Math.min(from.getTime() + 6 * DAY, start.getTime() + (days - 1) * DAY));
      const items = w < study ? queue.slice(w * per, (w + 1) * per) : [];
      const load = items.reduce((a, x) => a + (x.c.minutes || 20) + 15, 0);
      blocks.push(`<section class="card week${w === 0 ? " is-current" : ""}">
        <header><h2>Semaine ${w + 1}</h2><span class="meta">${fmt(from)} → ${fmt(to)}${load ? ` · environ ${fmtDuration(Math.round(load / 5) * 5)}` : ""}</span></header>
        ${
          items.length
            ? `<ul class="plan-list">${items
                .map(({ s, c }) => `<li><a href="#/cours/${s.id}/${c.id}" style="--c:${s.color}">${badge(s)}<span>${esc(c.title)}</span><small>${store.mastery(s.id, c.id)} %</small></a></li>`)
                .join("")}</ul>`
            : w >= study
              ? `<p>${icons.exam} <strong>Examens blancs et révisions.</strong> Fais un sujet par matière en temps limité, puis reprends tes erreurs dans <a href="#/revisions">Révisions</a>.</p>`
              : `<p>Rien de nouveau : consolide avec les <a href="#/revisions">révisions</a> et un <a href="#/examens">examen blanc</a>.</p>`
        }
      </section>`);
    }
    const perDay = Math.round(minutes / Math.max(1, study * 6));
    body = `<section class="stats">
        <div class="stat"><span class="stat-icon">${icons.calendar}</span><div><strong>J-${days}</strong><span>${weeks} semaine${weeks > 1 ? "s" : ""}</span></div></div>
        <div class="stat"><span class="stat-icon">${icons.book}</span><div><strong>${queue.length}</strong><span>chapitres restants</span></div></div>
        <div class="stat"><span class="stat-icon">${icons.clock}</span><div><strong>≈ ${perDay} min</strong><span>par jour, 6 jours sur 7</span></div></div>
      </section>${blocks.join("")}`;
  }
  main.innerHTML = `<div class="page page-narrow"><header class="page-head"><h1>Planning</h1><p class="lead">Un plan qui se recalcule à chaque visite selon ce que tu as déjà validé. Les matières alternent pour que rien ne reste en friche.</p></header>${body}</div>`;
  main.querySelector("#date-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    store.update((st) => (st.profile.examDate = e.target.querySelector("input").value));
    route();
  });
}

/* ---------- Réglages ---------- */

function viewSettings() {
  setTitle("Réglages");
  const st = store.get();
  const ts = tutorStatus();
  main.innerHTML = `<div class="page page-narrow">
    <header class="page-head"><h1>Réglages</h1></header>
    <section class="card"><h2>Ton profil</h2>
      <form class="form" id="profile">
        <label>Prénom<input name="name" value="${esc(st.profile.name)}" autocomplete="given-name"></label>
        <label>Date des épreuves<input name="examDate" type="date" value="${esc(st.profile.examDate)}"></label>
        <label>Objectif quotidien (minutes)<input name="dailyGoal" type="number" min="5" max="300" step="5" value="${st.profile.dailyGoal}"></label>
        <label>Apparence<select name="theme">
          <option value="auto"${st.theme === "auto" ? " selected" : ""}>Comme le système</option>
          <option value="light"${st.theme === "light" ? " selected" : ""}>Clair</option>
          <option value="dark"${st.theme === "dark" ? " selected" : ""}>Sombre</option></select></label>
        <div class="row"><button class="btn btn-primary">Enregistrer</button></div>
      </form></section>

    <section class="card"><h2>Tuteur Claude</h2>
      <p><span class="dot ${ts.configured ? "dot-ok" : "dot-ko"}"></span> ${ts.configured ? `Clé enregistrée sur cet appareil · modèle <code>${esc(ts.model)}</code>` : "Aucune clé API sur cet appareil."}</p>
      <div class="prose meta-block">
        <p>Le tuteur appelle l'API d'Anthropic avec <strong>ta propre clé</strong>. Elle est enregistrée uniquement dans ce navigateur, sur cet appareil : elle n'est ni dans le code de l'application, ni dans le dépôt GitHub, ni dans l'export de ta progression. Il faut donc la saisir une fois sur chaque appareil.</p>
        <ol>
          <li>Crée une clé sur <a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener noreferrer">platform.claude.com</a>, réservée à cette application.</li>
          <li>Fixe une limite de dépense mensuelle dans la console Anthropic : l'usage est facturé à la consommation.</li>
          <li>Colle la clé ci-dessous. Si tu perds ton téléphone ou si tu as un doute, supprime la clé dans la console : elle cesse aussitôt de fonctionner.</li>
        </ol>
      </div>
      <form class="form" id="model-form">
        <label>Modèle du tuteur<select name="model">${MODELS.map((m) => `<option value="${m.id}"${m.id === ts.model ? " selected" : ""}>${esc(m.name)} (${esc(m.note)})</option>`).join("")}</select></label>
      </form>
      <p class="meta">Haiku coûte environ 20 fois moins que Sonnet et suffit pour les questions simples. Sonnet explique mieux et coûte deux fois moins qu'Opus. Opus est à réserver aux questions vraiment difficiles.</p>
      <form class="form" id="key-form">
        <label>Clé API Anthropic<input name="key" type="password" autocomplete="off" placeholder="${ts.configured ? "Une clé est déjà enregistrée" : "sk-ant-…"}"></label>
        <div class="row"><button class="btn btn-primary">Enregistrer et tester</button>${ts.configured ? `<button class="btn" type="button" id="key-remove">Retirer la clé de cet appareil</button>` : ""}</div>
      </form></section>

    <section class="card"><h2>Tes données</h2>
      <p class="meta">Ta progression est enregistrée dans ce navigateur. Exporte-la pour la sauvegarder ou la transférer sur un autre appareil.</p>
      <div class="row"><button class="btn" id="export">Exporter ma progression</button>
        <label class="btn">Importer<input type="file" id="import" accept="application/json" hidden></label>
        <button class="btn btn-ko" id="reset">Tout réinitialiser</button></div></section>

    <section class="card"><h2>D'où viennent les contenus</h2>
      <div class="prose">${md(examInfo?.about || "")}</div></section>
  </div>`;

  main.querySelector("#profile").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    store.update((s) => {
      s.profile.name = String(f.get("name")).trim().slice(0, 40);
      s.profile.examDate = String(f.get("examDate"));
      s.profile.dailyGoal = Math.max(5, Math.min(300, Number(f.get("dailyGoal")) || 30));
      s.theme = String(f.get("theme"));
    });
    applyTheme();
    renderNav("reglages");
    toast("Réglages enregistrés");
  };
  main.querySelector("#model-form").onchange = (e) => {
    setModel(e.target.value);
    toast("Modèle du tuteur enregistré");
    viewSettings();
  };
  main.querySelector("#key-form").onsubmit = async (e) => {
    e.preventDefault();
    const key = String(new FormData(e.target).get("key")).trim();
    if (!key) return;
    if (!/^sk-ant-[A-Za-z0-9_-]{20,}$/.test(key)) return toast("Cette clé n'a pas le format attendu (sk-ant-…).");
    const btn = e.target.querySelector("button");
    btn.disabled = true;
    btn.textContent = "Test en cours…";
    setApiKey(key);
    try {
      await testApiKey();
      toast("Clé enregistrée, le tuteur est prêt");
    } catch (err) {
      setApiKey("");
      toast(err.message);
    }
    viewSettings();
  };
  main.querySelector("#key-remove")?.addEventListener("click", () => {
    setApiKey("");
    toast("Clé retirée de cet appareil");
    viewSettings();
  });
  main.querySelector("#export").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([store.exportJson()], { type: "application/json" }));
    a.download = `cap-daeu-progression-${today()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  main.querySelector("#import").onchange = async (e) => {
    try {
      store.importJson(await e.target.files[0].text());
      applyTheme();
      toast("Progression importée");
      route();
    } catch (err) {
      toast(err.message);
    }
  };
  main.querySelector("#reset").onclick = () => {
    if (!confirm("Effacer toute ta progression ? Cette action est définitive.")) return;
    store.reset();
    toast("Progression effacée");
    route();
  };
}

/* ---------- Démarrage ---------- */

function applyTheme() {
  const t = store.get().theme;
  const dark = t === "dark" || (t === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

initZoom();
initSketch(document.getElementById("sketch-fab"));
fab.onclick = openTutor;
backdrop.onclick = closeTutor;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !drawer.hidden) closeTutor();
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
window.addEventListener("hashchange", () => {
  if (!drawer.hidden) closeTutor();
  route();
});

applyTheme();
route();

// Hors connexion : les pages déjà visitées restent disponibles (pas en développement local).
if ("serviceWorker" in navigator && !["localhost", "127.0.0.1"].includes(location.hostname)) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
