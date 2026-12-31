import { box } from "../sim/shapes.js";
import { C, at, solid, poly, rr, screw } from "../render/draw.js";
export default {
  type: "needle", name: "Nadel", material: "metal", rotate: true, static: true, angle: 0,
  foot: () => [box(-14, 8, 28, 16), box(-5, -30, 10, 40)],
  create(sim, i) { const b = sim.body(i); sim.poly(b, [[-7, 10], [7, 10], [0, -32]]); sim.rect(b, 32, 14, { y: 17 }); },
  hit(sim, i, h) { if (h.other?.type === "balloon") h.other.part.pop(sim, h.other); },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => poly(ctx, [[-6, 12], [6, 12], [0, -32]]), "#cfd8e8", v.own);
      solid(ctx, () => rr(ctx, -16, 10, 32, 14, 6), v.own ? C.red : "#c98a8d", v.own); if (!v.own) screw(ctx, 0, 17, 3);
    });
  }
};
