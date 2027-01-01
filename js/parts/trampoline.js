import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, since, screw } from "../render/draw.js";
// Gibt den Schwung zurück, mit dem etwas ankommt. Anders als die Feder kommt keine Kraft dazu.
export default {
  type: "trampoline", stand: true, name: "Trampolin", material: "soft",
  foot: () => [box(-80, -44, 160, 44)],
  create(sim, i) { const b = sim.body(i); sim.rect(b, 156, 14, { y: -37, friction: .5, data: { soft: true } }); for (const x of [-68, 68]) sim.rect(b, 12, 30, { x, y: -15 }); },
  hit(sim, i, h) {
    if (!h.body.isDynamic() || h.speed < 60) return; const p = sim.pos(h.body); if (p.y > i.y - 42) return;
    const v = sim.vel(h.body); sim.setVel(h.body, v.x, -Math.min(900, h.speed * .9)); i.t = sim.time; i.px = p.x - i.x; i.done = true; sim.emit("tramp", i.x, i.y, h.speed);
  },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .4), dip = k < 1 ? Math.sin((1 - k) * 8) * (1 - k) * 16 : 0;
    at(ctx, v.p[0], 1, () => {
      for (const x of [-68, 68]) solid(ctx, () => rr(ctx, x - 7, -32, 14, 32, 5), v.own ? "#3a4468" : "#7b859f", v.own);
      solid(ctx, () => { ctx.beginPath(); ctx.moveTo(-78, -44); ctx.quadraticCurveTo(0, -44 + dip * 2, 78, -44); ctx.lineTo(78, -30); ctx.quadraticCurveTo(0, -30 + dip * 2, -78, -30); ctx.closePath(); }, v.own ? C.purple : "#a79fd0", v.own);
      for (let x = -60; x <= 60; x += 20) line(ctx, [[x - 4, -37 + dip * (1 - Math.abs(x) / 78)], [x + 4, -37 + dip * (1 - Math.abs(x) / 78)]], "#fff", 3);
      if (!v.own) { screw(ctx, -68, -12, 3); screw(ctx, 68, -12, 3); }
    });
  }
};
