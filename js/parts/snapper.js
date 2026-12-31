import { box } from "../sim/shapes.js";
import { C, at, solid, rr, line, circ, since, screw } from "../render/draw.js";
export default {
  type: "snapper", stand: true, name: "Schnappbrett", material: "wood", flip: true,
  foot: () => [box(-60, -20, 120, 20)],
  create(sim, i) { sim.rect(sim.body(i), 120, 18, { y: -9, data: { soft: true } }); },
  step(sim, i) {
    if (i.t != null) return;
    for (let c = i.bodies[0].getContactList(); c; c = c.next) {
      const b = c.other; if (!b.isDynamic() || !c.contact.isTouching()) continue;
      const p = sim.pos(b); if (p.y > i.y - 20 || Math.abs(p.x - i.x) > 66) continue;
      const k = b.getUserData().inst?.part.light ? 1 : .82; sim.setVel(b, 430 * i.dir * k, -700 * k);
      i.t = sim.time; i.done = true; sim.emit("clack", i.x, i.y); break;
    }
  },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .12);
    at(ctx, v.p[0], v.dir, () => {
      solid(ctx, () => rr(ctx, -60, -10, 120, 10, 4), v.own ? "#3a4468" : "#7b859f", v.own);
      ctx.save(); ctx.translate(52, -12); ctx.rotate(v.s.t == null ? 0 : k * 2.2);
      solid(ctx, () => rr(ctx, -108, -5, 110, 11, 5), v.own ? C.orange : "#d3ad85", v.own); line(ctx, [[-98, 0], [-78, 0]], "#fff", 3); line(ctx, [[-68, 0], [-48, 0]], "#fff", 3); ctx.restore();
      ctx.beginPath(); ctx.arc(52, -12, 9, 0, 7); ctx.fillStyle = C.steel; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.stroke(); if (!v.own) screw(ctx, -52, -5, 3);
    });
  }
};
