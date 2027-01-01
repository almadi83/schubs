import { disc } from "../sim/shapes.js";
import { C, circ, at, TAU } from "../render/draw.js";
const R = 22;
export function drawBilliard(ctx, r, a) {
  circ(ctx, 0, 0, r);
  const g = ctx.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r);
  g.addColorStop(0, "#555b70"); g.addColorStop(.45, "#1e2230"); g.addColorStop(1, "#0b0d14");
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip(); ctx.rotate(a);
  ctx.beginPath(); ctx.arc(r * .12, 0, r * .5, 0, TAU); ctx.fillStyle = "#fff"; ctx.fill();
  ctx.beginPath(); ctx.arc(r * .12, 0, r * .2, 0, TAU); ctx.lineWidth = r * .11; ctx.strokeStyle = "#1e2230"; ctx.stroke();
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(-r * .38, -r * .5, r * .26, r * .15, -.6, 0, TAU); ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fill();
}
export default {
  type: "ball", name: "Billardkugel", material: "ball", r: R, rolls: true, wind: 0,
  foot: () => [disc(0, 0, R)],
  create(sim, i) {
    const b = sim.body(i, { type: "dynamic", bullet: true, spin: .35, damping: .02 });
    sim.circle(b, R, { density: 3, friction: .5, restitution: .15 });
    sim.sphere(b, R);
  },
  draw(ctx, v) { const p = v.p[0]; at(ctx, { x: p.x, y: p.y }, 1, () => drawBilliard(ctx, R, p.a)); }
};
