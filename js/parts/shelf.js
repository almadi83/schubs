import { box } from "../sim/shapes.js";
import { at, rr, solid, line } from "../render/draw.js";
// Wand, Regalbrett, Podest: x/y = Mitte der Oberkante
const w = s => s.w || 200, h = s => s.h || 16;
export default {
  type: "shelf", name: "Regal", material: "wood", static: true,
  foot: s => [box(-w(s) / 2, 0, w(s), h(s))],
  create(sim, i) { const s = i.spec; sim.rect(sim.body(i), w(s), h(s), { y: h(s) / 2, friction: .5 }); },
  draw(ctx, v) {
    const W = w(v.spec), H = h(v.spec);
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -W / 2, 0, W, H, 5), "#b9a48c", false, "#6f5c47");
      ctx.save(); rr(ctx, -W / 2, 0, W, H, 5); ctx.clip();
      if (W >= H) line(ctx, [[-W / 2, 3], [W / 2, 3]], "rgba(255,255,255,.45)", 4);
      ctx.strokeStyle = "rgba(111,92,71,.28)"; ctx.lineWidth = 2;
      for (let k = 24; k < Math.max(W, H); k += 46) { ctx.beginPath(); if (W >= H) { ctx.moveTo(-W / 2 + k, 7); ctx.lineTo(-W / 2 + k - 7, H); } else { ctx.moveTo(-W / 2, k); ctx.lineTo(W / 2, k - 7); } ctx.stroke(); }
      ctx.restore();
    });
  }
};
