import { box } from "../sim/shapes.js";
import { C, at, solid, rr, line, circ } from "../render/draw.js";
const COL = [C.red, C.blue, C.yellow, C.green, C.purple], DW = 14, DH = 70;
export default {
  type: "domino", stand: true, name: "Dominostein", material: "domino",
  foot: s => Array.from({ length: s.count || 1 }, (_, k) => box(k * (s.gap || 40) - DW / 2, -DH, DW, DH)),
  create(sim, i) {
    for (let k = 0; k < (i.spec.count || 1); k++) {
      const b = sim.body(i, { type: "dynamic", x: i.x + k * (i.spec.gap || 40) * i.dir, spin: .1 });
      sim.rect(b, DW, DH, { y: -DH / 2, density: 1, friction: .35 });
    }
  },
  hit(sim, i, h) { if (h.speed > 40) { sim.emit("domino", h.x, h.y); i.done = true; } },
  draw(ctx, v) {
    v.p.forEach((p, k) => at(ctx, p, 1, () => {
      solid(ctx, () => rr(ctx, -DW / 2, -DH, DW, DH, 4), COL[(k + Math.round(v.x / 20)) % 5], v.own, C.ink);
      line(ctx, [[-4, -DH / 2], [4, -DH / 2]], "#fff", 2.5); for (const y of [-54, -18]) { circ(ctx, 0, y, 3); ctx.fillStyle = "#fff"; ctx.fill(); }
    }));
  }
};
