// Regeln beim Bauen: Raster, Grenzen, Überlappung.
import { PARTS } from "../parts/index.js";
import { W, FLOOR } from "./world.js";
export const GRID = 20, TOP = 70;
export const snap = v => Math.round(v / GRID) * GRID;

export function footprint(spec) {
  const part = PARTS[spec.type];
  const f = part.foot?.(spec) || [];
  const a = (spec.angle || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), d = spec.flip ? -1 : 1;
  return f.map(poly => poly.map(([x, y]) => [spec.x + x * d * c - y * s, spec.y + x * d * s + y * c]));
}
const EPS = 1.5; // Berühren ist erlaubt
function apart(p, q) {
  for (let i = 0; i < p.length; i++) {
    const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length];
    const l = Math.hypot(x2 - x1, y2 - y1) || 1, nx = (y2 - y1) / l, ny = (x1 - x2) / l;
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const [x, y] of p) { const d = x * nx + y * ny; a0 = Math.min(a0, d); a1 = Math.max(a1, d); }
    for (const [x, y] of q) { const d = x * nx + y * ny; b0 = Math.min(b0, d); b1 = Math.max(b1, d); }
    if (a1 <= b0 + EPS || b1 <= a0 + EPS) return true;
  }
  return false;
}
export const overlap = (p, q) => !apart(p, q) && !apart(q, p);

export function valid(level, placed, spec, self) {
  const mine = footprint(spec);
  for (const poly of mine) for (const [x, y] of poly)
    if (x < -EPS || x > W + EPS || y < TOP - EPS || y > FLOOR + EPS) return false;
  for (const o of [...level.fixed, ...placed]) {
    if (o === self || o === spec) continue;
    for (const q of footprint(o)) for (const p of mine) if (overlap(p, q)) return false;
  }
  return true;
}

/** Stehende Teile sinken auf die nächste Fläche darunter. */
export function settle(level, placed, spec, self) {
  if (!PARTS[spec.type].stand) return spec;
  const q = { ...spec }; while (valid(level, placed, { ...q, y: q.y + GRID }, self)) q.y += GRID;
  return q;
}
