import { box } from "../sim/shapes.js";
import { C, at, solid, eye, circ, poly, line, since, zzz, TAU } from "../render/draw.js";
const EAR = 640; // so weit hört der Vogel
// pulls: id eines Teils, das er beim Auffliegen auslöst
export default {
  type: "bird", stand: true, name: "Vogel", material: "soft", animal: true, flip: true,
  foot: () => [box(-24, -44, 48, 44)],
  create(sim, i) { sim.poly(sim.body(i), [[-20, 0], [20, 0], [22, -26], [8, -42], [-12, -34], [-22, -18]]); },
  hear(sim, i, d) { if (d < EAR) this.trigger(sim, i); },
  hit(sim, i, h) { if (h.speed > 45) this.trigger(sim, i); },
  trigger(sim, i) { if (i.done) return; i.done = true; i.t = sim.time; sim.emit("tweet", i.x, i.y); },
  step(sim, i) { if (i.done && i.spec.pulls && !i.pulled && sim.time - i.t > .5) { i.pulled = true; sim.trigger(i.spec.pulls); } },
  busy: (sim, i) => i.done && sim.time - i.t < 1,
  draw(ctx, v) {
    const on = v.s.done, k = since(v.t, v.s.t, .5), up = on ? 34 * k + Math.sin(v.t * 5) * 4 : 0;
    if (v.spec.pulls) { const q = v.anchor({ id: v.spec.pulls, dx: -20, dy: -60 }); if (q && !v.s.pulled) { const m = { x: (v.x + q.x) / 2, y: Math.max(v.y - up, q.y) + 14 * (1 - k) }; ctx.beginPath(); ctx.moveTo(v.x, v.y - up - 4); ctx.quadraticCurveTo(m.x, m.y, q.x, q.y); ctx.lineWidth = 2.5; ctx.strokeStyle = C.red; ctx.stroke(); } }
    at(ctx, { x: v.x, y: v.y - up }, v.dir, () => {
      if (!on) { line(ctx, [[-5, -4], [-5, 0]], C.orange, 3); line(ctx, [[6, -4], [6, 0]], C.orange, 3); }
      solid(ctx, () => poly(ctx, [[-16, -18], [-36, -26], [-33, -12]]), "#2a6fd6", v.own);
      solid(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -20, 22, 18, 0, 0, TAU); }, C.blue, v.own, "#1d4fa0");
      ctx.beginPath(); ctx.ellipse(6, -13, 13, 9, 0, 0, TAU); ctx.fillStyle = "#d6e8ff"; ctx.fill();
      fillBeak(ctx); eye(ctx, 9, -26, 5.5, v.t, !on);
      const f = on ? Math.sin(v.t * 26) : -.6; ctx.save(); ctx.translate(-4, -20); ctx.rotate(f * .9); solid(ctx, () => { ctx.beginPath(); ctx.ellipse(-8, 0, 15, 8, 0, 0, TAU); }, "#2a6fd6", false); ctx.restore();
      if (!on) { if (v.dir < 0) ctx.scale(-1, 1); zzz(ctx, 16, -40, v.t); }
    });
  }
};
function fillBeak(ctx) { poly(ctx, [[20, -26], [33, -20], [20, -16]]); ctx.fillStyle = C.orange; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#a85f12"; ctx.stroke(); }
