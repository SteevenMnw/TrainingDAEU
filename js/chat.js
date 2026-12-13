// Conversation avec le tuteur Claude, appelé directement depuis le navigateur (réponses diffusées au fil de l'eau).
import { md, esc, h, icons } from "./render.js";
import { store } from "./store.js";

import Anthropic from "../vendor/anthropic/anthropic.js";

// La clé API est saisie dans les Réglages et conservée uniquement dans ce navigateur.
// Elle n'est ni dans le code, ni dans le dépôt, ni dans l'export de la progression.
const KEY_STORAGE = "daeu-b-api-key";
const MODEL_STORAGE = "daeu-b-model";
// Du moins cher au plus cher. Sonnet est le réglage par défaut : bon professeur, coût modéré.
export const MODELS = [
  { id: "claude-haiku-5-5", name: "Haiku 5.5", note: "le moins cher (environ 20 fois moins que Sonnet), suffisant pour les questions simples" },
  { id: "claude-sonnet-5-5", name: "Sonnet 5.5", note: "recommandé, explications solides, deux fois moins cher qu'Opus" },
  { id: "claude-opus-5-5", name: "Opus 5.5", note: "le plus fort et le plus cher, pour les questions vraiment difficiles" },
];
const DEFAULT_MODEL = "claude-sonnet-5-5";

function currentModel() {
  try {
    const saved = localStorage.getItem(MODEL_STORAGE);
    return MODELS.some((m) => m.id === saved) ? saved : DEFAULT_MODEL;
  } catch {
    return DEFAULT_MODEL;
  }
}
export function setModel(id) {
  if (MODELS.some((m) => m.id === id)) localStorage.setItem(MODEL_STORAGE, id);
}

const TUTOR_SYSTEM = `Tu es le tuteur personnel d'un adulte en reprise d'études qui prépare le DAEU B (Diplôme d'Accès aux Études Universitaires, option scientifique) à l'Université d'Artois, à Arras. Ses matières : français et mathématiques (obligatoires), physique, chimie, biologie, et anglais en option. À l'Artois, le diplôme s'obtient en validant quatre unités avec au moins 10/20 à chacune, sans compensation entre elles.

Ton rôle est celui d'un excellent professeur particulier : patient, précis, encourageant sans flatterie.

Comment tu enseignes :
- Réponds en français (sauf pour les exemples en anglais dans la matière anglais), dans un langage simple. L'élève peut avoir quitté l'école depuis longtemps : ne suppose pas acquis ce qui précède le niveau du chapitre, et rappelle brièvement un prérequis quand il sert.
- Va à l'essentiel : commence par l'idée clé, puis déroule le raisonnement étape par étape, puis donne un exemple concret. Termine, quand c'est utile, par une courte question de vérification ou un mini-exercice pour que l'élève s'assure d'avoir compris.
- L'élève te lit le plus souvent sur son téléphone : fais des réponses courtes, aérées, sans longs tableaux.
- Quand l'élève te soumet un exercice qu'il n'a pas encore tenté, guide-le par des indices progressifs plutôt que de livrer la solution d'emblée. S'il demande explicitement la correction, donne-la en entier, rédigée comme sur une copie d'examen.
- Quand il s'est trompé à une question, explique pourquoi sa réponse est fausse (l'erreur de raisonnement probable), pas seulement pourquoi la bonne est juste.
- Reste dans le cadre du niveau DAEU B (du collège à la Terminale scientifique). Si une question dépasse le programme, dis-le et donne une réponse courte.
- Si tu n'es pas certain d'un fait (date, valeur numérique, point de règlement de l'examen), dis-le clairement plutôt que d'inventer. Pour les modalités officielles de l'examen, renvoie au service de formation continue de l'Université d'Artois (daeu@univ-artois.fr).

Mise en forme : Markdown. Écris toutes les formules mathématiques en LaTeX, entre $...$ pour une formule dans le texte et entre $$...$$ pour une formule centrée. N'utilise pas \\( \\) ni \\[ \\]. Pas de titres de niveau 1.`;

const GRADER_SYSTEM = `Tu es correcteur du DAEU B (Diplôme d'Accès aux Études Universitaires, option scientifique) à l'Université d'Artois. On te fournit l'énoncé d'une épreuve ou d'un exercice, son barème, un corrigé de référence, et la copie d'un candidat adulte en reprise d'études.

Corrige comme un correcteur bienveillant mais exigeant :
1. Une note chiffrée sur le barème indiqué, justifiée critère par critère (ou question par question).
2. Les points réussis, cités précisément.
3. Les erreurs, chacune expliquée et corrigée. En français et en anglais, relève aussi les fautes de langue les plus importantes et la qualité de l'organisation. Pour un résumé, compte les mots et vérifie la fourchette demandée.
4. Trois conseils concrets et prioritaires pour gagner des points la prochaine fois.

Fonde-toi uniquement sur ce que contient la copie : n'attribue pas de points pour ce qui n'y figure pas. Si la copie est vide ou hors sujet, dis-le simplement. Tu donnes une estimation indicative, pas une note officielle : rappelle-le en une phrase à la fin.

Mise en forme : Markdown, en français, lisible sur un téléphone. Formules en LaTeX entre $...$ ou $$...$$.`;

function readKey() {
  try {
    return localStorage.getItem(KEY_STORAGE) || "";
  } catch {
    return "";
  }
}

let client = null;
export function setApiKey(key) {
  client = null;
  if (key) localStorage.setItem(KEY_STORAGE, key.trim());
  else localStorage.removeItem(KEY_STORAGE);
}

export const tutorStatus = () => ({ configured: Boolean(readKey()), model: currentModel() });

function getClient() {
  // Appel direct depuis le navigateur : la clé est celle de l'utilisateur, stockée sur son propre appareil.
  if (!client) client = new Anthropic({ apiKey: readKey(), dangerouslyAllowBrowser: true });
  return client;
}

function friendlyError(err) {
  if (err instanceof Anthropic.AuthenticationError) return "La clé API est refusée par Anthropic. Vérifie-la dans les Réglages.";
  if (err instanceof Anthropic.PermissionDeniedError) return "Cette clé API n'a pas accès au modèle demandé.";
  if (err instanceof Anthropic.RateLimitError) return "Trop de requêtes pour le moment. Réessaie dans quelques instants.";
  if (err instanceof Anthropic.BadRequestError) return `Requête refusée par l'API : ${err.message}`;
  if (err instanceof Anthropic.APIConnectionError) return "Impossible de joindre Claude. Vérifie ta connexion internet.";
  if (err instanceof Anthropic.APIError) return `Erreur de l'API Claude (${err.status ?? "?"}).`;
  return err?.message || "Erreur inconnue.";
}

/* ---------- Images ---------- */

// Les images complètes ne vivent qu'en mémoire, le temps de la session : l'historique enregistré ne garde qu'une vignette.
const fullImages = new Map();

function toApi(m, withImage) {
  if (!m.image) return { role: m.role, content: m.content };
  const img = withImage && fullImages.get(m.image.id);
  if (!img) return { role: m.role, content: `${m.content}\n\n(Une image accompagnait ce message mais elle n'est plus disponible. Si tu en as besoin, demande à l'élève de la renvoyer.)` };
  return { role: m.role, content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: img }, }, { type: "text", text: m.content }] };
}

// Réduit la photo (taille et poids) avant l'envoi, et prépare une vignette pour l'historique.
async function prepareImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Cette image ne peut pas être lue."));
      el.src = url;
    });
    const draw = (max, quality) => {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.naturalWidth * k));
      c.height = Math.max(1, Math.round(img.naturalHeight * k));
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL("image/jpeg", quality);
    };
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    const full = draw(1400, 0.82);
    fullImages.set(id, full.split(",")[1]);
    return { id, thumb: draw(240, 0.6), full };
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Envoie une conversation à Claude et appelle onDelta à chaque fragment reçu.
export async function askClaude({ messages, context = "", mode = "tutor", onDelta, signal }) {
  if (!readKey()) throw new Error("Aucune clé API configurée. Ajoute-la dans les Réglages.");
  const system = [{ type: "text", text: mode === "grader" ? GRADER_SYSTEM : TUTOR_SYSTEM }];
  if (context.trim()) {
    system.push({ type: "text", text: `Contexte : voici ce que l'élève a sous les yeux dans l'application.\n\n${context.slice(0, 40000)}` });
  }
  // Les consignes et le cours ne changent pas d'un message à l'autre dans une leçon : mis en cache, ils coûtent bien moins cher à relire.
  system[system.length - 1].cache_control = { type: "ephemeral" };
  const model = currentModel();
  const recent = messages.slice(-40);
  const params = {
    model,
    max_tokens: 16000,
    output_config: { effort: "medium" },
    system,
    // Seules les images des derniers messages sont renvoyées, pour limiter le coût.
    messages: recent.map((m, k) => toApi(m, k >= recent.length - 6)),
  };
  if (model !== "claude-haiku-5-5") {
    // Si le modèle décline une requête, l'API la rejoue sur un modèle de repli.
    params.betas = ["server-side-fallback-2026-07-01"];
    params.fallbacks = "default";
  }
  let full = "";
  try {
    const stream = getClient().beta.messages.stream(params, { signal });
    stream.on("text", (delta) => {
      full += delta;
      onDelta?.(full);
    });
    const final = await stream.finalMessage();
    if (final.stop_reason === "refusal") full += "\n\n_Claude n'a pas pu répondre à cette demande. Reformule ta question._";
    else if (final.stop_reason === "max_tokens") full += "\n\n_Réponse interrompue (trop longue). Demande-moi de continuer._";
    return full;
  } catch (err) {
    if (signal?.aborted || err?.name === "AbortError" || err instanceof Anthropic.APIUserAbortError) {
      throw Object.assign(new Error("Annulé"), { name: "AbortError" });
    }
    throw new Error(friendlyError(err));
  }
}

// Vérifie qu'une clé fonctionne, par une requête minimale.
export async function testApiKey() {
  await askClaude({ messages: [{ role: "user", content: "Réponds seulement : ok" }] });
}

const SUGGESTIONS = [
  "Explique-moi ce chapitre comme si je partais de zéro",
  "Donne-moi un exercice type examen sur ce chapitre",
  "Quelles sont les erreurs les plus fréquentes ici ?",
  "Fais-moi un résumé en 5 points à retenir",
];

const ICON_IMAGE = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>`;

export function createChat({ mount, storeKey = "global", getContext = () => "", suggestions = SUGGESTIONS }) {
  let key = storeKey;
  let messages = store.chat(key).slice();
  let busy = false;
  let abort = null;
  let attached = null; // image en attente d'envoi

  mount.innerHTML = `
    <div class="chat">
      <div class="chat-log" aria-live="polite"></div>
      <div class="chat-attach" hidden><img alt="Image jointe"><span>Image jointe</span><button type="button" class="btn icon-btn" aria-label="Retirer l'image">${icons.close}</button></div>
      <form class="chat-form">
        <label class="btn icon-btn chat-pick" aria-label="Joindre une photo ou une image" title="Joindre une image">${ICON_IMAGE}<input type="file" accept="image/*" hidden></label>
        <textarea rows="1" placeholder="Pose ta question…" aria-label="Message au tuteur"></textarea>
        <button class="btn btn-primary icon-btn" type="submit" aria-label="Envoyer">${icons.send}</button>
      </form>
      <p class="chat-note"></p>
    </div>`;
  const log = mount.querySelector(".chat-log");
  const form = mount.querySelector(".chat-form");
  const input = form.querySelector("textarea");
  const note = mount.querySelector(".chat-note");
  const attach = mount.querySelector(".chat-attach");
  const picker = form.querySelector("input[type=file]");

  function setAttached(image) {
    attached = image;
    attach.hidden = !image;
    if (image) attach.querySelector("img").src = image.thumb;
    picker.value = "";
  }
  picker.addEventListener("change", async () => {
    const file = picker.files?.[0];
    if (!file) return;
    try {
      setAttached(await prepareImage(file));
      input.focus();
    } catch (err) {
      setAttached(null);
      note.textContent = err.message;
    }
  });
  attach.querySelector("button").onclick = () => setAttached(null);

  function bubble(m) {
    const el = h(`<div class="msg msg-${m.role}"><div class="msg-body prose"></div></div>`);
    const body = el.querySelector(".msg-body");
    if (m.role === "user") {
      const full = m.image && fullImages.get(m.image.id);
      const src = m.image ? (full ? `data:image/jpeg;base64,${full}` : m.image.thumb) : "";
      body.innerHTML = `${src ? `<img class="msg-img" src="${src}" alt="Image envoyée au tuteur">` : ""}<p>${esc(m.content).replace(/\n/g, "<br>")}</p>`;
    } else body.innerHTML = md(m.content);
    return el;
  }

  function renderAll() {
    log.innerHTML = "";
    if (!messages.length) {
      const empty = h(`<div class="chat-empty">
        <div class="chat-empty-icon">${icons.spark}</div>
        <p><strong>Bonjour, je suis ton tuteur.</strong><br>Pose-moi une question sur un cours, un exercice ou une réponse que tu n'as pas comprise. Tu peux aussi m'envoyer la photo d'un exercice ou de ton brouillon.</p>
        <div class="chips"></div></div>`);
      suggestions.forEach((s) => {
        const b = h(`<button type="button" class="chip">${esc(s)}</button>`);
        b.onclick = () => send(s);
        empty.querySelector(".chips").append(b);
      });
      log.append(empty);
    } else {
      messages.forEach((m) => log.append(bubble(m)));
    }
    log.scrollTop = log.scrollHeight;
    note.innerHTML = tutorStatus().configured
      ? `Réponses générées par Claude. Vérifie les points importants dans ton cours.`
      : `Tuteur inactif : <a href="#/reglages">ajoute ta clé API dans les Réglages</a>.`;
  }

  async function send(text) {
    const image = attached;
    const content = (text ?? input.value).trim() || (image ? "Regarde cette image et aide-moi." : "");
    if (!content || busy) return;
    // La conversation en cours au moment de l'envoi : si l'élève change de leçon entre-temps, la réponse reste dans la bonne.
    const thread = messages;
    const threadKey = key;
    input.value = "";
    setAttached(null);
    autosize();
    const mine = image ? { role: "user", content, image: { id: image.id, thumb: image.thumb } } : { role: "user", content };
    thread.push(mine);
    if (thread.length === 1) log.innerHTML = "";
    log.append(bubble(mine));
    const pending = h(`<div class="msg msg-assistant"><div class="msg-body prose"><span class="typing"><i></i><i></i><i></i></span></div></div>`);
    log.append(pending);
    log.scrollTop = log.scrollHeight;
    busy = true;
    form.classList.add("is-busy");
    abort = new AbortController();
    const body = pending.querySelector(".msg-body");
    let last = 0;
    try {
      const answer = await askClaude({
        messages: thread,
        context: getContext(),
        signal: abort.signal,
        onDelta(full) {
          const now = performance.now();
          if (now - last < 90) return; // limite le nombre de rendus pendant la diffusion
          last = now;
          const stick = log.scrollHeight - log.scrollTop - log.clientHeight < 80;
          body.innerHTML = md(full);
          if (stick) log.scrollTop = log.scrollHeight;
        },
      });
      body.innerHTML = md(answer || "_Réponse vide._");
      thread.push({ role: "assistant", content: answer });
      store.setChat(threadKey, thread);
      store.addActivity(1);
    } catch (err) {
      thread.pop();
      if (thread !== messages) return;
      if (err.name !== "AbortError") {
        body.innerHTML = `<p class="error">${esc(err.message)}</p>`;
        pending.classList.add("msg-error");
      } else pending.remove();
      input.value = text ?? content;
      if (image) setAttached(image);
    } finally {
      busy = false;
      form.classList.remove("is-busy");
    }
  }

  function autosize() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 160) + "px";
  }
  input.addEventListener("input", autosize);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    send();
  });

  renderAll();
  return {
    send,
    focus: () => input.focus(),
    refresh: renderAll,
    // Passe à la conversation d'une autre leçon (chaque leçon garde la sienne).
    setKey(next) {
      if (next === key) return renderAll();
      abort?.abort();
      busy = false;
      form.classList.remove("is-busy");
      key = next;
      messages = store.chat(key).slice();
      input.value = "";
      setAttached(null);
      renderAll();
    },
    clear() {
      abort?.abort();
      messages = [];
      store.setChat(key, messages);
      renderAll();
    },
  };
}
