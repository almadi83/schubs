import { disc, box } from "../sim/shapes.js";
import { C, at, solid, circ, line, eye, poly, zzz, TAU } from "../render/draw.js";
export default {
  type: "hamster", stand: true, name: "Hamster im Laufrad", material: "metal", animal: true, flip: true,
  foot: () => [disc(0, -58, 52), box(-34, -14, 68, 14)],
  create(sim, i) { sim.circle(sim.body(i), 52, { y: -58, friction: .3, restitution: .2 }); i.spin = 0; },
  hit(sim, i, h) { if (h.speed > 45) this.trigger(sim, i); },
  trigger(sim, i) { if (!i.done) { i.done = true; i.t = sim.time; sim.emit("squeak", i.x, i.y - 58); } },
  step(sim, i) { if (i.done) { i.spin += .11; if (sim.steps % 12 === 0) sim.emit("patter", i.x, i.y); } },
  draw(ctx, v) {
    const on = v.s.done, sp = v.s.spin || 0;
    at(ctx, v.p[0], v.dir, () => {
      line(ctx, [[-32, -3], [0, -58], [32, -3]], C.ink, 8); line(ctx, [[-36, -3], [36, -3]], C.ink, 7);
      circ(ctx, 6 * v.dir, -65, 50); ctx.lineWidth = 11; ctx.strokeStyle = "#5a41b8"; ctx.stroke(); circ(ctx, 0, -58, 49); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fill();
      ctx.save(); ctx.translate(0, -58); ctx.rotate(-sp); for (let k = 0; k < 8; k++) { ctx.rotate(TAU / 8); line(ctx, [[34, 0], [47, 0]], "#b9c4da", 4); } ctx.restore();
      const by = on ? Math.abs(Math.sin(sp * 4)) * 3 : 0;
      ctx.save(); ctx.translate(0, -34 - by);
      for (const k of [-1, 1]) { const f = on ? Math.sin(sp * 8 + k) * 7 : 0; line(ctx, [[k * 10, 8], [k * 10 + f, 16 + by]], "#e79a6d", 6); }
      solid(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -2, 26, 18, 0, 0, TAU); }, "#f4a86a", false, "#a45f2a");
      ctx.beginPath(); ctx.ellipse(6, 6, 16, 9, 0, 0, TAU); ctx.fillStyle = "#fff0dc"; ctx.fill();
      circ(ctx, 6, -18, 6); ctx.fillStyle = "#e08a4b"; ctx.fill(); eye(ctx, 14, -7, 5, v.t, !on); circ(ctx, 25, -2, 3); ctx.fillStyle = "#ff7f8c"; ctx.fill(); ctx.restore();
      circ(ctx, 0, -58, 49); ctx.lineWidth = 9; ctx.strokeStyle = C.purple; ctx.stroke(); circ(ctx, 0, -58, 52); ctx.lineWidth = 2; ctx.strokeStyle = C.ink; ctx.stroke();
      if (!on) { if (v.dir < 0) ctx.scale(-1, 1); zzz(ctx, 10, -62, v.t); }
    });
  }
};
