import { box } from "../sim/shapes.js";
import { C, at, rr, solid, circ, line, screw } from "../render/draw.js";
const W = 130;
// Trägt Leichtes. Schweres (Billard- und Metallkugel, Schlitten) drückt sie auf.
export default {
  type: "trapdoor", name: "Klappe", material: "wood", flip: true,
  foot: () => [box(-W / 2, -8, W, 16)],
  create(sim, i) { const b = sim.body(i, { type: "kinematic", x: i.x - W / 2 * i.dir }); sim.rect(b, W, 14, { x: W / 2 * i.dir, friction: .5 }); i.ang = 0; },
  step(sim, i) {
    const b = i.bodies[0]; let load = false;
    for (let c = b.getContactList(); c; c = c.next) if (c.other.isDynamic() && c.contact.isTouching() && c.other.getMass() > 1) load = true;
    if (load) { if (!i.open) { i.open = true; i.done = true; sim.emit("clack", i.x, i.y); } i.until = sim.time + .8; } else if (i.open && sim.time > i.until) i.open = false;
    const goal = i.open ? 1.35 * i.dir : 0, a = b.getAngle(); b.setAngularVelocity(Math.max(-6, Math.min(6, (goal - a) * 60)));
  },
  draw(ctx, v) {
    at(ctx, v.p[0], v.dir, () => {
      solid(ctx, () => rr(ctx, 0, -7, W, 14, 5), v.own ? C.green : "#9cc4ae", v.own); for (let x = 30; x < W - 10; x += 30) line(ctx, [[x, -3], [x + 10, 3]], "rgba(255,255,255,.7)", 3);
      solid(ctx, () => circ(ctx, 2, 0, 11), v.own ? "#3a4468" : "#7b859f", v.own, undefined, 5); screw(ctx, 2, 0, 4);
    });
  }
};
