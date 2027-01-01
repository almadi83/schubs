import { disc } from "../sim/shapes.js";
import { circ, at, line } from "../render/draw.js";
const R = 20;
export default {
  type: "metalball", name: "Metallkugel", material: "metal", r: R, rolls: true, wind: 0, metal: true,
  foot: () => [disc(0, 0, R)],
  create(sim, i) {
    const b = sim.body(i, { type: "dynamic", bullet: true, spin: .3, damping: .02 });
    sim.circle(b, R, { density: 5, friction: .5, restitution: .1 });
    sim.sphere(b, R);
  },
  draw(ctx, v) {
    const p = v.p[0];
    at(ctx, { x: p.x, y: p.y }, 1, () => {
      circ(ctx, 0, 0, R);
      const g = ctx.createRadialGradient(-7, -9, 2, 0, 0, R);
      g.addColorStop(0, "#fff"); g.addColorStop(.35, "#c6d0e2"); g.addColorStop(1, "#5d6982");
      ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#465069"; ctx.stroke();
      ctx.rotate(p.a); line(ctx, [[-10, 0], [10, 0]], "rgba(43,51,80,.55)", 3); line(ctx, [[0, -10], [0, 10]], "rgba(43,51,80,.55)", 3);
    });
  }
};
