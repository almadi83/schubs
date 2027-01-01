import { box } from "../sim/shapes.js";
import { C, at, solid, circ, line, since, screw } from "../render/draw.js";
export default {
  type: "horn", name: "Tröte", material: "rubber", flip: true,
  foot: () => [box(-44, -22, 88, 44)],
  create(sim, i) { const b = sim.body(i); sim.circle(b, 20, { x: -24 * i.dir, friction: .3 }); sim.poly(b, [[-10, -9], [-10, 9], [40, 22], [40, -22]].map(([x, y]) => [x * i.dir, y]), { friction: .3 }); },
  hit(sim, i, h) { if (h.speed > 45) this.trigger(sim, i); },
  trigger(sim, i) {
    if (i.t != null && sim.time - i.t < .8) return;
    i.t = sim.time; i.done = true; sim.emit("honk", i.x, i.y); sim.noise(i.x, i.y);
    const zone = p => { const dx = (p.x - i.x) * i.dir; return dx > 0 && dx < 220 && Math.abs(p.y - i.y) < 70; };
    for (const [o, b] of sim.dynamics()) if (o.part.light && zone(sim.pos(b)) && !sim.blocked(i, sim.pos(b), [i, o])) { const v = sim.vel(b); sim.setVel(b, v.x + 420 * i.dir, v.y - 120); }
    for (const o of sim.insts) if (o.part.blow && zone(o.part.flame(sim, o)) && !sim.blocked(i, o.part.flame(sim, o), [i, o])) o.part.blow(sim, o);
  },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .5), q = k < 1 ? Math.sin(k * Math.PI) : 0;
    at(ctx, v.p[0], v.dir, () => {
      if (q) for (const r of [30, 50, 70]) { ctx.globalAlpha = q * .7; ctx.beginPath(); ctx.arc(30, 0, r * (.6 + k * .6), -.5, .5); ctx.strokeStyle = C.orange; ctx.lineWidth = 4; ctx.stroke(); ctx.globalAlpha = 1; }
      solid(ctx, () => { ctx.beginPath(); ctx.moveTo(-10, -11); ctx.quadraticCurveTo(20, -11, 42, -24 - q * 4); ctx.lineTo(42, 24 + q * 4); ctx.quadraticCurveTo(20, 11, -10, 11); ctx.closePath(); }, C.yellow, v.own, "#a5761a");
      ctx.beginPath(); ctx.ellipse(42, 0, 5, 23 + q * 4, 0, 0, 7); ctx.fillStyle = "#b57c1e"; ctx.fill();
      solid(ctx, () => { ctx.beginPath(); ctx.ellipse(-24, 0, 20 - q * 6, 20 + q * 2, 0, 0, 7); }, v.own ? C.red : "#cf7d80", v.own); if (!v.own) screw(ctx, -4, 0, 3);
    });
  }
};
