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
/** Wie knapp ging es daneben? 0 (weit weg) bis .45 (fast) */
const parts = g => g.goals ? g.goals.flatMap(parts) : g.type === "inside" ? [g] : (g.targets || [g.target]).map(target => ({ type: g.type, target }));
function near(level, s, opt) {
  const gs = parts(level.goal), best = gs.map(() => 1e9), at = id => level.fixed.find(f => f.id === id);
  const e = run(level, s, { ...opt, trace: m => { if (m.steps % 2) return; gs.forEach((g, i) => { const t = at(g.target), moving = m.byId.get(g.target).bodies[0]?.isDynamic(); const ty = t.y - (g.type === "inside" ? 75 : 0);
    if (g.type === "inside") { const b = m.byId.get(g.object).bodies[0]; if (b) { const p = m.pos(b); best[i] = Math.min(best[i], Math.hypot(p.x - t.x, (p.y - ty) * .7)); } }
    else if (m.byId.get(g.target).done || m.byId.get(g.target).gone) best[i] = 0; else if (!moving) for (const [o, b] of m.dynamics()) { if (o.part.animal && !o.done) continue; const p = m.pos(b); best[i] = Math.min(best[i], Math.hypot(p.x - t.x, p.y - ty)); } }); } });
  return .45 * best.reduce((n, d, i) => n + Math.max(0, 1 - d / 900), 0) / gs.length * (e.done ? 1 : .99) + .01 * Math.min(1, e.insts.filter(i => i.done).length / 8);
}
/** Steigt vom Startaufbau aus zufällig bergauf (Toleranz). rnd ist reproduzierbar. */
export function improve(level, start, { tries = 300, test = s => s.done, opt, spread = 3, seed = 1, turn = .25, log } = {}) {
  let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const score = s => { if (!fits(level, s)) return -1; const e = run(level, s, opt); if (!test(e)) return opt ? 0 : near(level, s, opt); if (s.length > 1 && spare(level, s, test, opt).length) return .5; const t = tolerance(level, s, test, opt); return 1 + t.rate + (t.n >= 2 * s.length ? .1 : 0); };
  let best = start, val = score(start);
  for (let k = 0; k < tries && val < 2.05; k++) {
    const wide = val < 1 && rnd() < .5 ? spread * 2 : spread;
    const c = best.map(p => { const o = { ...p }; if (rnd() < .75) { o.x += Math.round((rnd() * 2 - 1) * wide) * GRID; o.y += Math.round((rnd() * 2 - 1) * wide) * GRID; }
      if (PARTS[p.type].rotate && rnd() < turn) { const st = 15; o.angle = (((o.angle || 0) + (rnd() < .5 ? st : -st)) + 540) % 360 - 180; } return o; });
    const d = drop(level, c); const s = score(d); if (s > val) { best = d; val = s; log?.(val, best); }
  }
  return { best, val };
}
