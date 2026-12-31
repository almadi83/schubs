import { box } from "../sim/shapes.js";
import { C, at, rr, solid, screw, line } from "../render/draw.js";
export default {
  type: "ramp", name: "Rampe", material: "wood", rotate: true, static: true, angle: 15,
  foot: () => [box(-90, -8, 180, 16)],
  create(sim, i) { sim.rect(sim.body(i), 180, 16, { friction: .6 }); },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -90, -8, 180, 16, 8), v.own ? C.blue : "#8fa3c4", v.own);
      line(ctx, [[-80, -3], [80, -3]], "rgba(255,255,255,.45)", 3);
      for (const x of [-40, 0, 40]) line(ctx, [[x - 4, 4], [x + 4, 4]], "rgba(255,255,255,.7)", 2.5);
      if (!v.own) { screw(ctx, -78, 0); screw(ctx, 78, 0); }
    });
  }
};
