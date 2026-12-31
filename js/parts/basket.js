import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, fill } from "../render/draw.js";
const WW = 124, HH = 84;
export default {
  type: "basket", stand: true, name: "Korb", material: "soft",
  foot: () => [box(-WW / 2, -HH, WW, HH)],
  create(sim, i) {
    const b = sim.body(i), d = { friction: .9, data: { soft: true } };
    sim.rect(b, WW, 10, { ...d, y: -5 });
    sim.rect(b, 10, HH, { ...d, x: -WW / 2 + 5, y: -HH / 2 });
    sim.rect(b, 10, HH, { ...d, x: WW / 2 - 5, y: -HH / 2 });
  },
  // Gebremster Inhalt, damit nichts wieder heraushüpft
  step(sim, i) {
    for (const [o, b] of sim.dynamics()) if (this.contains(sim, i, sim.pos(b))) { const v = sim.vel(b); sim.setVel(b, v.x * .9, v.y < 0 ? v.y * .8 : v.y); }
  },
  contains(sim, i, p) { return Math.abs(p.x - i.x) < WW / 2 - 8 && p.y < i.y && p.y > i.y - HH + 6; },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => { fill(ctx, () => rr(ctx, -WW / 2 + 3, -HH + 4, WW - 6, HH - 6, 12), "#9c6a38"); });
  },
  front(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      const y = -HH + 26;
      solid(ctx, () => rr(ctx, -WW / 2, y, WW, HH - 26, 14), "#e9b872", v.own, "#8a5a28");
      ctx.save(); rr(ctx, -WW / 2, y, WW, HH - 26, 14); ctx.clip();
      for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) line(ctx, [[-WW / 2 + k * 16 + (r % 2) * 8, y + 8 + r * 15], [-WW / 2 + k * 16 + 9 + (r % 2) * 8, y + 8 + r * 15]], "#c98f4a", 6);
      ctx.restore();
      line(ctx, [[-WW / 2 + 5, y], [-WW / 2 + 5, -HH + 5]], "#c98f4a", 10); line(ctx, [[WW / 2 - 5, y], [WW / 2 - 5, -HH + 5]], "#c98f4a", 10);
      line(ctx, [[-WW / 2 + 4, y + 2], [WW / 2 - 4, y + 2]], C.green, 9);
    });
  }
};
