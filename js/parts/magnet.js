import { box } from "../sim/shapes.js";
import { C, at, solid, line, screw } from "../render/draw.js";
const R = 260;
export default {
  type: "magnet", name: "Magnet", material: "metal", rotate: true, angle: 0,
  foot: () => [box(-34, -34, 68, 66)],
  create(sim, i) { const b = sim.body(i); sim.rect(b, 66, 26, { y: -20 }); sim.rect(b, 22, 40, { x: -22, y: 12 }); sim.rect(b, 22, 40, { x: 22, y: 12 }); },
  step(sim, i) {
    const q = sim.toWorld(i, 0, 32); i.pull = false;
    for (const [o, b] of sim.dynamics()) {
      if (!o.part.metal) continue; const p = sim.pos(b), dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d > R || d < 4) continue; i.pull = true;
      const a = 1900 * (1 - d / R); sim.accel(b, dx / d * a, dy / d * a);
      const v = sim.vel(b); if (d < 40) sim.setVel(b, v.x * .9, v.y * .9);
    }
  },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      const u = () => { ctx.beginPath(); ctx.moveTo(-33, 32); ctx.lineTo(-33, 0); ctx.arc(0, 0, 33, Math.PI, 0); ctx.lineTo(33, 32); ctx.lineTo(11, 32); ctx.lineTo(11, 0); ctx.arc(0, 0, 11, 0, Math.PI, true); ctx.lineTo(-11, 32); ctx.closePath(); };
      solid(ctx, u, v.own ? C.red : "#cf7d80", v.own);
      for (const x of [-33, 11]) { ctx.fillStyle = "#eef1f7"; ctx.fillRect(x + 1, 18, 20, 13); }
      for (let k = 0; k < 2; k++) { const q = (v.t * .8 + k * .5) % 1; ctx.globalAlpha = (v.s.pull ? .8 : .3) * (1 - q); ctx.beginPath(); ctx.arc(0, 34, 14 + 40 * (1 - q), .25 * Math.PI, .75 * Math.PI); ctx.lineWidth = 3; ctx.strokeStyle = C.purple; ctx.stroke(); ctx.globalAlpha = 1; }
      if (!v.own) screw(ctx, 0, -22, 4);
    });
  }
};
