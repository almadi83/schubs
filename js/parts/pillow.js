import { box } from "../sim/shapes.js";
import { C, at, solid, line, since } from "../render/draw.js";
// Fängt alles weich auf: kein Hüpfen, kaum Schwung zur Seite
export default {
  type: "pillow", stand: true, name: "Kissen", material: "soft",
  foot: () => [box(-64, -40, 128, 40)],
  create(sim, i) { sim.rect(sim.body(i), 120, 38, { y: -19, friction: .9, data: { soft: true } }); },
  hit(sim, i, h) { if (!h.body.isDynamic()) return; const v = sim.vel(h.body); sim.setVel(h.body, v.x * .25, Math.max(0, v.y * .2)); if (h.speed > 60) { i.t = sim.time; i.done = true; sim.emit("thud", h.x, h.y); } },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .5), d = k < 1 ? (1 - k) * 9 : 0;
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => { ctx.beginPath(); ctx.moveTo(-64, -38); ctx.quadraticCurveTo(0, -46 + d * 2, 64, -38); ctx.quadraticCurveTo(54, -20, 64, -1); ctx.quadraticCurveTo(0, 3, -64, -1); ctx.quadraticCurveTo(-54, -20, -64, -38); ctx.closePath(); }, v.own ? "#ff8fb8" : "#d9a8bd", v.own, "#a33f68");
      for (const x of [-30, 0, 30]) line(ctx, [[x - 6, -26 + d / 2], [x, -18 + d / 2], [x + 6, -26 + d / 2]], "rgba(255,255,255,.85)", 3.5);
    });
  }
};
