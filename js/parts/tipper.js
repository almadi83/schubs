import { box } from "../sim/shapes.js";
import { C, at, rr, solid, poly, line, screw } from "../render/draw.js";
// Kippt den Eimer eines Eimerbands aus, sobald er darüberfährt
export default {
  type: "tipper", name: "Kipper", material: "metal",
  foot: () => [box(-14, -20, 28, 40)],
  create(sim, i) { sim.rect(sim.body(i), 24, 36, { y: 2, friction: .3 }); },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -14, 0, 28, 20, 5), v.own ? "#3a4468" : "#7b859f", v.own); solid(ctx, () => poly(ctx, [[-12, 0], [0, -20], [12, 0]]), v.own ? C.red : "#cf7d80", v.own, undefined, 5);
      line(ctx, [[-5, 12], [5, 12]], "#fff", 3); if (!v.own) screw(ctx, 0, 10, 3);
    });
  }
};
