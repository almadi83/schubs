// Level abstimmen: node tools/tune.mjs level-03 [versuche] [--dry] [--keep] [--spread=6]
// Sucht eine tolerante Lösung, einen passenden Platz für den Glitzerstern und eine Bonuslösung; schreibt sie in die Leveldatei.
import fs from "node:fs"; import { run } from "../js/sim/world.js"; import { PARTS } from "../js/parts/index.js"; import { footprint, overlap, settle, GRID } from "../js/sim/build.js"; import { disc } from "../js/sim/shapes.js"; import { fits, tolerance, improve, spare } from "./lab.mjs";
const [, , id, a3] = process.argv, opt = process.argv.join(" "), tries = +a3 || 250, file = `levels/${id}.js`, spread = +(opt.match(/--spread=(\d+)/)?.[1] || 5); const L = (await import("../" + file)).default;
const t0 = Date.now(), LIMIT = +(opt.match(/--sec=(\d+)/)?.[1] || 50) * 1000; let r = 7; const rnd = () => (r = (r * 48271) % 2147483647) / 2147483647;
const starP = L.fixed.find(f => f.type === "star" && f.id === L.bonus.target), bare = { ...L, bonus: null };
const show = (s, l = L) => { const e = run(l, s), t = tolerance(l, s); return `${e.done ? "Ziel " + e.doneAt.toFixed(1) + "s" : "KEIN Ziel"} Toleranz ${t.ok}/${t.n} ${t.bad.join(" ")}`; };
let sol = L.solution;
if (!opt.includes("--keep")) sol = improve(bare, sol, { tries, spread: Math.min(spread, 4) }).best; // ohne Treffer bleibt der Entwurf stehen
console.log(id, "Lösung:", show(sol)); if (run(L, []).done) console.log(id, "!! Ziel ohne Teile erreicht"); if (sol.length > 1 && spare(L, sol).length) console.log(id, "!! überflüssig:", spare(L, sol).map(p => p.type).join()); if (!fits(L, sol)) console.log(id, "!! Lösung ungültig");
const jitter = s => settleAll(s.map(p => { const o = { ...p }; if (rnd() < .8) { o.x += Math.round((rnd() * 2 - 1) * spread) * GRID; o.y += Math.round((rnd() * 2 - 1) * spread) * GRID; } if (PARTS[p.type].rotate && rnd() < .5) o.angle = (((o.angle || 0) + (rnd() < .5 ? 15 : -15) * (rnd() < .3 ? 2 : 1)) + 540) % 360 - 180; return o; }));
const settleAll = s => s.map(p => settle(bare, s, p, p));
let bs = L.bonusSolution, ok = false;
if (run(L, sol).done) {
  const trail = (s, l) => { const c = new Set(), ext = { bonus: true, trace: m => { if (m.steps % 2) return; for (const [i, b] of m.dynamics()) if (!i.part.animal || i.done) { const p = m.pos(b); c.add(Math.round(p.x / 20) + "," + Math.round(p.y / 20)); } } }; const e = run(l, s, ext); return [e, c]; };
  const base = opt.includes("--bs") ? L.bonusSolution : sol;
  if (starP) {
    const wins = []; const own = trail(sol, bare)[1]; for (let k = 0; k < 900 && Date.now() - t0 < LIMIT; k++) { const s = jitter(base); if (!fits(bare, s)) continue; const [e, c] = trail(s, bare); if (e.done) wins.push([s, c]); }
    const hit = (c, x, y) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (c.has(x + i + "," + (y + j))) return true; return false; };
    const far = (c, x, y) => { for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (c.has(x + i + "," + (y + j))) return false; return true; };
    const others = L.fixed.filter(f => f !== starP).flatMap(footprint); const spots = [];
    for (let x = 3; x < 62; x++) for (let y = 6; y < 28; y++) { if (!far(own, x, y)) continue; if (others.some(p => overlap(p, disc(x * 20, y * 20, 30)))) continue; const n = wins.filter(w => hit(w[1], x, y)).length; if (n >= 2 && n <= Math.max(3, wins.length * .45)) spots.push([n, x * 20, y * 20]); }
    spots.sort((a, b) => b[0] - a[0]); console.log(id, "Gewinne", wins.length, "Sternplätze", spots.length, spots.slice(0, 3).join(" | "));
    for (const [, x, y] of spots.slice(0, 12)) { starP.x = x; starP.y = y; const c = wins.map(w => w[0]).filter(s => { const e = run(L, s, { bonus: true }); return e.done && e.bonus; }); if (!c.length) continue; if (run(L, sol, { bonus: true }).bonus) continue; let b = null, v = -1; for (const s of c.slice(0, 14)) { const t = tolerance(L, s, e => e.done && e.bonus, { bonus: true }); if (t.rate > v) { v = t.rate; b = s; } } bs = b; ok = true; console.log(id, "Stern", x, y, "Bonus-Toleranz", v.toFixed(2)); break; }
  } else {
    let c = [base]; const T = e => e.done && e.bonus; for (let k = 0; k < 2500 && Date.now() - t0 < LIMIT; k++) { const s = jitter(base); if (fits(L, s) && T(run(L, s, { bonus: true }))) { c.push(s); if (c.length > 12) break; } }
    let b = null, v = -1; for (const s of c) if (fits(L, s) && T(run(L, s, { bonus: true }))) { const t = tolerance(L, s, T, { bonus: true }); if (t.rate > v) { v = t.rate; b = s; } } if (b) { bs = b; ok = true; console.log(id, "Bonuslösung Toleranz", v.toFixed(2), "Treffer", c.length); }
  }
}
if (!ok) console.log(id, "!! keine Bonuslösung");
const js = s => "[" + s.map(p => " { " + Object.entries(p).filter(([k, v]) => !(k === "angle" && !v && !PARTS[p.type].rotate)).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(", ") + " }").join(",") + " ]";
if (!opt.includes("--dry")) { let t = fs.readFileSync(file, "utf8").replace(/^  solution: .*$/m, `  solution: ${js(sol)},`).replace(/^  bonusSolution: .*$/m, `  bonusSolution: ${js(bs)}`); if (starP) t = t.replace(/\{ type: "star", id: "stern", x: -?\d+, y: -?\d+ \}/, `{ type: "star", id: "stern", x: ${starP.x}, y: ${starP.y} }`); fs.writeFileSync(file, t); }
console.log(id, js(sol), "BONUS", js(bs));
