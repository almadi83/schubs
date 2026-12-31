import { C, at, poly, solid, screw } from "../render/draw.js";
const L = [[-100, -50], [-86, -50], [-32, 14], [-32, 50], [-44, 50], [-44, 20]];
const Rr = L.map(([x, y]) => [-x, y]);
// konvexe Stücke
const A = [[-100, -50], [-86, -50], [-32, 14], [-44, 20]], B = [[-44, 20], [-32, 14], [-32, 50], [-44, 50]];
const m = p => p.map(([x, y]) => [-x, y]);
const parts = [A, B, m(A), m(B)];
export default {
  type: "funnel", name: "Trichter", material: "metal", static: true,
  foot: () => parts,
  create(sim, i) { const b = sim.body(i); for (const p of parts) sim.poly(b, p, { friction: .1, data: { soft: true } }); },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      ctx.globalAlpha = .18; poly(ctx, [[-90, -50], [90, -50], [32, 16], [32, 50], [-32, 50], [-32, 16]]); ctx.fillStyle = C.purple; ctx.fill(); ctx.globalAlpha = 1;
      for (const s of [L, Rr]) solid(ctx, () => poly(ctx, s), v.own ? C.purple : "#a79fd0", v.own);
      if (!v.own) { screw(ctx, -38, 38, 3.5); screw(ctx, 38, 38, 3.5); }
    });
  }
};
