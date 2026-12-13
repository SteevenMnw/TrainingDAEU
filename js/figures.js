// Graphiques et schémas des cours, dessinés en SVG (nets à tous les niveaux de zoom, clairs ou sombres).
// Chaque figure est rattachée à un chapitre et placée à la fin d'une section du cours.

let uid = 0;
const C = { 1: "var(--f1)", 2: "var(--f2)", 3: "var(--f3)", 4: "var(--f4)", ink: "currentColor", mute: "var(--ink-3)" };
const col = (c) => C[c] || c;
const n = (v) => Math.round(v * 10) / 10;
const fr = (v) => String(Math.round(v * 100) / 100).replace(".", ",").replace("-", "−");

const T = (x, y, t, { a = "middle", c = "ink", s = 11, i = false, b = false } = {}) =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" font-size="${s}" fill="${col(c)}"${i ? ' font-style="italic"' : ""}${b ? ' font-weight="700"' : ""}>${t}</text>`;
const L = (x1, y1, x2, y2, { c = "ink", w = 1.5, d = false } = {}) =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${col(c)}" stroke-width="${w}" stroke-linecap="round"${d ? ' stroke-dasharray="4 4"' : ""}/>`;
function arrow(x1, y1, x2, y2, o = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const s = o.head || 7;
  const p = (da) => `${n(x2 - s * Math.cos(a + da))},${n(y2 - s * Math.sin(a + da))}`;
  return L(x1, y1, x2 - 2 * Math.cos(a), y2 - 2 * Math.sin(a), o) + `<polygon points="${n(x2)},${n(y2)} ${p(0.42)} ${p(-0.42)}" fill="${col(o.c || "ink")}"/>`;
}
const circle = (x, y, r, { c = "ink", fill = "none", w = 1.5, d = false, o = 1 } = {}) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${col(fill)}" fill-opacity="${o}" stroke="${col(c)}" stroke-width="${w}"${d ? ' stroke-dasharray="4 4"' : ""}/>`;
const dot = (x, y, c = "ink", r = 3.2) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${col(c)}"/>`;
const rect = (x, y, w, h, { c = "ink", fill = c, o = 0.13, r = 7, sw = 1.4 } = {}) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${col(fill)}" fill-opacity="${o}" stroke="${col(c)}" stroke-width="${sw}"/>`;
function box(x, y, w, h, lines, o = {}) {
  const ls = [].concat(lines);
  const top = y + h / 2 - (ls.length - 1) * 6.5 + 4;
  return rect(x, y, w, h, o) + ls.map((t, k) => T(x + w / 2, top + k * 13, t, { s: o.s || 11, b: k === 0 && o.b !== false })).join("");
}
const path = (d, { c = "ink", w = 2, fill = "none", dash = false, o = 1 } = {}) =>
  `<path d="${d}" fill="${col(fill)}" fill-opacity="${o}" stroke="${col(c)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ' stroke-dasharray="5 4"' : ""}/>`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" font-family="inherit">${body}</svg>`;

/* ---------- Traceur de courbes ---------- */

function plot(o) {
  const W = o.w || 340;
  const H = o.h || 230;
  const m = { l: 32, r: 14, t: 14, b: 24, ...(o.m || {}) };
  const [x0, x1] = o.x;
  const [y0, y1] = o.y;
  const X = (x) => m.l + ((x - x0) / (x1 - x0)) * (W - m.l - m.r);
  const Y = (y) => H - m.b - ((y - y0) / (y1 - y0)) * (H - m.t - m.b);
  const ax = Y(Math.min(Math.max(0, y0), y1));
  const ay = X(Math.min(Math.max(0, x0), x1));
  const ticks = (t, a, b) => {
    if (!t) return [];
    if (Array.isArray(t)) return t.map((v) => (Array.isArray(v) ? v : [v, fr(v)]));
    const out = [];
    for (let v = Math.ceil(a / t) * t; v <= b + 1e-9; v += t) out.push([Math.round(v * 1e6) / 1e6, fr(v)]);
    return out;
  };
  const xt = ticks(o.xt, x0, x1);
  const yt = ticks(o.yt, y0, y1);
  let g = "";
  let front = "";
  // Quadrillage
  for (const [v] of xt) g += L(X(v), m.t, X(v), H - m.b, { c: "var(--line)", w: 1 });
  for (const [v] of yt) g += L(m.l, Y(v), W - m.r, Y(v), { c: "var(--line)", w: 1 });
  // Aires
  for (const a of o.areas || []) {
    let d = `M${n(X(a.from))},${n(Y(0))}`;
    for (let k = 0; k <= 60; k++) {
      const x = a.from + ((a.to - a.from) * k) / 60;
      d += `L${n(X(x))},${n(Y(a.f(x)))}`;
    }
    g += path(`${d}L${n(X(a.to))},${n(Y(0))}Z`, { c: a.c || 1, fill: a.c || 1, o: 0.22, w: 0 });
  }
  // Axes
  g += arrow(m.l - 4, ax, W - m.r + 8, ax, { w: 1.3 }) + arrow(ay, H - m.b + 4, ay, m.t - 8, { w: 1.3 });
  for (const [v, lab] of xt) {
    if (v === 0 && x0 < 0) continue;
    g += L(X(v), ax - 3, X(v), ax + 3, { w: 1.2 }) + T(X(v), ax + 14, lab, { s: 10, c: "mute" });
  }
  for (const [v, lab] of yt) {
    if (v === 0) continue;
    g += L(ay - 3, Y(v), ay + 3, Y(v), { w: 1.2 }) + T(ay - 6, Y(v) + 3.5, lab, { s: 10, c: "mute", a: "end" });
  }
  if (o.xl) g += T(W - m.r + 8, ax - 7, o.xl, { a: "end", s: 11, i: o.it !== false });
  if (o.yl) g += T(ay + 7, m.t - 2, o.yl, { a: "start", s: 11, i: o.it !== false });
  // Courbes, limitées à la zone du graphique
  const id = `fc${++uid}`;
  let curves = "";
  for (const cv of o.curves || []) {
    let d = "";
    if (cv.pts) d = cv.pts.map(([x, y], k) => `${k ? "L" : "M"}${n(X(x))},${n(Y(y))}`).join("");
    else {
      const [a, b] = cv.d || [x0, x1];
      let pen = false;
      for (let k = 0; k <= 260; k++) {
        const x = a + ((b - a) * k) / 260;
        const y = cv.f(x);
        const ok = Number.isFinite(y) && y > y0 - (y1 - y0) * 2 && y < y1 + (y1 - y0) * 2;
        if (ok) d += `${pen ? "L" : "M"}${n(X(x))},${n(Y(y))}`;
        pen = ok;
      }
    }
    curves += path(d, { c: cv.c || 1, w: cv.w || 2.2, dash: cv.dash });
  }
  g += `<clipPath id="${id}"><rect x="${m.l}" y="${m.t - 6}" width="${W - m.l - m.r}" height="${H - m.t - m.b + 6}"/></clipPath><g clip-path="url(#${id})">${curves}</g>`;
  for (const s of o.segs || []) {
    const [[a, b], [c2, d2]] = s.p;
    front += (s.arrow ? arrow : L)(X(a), Y(b), X(c2), Y(d2), { c: s.c || "mute", w: s.w || 1.3, d: s.dash !== false && !s.arrow });
  }
  for (const p of o.pts || []) {
    front += dot(X(p.x), Y(p.y), p.c || "ink");
    if (p.t) front += T(X(p.x) + (p.dx ?? 7), Y(p.y) + (p.dy ?? -7), p.t, { a: p.a || "start", c: p.c || "ink", s: 10.5, b: true });
  }
  for (const t of o.txt || []) front += T(X(t.x), Y(t.y), t.t, { a: t.a || "start", c: t.c || "ink", s: t.s || 10.5, i: t.i, b: t.b });
  return svg(W, H, g + front);
}

/* ---------- Schémas ---------- */

function intervalLine() {
  const X = (v) => 30 + v * 40;
  let g = arrow(14, 50, 328, 50, { w: 1.4 });
  for (let v = 0; v <= 7; v++) g += L(X(v), 46, X(v), 54, { w: 1.2 }) + T(X(v), 70, v, { s: 10, c: "mute" });
  g += L(X(2), 50, X(5), 50, { c: 1, w: 5 });
  g += path(`M${X(2) + 7},36 H${X(2)} V64 H${X(2) + 7}`, { c: 1, w: 2.4 });
  g += path(`M${X(5) + 7},36 H${X(5)} V64 H${X(5) + 7}`, { c: 1, w: 2.4 });
  g += T(X(2), 26, "2 compris", { c: 1, s: 10.5, b: true }) + T(X(5) + 6, 26, "5 exclu", { c: 1, s: 10.5, b: true });
  return svg(340, 80, g);
}

function barChart() {
  const data = [[8, 3], [10, 5], [12, 7], [14, 4], [16, 1]];
  const Y = (v) => 170 - v * 20;
  let g = "";
  for (let v = 0; v <= 7; v++) g += L(40, Y(v), 325, Y(v), { c: "var(--line)", w: 1 }) + (v % 1 === 0 ? T(33, Y(v) + 3.5, v, { s: 10, c: "mute", a: "end" }) : "");
  data.forEach(([note, eff], k) => {
    const x = 58 + k * 54;
    g += rect(x, Y(eff), 34, eff * 20, { c: 1, o: 0.55, r: 3 }) + T(x + 17, 185, note, { s: 10.5 }) + T(x + 17, Y(eff) - 5, eff, { s: 10.5, b: true, c: 1 });
  });
  g += L(40, 170, 325, 170, { w: 1.3 }) + L(40, 170, 40, 22, { w: 1.3 }) + T(44, 18, "effectif", { a: "start", s: 10.5, i: true }) + T(325, 200, "note sur 20", { a: "end", s: 10.5, i: true });
  return svg(340, 206, g);
}

function tree() {
  const g = [];
  const br = (x1, y1, x2, y2, p, c, up) => {
    g.push(L(x1, y1, x2, y2, { c, w: 1.8 }));
    g.push(T((x1 + x2) / 2, (y1 + y2) / 2 + (up ? -6 : 14), p, { s: 10.5, c, b: true }));
  };
  br(26, 110, 120, 56, "0,3", 1, true);
  br(26, 110, 120, 164, "0,7", 2, false);
  br(146, 56, 240, 26, "0,8", 1, true);
  br(146, 56, 240, 84, "0,2", 1, false);
  br(146, 164, 240, 136, "0,1", 2, true);
  br(146, 164, 240, 194, "0,9", 2, false);
  g.push(T(133, 60, "A", { b: true, s: 13 }), T(133, 168, "A̅", { b: true, s: 13 }));
  [["B", 30, "P(A∩B) = 0,24"], ["B̅", 88, "0,06"], ["B", 140, "P(A̅∩B) = 0,07"], ["B̅", 198, "0,63"]].forEach(([l, y, t]) => g.push(T(250, y, l, { b: true, s: 13 }), T(266, y, t, { a: "start", s: 9.5, c: "mute" })));
  return svg(350, 214, g.join(""));
}

function boxplot() {
  const X = (v) => 30 + (v - 2) * 15.5;
  let g = arrow(16, 96, 328, 96, { w: 1.3 });
  for (let v = 2; v <= 20; v += 2) g += L(X(v), 93, X(v), 99, { w: 1.2 }) + T(X(v), 112, v, { s: 10, c: "mute" });
  g += L(X(4), 52, X(8), 52, { c: 1, w: 2 }) + L(X(14), 52, X(19), 52, { c: 1, w: 2 }) + L(X(4), 44, X(4), 60, { c: 1, w: 2 }) + L(X(19), 44, X(19), 60, { c: 1, w: 2 });
  g += rect(X(8), 34, X(14) - X(8), 36, { c: 1, o: 0.2, r: 2, sw: 2 }) + L(X(11), 34, X(11), 70, { c: 3, w: 2.6 });
  [["min", 4, "ink"], ["Q1", 8, 1], ["Me", 11, 3], ["Q3", 14, 1], ["max", 19, "ink"]].forEach(([t, v, c]) => (g += T(X(v), 24, t, { s: 10.5, b: true, c })));
  g += L(X(8), 78, X(14), 78, { c: "mute", w: 1 }) + T(X(11), 89, "écart interquartile", { s: 9.5, c: "mute" });
  return svg(340, 118, g);
}

function complexPlane() {
  return plot({
    x: [-1.5, 5], y: [-3.4, 3.6], xt: 1, yt: 1, xl: "Re", yl: "Im", it: false,
    segs: [{ p: [[0, 0], [3, 2]], c: 1, arrow: true, w: 2 }, { p: [[3, 0], [3, 2]] }, { p: [[0, 2], [3, 2]] }, { p: [[0, 0], [3, -2]], c: 3, arrow: true, w: 2 }, { p: [[3, 0], [3, -2]] }],
    pts: [{ x: 3, y: 2, t: "M(3 + 2i)", c: 1 }, { x: 3, y: -2, t: "M′(3 − 2i), le conjugué", c: 3, dy: 14, dx: -40 }],
    txt: [{ x: 0.5, y: 1.25, t: "|z| = √13", c: 1, i: true }],
  });
}

function forcesTable() {
  let g = rect(30, 128, 280, 12, { c: "mute", o: 0.3, r: 2 }) + rect(125, 78, 90, 50, { c: 1, o: 0.18 });
  g += dot(170, 103, "ink") + T(180, 100, "G", { a: "start", i: true });
  g += arrow(170, 103, 170, 178, { c: 3, w: 2.4 }) + T(178, 176, "P (poids)", { a: "start", c: 3, b: true });
  g += arrow(170, 128, 170, 30, { c: 2, w: 2.4 }) + T(178, 38, "R (réaction du support)", { a: "start", c: 2, b: true });
  g += T(72, 156, "table", { c: "mute", s: 10 });
  return svg(340, 190, g);
}

function seriesCircuit() {
  let g = path("M50,40 H290 V160 H50 Z", { w: 1.6 });
  // Générateur
  g += rect(36, 82, 28, 36, { c: "ink", fill: "var(--surface)", o: 1, r: 3 }) + L(42, 94, 58, 94, { w: 2.4 }) + L(46, 106, 54, 106, { w: 2.4 }) + T(28, 92, "+", { s: 12, b: true }) + T(18, 124, "E", { i: true, b: true });
  // Résistances
  g += rect(100, 30, 60, 20, { c: 1, fill: "var(--surface)", o: 1, r: 2, sw: 1.8 }) + T(130, 22, "R₁", { c: 1, b: true });
  g += rect(200, 30, 60, 20, { c: 2, fill: "var(--surface)", o: 1, r: 2, sw: 1.8 }) + T(230, 22, "R₂", { c: 2, b: true });
  // Tensions
  g += arrow(160, 66, 100, 66, { c: 1, w: 1.6 }) + T(130, 82, "U₁ = R₁ × I", { c: 1, s: 10.5 });
  g += arrow(260, 66, 200, 66, { c: 2, w: 1.6 }) + T(230, 82, "U₂ = R₂ × I", { c: 2, s: 10.5 });
  // Courant
  g += arrow(160, 160, 200, 160, { c: 3, w: 2.2 }) + T(180, 178, "I (du + vers le −, hors du générateur)", { c: 3, s: 10 });
  g += T(170, 128, "E = U₁ + U₂", { b: true, s: 12 });
  return svg(340, 188, g);
}

function orbit() {
  const cx = 170, cy = 108, R = 78;
  const sx = cx + R * Math.cos(-0.7), sy = cy + R * Math.sin(-0.7);
  let g = circle(cx, cy, R, { c: "mute", d: true, w: 1.2 }) + circle(cx, cy, 26, { c: 1, fill: 1, o: 0.3 }) + T(cx, cy + 4, "Terre", { s: 10.5, b: true });
  g += dot(sx, sy, "ink", 5) + T(sx + 9, sy - 8, "satellite", { a: "start", s: 10.5 });
  g += arrow(sx, sy, sx - 40 * Math.cos(-0.7), sy - 40 * Math.sin(-0.7), { c: 3, w: 2.4 }) + T(sx - 30, sy + 10, "F", { c: 3, b: true, i: true });
  g += arrow(sx, sy, sx - 48 * Math.sin(-0.7), sy + 48 * Math.cos(-0.7), { c: 2, w: 2.4 }) + T(sx + 38, sy + 30, "v", { c: 2, b: true, i: true });
  g += L(cx, cy, cx - R, cy, { c: "mute", w: 1, d: true }) + T(cx - R / 2 - 12, cy - 5, "r = R + h", { s: 10, c: "mute", i: true });
  return svg(340, 210, g);
}

function refraction() {
  const ox = 170, oy = 100;
  const i1 = (50 * Math.PI) / 180;
  const i2 = Math.asin(Math.sin(i1) / 1.33);
  let g = rect(20, oy, 300, 92, { c: 1, o: 0.14, r: 0, sw: 0 }) + L(20, oy, 320, oy, { w: 1.6 }) + L(ox, 12, ox, 190, { c: "mute", w: 1.1, d: true });
  g += T(28, 22, "air : n₁ = 1,00", { a: "start", s: 10.5 }) + T(28, 182, "eau : n₂ = 1,33", { a: "start", s: 10.5, c: 1 }) + T(ox + 5, 20, "normale", { a: "start", s: 9.5, c: "mute" });
  const ax = ox - 105 * Math.sin(i1), ay = oy - 105 * Math.cos(i1);
  g += L(ax, ay, ox, oy, { c: 3, w: 2.2 }) + arrow(ax, ay, (ax + ox) / 2, (ay + oy) / 2, { c: 3, w: 2.2 });
  g += arrow(ox, oy, ox + 95 * Math.sin(i2), oy + 95 * Math.cos(i2), { c: 3, w: 2.2 });
  g += L(ox, oy, ox + 70 * Math.sin(i1), oy - 70 * Math.cos(i1), { c: "mute", w: 1.2, d: true }) + T(ox + 76 * Math.sin(i1), oy - 74 * Math.cos(i1), "rayon réfléchi", { a: "start", s: 9.5, c: "mute" });
  g += T(ox - 20, oy - 34, "i₁", { c: 3, b: true, i: true }) + T(ox + 10, oy + 44, "i₂", { c: 3, b: true, i: true });
  g += T(250, 130, "n₁ sin i₁ = n₂ sin i₂", { s: 11, b: true });
  return svg(340, 196, g);
}

function lens() {
  const y = 100, O = 180, f = 50, A = O - 120, hA = 42;
  const A2 = O + 600 / 7, h2 = -hA * (600 / 7) / 120;
  let g = arrow(8, y, 334, y, { w: 1.2 }) + arrow(O, y, O, 22, { c: 1, w: 2.2 }) + arrow(O, y, O, 178, { c: 1, w: 2.2 }) + T(O + 6, 20, "lentille", { a: "start", s: 9.5, c: 1 });
  [["F", O - f], ["O", O], ["F′", O + f]].forEach(([t, x]) => (g += L(x, y - 3, x, y + 3, { w: 1.3 }) + T(x - 5, y + 14, t, { s: 10.5, i: true, a: "end" })));
  g += arrow(A, y, A, y - hA, { c: 2, w: 2.6 }) + T(A, y + 14, "A", { s: 10.5, i: true }) + T(A, y - hA - 5, "B", { s: 10.5, i: true });
  g += arrow(A2, y, A2, y - h2, { c: 2, w: 2.6 }) + T(A2, y - 6, "A′", { s: 10.5, i: true }) + T(A2 + 4, y - h2 + 13, "B′", { s: 10.5, i: true });
  // Rayon parallèle à l'axe, puis passant par F'
  g += L(A, y - hA, O, y - hA, { c: 3, w: 1.6 }) + L(O, y - hA, A2 + 34, y - hA + ((A2 + 34 - O) * hA) / f, { c: 3, w: 1.6 });
  // Rayon passant par le centre optique, non dévié
  g += L(A, y - hA, A2 + 34, y - hA + (hA / (O - A)) * (A2 + 34 - A), { c: 4, w: 1.6 });
  g += T(14, 190, "objet AB réel, image A′B′ réelle, renversée, plus petite", { a: "start", s: 10, c: "mute" });
  return svg(340, 196, g);
}

function bohr() {
  const cx = 110, cy = 100;
  let g = circle(cx, cy, 14, { c: 3, fill: 3, o: 0.35 }) + T(cx, cy + 4, "11 p", { s: 9.5, b: true });
  const shell = (r, k, c, name) => {
    g += circle(cx, cy, r, { c: "mute", w: 1.1 });
    for (let j = 0; j < k; j++) {
      const a = (2 * Math.PI * j) / k - Math.PI / 2;
      g += dot(cx + r * Math.cos(a), cy + r * Math.sin(a), c, 4);
    }
    g += T(cx + r + 2, cy - 4, name, { a: "start", s: 10, b: true, c });
  };
  shell(32, 2, 1, "K");
  shell(56, 8, 2, "L");
  shell(82, 1, 4, "M");
  g += T(222, 60, "Sodium Na (Z = 11)", { a: "start", b: true }) + T(222, 80, "K : 2 électrons", { a: "start", c: 1 }) + T(222, 96, "L : 8 électrons", { a: "start", c: 2 }) + T(222, 112, "M : 1 électron", { a: "start", c: 4 });
  g += T(222, 136, "L'électron de la couche", { a: "start", s: 10, c: "mute" }) + T(222, 149, "externe part facilement :", { a: "start", s: 10, c: "mute" }) + T(222, 162, "ion Na⁺", { a: "start", s: 10.5, b: true });
  return svg(360, 200, g);
}

function qrAxis() {
  let g = arrow(20, 60, 326, 60, { w: 1.5 }) + T(326, 80, "Qr", { a: "end", i: true });
  g += L(170, 50, 170, 70, { c: 3, w: 2.6 }) + T(170, 90, "Qr = K", { c: 3, b: true }) + T(170, 104, "équilibre : plus d'évolution", { s: 10, c: "mute" });
  g += arrow(50, 40, 150, 40, { c: 1, w: 2.2 }) + T(100, 28, "Qr &lt; K : sens direct", { c: 1, b: true, s: 10.5 });
  g += arrow(290, 40, 190, 40, { c: 2, w: 2.2 }) + T(240, 28, "Qr &gt; K : sens inverse", { c: 2, b: true, s: 10.5 });
  return svg(340, 112, g);
}

function daniell() {
  const beaker = (x, c, ion) => path(`M${x},70 V170 H${x + 96} V70`, { w: 1.6 }) + rect(x + 1, 104, 94, 65, { c, o: 0.2, r: 0, sw: 0 }) + T(x + 48, 160, ion, { s: 10.5, c });
  let g = beaker(34, 1, "Zn²⁺ + SO₄²⁻") + beaker(210, 4, "Cu²⁺ + SO₄²⁻");
  g += rect(58, 50, 14, 100, { c: "mute", fill: "mute", o: 0.55, r: 2 }) + rect(268, 50, 14, 100, { c: 2, fill: 2, o: 0.55, r: 2 });
  g += T(52, 96, "Zn", { a: "end", b: true, s: 11 }) + T(290, 96, "Cu", { a: "start", b: true, s: 11 });
  // Pont salin
  g += path("M104,128 V84 H236 V128", { c: "ink", w: 9, o: 1 }) + path("M104,128 V84 H236 V128", { c: "var(--surface)", w: 6 }) + T(170, 100, "pont salin", { s: 9.5, c: "mute" });
  // Circuit extérieur
  g += path("M65,50 V22 H275 V50", { w: 1.6 }) + rect(148, 14, 44, 16, { c: "ink", fill: "var(--surface)", o: 1, r: 2 }) + T(170, 26, "R", { s: 10, i: true });
  g += arrow(86, 12, 132, 12, { c: 3, w: 1.8 }) + T(108, 8, "e⁻", { c: 3, b: true, s: 10.5 }) + arrow(254, 36, 208, 36, { c: 1, w: 1.8 }) + T(232, 48, "I", { c: 1, b: true, i: true, s: 10.5 });
  g += T(82, 186, "pôle − : anode, oxydation", { s: 10, b: true }) + T(82, 199, "Zn → Zn²⁺ + 2 e⁻", { s: 10 });
  g += T(258, 186, "pôle + : cathode, réduction", { s: 10, b: true }) + T(258, 199, "Cu²⁺ + 2 e⁻ → Cu", { s: 10 });
  return svg(340, 206, g);
}

function replication() {
  const strand = (x, y, c, len = 70) => L(x, y, x + len, y, { c, w: 4 });
  const rungs = (x, y, len = 70) => Array.from({ length: 7 }, (_, k) => L(x + 5 + k * 10, y + 2, x + 5 + k * 10, y + 12, { c: "mute", w: 1 })).join("");
  const mol = (x, y, c1, c2) => strand(x, y, c1) + rungs(x, y) + strand(x, y + 14, c2);
  let g = mol(20, 62, 1, 1) + T(55, 52, "molécule mère", { s: 10.5, b: true });
  g += arrow(104, 69, 150, 46, { w: 1.4 }) + arrow(104, 69, 150, 96, { w: 1.4 }) + T(128, 122, "réplication", { s: 10, c: "mute" }) + T(128, 134, "(phase S)", { s: 10, c: "mute" });
  g += mol(160, 30, 1, 3) + mol(160, 92, 3, 1) + T(195, 20, "2 molécules filles identiques", { s: 10.5, b: true });
  g += strand(250, 60, 1, 18) + T(274, 64, "brin ancien", { a: "start", s: 10, c: 1 }) + strand(250, 76, 3, 18) + T(274, 80, "brin nouveau", { a: "start", s: 10, c: 3 });
  return svg(350, 140, g);
}

function geneFlow() {
  let g = rect(8, 10, 150, 116, { c: "mute", o: 0.08, r: 12 }) + T(83, 26, "NOYAU", { s: 9.5, c: "mute", b: true });
  g += rect(166, 10, 176, 116, { c: "mute", o: 0.04, r: 12 }) + T(254, 26, "CYTOPLASME", { s: 9.5, c: "mute", b: true });
  g += box(18, 44, 56, 44, ["ADN", "gène"], { c: 1 }) + box(100, 44, 52, 44, ["ARN", "prém."], { c: 2, s: 10.5 });
  g += box(182, 44, 62, 44, ["ARNm", "codons"], { c: 2 }) + box(272, 44, 62, 44, ["Protéine", "ac. aminés"], { c: 3, s: 10.5 });
  g += arrow(76, 66, 98, 66, { w: 1.6 }) + arrow(154, 66, 180, 66, { w: 1.6 }) + arrow(246, 66, 270, 66, { w: 1.6 });
  g += T(87, 104, "transcription", { s: 9.5, b: true }) + T(258, 104, "traduction (ribosomes)", { s: 9.5, b: true }) + T(167, 118, "sortie du noyau", { s: 9, c: "mute" });
  return svg(350, 136, g);
}

function energyCycle() {
  let g = box(20, 14, 130, 40, ["Photosynthèse", "chloroplaste"], { c: 4 }) + box(200, 14, 130, 40, ["Glucose + O₂", "matière organique"], { c: 2, s: 10.5 });
  g += box(200, 112, 130, 40, ["Respiration", "mitochondrie"], { c: 3 }) + box(20, 112, 130, 40, ["CO₂ + H₂O", "matière minérale"], { c: 1, s: 10.5 });
  g += arrow(152, 34, 198, 34, { w: 1.8 }) + arrow(265, 56, 265, 110, { w: 1.8 }) + arrow(198, 132, 152, 132, { w: 1.8 }) + arrow(85, 110, 85, 56, { w: 1.8 });
  g += arrow(40, 84, 66, 60, { c: 2, w: 1.8 }) + T(30, 96, "lumière", { s: 10, c: 2, b: true, a: "start" });
  g += arrow(300, 154, 322, 174, { c: 3, w: 1.8 }) + T(296, 186, "ATP", { s: 11, c: 3, b: true });
  return svg(350, 192, g);
}

function glycemia() {
  const row = (y, c, a, b, d, e) =>
    box(8, y, 68, 40, a, { c, s: 10 }) + arrow(78, y + 20, 92, y + 20, { c, w: 1.6 }) + box(94, y, 70, 40, b, { c, s: 10 }) + arrow(166, y + 20, 180, y + 20, { c, w: 1.6 }) +
    box(182, y, 84, 40, d, { c, s: 10 }) + arrow(268, y + 20, 282, y + 20, { c, w: 1.6 }) + box(284, y, 60, 40, e, { c, s: 10 });
  let g = T(176, 14, "Glycémie de référence : environ 1 g/L", { b: true, s: 11 });
  g += row(26, 3, ["Glycémie", "trop haute"], ["Cellules β", "pancréas"], ["Insuline : foie,", "muscles stockent"], ["Glycémie", "baisse"]);
  g += row(84, 1, ["Glycémie", "trop basse"], ["Cellules α", "pancréas"], ["Glucagon : le foie", "libère du glucose"], ["Glycémie", "remonte"]);
  return svg(352, 132, g);
}

function antibody() {
  let g = "";
  const heavy = (s) => path(`M${170 + s * 6},178 V96 L${170 + s * 62},34`, { c: 1, w: 7 });
  const light = (s) => path(`M${170 + s * 26},88 L${170 + s * 76},32`, { c: 2, w: 6 });
  g += heavy(-1) + heavy(1) + light(-1) + light(1) + L(164, 120, 176, 120, { c: "mute", w: 2 }) + L(164, 132, 176, 132, { c: "mute", w: 2 });
  g += circle(104, 28, 11, { c: 3, d: true, w: 1.6 }) + circle(236, 28, 11, { c: 3, d: true, w: 1.6 });
  g += T(250, 22, "site de fixation", { a: "start", c: 3, b: true, s: 10 }) + T(250, 35, "de l'antigène (×2)", { a: "start", c: 3, s: 10 });
  g += T(86, 76, "partie variable :", { a: "end", s: 10, b: true }) + T(86, 89, "propre à chaque", { a: "end", s: 10 }) + T(86, 102, "anticorps", { a: "end", s: 10 });
  g += T(190, 152, "partie constante", { a: "start", s: 10, b: true }) + T(190, 165, "reconnue par les phagocytes", { a: "start", s: 10 });
  g += T(40, 180, "chaînes lourdes", { a: "start", c: 1, s: 10, b: true }) + T(40, 193, "chaînes légères", { a: "start", c: 2, s: 10, b: true });
  return svg(350, 200, g);
}

/* ---------- Catalogue : chapitre -> figures ---------- */

const gauss = (x, m, s) => Math.exp(-(((x - m) / s) ** 2));
const titr = (v) => {
  const d = (0.1 * 20 - 0.1 * v) / (20 + v);
  return -Math.log10((d + Math.sqrt(d * d + 4e-14)) / 2);
};

const FIGURES = {
  "maths/inequations-tableaux-signes": [
    { after: "## 1.", draw: intervalLine, cap: "L'intervalle [2 ; 5[ sur la droite graduée : le crochet tourné vers le nombre l'inclut, le crochet tourné vers l'extérieur l'exclut." },
    { after: "## 3.", draw: () => plot({ x: [-2, 5], y: [-4, 5], xt: 1, yt: 1, xl: "x", yl: "y", curves: [{ f: (x) => 2 * x - 3 }], pts: [{ x: 1.5, y: 0, t: "x = 1,5", c: 3, dy: 16 }], txt: [{ x: -1.6, y: -1.2, t: "2x − 3 < 0", c: 2, b: true }, { x: 2.6, y: 0.8, t: "2x − 3 > 0", c: 4, b: true }] }), cap: "Signe de 2x − 3 : la droite est sous l'axe avant 1,5 (signe −) et au-dessus après (signe +)." },
  ],
  "maths/systemes": [
    { after: "## 4.", draw: () => plot({ x: [-1, 6], y: [-2, 6], xt: 1, yt: 1, xl: "x", yl: "y", curves: [{ f: (x) => 2 * x - 1, c: 1 }, { f: (x) => -x + 5, c: 2 }], segs: [{ p: [[2, 0], [2, 3]] }, { p: [[0, 3], [2, 3]] }], pts: [{ x: 2, y: 3, t: "(2 ; 3)", c: 3 }], txt: [{ x: 3.1, y: 5.6, t: "y = 2x − 1", c: 1, b: true }, { x: 3.9, y: 2.3, t: "y = −x + 5", c: 2, b: true }] }), cap: "Résoudre un système, c'est chercher le point commun aux deux droites : ici (2 ; 3)." },
  ],
  "maths/statistiques-1": [{ after: "## 5.", draw: barChart, cap: "Diagramme en barres : la hauteur de chaque barre donne l'effectif. Ici 20 notes, et la valeur la plus fréquente est 12." }],
  "maths/second-degre": [
    { after: "## 2.", draw: () => plot({ x: [-5.2, 5.2], y: [-2.2, 5], h: 190, curves: [{ f: (x) => (x + 3.4) ** 2 - 1.4, d: [-5.2, -1.6], c: 1 }, { f: (x) => x * x, d: [-1.6, 1.6], c: 3 }, { f: (x) => (x - 3.4) ** 2 + 1.2, d: [1.7, 5.2], c: 2 }], txt: [{ x: -3.4, y: 4.2, t: "Δ > 0", c: 1, b: true, a: "middle" }, { x: -3.4, y: -2, t: "2 racines", c: 1, a: "middle" }, { x: 0, y: 4.2, t: "Δ = 0", c: 3, b: true, a: "middle" }, { x: 0, y: -2, t: "1 racine", c: 3, a: "middle" }, { x: 3.4, y: 4.2, t: "Δ &lt; 0", c: 2, b: true, a: "middle" }, { x: 3.4, y: -2, t: "aucune racine", c: 2, a: "middle" }] }), cap: "Le signe de Δ indique combien de fois la parabole coupe l'axe des abscisses (ici avec a > 0)." },
    { after: "## 4.", draw: () => plot({ x: [-1, 5], y: [-2, 6], xt: 1, yt: 1, xl: "x", yl: "y", curves: [{ f: (x) => x * x - 4 * x + 3 }], segs: [{ p: [[2, -2], [2, 6]], c: 3 }], pts: [{ x: 2, y: -1, t: "S(2 ; −1)", c: 3, dy: 15 }, { x: 1, y: 0, t: "1", c: 2, dx: -12, dy: -6 }, { x: 3, y: 0, t: "3", c: 2, dy: -6 }], txt: [{ x: 2.1, y: 5.4, t: "axe x = 2", c: 3 }] }), cap: "f(x) = x² − 4x + 3 = (x − 2)² − 1 : sommet S(2 ; −1), racines 1 et 3, axe de symétrie x = 2." },
  ],
  "maths/fonctions-affines": [
    { after: "## 2.", draw: () => plot({ x: [-3, 5], y: [-3, 6], xt: 1, yt: 1, xl: "x", yl: "y", curves: [{ f: (x) => 2 * x + 1, c: 1 }, { f: (x) => -x + 3, c: 2 }], segs: [{ p: [[1, 3], [2, 3]], c: 1, dash: false }, { p: [[2, 3], [2, 5]], c: 1, dash: false }], pts: [{ x: 0, y: 1, t: "b = 1", c: 1, dx: -34, dy: -4 }, { x: 0, y: 3, t: "b = 3", c: 2, dx: -34 }], txt: [{ x: 2.2, y: 3.8, t: "+2 quand x augmente de 1", c: 1, s: 9.5 }, { x: 2.7, y: -0.9, t: "y = −x + 3 (a &lt; 0)", c: 2, b: true }, { x: -2.9, y: 5.4, t: "y = 2x + 1 (a > 0)", c: 1, b: true }] }), cap: "Le coefficient directeur a donne la pente, l'ordonnée à l'origine b se lit sur l'axe vertical." },
  ],
  "maths/derivation": [
    { after: "## 1.", draw: () => plot({ x: [-1.5, 3], y: [-2, 6], xt: 1, yt: 1, xl: "x", yl: "y", curves: [{ f: (x) => x * x, c: 1 }, { f: (x) => 2 * x - 1, c: 3, w: 1.8 }], pts: [{ x: 1, y: 1, t: "A(1 ; 1)", dx: 9, dy: 6 }], txt: [{ x: 1.75, y: 5.5, t: "y = x²", c: 1, b: true, a: "end" }, { x: 1.9, y: 1.7, t: "tangente : pente f′(1) = 2", c: 3, s: 10 }] }), cap: "Le nombre dérivé f′(1) est la pente de la tangente à la courbe au point d'abscisse 1." },
  ],
  "maths/etude-polynomes-tangente": [
    { after: "## 1.", draw: () => plot({ x: [-2.6, 2.6], y: [-3.4, 3.6], xt: 1, yt: 1, xl: "x", yl: "y", curves: [{ f: (x) => x ** 3 - 3 * x }], segs: [{ p: [[-1.7, 2], [-0.3, 2]], c: 3 }, { p: [[0.3, -2], [1.7, -2]], c: 3 }], pts: [{ x: -1, y: 2, t: "maximum local", c: 3, dx: -30, dy: -9 }, { x: 1, y: -2, t: "minimum local", c: 3, dx: -30, dy: 16 }], txt: [{ x: -2.5, y: -1.2, t: "f′ > 0", c: 4, b: true }, { x: -0.45, y: 0.5, t: "f′ &lt; 0", c: 2, b: true }, { x: 1.7, y: 1.2, t: "f′ > 0", c: 4, b: true }] }), cap: "f(x) = x³ − 3x : là où f′ est positive la courbe monte, là où f′ est négative elle descend. La tangente est horizontale quand f′(x) = 0." },
  ],
  "maths/fonctions-rationnelles-asymptotes": [
    { after: "## 5.", draw: () => plot({ x: [-9, 6], y: [-5, 9], xt: 2, yt: 2, xl: "x", yl: "y", curves: [{ f: (x) => (2 * x - 1) / (x + 2), d: [-9, -2.05] }, { f: (x) => (2 * x - 1) / (x + 2), d: [-1.95, 6] }], segs: [{ p: [[-2, -5], [-2, 9]], c: 3 }, { p: [[-9, 2], [6, 2]], c: 2 }], txt: [{ x: -1.8, y: 8.2, t: "x = −2", c: 3, b: true }, { x: 2.4, y: 2.8, t: "y = 2", c: 2, b: true }] }), cap: "f(x) = (2x − 1)/(x + 2) : asymptote verticale x = −2 (valeur interdite) et asymptote horizontale y = 2 (limite en l'infini)." },
  ],
  "maths/probabilites": [{ after: "## 4.", draw: tree, cap: "Arbre pondéré : on multiplie le long d'un chemin, on additionne les chemins. Ici P(B) = 0,24 + 0,07 = 0,31." }],
  "maths/statistiques-2": [{ after: "## 3.", draw: boxplot, cap: "Boîte à moustaches : la boîte va de Q1 à Q3 et contient la moitié centrale des valeurs, le trait intérieur marque la médiane." }],
  "maths/exponentielle": [
    { after: "## 2.", draw: () => plot({ x: [-4, 3], y: [-1, 8], xt: 1, yt: 1, xl: "x", yl: "y", curves: [{ f: Math.exp }], segs: [{ p: [[1, 0], [1, Math.E]] }, { p: [[0, Math.E], [1, Math.E]] }], pts: [{ x: 0, y: 1, t: "(0 ; 1)", dx: -36 }, { x: 1, y: Math.E, t: "(1 ; e)", dx: 8, dy: 4 }], txt: [{ x: -3.9, y: 0.6, t: "tend vers 0 en −∞", c: 3, s: 10 }, { x: 0.4, y: 7.3, t: "y = eˣ", c: 1, b: true }] }), cap: "La fonction exponentielle est strictement positive et strictement croissante ; l'axe des abscisses est asymptote en −∞." },
  ],
  "maths/logarithme": [
    { after: "## 3.", draw: () => plot({ x: [-2.5, 6], y: [-3.5, 5], xt: 1, yt: 1, xl: "x", yl: "y", curves: [{ f: Math.log, d: [0.02, 6], c: 1 }, { f: Math.exp, c: 2, w: 1.6 }, { f: (x) => x, c: "mute", dash: true, w: 1.2 }], pts: [{ x: 1, y: 0, t: "(1 ; 0)", c: 1, dy: 15 }, { x: Math.E, y: 1, t: "(e ; 1)", c: 1, dy: 15 }], txt: [{ x: 4.3, y: 1.9, t: "y = ln x", c: 1, b: true }, { x: -2.3, y: 1, t: "y = eˣ", c: 2, b: true }, { x: 3.6, y: 4.3, t: "y = x", c: "mute" }] }), cap: "Les courbes de ln et de exp sont symétriques par rapport à la droite y = x. ln n'existe que pour x > 0 et tend vers −∞ en 0." },
  ],
  "maths/primitives": [
    { after: "## 3.", draw: () => plot({ x: [-0.6, 4.6], y: [-0.8, 5], xt: 1, yt: 1, xl: "x", yl: "y", areas: [{ f: (x) => -x * x + 4 * x, from: 1, to: 3 }], curves: [{ f: (x) => -x * x + 4 * x }], segs: [{ p: [[1, 0], [1, 3]], c: 1 }, { p: [[3, 0], [3, 3]], c: 1 }], txt: [{ x: 2, y: 1.6, t: "aire = 22/3", c: 1, b: true, a: "middle" }, { x: 2.9, y: 4.4, t: "f(x) = −x² + 4x", c: 1 }] }), cap: "L'intégrale de f entre 1 et 3 est l'aire sous la courbe : F(3) − F(1) avec F(x) = −x³/3 + 2x², soit 22/3 ≈ 7,33 unités d'aire." },
  ],
  "maths/nombres-complexes": [{ after: "## 4.", draw: complexPlane, cap: "Le complexe z = 3 + 2i est représenté par le point M(3 ; 2). Son module est la distance OM, son conjugué est le symétrique par rapport à l'axe réel." }],
  "maths/equations-differentielles": [
    { after: "## 2.", draw: () => plot({ x: [-0.4, 7], y: [-0.4, 4.4], xt: 1, yt: 1, xl: "x", yl: "y", curves: [1, 2, 3, 4].map((k) => ({ f: (x) => k * Math.exp(-0.5 * x), c: ((k - 1) % 4) + 1 })), pts: [{ x: 0, y: 3, t: "y(0) = 3", c: 3, dx: 8 }], txt: [{ x: 3.2, y: 3.6, t: "y = C e^(−0,5x)", b: true }] }), cap: "Les solutions de y′ = −0,5y forment une famille de courbes y = C e^(−0,5x). La condition initiale choisit la courbe : y(0) = 3 donne C = 3." },
  ],

  "physique/mouvement-vitesse": [
    { after: "## 3.", draw: () => plot({ x: [0, 6.4], y: [0, 13], xt: 1, yt: 2, xl: "t (s)", yl: "x (m)", it: false, curves: [{ f: (t) => 2 * t }], segs: [{ p: [[2, 4], [5, 4]], c: 3, dash: false }, { p: [[5, 4], [5, 10]], c: 3, dash: false }], txt: [{ x: 3.1, y: 2.9, t: "Δt = 3 s", c: 3 }, { x: 5.15, y: 6.8, t: "Δx = 6 m", c: 3 }, { x: 0.4, y: 11.4, t: "v = Δx / Δt = 2 m/s", b: true }] }), cap: "Mouvement rectiligne uniforme : la position est une droite en fonction du temps et sa pente est la vitesse." },
  ],
  "physique/forces-inertie-equilibre": [{ after: "## 5.", draw: forcesTable, cap: "Solide immobile sur une table : le poids et la réaction du support ont même droite d'action, des sens opposés et la même valeur. Leur somme est nulle." }],
  "physique/travail-energie": [
    { after: "## 2.", draw: () => plot({ x: [0, 2.15], y: [0, 235], xt: 0.5, yt: 50, xl: "t (s)", yl: "énergie (J)", it: false, m: { l: 36 }, curves: [{ f: (t) => 200 - 50 * t * t, d: [0, 2], c: 1 }, { f: (t) => 50 * t * t, d: [0, 2], c: 2 }, { f: () => 200, d: [0, 2], c: 3, dash: true }], txt: [{ x: 0.12, y: 213, t: "Em = Ec + Epp, constante", c: 3, b: true }, { x: 0.1, y: 150, t: "Epp", c: 1, b: true }, { x: 1.72, y: 108, t: "Ec", c: 2, b: true }] }), cap: "Chute libre sans frottement d'un objet de 1 kg lâché de 20 m (g = 10 N/kg) : l'énergie potentielle se transforme en énergie cinétique, l'énergie mécanique se conserve." },
  ],
  "physique/circuits-courant-continu": [{ after: "## 2.", draw: seriesCircuit, cap: "Circuit série : le courant I est le même partout (une seule boucle) et les tensions s'ajoutent (loi des mailles)." }],
  "physique/dipoles-rc-rl-rlc": [
    { after: "## 3.", draw: () => plot({ x: [0, 5.6], y: [0, 1.18], xt: [[1, "τ"], [2, "2τ"], [3, "3τ"], [4, "4τ"], [5, "5τ"]], yt: [[0.63, "0,63 E"], [1, "E"]], xl: "t", yl: "uC", m: { l: 46 }, curves: [{ f: (t) => 1 - Math.exp(-t) }, { f: (t) => t, d: [0, 1], c: 3, w: 1.5 }], segs: [{ p: [[0, 1], [5.6, 1]], c: 2 }, { p: [[1, 0], [1, 1]], c: 3 }, { p: [[0, 0.63], [1, 0.63]], c: 3 }], pts: [{ x: 1, y: 0.632, c: 3 }], txt: [{ x: 1.2, y: 0.36, t: "tangente à l'origine : coupe E en t = τ", c: 3, s: 9.5 }, { x: 3.1, y: 0.8, t: "chargé à 99 % après 5τ", s: 10 }] }), cap: "Charge d'un condensateur : uC = E(1 − e^(−t/τ)) avec τ = RC. À t = τ la tension vaut 63 % de E." },
    { after: "## 5.", draw: () => plot({ x: [0, 6.2], y: [-1.15, 1.25], h: 200, xt: [[1, "T"], [2, "2T"], [3, "3T"], [4, "4T"], [5, "5T"]], xl: "t", yl: "uC", curves: [{ f: (t) => Math.exp(-t / 2.2) * Math.cos(2 * Math.PI * t) }, { f: (t) => Math.exp(-t / 2.2), c: 3, dash: true, w: 1.3 }, { f: (t) => -Math.exp(-t / 2.2), c: 3, dash: true, w: 1.3 }], segs: [{ p: [[1, 0.8], [2, 0.8]], c: 2, dash: false }], txt: [{ x: 1.5, y: 0.9, t: "pseudo-période T", c: 2, a: "middle", b: true }, { x: 3.2, y: -0.75, t: "l'amplitude décroît : énergie dissipée dans R", s: 9.5, a: "middle" }] }), cap: "Décharge d'un condensateur dans une bobine (circuit RLC) : oscillations amorties, l'énergie passe du condensateur à la bobine et se dissipe peu à peu dans la résistance." },
  ],
  "physique/cinematique-lois-de-newton": [
    { after: "## 3.", draw: () => plot({ x: [-0.6, 11.4], y: [-0.5, 4.2], h: 190, xt: 2, yt: 1, xl: "x (m)", yl: "y (m)", it: false, curves: [{ f: (x) => x - 0.1 * x * x, d: [0, 10] }], segs: [{ p: [[0, 0], [1.9, 1.9]], c: 3, arrow: true, w: 2.2 }, { p: [[5, 0], [5, 2.5]], c: 2 }, { p: [[5, 2.5], [5, 1.6]], c: 4, arrow: true, w: 2 }], pts: [{ x: 5, y: 2.5, t: "flèche : 2,5 m", c: 2, dy: -8, dx: -30 }, { x: 10, y: 0, t: "portée : 10 m", c: 2, dx: -62, dy: -8 }], txt: [{ x: 2.1, y: 1.7, t: "v₀ (α = 45°)", c: 3, b: true }, { x: 5.25, y: 1.7, t: "P = m g", c: 4, b: true }] }), cap: "Tir avec v₀ = 10 m/s à 45° (g = 10 m/s²) : la seule force est le poids, le mouvement horizontal est uniforme, le mouvement vertical uniformément varié, la trajectoire est une parabole." },
  ],
  "physique/satellites-planetes": [{ after: "## 2.", draw: orbit, cap: "Satellite en orbite circulaire : la force de gravitation est dirigée vers le centre de la Terre, la vitesse est tangente à la trajectoire et de valeur constante." }],
  "physique/physique-nucleaire": [
    { after: "## 3.", draw: () => plot({ x: [0, 4.7], y: [0, 1.14], xt: [[1, "t½"], [2, "2 t½"], [3, "3 t½"], [4, "4 t½"]], yt: [[0.125, "N₀/8"], [0.25, "N₀/4"], [0.5, "N₀/2"], [1, "N₀"]], xl: "t", yl: "N", m: { l: 40 }, curves: [{ f: (t) => 0.5 ** t }], segs: [{ p: [[1, 0], [1, 0.5]], c: 3 }, { p: [[0, 0.5], [1, 0.5]], c: 3 }, { p: [[2, 0], [2, 0.25]], c: 3 }, { p: [[0, 0.25], [2, 0.25]], c: 3 }, { p: [[3, 0], [3, 0.125]], c: 3 }], pts: [{ x: 1, y: 0.5, c: 3 }, { x: 2, y: 0.25, c: 3 }, { x: 3, y: 0.125, c: 3 }], txt: [{ x: 1.9, y: 0.82, t: "N(t) = N₀ e^(−λt)", b: true }] }), cap: "Décroissance radioactive : à chaque demi-vie t½ le nombre de noyaux restants est divisé par 2." },
  ],
  "physique/optique-geometrique": [
    { after: "## 2.", draw: refraction, cap: "Réfraction de l'air vers l'eau avec i₁ = 50° : le rayon se rapproche de la normale (i₂ ≈ 35°) car l'eau a un indice plus grand." },
    { after: "## 3.", draw: lens, cap: "Construction de l'image par une lentille convergente : le rayon parallèle à l'axe ressort par F′, le rayon passant par O n'est pas dévié. Leur intersection donne B′." },
  ],

  "chimie/atome-element-ion": [{ after: "## 3.", draw: bohr, cap: "Répartition des 11 électrons de l'atome de sodium sur les couches K, L et M (modèle simplifié en couches)." }],
  "chimie/avancement-reactif-limitant": [
    { after: "## 3.", draw: () => plot({ x: [0, 3.4], y: [0, 4.6], xt: 0.5, yt: 1, xl: "x (mol)", yl: "n (mol)", it: false, curves: [{ f: (x) => 3 - x, d: [0, 2], c: 1 }, { f: (x) => 4 - 2 * x, d: [0, 2], c: 2 }, { f: (x) => 2 * x, d: [0, 2], c: 4 }], segs: [{ p: [[2, 0], [2, 4.4]], c: 3 }], pts: [{ x: 2, y: 0, t: "x max = 2 mol", c: 3, dx: 6, dy: -8 }, { x: 2, y: 1, c: 1 }, { x: 2, y: 4, c: 4 }], txt: [{ x: 0.5, y: 2.75, t: "n(A) = 3 − x", c: 1, b: true }, { x: 0.08, y: 3.4, t: "n(B) = 4 − 2x", c: 2, b: true, s: 10 }, { x: 2.1, y: 3.3, t: "n(C) = 2x", c: 4, b: true }, { x: 2.1, y: 1.2, t: "A en excès : 1 mol", c: 1, s: 10 }] }), cap: "Réaction A + 2 B → 2 C avec 3 mol de A et 4 mol de B : B s'annule en premier, c'est le réactif limitant et x max = 2 mol." },
  ],
  "chimie/dosages": [
    { after: "## 3.", draw: () => plot({ x: [0, 32], y: [0, 14.5], xt: 5, yt: 2, xl: "V base (mL)", yl: "pH", it: false, curves: [{ f: titr, d: [0, 32] }], segs: [{ p: [[20, 0], [20, 7]], c: 3 }, { p: [[0, 7], [20, 7]], c: 3 }], pts: [{ x: 20, y: 7, t: "équivalence : VE = 20 mL", c: 3, dx: -124, dy: -8 }], txt: [{ x: 1, y: 2.6, t: "avant : l'acide est en excès", s: 9.5 }, { x: 21.5, y: 10.6, t: "après : la base", s: 9.5 }, { x: 21.5, y: 9.4, t: "est en excès", s: 9.5 }] }), cap: "Titrage de 20 mL d'acide chlorhydrique à 0,10 mol/L par de la soude à 0,10 mol/L : le saut de pH repère l'équivalence, où n(acide) initial = n(base) versé." },
  ],
  "chimie/equilibre-chimique": [{ after: "## 5.", draw: qrAxis, cap: "Critère d'évolution : le système évolue de façon que Qr se rapproche de K." }],
  "chimie/reactions-acido-basiques": [
    { after: "## 3.", draw: () => plot({ x: [0, 10], y: [0, 112], h: 200, xt: 1, yt: [[50, "50 %"], [100, "100 %"]], xl: "pH", yl: "", it: false, m: { l: 40 }, curves: [{ f: (p) => 100 / (1 + 10 ** (p - 4.8)), c: 2 }, { f: (p) => 100 / (1 + 10 ** (4.8 - p)), c: 1 }], segs: [{ p: [[4.8, 0], [4.8, 108]], c: 3 }], pts: [{ x: 4.8, y: 50, c: 3 }], txt: [{ x: 0.3, y: 86, t: "CH₃COOH prédomine", c: 2, b: true, s: 10 }, { x: 5.9, y: 86, t: "CH₃COO⁻ prédomine", c: 1, b: true, s: 10 }, { x: 4.95, y: 104, t: "pH = pKa = 4,8", c: 3, b: true, s: 10 }] }), cap: "Couple acide éthanoïque / ion éthanoate : l'acide prédomine si pH < pKa, la base si pH > pKa. À pH = pKa les deux formes sont en quantités égales." },
  ],
  "chimie/piles-electrolyses": [{ after: "## 2.", draw: daniell, cap: "Pile zinc-cuivre : les électrons circulent dans le fil du zinc vers le cuivre, le pont salin ferme le circuit grâce au déplacement des ions." }],
  "chimie/esterification-hydrolyse": [
    { after: "## 4.", draw: () => plot({ x: [0, 10.5], y: [0, 1.08], h: 200, xt: 2, yt: [[0.33, "0,33"], [0.67, "0,67"], [1, "1,00"]], xl: "t (h)", yl: "n(ester) en mol", it: false, m: { l: 38 }, curves: [{ f: (t) => 0.67 * (1 - Math.exp(-t / 0.9)), c: 1 }, { f: (t) => 0.67 * (1 - Math.exp(-t / 3.2)), c: 2 }], segs: [{ p: [[0, 0.67], [10.5, 0.67]], c: 3 }, { p: [[0, 1], [10.5, 1]], c: "mute" }], txt: [{ x: 1.7, y: 0.56, t: "avec catalyseur et chauffage", c: 1, b: true, s: 10 }, { x: 4.4, y: 0.36, t: "sans catalyseur", c: 2, b: true, s: 10 }, { x: 5.2, y: 0.72, t: "limite : rendement 67 %", c: 3, b: true, s: 10 }, { x: 5.2, y: 1.03, t: "si la réaction était totale", c: "mute", s: 9.5 }] }), cap: "Estérification d'1 mol d'acide et 1 mol d'alcool primaire : le catalyseur et le chauffage font atteindre l'équilibre plus vite, sans changer la limite (allure qualitative)." },
  ],

  "biologie/adn-replication-mitose": [
    { after: "## 4.", draw: () => plot({ x: [0, 24], y: [0, 2.5], h: 190, xt: [[5, "G1"], [12, "S"], [17.5, "G2"], [21, "M"]], yt: [[1, "Q"], [2, "2Q"]], xl: "temps", yl: "ADN par cellule", it: false, curves: [{ pts: [[0, 1], [9, 1], [15, 2], [20, 2], [22, 2], [22, 1], [24, 1]] }], segs: [{ p: [[9, 0], [9, 2.3]] }, { p: [[15, 0], [15, 2.3]] }, { p: [[20, 0], [20, 2.3]] }, { p: [[22, 0], [22, 2.3]] }], txt: [{ x: 9.4, y: 1.25, t: "réplication", c: 3, s: 10, b: true }, { x: 22.2, y: 1.5, t: "division", c: 2, s: 9.5 }, { x: 12, y: 2.36, t: "interphase", s: 10, a: "middle", c: "mute" }] }), cap: "Quantité d'ADN par cellule au cours d'un cycle cellulaire : elle double pendant la phase S puis est partagée en deux à la mitose." },
    { after: "## 5.", draw: replication, cap: "Réplication semi-conservative : chaque molécule fille garde un brin de la molécule mère et reçoit un brin nouvellement synthétisé." },
  ],
  "biologie/expression-genetique": [{ after: "## 1.", draw: geneFlow, cap: "Du gène à la protéine : transcription dans le noyau, puis traduction dans le cytoplasme." }],
  "biologie/meiose-fecondation-brassage": [
    { after: "## 2.", draw: () => plot({ x: [0, 24], y: [0, 2.5], h: 190, xt: [[4, "G1"], [10.5, "S"], [15, "G2"], [18.5, "div. 1"], [21.6, "div. 2"]], yt: [[0.5, "Q/2"], [1, "Q"], [2, "2Q"]], xl: "temps", yl: "ADN par cellule", it: false, curves: [{ pts: [[0, 1], [8, 1], [13, 2], [19.5, 2], [19.5, 1], [22.6, 1], [22.6, 0.5], [24, 0.5]] }], txt: [{ x: 13.4, y: 2.2, t: "cellule à 2n, chromosomes doubles", s: 9.5 }, { x: 12.2, y: 0.72, t: "n chromosomes doubles", c: 2, s: 9.5 }, { x: 13.6, y: 0.22, t: "gamètes : n simples", c: 3, s: 9.5 }] }), cap: "Méiose : une seule réplication suivie de deux divisions. La quantité d'ADN passe de 2Q à Q/2 : les gamètes sont haploïdes." },
  ],
  "biologie/enzymes": [
    { after: "## 4.", draw: () => plot({ x: [0, 10.5], y: [0, 1.2], h: 200, xt: 2, yt: [[0.5, "Vmax/2"], [1, "Vmax"]], xl: "[substrat]", yl: "vitesse initiale", it: false, m: { l: 44 }, curves: [{ f: (s) => s / (1 + s) }], segs: [{ p: [[0, 1], [10.5, 1]], c: 3 }], txt: [{ x: 4, y: 1.07, t: "saturation : toutes les enzymes sont occupées", c: 3, s: 9.5, b: true }, { x: 1.4, y: 0.34, t: "la vitesse augmente avec le substrat", s: 9.5 }] }), cap: "Vitesse initiale en fonction de la concentration en substrat : elle plafonne à Vmax quand tous les sites actifs sont occupés (allure qualitative)." },
    { after: "## 5.", draw: () => plot({ x: [0, 70], y: [0, 1.2], h: 190, xt: 10, xl: "température (°C)", yl: "activité", it: false, curves: [{ f: (t) => (t <= 37 ? Math.exp(-(((t - 37) / 17) ** 2)) : Math.exp(-(((t - 37) / 9) ** 2))) }], segs: [{ p: [[37, 0], [37, 1]], c: 3 }], txt: [{ x: 38, y: 1.08, t: "optimum (37 °C)", c: 3, b: true, s: 10 }, { x: 1.5, y: 0.5, t: "froid : ralentie,", s: 9.5 }, { x: 1.5, y: 0.4, t: "réversible", s: 9.5 }, { x: 50, y: 0.5, t: "chaud : dénaturée,", c: 2, s: 9.5 }, { x: 50, y: 0.4, t: "irréversible", c: 2, s: 9.5 }] }), cap: "Activité d'une enzyme humaine selon la température (allure qualitative) : le froid la ralentit, la chaleur la dénature." },
    { after: "## 6.", draw: () => plot({ x: [0, 12], y: [0, 1.2], h: 190, xt: 2, xl: "pH", yl: "activité", it: false, curves: [{ f: (p) => gauss(p, 2, 1.1), c: 2 }, { f: (p) => gauss(p, 8, 1.3), c: 1 }], txt: [{ x: 2, y: 1.08, t: "pepsine (estomac)", c: 2, b: true, a: "middle", s: 10 }, { x: 8, y: 1.08, t: "trypsine (intestin)", c: 1, b: true, a: "middle", s: 10 }] }), cap: "Chaque enzyme a son pH optimal, adapté au milieu où elle agit (allure qualitative)." },
  ],
  "biologie/atp-energie-cellulaire": [{ after: "## 6.", draw: energyCycle, cap: "Photosynthèse et respiration sont complémentaires : l'une fabrique la matière organique et le dioxygène que l'autre consomme pour régénérer l'ATP." }],
  "biologie/communication-nerveuse": [
    { after: "## 3.", draw: () => plot({ x: [0, 6], y: [-95, 48], xt: 1, yt: [[-70, "−70"], [-50, "−50"], [30, "+30"]], xl: "t (ms)", yl: "potentiel (mV)", it: false, m: { l: 34 }, curves: [{ f: (t) => -70 + 100 * gauss(t, 2, 0.36) - 11 * gauss(t, 3.1, 0.55) }], segs: [{ p: [[0, -50], [6, -50]], c: 3 }, { p: [[0, -70], [6, -70]], c: "mute" }], txt: [{ x: 3.6, y: -45, t: "seuil", c: 3, b: true, s: 10 }, { x: 4.2, y: -64, t: "potentiel de repos", c: "mute", s: 9.5 }, { x: 0.3, y: 16, t: "dépolarisation", s: 9.5 }, { x: 2.6, y: 16, t: "repolarisation", s: 9.5 }, { x: 2.6, y: -90, t: "hyperpolarisation", s: 9.5 }] }), cap: "Potentiel d'action enregistré sur un axone : il n'apparaît que si le seuil est atteint et garde toujours la même amplitude (valeurs indicatives)." },
  ],
  "biologie/communication-hormonale": [{ after: "## 5.", draw: glycemia, cap: "Régulation de la glycémie : deux hormones du pancréas aux effets opposés ramènent la glycémie vers sa valeur de référence." }],
  "biologie/procreation": [
    { after: "## 3.", draw: () => plot({ x: [0, 28.8], y: [0, 1.25], h: 200, xt: [1, 7, 14, 21, 28], xl: "jour du cycle", yl: "concentrations", it: false, curves: [{ f: (d) => 0.08 + 0.95 * gauss(d, 13.6, 0.9), c: 3 }, { f: (d) => 0.07 + 0.6 * gauss(d, 12.4, 2.3) + 0.36 * gauss(d, 21.5, 3.6), c: 1 }, { f: (d) => 0.04 + 0.78 * gauss(d, 21.5, 3.6), c: 2 }], segs: [{ p: [[14, 0], [14, 1.2]] }], txt: [{ x: 14.4, y: 1.14, t: "ovulation", s: 10, b: true }, { x: 15.2, y: 0.98, t: "pic de LH", c: 3, b: true, s: 10 }, { x: 5.4, y: 0.52, t: "œstradiol", c: 1, b: true, s: 10 }, { x: 28.6, y: 0.9, t: "progestérone", c: 2, b: true, s: 10, a: "end" }, { x: 6, y: 1.14, t: "phase folliculaire", s: 9.5, a: "middle", c: "mute" }, { x: 24.5, y: 1.14, t: "phase lutéale", s: 9.5, a: "middle", c: "mute" }] }), cap: "Hormones au cours d'un cycle de 28 jours (allure qualitative, sans échelle) : le pic d'œstradiol déclenche le pic de LH, qui déclenche l'ovulation." },
  ],
  "biologie/immunite-adaptative": [
    { after: "## 2.", draw: antibody, cap: "Un anticorps est une protéine en Y formée de quatre chaînes : deux sites identiques fixent le même antigène." },
    { after: "## 4.", draw: () => plot({ x: [0, 62], y: [0, 1.25], h: 200, xt: [[0, "0"], [10, "10"], [20, "20"], [35, "35"], [45, "45"], [55, "55"]], xl: "jours", yl: "anticorps dans le sang", it: false, curves: [{ f: (d) => 0.22 * gauss(d, 14, 5.5) + (d < 35 ? 0 : d < 42 ? gauss(d, 42, 4) : 0.6 + 0.4 * gauss(d, 42, 10)) }], segs: [{ p: [[1, 0.5], [1, 0.03]], c: 3, arrow: true, w: 1.8 }, { p: [[35, 0.5], [35, 0.03]], c: 3, arrow: true, w: 1.8 }], txt: [{ x: 2, y: 0.56, t: "1er contact", c: 3, b: true, s: 10 }, { x: 36, y: 0.56, t: "2e contact", c: 3, b: true, s: 10 }, { x: 14, y: 0.3, t: "réponse primaire : lente, faible", s: 9.5, a: "middle" }, { x: 44, y: 1.12, t: "réponse secondaire", s: 9.5, b: true }, { x: 44, y: 1.02, t: "rapide, forte, durable", s: 9.5 }] }), cap: "Mémoire immunitaire : lors du second contact avec le même antigène, la production d'anticorps est plus rapide, plus forte et plus durable (allure qualitative). C'est le principe de la vaccination." },
  ],
};

/* ---------- Insertion dans le cours ---------- */

function figureHtml(fig) {
  return `<figure class="fig">${fig.draw()}<figcaption>${fig.cap}</figcaption></figure>`;
}

// Rend la figure demandée par un bloc ```figure matiere/chapitre/numero```.
export function renderFigure(ref) {
  const k = ref.lastIndexOf("/");
  const fig = FIGURES[ref.slice(0, k)]?.[Number(ref.slice(k + 1))];
  return fig ? figureHtml(fig) : "";
}

// Ajoute au texte du cours les blocs de figures, chacun à la fin de sa section.
export function withFigures(lesson, key) {
  const figs = FIGURES[key];
  if (!figs || !lesson) return lesson;
  let out = lesson;
  figs.forEach((fig, k) => {
    const start = out.indexOf(`\n${fig.after}`) + 1 || (out.startsWith(fig.after) ? 0 : -1);
    const block = `\n\n\`\`\`figure\n${key}/${k}\n\`\`\`\n\n`;
    if (start < 0) return void (out += block);
    const next = out.indexOf("\n## ", start + 3);
    out = next < 0 ? out.trimEnd() + block : out.slice(0, next).trimEnd() + block + out.slice(next + 1);
  });
  return out;
}

export const figureKeys = () => Object.keys(FIGURES);
export const figuresOf = (key) => FIGURES[key] || [];
