// Zeichenhelfer. Kennt nur einen 2D-Kontext, kein DOM.
export const C = { ink: "#2b3350", red: "#ff5a5f", orange: "#ff9a3c", yellow: "#ffcf33", green: "#2fc48a",
  blue: "#3d8bfd", purple: "#8b6cf0", white: "#ffffff", wood: "#dba56a", woodDark: "#b57c43", steel: "#aab5cb", steelDark: "#76829c" };
export const TAU = Math.PI * 2;

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath(); r = Math.min(r, w / 2, h / 2);
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
export function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); }
export function poly(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); }
export function line(ctx, pts, color, w, cap = "round") {
  ctx.beginPath(); // Punkte als [x, y] oder {x, y}
  pts.forEach((p, i) => { const x = p.x ?? p[0], y = p.y ?? p[1]; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = cap; ctx.lineJoin = "round"; ctx.stroke();
}
/** In Lage eines Körpers zeichnen; dir = -1 spiegelt. */
export function at(ctx, p, dir, fn) {
  ctx.save(); ctx.translate(p.x, p.y); if (p.a) ctx.rotate(p.a); if (dir < 0) ctx.scale(-1, 1); fn(); ctx.restore();
}
/** Bildschirm-Versatz in die gedrehten Koordinaten des Teils umrechnen, damit Licht und Tiefe immer gleich fallen. */
function local(ctx) {
  const m = ctx.getTransform(), k = Math.hypot(m.a, m.b) || 1, det = m.a * m.d - m.b * m.c < 0 ? -1 : 1, c = m.a / k, s = m.b / k;
  return (x, y) => [x * c + y * s, (y * c - x * s) * det];
}
const DEPTH = 9;
let simple = false;
/** Sparstufe für schwache Geräte: weniger Tiefenschichten, keine Fase */
export function setSimple(on) { simple = on; }
/**
 * Räumliche Form: weicher Schatten, Tiefe nach hinten rechts oben, Vorderseite mit Licht- und Schattenkante.
 * Eigene Teile bekommen außen einen weißen Aufkleber-Rand, feste nicht.
 */
export function solid(ctx, path, fill, own, edge = "rgba(43,51,80,.7)", depth = DEPTH) {
  const to = local(ctx), shift = (x, y, fn) => { const [a, b] = to(x, y); ctx.save(); ctx.translate(a, b); path(); fn(); ctx.restore(); };
  ctx.lineJoin = "round";
  shift(5, 8, () => { ctx.fillStyle = ctx.strokeStyle = "rgba(43,51,80,.1)"; ctx.lineWidth = own ? 12 : 6; ctx.stroke(); ctx.fill(); });
  if (own) for (const k of [1, .5, 0]) shift(depth * k * .75, -depth * k, () => { ctx.lineWidth = 9; ctx.strokeStyle = "#fff"; ctx.stroke(); });
  for (const k of simple ? [1, .5] : [1, .75, .5, .25]) shift(depth * k * .75, -depth * k, () => {
    if (k === 1) { ctx.lineWidth = 3; ctx.strokeStyle = edge; ctx.stroke(); }
    ctx.fillStyle = fill; ctx.fill(); ctx.fillStyle = "rgba(24,28,62,.3)"; ctx.fill();
  });
  path(); ctx.lineWidth = 2.4; ctx.strokeStyle = edge; ctx.stroke(); ctx.fillStyle = fill; ctx.fill();
  if (simple) return;
  // Fase: hell oben links, dunkel unten rechts
  ctx.save(); path(); ctx.clip();
  shift(-1.5, -2.5, () => { ctx.lineWidth = 6; ctx.strokeStyle = "rgba(24,28,62,.2)"; ctx.stroke(); });
  shift(1.5, 2.5, () => { ctx.lineWidth = 4.5; ctx.strokeStyle = "rgba(255,255,255,.42)"; ctx.stroke(); });
  shift(-2, -3.5, () => { ctx.lineWidth = 5; ctx.strokeStyle = "rgba(24,28,62,.18)"; ctx.stroke(); });
  ctx.restore();
}
/** Kugel oder rundlicher Körper: Licht von oben links über die fertige Form */
export function shade(ctx, x, y, r) {
  const g = ctx.createRadialGradient(x - r * .35, y - r * .45, r * .1, x, y, r * 1.05);
  g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(.4, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(24,28,62,.38)");
  circ(ctx, x, y, r); ctx.fillStyle = g; ctx.fill();
}
export function fill(ctx, path, color) { path(); ctx.fillStyle = color; ctx.fill(); }
export function grad(ctx, y0, y1, a, b) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
/** Schraube = Kennzeichen fester Teile */
export function screw(ctx, x, y, r = 4) {
  circ(ctx, x, y, r); ctx.fillStyle = "#eef1f7"; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(43,51,80,.6)"; ctx.stroke();
  line(ctx, [[x - r * .6, y - r * .4], [x + r * .6, y + r * .4]], "rgba(43,51,80,.6)", 1.2);
}
export function eye(ctx, x, y, r, t, asleep, look = 1) {
  const blink = asleep || (t + x * .13) % 3.7 < .13;
  if (blink) { ctx.beginPath(); ctx.arc(x, y - r * .3, r * .8, .15 * Math.PI, .85 * Math.PI); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.stroke(); return; }
  circ(ctx, x, y, r); ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(43,51,80,.5)"; ctx.stroke();
  circ(ctx, x + look * r * .3, y + r * .05, r * .55); ctx.fillStyle = C.ink; ctx.fill();
  circ(ctx, x + look * r * .3 - r * .2, y - r * .2, r * .18); ctx.fillStyle = "#fff"; ctx.fill();
}
export function star(ctx, x, y, r, inner = .5, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const q = i % 2 ? r * inner : r, a = rot + i * Math.PI / 5; ctx.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); }
  ctx.closePath();
}
/** Kurzer Verlauf 0..1 seit einem Zeitpunkt, 1 = vorbei */
export const since = (t, t0, d) => t0 == null ? 1 : Math.min(1, Math.max(0, (t - t0) / d));
export function zzz(ctx, x, y, t) {
  ctx.fillStyle = "rgba(43,51,80,.55)"; ctx.font = "700 16px Fredoka, sans-serif";
  for (let i = 0; i < 2; i++) { const k = (t * .4 + i * .5) % 1; ctx.globalAlpha = Math.sin(k * Math.PI) * .8; ctx.fillText("z", x + k * 12 + i * 4, y - k * 22); }
  ctx.globalAlpha = 1;
}
