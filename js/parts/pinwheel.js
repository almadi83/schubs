import { RevoluteJoint, Vec2 } from "../../vendor/planck.js";
import { disc } from "../sim/shapes.js";
import { C, at, rr, solid, circ, screw } from "../render/draw.js";
const L = 72;
export default {
  type: "pinwheel", name: "Drehkreuz", material: "wood",
  foot: () => [disc(0, 0, L + 4)],
  create(sim, i) {
    const hub = sim.body(i), b = sim.body(i, { type: "dynamic", spin: .5 });
    for (const a of [0, Math.PI / 2]) sim.rect(b, L * 2, 12, { a, density: .5, friction: .5 });
    sim.world.createJoint(new RevoluteJoint({ bodyA: hub, bodyB: b, localAnchorA: new Vec2(0, 0), localAnchorB: new Vec2(0, 0), referenceAngle: 0 }));
  },
  draw(ctx, v) {
    at(ctx, v.p[1], 1, () => {
      const c = v.own ? [C.red, C.yellow] : ["#cf8d8f", "#d8c38a"];
      for (let k = 0; k < 2; k++) { ctx.save(); ctx.rotate(k * Math.PI / 2); solid(ctx, () => rr(ctx, -L, -7, L * 2, 14, 6), c[k], v.own, undefined, 7); ctx.restore(); }
      solid(ctx, () => circ(ctx, 0, 0, 15), v.own ? C.blue : "#8fa3c4", false, undefined, 4); screw(ctx, 0, 0, 5);
    });
  }
};
