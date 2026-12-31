import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, since, screw } from "../render/draw.js";
export default {
  type: "spring", name: "Feder", material: "metal", rotate: true, angle: 0,
  foot: () => [box(-38, -20, 76, 40)],
  create(sim, i) { sim.rect(sim.body(i), 76, 40, { friction: .4, data: { soft: true } }); },
  step(sim, i) {
    if (i.t != null && sim.time - i.t < .2) return;
    const nx = Math.sin(i.a), ny = -Math.cos(i.a);
    for (let c = i.bodies[0].getContactList(); c; c = c.next) {
      const b = c.other; if (!b.isDynamic() || !c.contact.isTouching()) continue;
      const p = sim.pos(b); if ((p.x - i.x) * nx + (p.y - i.y) * ny < 24) continue;
      const v = sim.vel(b), vn = v.x * nx + v.y * ny, tx = v.x - vn * nx, ty = v.y - vn * ny;
      const k = b.getUserData().inst?.part.light ? 760 : 640;
      sim.setVel(b, tx * .8 + nx * k, ty * .8 + ny * k);
      i.t = sim.time; i.done = true; sim.emit("boing", i.x, i.y); break;
    }
  },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .45), up = k < 1 ? Math.sin((1 - k) * 9) * (1 - k) * 14 : 0;
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -38, 10, 76, 10, 4), v.own ? "#3a4468" : "#7b859f", v.own);
      const z = []; for (let n = 0; n <= 8; n++) z.push([n % 2 ? 20 : -20, 9 - n * (20 + up) / 8]);
      line(ctx, z, C.ink, 9.5); line(ctx, z, C.steel, 6);
      solid(ctx, () => rr(ctx, -38, -20 - up, 76, 11, 5), v.own ? C.green : "#86bfa6", v.own);
      line(ctx, [[-8, -13 - up], [0, -17 - up], [8, -13 - up]], "#fff", 3);
      if (!v.own) { screw(ctx, -30, 15, 3); screw(ctx, 30, 15, 3); }
    });
  }
};
