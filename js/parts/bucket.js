import { box } from "../sim/shapes.js";
import { C, at, solid, poly, line } from "../render/draw.js";
export default {
  type: "bucket", name: "Eimer", material: "metal",
  foot: () => [box(-42, -34, 84, 64)],
  create(sim, i) {
    const b = sim.body(i, { type: "dynamic", fixedRotation: true, damping: .3 }), o = { friction: .5, density: i.spec.density || .5, data: { soft: true } };
    sim.rect(b, 70, 8, { ...o, y: 26 }); sim.poly(b, [[-42, -34], [-34, -34], [-27, 30], [-35, 30]], o); sim.poly(b, [[42, -34], [34, -34], [27, 30], [35, 30]], o);
  },
  contains(sim, i, p) { const q = i.poses[0]; return Math.abs(p.x - q.x) < 32 && Math.abs(p.y - q.y) < 32; },
  draw(ctx, v) { at(ctx, v.p[0], 1, () => { ctx.beginPath(); ctx.moveTo(-38, -32); ctx.quadraticCurveTo(-30, -76, 0, -78); ctx.quadraticCurveTo(30, -76, 38, -32); ctx.lineWidth = 4; ctx.strokeStyle = C.steelDark; ctx.stroke(); poly(ctx, [[-40, -32], [40, -32], [32, 28], [-32, 28]]); ctx.fillStyle = "#5d7f9c"; ctx.fill(); }); },
  front(ctx, v) { at(ctx, v.p[0], 1, () => { solid(ctx, () => poly(ctx, [[-40, -16], [40, -16], [34, 30], [-34, 30]]), "#5fb4e5", v.own); line(ctx, [[-42, -32], [-39, -16]], "#5fb4e5", 6); line(ctx, [[42, -32], [39, -16]], "#5fb4e5", 6); line(ctx, [[-36, 2], [36, 2]], "#fff", 5, "butt"); }); }
};
