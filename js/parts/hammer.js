import { RevoluteJoint, Vec2 } from "../../vendor/planck.js";
import { box } from "../sim/shapes.js";
import { C, at, rr, solid, circ, screw } from "../render/draw.js";
const L = 120;
// Hängt gespannt zur Seite. Berührt ihn etwas, schwingt er herunter und haut zur anderen Seite.
export default {
  type: "hammer", name: "Hammer", material: "wood", flip: true,
  foot: () => [box(-L - 20, -30, 40, 60), box(-L, -8, L + 14, 16)],
  create(sim, i) {
    const hub = sim.body(i), b = sim.body(i, { type: "dynamic", a: Math.PI / 2 * i.dir, spin: .25 });
    sim.rect(b, 10, L, { y: L / 2, density: .2 }); sim.rect(b, 58, 38, { y: L, density: 2.4, friction: .3 });
    sim.world.createJoint(new RevoluteJoint({ bodyA: hub, bodyB: b, localAnchorA: new Vec2(0, 0), localAnchorB: new Vec2(0, 0), referenceAngle: 0 })); i.held = true; b.setGravityScale(0);
  },
  hit(sim, i, h) { if (i.held && h.speed > 30) this.trigger(sim, i); else if (!i.held && h.speed > 120) sim.emit("clack", h.x, h.y); },
  trigger(sim, i) { if (!i.held) return; i.held = false; i.done = true; i.bodies[1].setGravityScale(1); sim.emit("clack", i.x, i.y); },
  step(sim, i) { if (i.held) { const b = i.bodies[1]; sim.setVel(b, 0, 0); b.setAngularVelocity(0); } },
  draw(ctx, v) {
    at(ctx, v.p[1], 1, () => {
      solid(ctx, () => rr(ctx, -6, -4, 12, L, 5), v.own ? "#f0a950" : "#cba57c", v.own, "#8a5a28");
      solid(ctx, () => rr(ctx, -30, L - 20, 60, 40, 9), v.own ? C.red : "#cf7d80", v.own); rr(ctx, -30, L - 7, 60, 7, 2); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fill();
    });
    at(ctx, v.p[0], 1, () => { solid(ctx, () => circ(ctx, 0, 0, 14), v.own ? C.blue : "#8fa3c4", v.own, undefined, 5); screw(ctx, 0, 0, 5); });
  }
};
