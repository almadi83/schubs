import { disc } from "../sim/shapes.js";
import { C, at, circ, solid, line, TAU } from "../render/draw.js";
const R = 36;
export default {
  type: "tire", name: "Reifen", material: "rubber", r: R, rolls: true, wind: 0,
  foot: () => [disc(0, 0, R)],
  create(sim, i) { const b = sim.body(i, { type: "dynamic", spin: .25, damping: .02 }); sim.circle(b, R, { density: .55, friction: .8, restitution: .5 }); },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => circ(ctx, 0, 0, R), "#3b4056", v.own, "#1c2030", 8);
      for (let k = 0; k < 12; k++) { ctx.save(); ctx.rotate(k * TAU / 12); line(ctx, [[R - 7, 0], [R - 1, 0]], "#6a7190", 5, "butt"); ctx.restore(); }
      solid(ctx, () => circ(ctx, 0, 0, 20), v.own ? C.orange : "#dfe5f1", false, undefined, 0); for (let k = 0; k < 5; k++) { const a = k * TAU / 5; circ(ctx, Math.cos(a) * 12, Math.sin(a) * 12, 3); ctx.fillStyle = "#3b4056"; ctx.fill(); } circ(ctx, 0, 0, 5); ctx.fill();
    });
  }
};
