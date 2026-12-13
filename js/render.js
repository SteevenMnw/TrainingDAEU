// Rendu Markdown + LaTeX (KaTeX), et petits utilitaires DOM.
import { marked } from "../vendor/marked/marked.esm.js";
import katex from "../vendor/katex/katex.mjs";
import { renderFigure } from "./figures.js";

export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

marked.use({
  gfm: true,
  breaks: false,
  renderer: {
    // Le HTML brut (réponses du tuteur comprises) est affiché comme du texte, jamais interprété.
    html(token) {
      return esc(token.text ?? token.raw ?? "");
    },
    link(token) {
      const href = /^(https?:|mailto:|#)/i.test(token.href || "") ? token.href : "#";
      const external = /^https?:/i.test(href);
      const inner = this.parser.parseInline(token.tokens);
      return `<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${inner}</a>`;
    },
  },
});

function tex(source, displayMode) {
  try {
    return katex.renderToString(source, { displayMode, throwOnError: false, strict: "ignore", output: "html" });
  } catch {
    return `<code>${esc(source)}</code>`;
  }
}

// Met les formules de côté avant le passage de Markdown, puis les remet rendues.
const NUM_UNIT =
  /(\d) (?=(?:°C|%|€|min|kWh|bar|rad|ans?|UI|(?:[µkmcdnpMGh]|da)?(?:mol|Hz|Pa|eV|Bq|Wb|Ω|[mgsLVAWJNFHTCKS])|h|\d{3}(?!\d))(?:[/·²³]|(?![\p{L}\d])))/gu;

export function md(text, { inline = false } = {}) {
  if (!text) return "";
  const stash = [];
  const keep = (html) => `\u0000M${stash.push(html) - 1}\u0000`;
  let src = String(text);
  src = src.replace(/```figure\s+([\w/-]+)\s*```/g, (_, ref) => keep(renderFigure(ref)));
  // Les blocs de code ne doivent pas être interprétés comme des formules.
  src = src.replace(/```[\s\S]*?```|`[^`\n]+`/g, (m) => keep(inline ? marked.parseInline(m) : marked.parse(m)));
  src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, f) => keep(tex(f.trim(), true)));
  src = src.replace(/\\\[([\s\S]+?)\\\]/g, (_, f) => keep(tex(f.trim(), true)));
  src = src.replace(/\\\(([\s\S]+?)\\\)/g, (_, f) => keep(tex(f.trim(), false)));
  src = src.replace(/(?<![\\\w$])\$(?!\s)([^$\n]+?)(?<!\s)\$(?!\d)/g, (_, f) => keep(tex(f, false)));
  // Un nombre et son unité ne doivent jamais être séparés par un retour à la ligne.
  src = src.replace(NUM_UNIT, "$1 ");
  let html = inline ? marked.parseInline(src) : marked.parse(src);
  html = html.replace(/<p>\s*\u0000M(\d+)\u0000\s*<\/p>/g, (m, i) => (stash[i].includes("katex-display") || stash[i].startsWith("<figure") ? stash[i] : m));
  html = html.replace(/\u0000M(\d+)\u0000/g, (_, i) => stash[i]);
  if (!inline) html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
  return html;
}

export const mdi = (text) => md(text, { inline: true });

export function h(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (el.hidden = true), 2600);
}

export function fmtDuration(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const hh = Math.floor(minutes / 60);
  const mm = minutes % 60;
  return mm ? `${hh} h ${String(mm).padStart(2, "0")}` : `${hh} h`;
}

export function fmtClock(seconds) {
  const s = Math.max(0, Math.round(seconds));
  const hh = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return `${hh ? hh + ":" : ""}${String(mm).padStart(hh ? 2 : 1, "0")}:${String(ss).padStart(2, "0")}`;
}

export const icons = {
  home: '<svg viewBox="0 0 24 24"><path d="M4 11.200 12 4l8 7.200V20h-5.500v-5.500h-5V20H4z"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M5 4.500h9.500A3.500 3.500 0 0 1 18 8v11.500H8.500A3.500 3.500 0 0 1 5 16z"/><path d="M5 16a3.500 3.500 0 0 1 3.500-3.500H18"/></svg>',
  repeat: '<svg viewBox="0 0 24 24"><path d="M4.500 12a7.500 7.500 0 0 1 12.800-5.300L19.500 9"/><path d="M19.500 4.500V9H15"/><path d="M19.500 12a7.500 7.500 0 0 1-12.800 5.300L4.500 15"/><path d="M4.500 19.500V15H9"/></svg>',
  exam: '<svg viewBox="0 0 24 24"><path d="M6 3.500h9l4 4V20.500H6z"/><path d="M15 3.500v4h4"/><path d="M9 12h7M9 15.500h7M9 8.500h3"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M4 5.500A2.500 2.500 0 0 1 6.500 3h11A2.500 2.500 0 0 1 20 5.500v8a2.500 2.500 0 0 1-2.500 2.500H11l-4.500 4v-4A2.500 2.500 0 0 1 4 13.500z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect x="4" y="5.500" width="16" height="14.500" rx="2.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3.500v2.200M12 18.300v2.200M3.500 12h2.200M18.300 12h2.200M6 6l1.600 1.600M16.400 16.400 18 18M6 18l1.600-1.600M16.400 7.600 18 6"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="M4.500 12 20 4.500 15.500 20l-3.200-6.200z"/><path d="M12.300 13.800 20 4.500"/></svg>',
  link: '<svg viewBox="0 0 24 24"><path d="M14 5h5v5M19 5l-8.500 8.500"/><path d="M11 6.500H6.500A1.500 1.500 0 0 0 5 8v9.500A1.500 1.500 0 0 0 6.500 19H16a1.500 1.500 0 0 0 1.500-1.500V13"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3.500 13.800 10 20.500 12l-6.700 2L12 20.500 10.200 14 3.500 12l6.700-2z"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 3.500c.500 3.500 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3.500 2-4.500.500 1.500 1.500 2 2 2 0-3 .500-5.500 1-8z"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M5 7h14M9.500 7V4.500h5V7M7 7l.800 12.500h8.400L17 7"/></svg>',
};
