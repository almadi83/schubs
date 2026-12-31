import { RevoluteJoint, Vec2 } from "../../vendor/planck.js";
import { box } from "../sim/shapes.js";
import { C, at, rr, solid, poly, circ, line, screw } from "../render/draw.js";
const LW = 240, PH = 46, MAX = .37;
export default {
  type: "seesaw", stand: true, name: "Wippe", material: "wood", flip: true,
  foot: () => [box(-118, -PH - 6, 236, 12), box(-20, -PH, 40, PH), box(-118, -30, 40, 28)],
  create(sim, i) {
    const base = sim.body(i);
    sim.poly(base, [[-5, -PH + 8], [5, -PH + 8], [20, 0], [-20, 0]]);
    const b = sim.body(i, { type: "dynamic", y: i.y - PH, a: -MAX * i.dir, spin: .6 });
    sim.rect(b, LW, 12, { density: .8, friction: .7 });
    // niedrige Fänge an den Enden
    sim.rect(b, 8, 16, { x: -LW / 2 + 4, y: -12, density: .2 }); sim.rect(b, 8, 16, { x: LW / 2 - 4, y: -12, density: .2 });
    sim.world.createJoint(new RevoluteJoint({ enableLimit: true, lowerAngle: -MAX, upperAngle: MAX, bodyA: base, bodyB: b,
      localAnchorA: new Vec2(0, -PH / 50), localAnchorB: new Vec2(0, 0), referenceAngle: 0 }));
  },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => { solid(ctx, () => poly(ctx, [[-7, -PH], [7, -PH], [24, 0], [-24, 0]]), v.own ? C.orange : "#c4a27c", v.own); if (!v.own) screw(ctx, 0, -10, 3.5); });
    at(ctx, v.p[1], 1, () => {
      solid(ctx, () => { ctx.beginPath(); ctx.moveTo(-LW / 2, -20); ctx.lineTo(-LW / 2 + 8, -20); ctx.lineTo(-LW / 2 + 8, -6); ctx.lineTo(LW / 2 - 8, -6); ctx.lineTo(LW / 2 - 8, -20); ctx.lineTo(LW / 2, -20); ctx.lineTo(LW / 2, 6); ctx.lineTo(-LW / 2, 6); ctx.closePath(); }, v.own ? C.yellow : "#dcc59f", v.own, "#8a5a28");
      circ(ctx, 0, 0, 7); ctx.fillStyle = C.ink; ctx.fill(); circ(ctx, 0, 0, 3); ctx.fillStyle = "#fff"; ctx.fill();
    });
  }
};
