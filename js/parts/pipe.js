import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, screw } from "../render/draw.js";
export default {
  type: "pipe", name: "Rohr", material: "metal", rotate: true, angle: 30,
  foot: () => [box(-100, -38, 200, 76)],
  create(sim, i) { const b = sim.body(i); for (const y of [-33, 33]) sim.rect(b, 200, 10, { y, friction: .15 }); },
  draw(ctx, v) { at(ctx, v.p[0], 1, () => { rr(ctx, -98, -36, 196, 72, 8); ctx.fillStyle = "rgba(43,80,120,.22)"; ctx.fill(); }); },
  front(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      rr(ctx, -94, -28, 188, 56, 4); ctx.fillStyle = "rgba(130,205,255,.3)"; ctx.fill(); line(ctx, [[-84, -17], [84, -17]], "rgba(255,255,255,.55)", 7);
      for (const y of [-38, 28]) solid(ctx, () => rr(ctx, -100, y, 200, 10, 5), v.own ? C.blue : "#8fa3c4", v.own, undefined, 5);
      for (const x of [-100, 84]) solid(ctx, () => rr(ctx, x, -41, 16, 82, 6), v.own ? C.orange : "#c4a27c", v.own, undefined, 5);
      if (!v.own) { screw(ctx, -92, 0, 3.5); screw(ctx, 92, 0, 3.5); }
    });
  }
};
