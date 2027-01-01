import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, screw } from "../render/draw.js";
export default {
  type: "turbo", name: "Turbostreifen", material: "metal", rotate: true, flip: true, angle: 0,
  foot: () => [box(-80, -8, 160, 16)],
  create(sim, i) { sim.rect(sim.body(i), 160, 16, { friction: .2, data: { soft: true } }); },
  step(sim, i) {
    const ux = Math.cos(i.a) * i.dir, uy = Math.sin(i.a) * i.dir, nx = Math.sin(i.a), ny = -Math.cos(i.a); let on = false;
    for (let c = i.bodies[0].getContactList(); c; c = c.next) {
      const b = c.other; if (!b.isDynamic() || !c.contact.isTouching()) continue; const p = sim.pos(b); if ((p.x - i.x) * nx + (p.y - i.y) * ny < 8) continue;
      const v = sim.vel(b), s = v.x * ux + v.y * uy, add = Math.min(45, Math.max(0, 640 - s)); sim.setVel(b, v.x + ux * add, v.y + uy * add); on = true;
    }
    if (on && !i.on) { i.done = true; i.t = sim.time; sim.emit("whoosh", i.x, i.y); } i.on = on;
  },
  draw(ctx, v) {
    at(ctx, v.p[0], v.dir, () => {
      solid(ctx, () => rr(ctx, -80, -8, 160, 16, 7), v.own ? C.red : "#cf7d80", v.own);
      for (let k = 0; k < 6; k++) { const x = -66 + k * 24, q = ((v.t * 3 - k) % 6 + 6) % 6; line(ctx, [[x, -5], [x + 7, 0], [x, 5]], q < 1.6 ? C.yellow : "rgba(255,255,255,.75)", 3.5); }
      if (!v.own) { screw(ctx, -74, 0, 3); screw(ctx, 74, 0, 3); }
    });
  }
};
