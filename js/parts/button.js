import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, since, screw } from "../render/draw.js";
// opens: id des Teils, das er auslöst. Ohne opens leert er alle Eimerbänder.
export default {
  type: "button", name: "Knopf", material: "metal",
  foot: () => [box(-40, -24, 80, 24)],
  create(sim, i) { const b = sim.body(i); sim.rect(b, 80, 12, { y: -6, friction: .5 }); sim.rect(b, 56, 12, { y: -18, friction: .5, data: { soft: true } }); },
  hit(sim, i, h) { if (h.speed > 25) this.trigger(sim, i); },
  trigger(sim, i) {
    if (i.done) return; i.done = true; i.t = sim.time; sim.emit("clack", i.x, i.y);
    if (i.spec.opens) sim.trigger(i.spec.opens); else for (const o of sim.insts) if (o.type === "bucketbelt") o.part.trigger(sim, o);
  },
  draw(ctx, v) {
    const on = v.s.done, k = since(v.t, v.s.t, .5);
    if (v.spec.opens) { const q = v.anchor({ id: v.spec.opens }); if (q) { ctx.save(); ctx.globalAlpha = .75; ctx.setLineDash([3, 11]); const a = { x: v.x, y: v.y - 6 }, m = { x: a.x, y: q.y }; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(m.x, m.y, q.x, q.y); ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.strokeStyle = on ? C.green : C.red; ctx.stroke(); ctx.restore(); } }
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -28, on ? -17 : -25, 56, 18, 8), on ? C.green : C.red, v.own, undefined, 5);
      solid(ctx, () => rr(ctx, -40, -12, 80, 12, 5), v.own ? "#3a4468" : "#7b859f", v.own); line(ctx, [[-14, on ? -12 : -20], [14, on ? -12 : -20]], "rgba(255,255,255,.6)", 3);
      if (!v.own) { screw(ctx, -33, -6, 3); screw(ctx, 33, -6, 3); }
      if (k < 1) { ctx.globalAlpha = 1 - k; for (const a of [-1, 0, 1]) line(ctx, [[a * 26, -34 - k * 8], [a * 36, -46 - k * 14]], C.yellow, 4); ctx.globalAlpha = 1; }
    });
  }
};
