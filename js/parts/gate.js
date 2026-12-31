import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line } from "../render/draw.js";
// Ziel für den Schlitten
export default {
  type: "gate", name: "Tor", material: "soft",
  foot: () => [box(-70, -110, 140, 110)],
  contains(sim, i, p) { return Math.abs(p.x - i.x) < 58 && p.y > i.y - 100 && p.y < i.y + 10; },
  draw(ctx, v) { at(ctx, { x: v.x, y: v.y }, 1, () => { rr(ctx, -62, -102, 124, 102, 6); ctx.fillStyle = "#4b5676"; ctx.fill(); for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? "#fff" : C.green; ctx.fillRect(-60 + k * 20, -8, 20, 8); } }); },
  front(ctx, v) { at(ctx, { x: v.x, y: v.y }, 1, () => { for (const x of [-70, 58]) solid(ctx, () => rr(ctx, x, -110, 12, 110, 4), C.green, false); solid(ctx, () => rr(ctx, -72, -118, 144, 26, 8), C.green, false); line(ctx, [[-14, -108], [0, -99], [14, -108]], "#fff", 5); }); }
};
