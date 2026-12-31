// Physik-Grundregeln: nichts tunnelt, nichts zittert, Seile halten ihre Länge.
import assert from "node:assert"; import { Sim, DT } from "../js/sim/world.js"; import { LEVELS } from "../levels/index.js";
const goal = { type: "all", goals: [{ type: "ring", target: "nie" }] }, world = (fixed, placed) => new Sim({ fixed, goal }, placed);
for (const type of ["ball", "rubber", "metalball"]) for (const under of ["ramp", "board", "shelf", "conveyor"]) for (const v of [500, 1500, 3500]) {
  const s = world([{ type, id: "k", x: 640, y: 200 }, { type: under, x: 640, y: 400 }]); s.setVel(s.byId.get("k").bodies[0], 0, v); let low = 0;
  for (let i = 0; i < 40; i++) { s.step(); const p = s.pos(s.byId.get("k").bodies[0]); if (Math.abs(p.x - 640) < 60) low = Math.max(low, p.y); } assert.ok(low < 412, `${type} fällt durch ${under} (${v})`);
}
console.log("✓ Nichts fällt durch Böden oder Rampen");
{ const s = world([{ type: "ball", x: 200, y: 578 }, { type: "rubber", x: 300, y: 580 }, { type: "crate", x: 400, y: 600 }, { type: "domino", x: 500, y: 600, count: 6 }, { type: "seesaw", x: 900, y: 600 }, { type: "frog", x: 1050, y: 600 }, { type: "cat", x: 1160, y: 600 }]);
  for (let i = 0; i < 120; i++) s.step(); const a = [...s.dynamics()].map(([, b]) => s.pos(b)); for (let i = 0; i < 300; i++) { s.step(); [...s.dynamics()].forEach(([o, b], k) => { const p = s.pos(b); assert.ok(Math.hypot(p.x - a[k].x, p.y - a[k].y) < 1.5, o.type + " zittert"); }); } assert.ok(s.idle); console.log("✓ Ruhezustand bleibt ruhig"); }
{ let n = 0; for (const l of LEVELS) { const s = new Sim(l, l.solution), rs = s.insts.filter(i => i.type === "rope"); if (!rs.length) continue; const len = r => { const q = r.part.points(s, r); let d = 0; for (let i = 1; i < q.length; i++) d += Math.hypot(q[i].x - q[i - 1].x, q[i].y - q[i - 1].y); return d; }; const L0 = rs.map(len);
    while (s.time < 15) { s.step(); rs.forEach((r, i) => { if (r.cut == null) { n++; assert.ok(len(r) < L0[i] + Math.max(6, L0[i] * .02), `${l.id}: Seil dehnt sich um ${(len(r) - L0[i]).toFixed(1)}`); } }); } } console.log(`✓ Seile dehnen sich nicht (${n} Messungen)`); }
