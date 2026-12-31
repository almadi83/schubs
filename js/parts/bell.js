import { box } from "../sim/shapes.js";
import { C, at, solid, line, circ, since } from "../render/draw.js";
// big: große Glocke im Finale
export default {
  type: "bell", name: "Glocke", material: "metal",
  foot: s => { const k = s.big ? 1.7 : 1; return [box(-28 * k, -34 * k, 56 * k, 62 * k)]; },
  create(sim, i) { const k = i.spec.big ? 1.7 : 1, b = sim.body(i); sim.poly(b, [[-10, -28], [10, -28], [28, 20], [-28, 20]].map(([x, y]) => [x * k, y * k]), { restitution: .3 }); },
  hit(sim, i, h) { if (h.speed > 25) { if (i.t == null || sim.time - i.t > .3) sim.emit(i.spec.big ? "bigbell" : "bell", i.x, i.y); if (!i.done) sim.noise(i.x, i.y); i.t = sim.time; i.done = true; } },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, 1.6), sw = k < 1 ? Math.sin(k * 26) * .4 * (1 - k) : 0, z = v.spec.big ? 1.7 : 1;
    at(ctx, v.p[0], 1, () => {
      ctx.scale(z, z); line(ctx, [[-20, -34], [20, -34]], "#6f5c47", 7); line(ctx, [[0, -34], [0, -26]], C.ink, 4);
      ctx.translate(0, -30); ctx.rotate(sw); ctx.translate(0, 30);
      circ(ctx, -sw * 14, 22, 7); ctx.fillStyle = "#a5761a"; ctx.fill();
      const g = ctx.createLinearGradient(-26, 0, 26, 0); g.addColorStop(0, "#ffb52e"); g.addColorStop(.4, "#ffe587"); g.addColorStop(1, "#f09a1a");
      solid(ctx, () => { ctx.beginPath(); ctx.moveTo(-28, 20); ctx.quadraticCurveTo(-18, 12, -17, -8); ctx.quadraticCurveTo(-15, -28, 0, -28); ctx.quadraticCurveTo(15, -28, 17, -8); ctx.quadraticCurveTo(18, 12, 28, 20); ctx.closePath(); }, g, v.own, "#a5761a");
      if (k < 1) for (const s of [-1, 1]) { ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(0, 0, 38 + k * 16, s > 0 ? -.4 : Math.PI - .4, s > 0 ? .4 : Math.PI + .4); ctx.lineWidth = 3; ctx.strokeStyle = C.orange; ctx.stroke(); ctx.globalAlpha = 1; }
    });
  }
};
