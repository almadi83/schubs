// Werkzeuge zum Entwerfen: Toleranz messen, Lösungen suchen.
import { run } from "../js/sim/world.js"; import { valid, settle, GRID } from "../js/sim/build.js"; import { PARTS } from "../js/parts/index.js";
const SH = [[-GRID, 0], [GRID, 0], [0, -GRID], [0, GRID]];
export function fits(level, placed) { return placed.every(p => valid(level, placed, p, p) && settle(level, placed, p, p).y === p.y); }
const drop = (level, placed) => placed.map(p => settle(level, placed, p, p));
/** Teile, ohne die es genauso klappt */
export function spare(level, sol, test = s => s.done, opt) { return sol.filter((_, i) => test(run(level, sol.filter((_, k) => k !== i), opt))); }
export function tolerance(level, sol, test = s => s.done, opt) {
  let ok = 0, n = 0; const bad = [];
  sol.forEach((p, i) => SH.forEach(([dx, dy]) => {
    let q = sol.map((o, k) => k === i ? { ...o, x: o.x + dx, y: o.y + dy } : o);
    if (!valid(level, q, q[i], q[i])) return; q = drop(level, q); // stehende Teile rutschen auf die Fläche
    if (q[i].x === p.x && q[i].y === p.y || !fits(level, q)) return; n++;
    if (test(run(level, q, opt))) ok++; else bad.push([i, dx, dy].join(","));
  }));
  return { ok, n, rate: n ? ok / n : 1, bad };
}
/** Steigt vom Startaufbau aus zufällig bergauf (Toleranz). rnd ist reproduzierbar. */
export function improve(level, start, { tries = 300, test = s => s.done, opt, spread = 3, seed = 1, turn = .25, log } = {}) {
  let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const score = s => { if (!fits(level, s)) return -1; const e = run(level, s, opt); if (!test(e)) return 0; if (s.length > 1 && spare(level, s, test, opt).length) return .5; const t = tolerance(level, s, test, opt); return 1 + t.rate + (t.n >= 2 * s.length ? .1 : 0); };
  let best = start, val = score(start);
  for (let k = 0; k < tries && val < 2.05; k++) {
    const wide = val < 1 ? spread * 2 : spread;
    const c = best.map(p => { const o = { ...p }; if (rnd() < .75) { o.x += Math.round((rnd() * 2 - 1) * wide) * GRID; o.y += Math.round((rnd() * 2 - 1) * wide) * GRID; }
      if (PARTS[p.type].rotate && rnd() < turn) { const st = 15; o.angle = (((o.angle || 0) + (rnd() < .5 ? st : -st)) + 540) % 360 - 180; } return o; });
    const d = drop(level, c); const s = score(d); if (s > val) { best = d; val = s; log?.(val, best); }
  }
  return { best, val };
}
