import { box } from "../sim/shapes.js";
import { C, at, circ, poly, solid, since, screw } from "../render/draw.js";
export default {
  type: "scissors", name: "Schere", material: "metal", flip: true, rotate: true, angle: 0,
  pic: [-52, -30, 68, 30], // gezeichnete Größe, die Klingen ragen über den festen Teil hinaus
  foot: () => [box(-46, -24, 58, 48)],
  create(sim, i) { const b = sim.body(i); sim.rect(b, 40, 48, { x: -26 * i.dir }); sim.rect(b, 18, 16, { x: 3 * i.dir }); },
  hit(sim, i, h) { if (h.speed > 45) this.trigger(sim, i); },
  trigger(sim, i) {
    if (i.t != null) return; i.t = sim.time; i.done = true; sim.emit("snip", i.x, i.y);
    const p = sim.toWorld(i, 38 * i.dir, 0);
    for (const o of sim.insts) { if (o.type === "rope" && o.part.near(sim, o, p, 32)) o.part.cutAt(sim, o, p); if (o.type === "balloon" && o.bodies[0]) { const q = sim.pos(o.bodies[0]); if (Math.hypot(p.x - q.x, p.y - q.y) < 54) o.part.pop(sim, o); } }
  },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .25), open = v.s.t == null ? .38 : .38 * (1 - Math.sin(Math.min(1, k * 1.2) * Math.PI / 2));
    at(ctx, v.p[0], v.dir, () => {
      for (const s of [1, -1]) {
        ctx.save(); ctx.rotate(open * s);
        solid(ctx, () => poly(ctx, [[-14, -8 * s], [28, -12 * s], [68, 0], [-14, 5 * s]]), "#d6deec", v.own);
        ctx.restore(); ctx.save(); ctx.rotate(open * s * .6);
        solid(ctx, () => { ctx.beginPath(); ctx.ellipse(-31, 15 * s, 20, 14, .2 * s, 0, 7); }, v.own ? C.purple : "#a79fd0", v.own);
        ctx.beginPath(); ctx.ellipse(-31, 15 * s, 9, 6, .2 * s, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.restore();
      }
      if (v.own) { circ(ctx, 0, 0, 6); ctx.fillStyle = C.ink; ctx.fill(); } else screw(ctx, 0, 0, 5);
    });
  }
};
