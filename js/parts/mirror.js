import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, screw } from "../render/draw.js";
// Lenkt den Strahl der Sonnenlampe um, auf beiden Seiten
export default {
  type: "mirror", name: "Spiegel", material: "metal", rotate: true, static: true, angle: 45,
  foot: () => [box(-46, -8, 92, 16)],
  create(sim, i) { sim.rect(sim.body(i), 92, 14, { friction: .2 }); },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -46, -8, 92, 16, 7), v.own ? C.purple : "#a79fd0", v.own);
      rr(ctx, -40, -5, 80, 10, 4); const g = ctx.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, "#bfe9ff"); g.addColorStop(.35, "#fff"); g.addColorStop(.5, "#a9dcf8"); g.addColorStop(1, "#e6f8ff"); ctx.fillStyle = g; ctx.fill();
      for (const x of [-18, 8]) line(ctx, [[x, 4], [x + 8, -4]], "rgba(255,255,255,.95)", 3); if (!v.own) { screw(ctx, -42, 0, 3); screw(ctx, 42, 0, 3); }
    });
  }
};
