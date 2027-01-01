import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, circ, screw, TAU } from "../render/draw.js";
// Lupe: bündelt den Strahl der Sonnenlampe auf einen Punkt. Der kleine Kreis zeigt, wo es heiß wird.
export default {
  type: "lens", name: "Lupe", material: "metal", rotate: true, static: true, angle: 0,
  foot: () => [box(-12, -46, 24, 92)],
  create(sim, i) { sim.rect(sim.body(i), 18, 88, { friction: .2 }); },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      for (const s of [-1, 1]) { ctx.setLineDash([2, 9]); line(ctx, [[18 * s, 0], [128 * s, 0]], "rgba(43,51,80,.3)", 3); ctx.setLineDash([]); circ(ctx, 140 * s, 0, 7); ctx.lineWidth = 2.5; ctx.strokeStyle = "rgba(43,51,80,.35)"; ctx.stroke(); }
      solid(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 12, 38, 0, 0, TAU); }, "#9fdcff", v.own, "#3c86b8", 5);
      ctx.beginPath(); ctx.ellipse(-3, -12, 3, 15, .1, 0, TAU); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fill();
      for (const y of [-46, 36]) solid(ctx, () => rr(ctx, -12, y, 24, 10, 5), v.own ? C.red : "#cf7d80", v.own, undefined, 5); if (!v.own) screw(ctx, 0, 41, 3);
    });
  }
};
