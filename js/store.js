// État de l'élève, conservé dans le navigateur (localStorage).
const KEY = "daeu-b-v1";
const DAY = 86_400_000;
// Intervalles de la répétition espacée (boîtes de Leitner), en jours.
const BOX_DAYS = [0, 1, 3, 7, 16, 35];

const defaults = () => ({
  theme: "auto",
  profile: { name: "", examDate: "", dailyGoal: 30 },
  chapters: {}, // "matiere/chapitre" -> { read, quizBest, quizLast, tries, seenAt }
  cards: {}, // "matiere/chapitre#i" -> { box, due }
  mistakes: {}, // "matiere/chapitre?i" -> { box, due, count }
  exams: {}, // id -> { startedAt, finishedAt, answers, scores, feedback }
  activity: {}, // "2026-12-13" -> minutes estimées
  chats: {}, // clé -> [{ role, content }]
});

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    const base = defaults();
    if (!raw || typeof raw !== "object") return base;
    return { ...base, ...raw, profile: { ...base.profile, ...(raw.profile || {}) } };
  } catch {
    return defaults();
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((fn) => fn(state));
}

export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const store = {
  get: () => state,
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  update(fn) {
    fn(state);
    save();
  },
  setTheme(theme) {
    state.theme = theme;
    save();
  },

  chapter(subjectId, chapterId) {
    return state.chapters[`${subjectId}/${chapterId}`] || {};
  },
  touchChapter(subjectId, chapterId, patch) {
    const key = `${subjectId}/${chapterId}`;
    state.chapters[key] = { ...(state.chapters[key] || {}), ...patch, seenAt: Date.now() };
    save();
  },
  // Maîtrise d'un chapitre sur 100 : lecture du cours (30) + meilleur score au quiz (70).
  mastery(subjectId, chapterId) {
    const c = this.chapter(subjectId, chapterId);
    return Math.round((c.read ? 30 : 0) + 0.7 * (c.quizBest ?? 0));
  },
  subjectMastery(subject) {
    if (!subject.chapters.length) return 0;
    const total = subject.chapters.reduce((sum, ch) => sum + this.mastery(subject.id, ch.id), 0);
    return Math.round(total / subject.chapters.length);
  },

  addActivity(minutes) {
    const k = today();
    state.activity[k] = Math.round(((state.activity[k] || 0) + minutes) * 10) / 10;
    save();
  },
  streak() {
    let n = 0;
    const d = new Date();
    if (!state.activity[today(d)]) d.setDate(d.getDate() - 1);
    while (state.activity[today(d)]) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  },

  // Répétition espacée : une bonne réponse fait monter d'une boîte, une erreur renvoie à la première.
  review(kind, key, ok) {
    const bag = state[kind];
    const cur = bag[key] || { box: 0, count: 0 };
    const box = ok ? Math.min(cur.box + 1, BOX_DAYS.length - 1) : 1;
    if (kind === "mistakes" && ok && box >= 4) delete bag[key];
    else bag[key] = { ...cur, box, due: Date.now() + BOX_DAYS[box] * DAY, count: (cur.count || 0) + (ok ? 0 : 1) };
    save();
  },
  addMistake(key) {
    const cur = state.mistakes[key] || { count: 0 };
    state.mistakes[key] = { box: 1, due: Date.now() + DAY, count: cur.count + 1 };
    save();
  },
  due(kind) {
    const now = Date.now();
    return Object.entries(state[kind])
      .filter(([, v]) => (v.due ?? 0) <= now)
      .map(([k]) => k);
  },

  exam(id) {
    return state.exams[id];
  },
  setExam(id, patch) {
    state.exams[id] = { ...(state.exams[id] || {}), ...patch };
    save();
  },
  clearExam(id) {
    delete state.exams[id];
    save();
  },

  chat(key) {
    return state.chats[key] || [];
  },
  chatKeys: () => Object.keys(state.chats),
  setChat(key, messages) {
    if (messages.length) state.chats[key] = messages.slice(-60);
    else delete state.chats[key];
    save();
  },

  exportJson: () => JSON.stringify(state, null, 2),
  importJson(text) {
    const data = JSON.parse(text);
    if (!data || typeof data !== "object" || !data.profile) throw new Error("Fichier de sauvegarde invalide");
    state = { ...defaults(), ...data };
    save();
  },
  reset() {
    state = { ...defaults(), theme: state.theme };
    save();
  },
};
