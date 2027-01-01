import { disc } from "../sim/shapes.js";
import { C, at, solid, circ, since, star, screw } from "../render/draw.js";
// Prellpilz: schubst alles kräftig von sich weg, genau von der Mitte nach außen
const R = 32;
export default {
  type: "bumper", name: "Prellpilz", material: "rubber",
  foot: () => [disc(0, 0, R + 2)],
  create(sim, i) { sim.circle(sim.body(i), R, { friction: .2, data: { soft: true } }); },
  hit(sim, i, h) {
    if (!h.body.isDynamic() || h.other?.part.animal || (i.last === h.body && sim.time - i.t < .12)) return; const p = sim.pos(h.body), d = Math.hypot(p.x - i.x, p.y - i.y) || 1;
    const k = h.other?.part.light ? 620 : 540; sim.setVel(h.body, (p.x - i.x) / d * k, (p.y - i.y) / d * k); i.t = sim.time; i.last = h.body; i.done = true; sim.emit("boing", i.x, i.y);
  },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .35), z = 1 + (k < 1 ? Math.sin(k * Math.PI) * .18 : 0);
    at(ctx, v.p[0], 1, () => {
      ctx.scale(z, z); solid(ctx, () => circ(ctx, 0, 0, R), v.own ? C.purple : "#a79fd0", v.own); circ(ctx, 0, 0, 21); ctx.fillStyle = "#fff"; ctx.fill();
      star(ctx, 0, 0, 16, .5); ctx.fillStyle = k < 1 ? C.orange : C.yellow; ctx.fill(); if (!v.own) screw(ctx, 0, 0, 3.5);
    });
  }
};
