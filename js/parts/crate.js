import { box } from "../sim/shapes.js";
import { at, solid, rr, line } from "../render/draw.js";
const w = s => s.w || 60, h = s => s.h || 60;
export default {
  type: "crate", stand: true, name: "Kiste", material: "wood",
  foot: s => [box(-w(s) / 2, -h(s), w(s), h(s))],
  create(sim, i) { const s = i.spec; sim.rect(sim.body(i, { type: "dynamic", spin: .3 }), w(s), h(s), { y: -h(s) / 2, density: s.density || .5, friction: .35 }); },
  draw(ctx, v) {
    const W = w(v.spec), H = h(v.spec);
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -W / 2, -H, W, H, 6), "#f0c58a", v.own, "#8a5a28");
      line(ctx, [[-W / 2 + 9, -H + 9], [W / 2 - 9, -9]], "#d59f5b", 7); rr(ctx, -W / 2 + 5, -H + 5, W - 10, H - 10, 3); ctx.lineWidth = 5; ctx.strokeStyle = "#d59f5b"; ctx.stroke();
    });
  }
};
