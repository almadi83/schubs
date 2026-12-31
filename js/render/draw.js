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
/** Form mit Schatten. Eigene Teile bekommen einen weißen Aufkleber-Rand, feste nicht. */
export function solid(ctx, path, fill, own, edge = "rgba(43,51,80,.55)") {
  ctx.save(); ctx.translate(2, 5); path(); ctx.fillStyle = "rgba(43,51,80,.16)";
  if (own) { ctx.lineWidth = 8; ctx.lineJoin = "round"; ctx.strokeStyle = "rgba(43,51,80,.13)"; ctx.stroke(); }
  ctx.fill(); ctx.restore();
  path();
  if (own) { ctx.lineWidth = 9; ctx.lineJoin = "round"; ctx.strokeStyle = "#fff"; ctx.stroke(); }
  ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.strokeStyle = edge; ctx.stroke();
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
