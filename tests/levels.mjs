// Lösbarkeit aller Level (Abschnitt 10 im Bauplan). node tests/levels.mjs [id …]
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads"; import { fileURLToPath } from "node:url"; import os from "node:os";
import { LEVELS } from "../levels/index.js"; import { Sim, run, W, H } from "../js/sim/world.js"; import { PARTS } from "../js/parts/index.js"; import { fits, tolerance, spare } from "../tools/lab.mjs";
const key = s => [s.done, s.bonus, s.steps, ...s.insts.flatMap(i => i.poses.flatMap(p => [p.x, p.y, p.a]))].join();
export function check(l) {
  const f = [], n = LEVELS.indexOf(l), need = n < 10 ? .75 : n < 20 ? .5 : .3, bad = m => f.push(m);
  for (const k of ["id", "name", "task", "hint", "room", "goal", "bonus", "solution", "bonusSolution", "parPieces"]) if (l[k] == null) bad("fehlt: " + k);
  const count = s => l.inventory.every(i => s.filter(p => p.type === i.type).length <= i.count) && s.every(p => l.inventory.some(i => i.type === p.type));
  for (const [name, s] of [["solution", l.solution], ["bonusSolution", l.bonusSolution]]) { if (!count(s)) bad(name + ": nicht im Inventar"); if (!fits(l, s)) bad(name + ": ungültiger Platz"); if (s.some(p => p.x % 20 || p.y % 20 || (p.angle || 0) % 15)) bad(name + ": nicht im Raster"); }
  for (const s of [...l.solution, ...l.bonusSolution]) if ((s.angle && !PARTS[s.type].rotate) || (s.flip && !PARTS[s.type].flip)) bad(s.type + ": so nicht drehbar");
  if (l.solution.length > l.parPieces) bad("mehr Teile als parPieces");
  let out = false; const watch = s => { for (const [, b] of s.dynamics()) { const p = s.pos(b); if (!(p.x > -30 && p.x < W + 30 && p.y > -30 && p.y < H)) out = true; } };
  const a = run(l, l.solution, { trace: watch }); if (!a.done) bad("Lösung erreicht das Ziel nicht"); if (out) bad("etwas verlässt die Welt");
  const k = key(a); for (let i = 0; i < 9; i++) if (key(run(l, l.solution)) !== k) { bad("nicht wiederholbar"); break; }
  if (run(l, []).done) bad("Ziel auch ohne Teile erreicht");
  if (l.solution.length > 1 && spare(l, l.solution).length) bad("Lösung enthält überflüssige Teile");
  const b = run(l, l.bonusSolution, { bonus: true }); if (!b.bonus || !b.done) bad(`bonusSolution: Ziel ${b.done}, Bonus ${b.bonus}`);
  if (run(l, l.solution, { bonus: true }).bonus) f.push("(Hinweis) Lösung löst den Bonus schon mit aus");
  const t = tolerance(l, l.solution); if (t.rate < need || t.n < 2) bad(`Toleranz ${t.ok}/${t.n}, nötig ${need * 100} %`);
  if (key(new Sim(l, l.solution)) !== key(new Sim(l, l.solution))) bad("Stopp stellt den Anfang nicht her");
  return { id: l.id, name: l.name, f, time: a.doneAt, tol: `${t.ok}/${t.n}` };
}
if (isMainThread) {
  if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const want = process.argv.slice(2), jobs = LEVELS.map((l, i) => i).filter(i => !want.length || want.includes(LEVELS[i].id)), res = [], N = Math.min(os.cpus().length, jobs.length);
    if (new Set(LEVELS.map(l => l.id)).size !== LEVELS.length) { console.log("✗ doppelte id"); process.exitCode = 1; }
    await Promise.all(Array.from({ length: N }, () => new Promise((ok, no) => { const w = new Worker(fileURLToPath(import.meta.url)); const next = () => jobs.length ? w.postMessage(jobs.shift()) : (w.terminate(), ok()); w.on("message", r => { res.push(r); next(); }); w.on("error", no); next(); })));
    let fail = 0; for (const r of res.sort((a, b) => LEVELS.findIndex(l => l.id === a.id) - LEVELS.findIndex(l => l.id === b.id))) { const e = r.f.filter(x => !x.startsWith("(")); if (e.length) fail++; console.log(`${e.length ? "✗" : "✓"} ${r.id} ${r.name} · ${r.time?.toFixed(1)} s · Toleranz ${r.tol} ${r.f.join("; ")}`); }
    console.log(`${res.length - fail}/${res.length} Level in Ordnung`); if (fail) process.exitCode = 1;
  }
} else parentPort.on("message", i => parentPort.postMessage(check(LEVELS[i])));
