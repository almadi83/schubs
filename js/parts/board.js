import { box } from "../sim/shapes.js";
import { C, at, rr, solid, screw, line } from "../render/draw.js";
export default {
  type: "board", name: "Brett", material: "wood", static: true,
  foot: () => [box(-100, -8, 200, 16)],
  create(sim, i) { sim.rect(sim.body(i), 200, 16, { friction: .5 }); },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -100, -8, 200, 16, 4), v.own ? "#f0a950" : C.wood, v.own, "#8a5a28");
      line(ctx, [[-80, -2], [-20, -2]], "rgba(138,90,40,.35)", 2); line(ctx, [[0, 3], [70, 3]], "rgba(138,90,40,.35)", 2);
      if (!v.own) { screw(ctx, -88, 0); screw(ctx, 88, 0); }
    });
  }
};
