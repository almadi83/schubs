import { disc } from "../sim/shapes.js";
import { C, circ, at, line, solid, shade } from "../render/draw.js";
const R = 20;
export default {
  type: "rubber", name: "Gummiball", material: "rubber", r: R, rolls: true, wind: .8, light: true,
  foot: () => [disc(0, 0, R)],
  create(sim, i) {
    const b = sim.body(i, { type: "dynamic", bullet: true, spin: .4, damping: .05 });
    sim.circle(b, R, { density: .6, friction: .6, restitution: .68 });
    sim.sphere(b, R);
  },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => circ(ctx, 0, 0, R), C.red, v.own, "#a8293a", 0);
      ctx.save(); circ(ctx, 0, 0, R - 1); ctx.clip();
      line(ctx, [[-R, 0], [R, 0]], "#fff", 7); circ(ctx, 0, 0, 6); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore();
    });
    shade(ctx, v.p[0].x, v.p[0].y, R); ctx.beginPath(); ctx.ellipse(v.p[0].x - 7, v.p[0].y - 10, 6, 3.5, -.6, 0, 7); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill();
  }
};
