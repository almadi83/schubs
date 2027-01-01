import { box } from "../sim/shapes.js";
import { C, at, rr, solid, circ, line, since, screw } from "../render/draw.js";
// Schluckt eine Kugel und schießt sie nach kurzer Zeit in Rohrrichtung wieder heraus
export default {
  type: "cannon", name: "Kanone", material: "metal", rotate: true, angle: -45,
  foot: () => [box(-38, -32, 94, 64)],
  create(sim, i) { const b = sim.body(i); sim.circle(b, 32, { x: -6 }); sim.rect(b, 50, 46, { x: 30 }); },
  hit(sim, i, h) {
    const o = h.other; if (!o || i.load || !o.part.rolls || o.part.r > 24 || (i.last === o && sim.time - i.t < .7)) return;
    i.load = o; i.at = sim.time; o.hidden = true; h.body.setActive(false); sim.emit("clack", i.x, i.y);
  },
  step(sim, i) {
    if (!i.load || sim.time - i.at < .6) return; const o = i.load, b = o.bodies[0], ux = Math.cos(i.a), uy = Math.sin(i.a), k = o.part.light ? 780 : 700;
    const m = sim.toWorld(i, 58 + o.part.r, 0); b.setPosition(b.getPosition().clone().set(m.x / 50, m.y / 50)); b.setActive(true); sim.setVel(b, ux * k, uy * k); b.setAngularVelocity(0);
    const p = o.poses[0]; p.x = m.x; p.y = m.y; o.hidden = false; i.load = null; i.last = o; i.t = sim.time; i.done = true; sim.emit("cannon", m.x, m.y);
  },
  busy: (sim, i) => !!i.load,
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .5), back = k < 1 ? (1 - k) * 10 : 0, puff = v.s.load ? 1 + Math.sin(v.t * 30) * .03 : 1;
    at(ctx, v.p[0], 1, () => {
      if (k < 1) for (const [x, y, r] of [[76, -10, 12], [88, 8, 16], [100, -4, 11]]) { ctx.globalAlpha = (1 - k) * .7; circ(ctx, x + k * 30, y, r + k * 12); ctx.fillStyle = "#fff"; ctx.fill(); ctx.globalAlpha = 1; }
      ctx.translate(-back, 0); ctx.scale(1, puff);
      solid(ctx, () => { ctx.beginPath(); ctx.arc(-6, 0, 31, Math.PI * .5, Math.PI * 1.5); ctx.lineTo(50, -25); ctx.lineTo(50, 25); ctx.closePath(); }, v.own ? "#3f4a78" : "#8089a6", v.own);
      solid(ctx, () => rr(ctx, 42, -30, 15, 60, 6), v.own ? C.yellow : "#d8c38a", v.own, undefined, 5);
      line(ctx, [[6, -25], [6, 25]], v.own ? C.yellow : "#d8c38a", 7, "butt");
      circ(ctx, -12, 0, 13); ctx.fillStyle = v.own ? C.red : "#cf7d80"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#fff"; ctx.stroke(); if (!v.own) screw(ctx, -12, 0);
    });
  }
};
