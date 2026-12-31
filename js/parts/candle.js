import { box } from "../sim/shapes.js";
import { C, at, solid, rr, line, circ } from "../render/draw.js";
// lit: brennt schon am Anfang · movable: steht lose
export default {
  type: "candle", stand: true, name: "Kerze", material: "soft", mass: 1,
  foot: () => [box(-18, -50, 36, 50)],
  create(sim, i) {
    const m = i.spec.movable, b = sim.body(i, { type: m ? "dynamic" : "static", fixedRotation: true });
    sim.rect(b, 36, 12, { y: -6, friction: .8, density: 1.5 }); sim.rect(b, 24, 38, { y: -31, friction: .4 });
    i.lit = i.spec.lit !== false; i.heat = 0;
  },
  flame(sim, i) { return sim.toWorld(i, 0, -66); },
  blow(sim, i) { if (i.lit) { i.lit = false; i.out = sim.time; i.done = true; const p = this.flame(sim, i); sim.emit("puff", p.x, p.y); } },
  step(sim, i) {
    if (!i.lit) return; const f = this.flame(sim, i);
    for (const o of sim.insts) {
      if (o === i || o.gone) continue;
      if (o.type === "candle" && !o.lit && !(o.out > sim.time - 1)) { const g = this.flame(sim, o); if (Math.hypot(f.x - g.x, f.y - g.y) < 62) { if (++o.heat > 15) { o.lit = true; o.done = true; sim.emit("ignite", g.x, g.y); } } }
      if (o.type === "rope" && o.cut == null && o.part.near(sim, o, f, 22)) { o.heat = (o.heat || 0) + 1; if (o.heat > 40) o.part.cutAt(sim, o, f); }
      if (o.type === "balloon" && o.bodies[0]) { const p = sim.pos(o.bodies[0]); if (Math.hypot(p.x - f.x, p.y - f.y) < 40) o.part.pop(sim, o); }
    }
  },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -12, -50, 24, 42, 6), "#fff4dc", v.own, "#c9a66b");
      line(ctx, [[-9, -34], [9, -28]], C.red, 4, "butt"); line(ctx, [[-9, -20], [9, -14]], C.red, 4, "butt");
      solid(ctx, () => rr(ctx, -18, -12, 36, 12, 5), v.own ? C.orange : v.spec.movable ? C.yellow : "#c4a27c", v.own);
      line(ctx, [[0, -50], [0, -58]], C.ink, 3);
      if (v.s.lit) {
        const w = Math.sin(v.t * 9 + v.x) * 2;
        circ(ctx, 0, -66, 24); ctx.fillStyle = "rgba(255,207,51,.22)"; ctx.fill();
        for (const [s, c] of [[1, C.orange], [.55, C.yellow]]) { ctx.beginPath(); ctx.moveTo(w, -66 - 18 * s); ctx.bezierCurveTo(12 * s, -66, 9 * s, -54, 0, -54); ctx.bezierCurveTo(-9 * s, -54, -12 * s, -66, w, -66 - 18 * s); ctx.fillStyle = c; ctx.fill(); }
      } else if (v.t - v.s.out < 1.5) { const k = v.t - v.s.out; ctx.globalAlpha = 1 - k / 1.5; line(ctx, [[0, -62], [5, -72 - k * 10], [-4, -84 - k * 20]], "#8d97ad", 4); ctx.globalAlpha = 1; }
    });
  }
};
