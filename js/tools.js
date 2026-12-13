// Outils de lecture et de travail : zoom sur les formules et tableaux, brouillon pour écrire au doigt ou au stylet.
import { h, icons } from "./render.js";

/* ---------- Zoom ---------- */

const ZOOMABLE = ".katex-display, .table-wrap, .prose img, .prose svg, .prose .katex";

export function initZoom() {
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.target.closest(".zoom, .sketch, button, a, summary, input, textarea, label")) return;
    const target = e.target.closest(ZOOMABLE);
    if (!target || !target.closest(".prose, .flashcard")) return;
    // Une formule en ligne à l'intérieur d'un tableau : on agrandit le tableau entier.
    // Une formule dans une phrase : on agrandit la phrase entière, plus utile que le symbole seul.
    openZoom(target.closest(".table-wrap, .katex-display") || (target.matches(".katex") && target.closest("p, li, .choice, h3, h4")) || target);
  });
}

function openZoom(source) {
  const view = h(`<div class="zoom" role="dialog" aria-label="Agrandissement">
    <div class="zoom-stage"><div class="zoom-content prose"></div></div>
    <div class="zoom-bar">
      <button type="button" data-z="out" aria-label="Réduire">−</button>
      <span class="zoom-level">100 %</span>
      <button type="button" data-z="in" aria-label="Agrandir">+</button>
      <button type="button" data-z="fit">Ajuster</button>
      <button type="button" data-z="close" aria-label="Fermer">${icons.close}</button>
    </div>
    <p class="zoom-hint">Pince pour zoomer, glisse pour déplacer, double appui pour agrandir</p>
  </div>`);
  const stage = view.querySelector(".zoom-stage");
  const content = view.querySelector(".zoom-content");
  const level = view.querySelector(".zoom-level");
  const clone = source.cloneNode(true);
  clone.style.overflow = "visible";
  clone.style.margin = "0";
  content.append(clone);
  document.body.append(view);
  document.body.classList.add("no-scroll");

  let scale = 1;
  let x = 0;
  let y = 0;
  let fitScale = 1;
  const apply = () => {
    content.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    level.textContent = `${Math.round((scale / fitScale) * 100)} %`;
  };
  const fit = () => {
    const w = content.offsetWidth;
    const hh = content.offsetHeight;
    fitScale = Math.min((stage.clientWidth - 24) / w, (stage.clientHeight - 24) / hh, 3);
    scale = fitScale;
    x = (stage.clientWidth - w * scale) / 2;
    y = (stage.clientHeight - hh * scale) / 2;
    apply();
  };
  // Zoome en gardant fixe le point (cx, cy) de l'écran.
  const zoomAt = (factor, cx, cy) => {
    const next = Math.max(fitScale * 0.5, Math.min(fitScale * 8, scale * factor));
    const k = next / scale;
    x = cx - (cx - x) * k;
    y = cy - (cy - y) * k;
    scale = next;
    apply();
  };
  const center = () => [stage.clientWidth / 2, stage.clientHeight / 2];

  const pointers = new Map();
  let lastDist = 0;
  let lastTap = 0;
  stage.addEventListener("pointerdown", (e) => {
    try { stage.setPointerCapture(e.pointerId); } catch {}
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      lastDist = Math.hypot(a[0] - b[0], a[1] - b[1]);
    } else if (pointers.size === 1) {
      const now = Date.now();
      if (now - lastTap < 320) zoomAt(scale > fitScale * 1.6 ? fitScale / scale : 2.5, e.clientX, e.clientY - stage.getBoundingClientRect().top);
      lastTap = now;
    }
  });
  stage.addEventListener("pointermove", (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pointers.size === 1) {
      x += e.clientX - prev[0];
      y += e.clientY - prev[1];
      apply();
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const top = stage.getBoundingClientRect().top;
      if (lastDist) zoomAt(dist / lastDist, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - top);
      lastDist = dist;
    }
  });
  const release = (e) => {
    pointers.delete(e.pointerId);
    lastDist = 0;
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY - stage.getBoundingClientRect().top);
  }, { passive: false });

  const close = () => {
    view.remove();
    document.body.classList.remove("no-scroll");
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("hashchange", close);
  };
  const onKey = (e) => e.key === "Escape" && close();
  document.addEventListener("keydown", onKey);
  window.addEventListener("hashchange", close);
  view.querySelector(".zoom-bar").addEventListener("click", (e) => {
    const action = e.target.closest("button")?.dataset.z;
    if (action === "in") zoomAt(1.4, ...center());
    else if (action === "out") zoomAt(1 / 1.4, ...center());
    else if (action === "fit") fit();
    else if (action === "close") close();
  });
  requestAnimationFrame(() => {
    fit();
    // Départ un peu agrandi quand l'élément est petit, pour que le zoom serve tout de suite.
    if (fitScale < 1.4 && content.offsetWidth * 1.6 <= stage.clientWidth) zoomAt(1.6 / fitScale, ...center());
  });
}

/* ---------- Brouillon ---------- */

const COLORS = { encre: ["#1c1d22", "#f1f1f4"], bleu: ["#2f5fd0", "#7fa2ff"], rouge: ["#c2413b", "#ff8078"], vert: ["#1f8a5b", "#5ad39a"] };
const sheets = new Map(); // une feuille de brouillon par page de l'application

export function initSketch(button) {
  let panel = null;
  let canvas, ctx, strokes, current, tool, color, width, full;

  const pageKey = () => location.hash.replace(/\/(cours|quiz|cartes|exercices|sources)$/, "") || "#/";
  const dark = () => document.documentElement.dataset.theme === "dark";
  const inkOf = (name) => COLORS[name][dark() ? 1 : 0];

  function drawStroke(s) {
    const pts = s.points;
    if (!pts.length) return;
    ctx.globalCompositeOperation = s.erase ? "destination-out" : "source-over";
    ctx.strokeStyle = ctx.fillStyle = s.erase ? "#000" : inkOf(s.color);
    ctx.lineWidth = s.width;
    ctx.lineCap = ctx.lineJoin = "round";
    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0][0], pts[0][1], s.width / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    }
    ctx.lineTo(...pts[pts.length - 1]);
    ctx.stroke();
  }

  function redraw() {
    const ratio = window.devicePixelRatio || 1;
    const { width: w, height: hh } = canvas.getBoundingClientRect();
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(hh * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    strokes.forEach(drawStroke);
  }

  function setTool(next) {
    tool = next;
    panel.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("is-on", b.dataset.tool === tool));
  }
  function setColor(next) {
    color = next;
    setTool("pen");
    panel.querySelectorAll("[data-color]").forEach((b) => b.classList.toggle("is-on", b.dataset.color === color));
  }
  function setFull(next) {
    full = next;
    panel.classList.toggle("is-full", full);
    document.body.classList.toggle("no-scroll", full);
    panel.querySelector("[data-act=size]").textContent = full ? "Réduire" : "Plein écran";
    requestAnimationFrame(redraw);
  }

  function open() {
    strokes = sheets.get(pageKey()) || [];
    sheets.set(pageKey(), strokes);
    panel = h(`<section class="sketch" aria-label="Brouillon">
      <div class="sketch-bar">
        <strong>Brouillon</strong>
        <span class="sketch-tools">
          ${Object.keys(COLORS).map((c) => `<button type="button" class="swatch" data-color="${c}" aria-label="Couleur ${c}" style="--sw:${inkOf(c)}"></button>`).join("")}
          <button type="button" data-tool="eraser" aria-label="Gomme" title="Gomme">Gomme</button>
          <button type="button" data-act="thick" aria-label="Épaisseur du trait" title="Épaisseur"><i class="dot-size"></i></button>
        </span>
        <span class="sketch-actions">
          <button type="button" data-act="undo">Annuler</button>
          <button type="button" data-act="clear">Effacer</button>
          <button type="button" data-act="size">Plein écran</button>
          <button type="button" data-act="close" aria-label="Fermer le brouillon">${icons.close}</button>
        </span>
      </div>
      <canvas class="sketch-canvas"></canvas>
    </section>`);
    document.body.append(panel);
    document.body.classList.add("has-sketch");
    button.classList.add("is-on");
    canvas = panel.querySelector("canvas");
    ctx = canvas.getContext("2d");
    width = 2.6;
    setColor("encre");
    setFull(false);

    canvas.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      const r = canvas.getBoundingClientRect();
      current = { color, erase: tool === "eraser", width: tool === "eraser" ? 22 : width, points: [[e.clientX - r.left, e.clientY - r.top]], id: e.pointerId };
      strokes.push(current);
      drawStroke(current);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!current || e.pointerId !== current.id) return;
      const r = canvas.getBoundingClientRect();
      const events = e.getCoalescedEvents?.() || [e];
      for (const ev of events.length ? events : [e]) current.points.push([ev.clientX - r.left, ev.clientY - r.top]);
      // Redessine seulement la fin du trait : fluide même pour un long tracé.
      drawStroke({ ...current, points: current.points.slice(-Math.max(4, events.length + 3)) });
    });
    const end = (e) => {
      if (current && e.pointerId === current.id) {
        current = null;
        redraw();
      }
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);

    panel.querySelector(".sketch-bar").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.color) setColor(b.dataset.color);
      else if (b.dataset.tool) setTool(tool === "eraser" ? "pen" : "eraser");
      else if (b.dataset.act === "undo") {
        strokes.pop();
        redraw();
      } else if (b.dataset.act === "clear") {
        if (strokes.length && confirm("Effacer tout le brouillon de cette page ?")) {
          strokes.length = 0;
          redraw();
        }
      } else if (b.dataset.act === "thick") {
        width = width < 3 ? 4.5 : width < 5 ? 7 : 2.6;
        b.querySelector("i").style.setProperty("--d", `${Math.round(width * 2)}px`);
      } else if (b.dataset.act === "size") setFull(!full);
      else if (b.dataset.act === "close") close();
    });
    window.addEventListener("resize", redraw);
    window.addEventListener("hashchange", onRoute);
    requestAnimationFrame(redraw);
  }

  // En changeant de page, on passe à la feuille de la nouvelle page.
  function onRoute() {
    strokes = sheets.get(pageKey()) || [];
    sheets.set(pageKey(), strokes);
    if (full) setFull(false);
    redraw();
  }

  function close() {
    window.removeEventListener("resize", redraw);
    window.removeEventListener("hashchange", onRoute);
    panel.remove();
    panel = null;
    document.body.classList.remove("has-sketch", "no-scroll");
    button.classList.remove("is-on");
  }

  button.addEventListener("click", () => (panel ? close() : open()));
}
