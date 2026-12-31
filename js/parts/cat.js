import { box } from "../sim/shapes.js";
import { C, at, solid, eye, circ, poly, line, rr, zzz, TAU } from "../render/draw.js";
export default {
  type: "cat", stand: true, name: "Katze", material: "soft", animal: true, flip: true,
  foot: () => [box(-42, -56, 84, 56)],
  create(sim, i) { const b = sim.body(i, { type: "dynamic", fixedRotation: true }); sim.poly(b, [[-40, 0], [40, 0], [42, -40], [30, -54], [-34, -46], [-42, -30]], { density: 3, friction: .2 }); },
  step(sim, i) {
    const b = i.bodies[0], p = sim.pos(b); let goal = null;
    for (const [o, q] of sim.dynamics()) if (o.type === "rubber") {
      const r = sim.pos(q), v = sim.vel(q), dx = r.x - p.x;
      // aufwecken nur in Blickhöhe, danach folgt sie dem Ball
      if (Math.abs(dx) < 620 && (i.done || (Math.abs(r.y - p.y + 20) < 90 && Math.abs(v.x) > 25))) goal = dx;
    }
    if (goal !== null && !i.done) { i.done = true; i.t = sim.time; sim.emit("meow", p.x, p.y); }
    if (!i.done) return;
    const v = sim.vel(b); i.walk = goal !== null && Math.abs(goal) > 66;
    if (goal !== null) i.look = Math.sign(goal);
    if (sim.time - i.t > .4) sim.setVel(b, i.walk ? v.x + Math.max(-18, Math.min(18, i.look * 150 - v.x)) : v.x * .8, v.y);
  },
  draw(ctx, v) {
    const on = v.s.done, w = v.s.walk, dir = v.s.look || v.dir;
    at(ctx, v.p[0], dir, () => {
      const sw = Math.sin(v.t * (on ? 5 : 1.5)) * 8, g = "#f7a540", e = "#9d5c14";
      ctx.beginPath(); ctx.moveTo(-34, -22); ctx.quadraticCurveTo(-58, -30, -50 + sw, -62); ctx.lineCap = "round"; ctx.lineWidth = 11; ctx.strokeStyle = e; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = g; ctx.stroke();
      for (const [x, q] of [[-26, 0], [-14, 2], [14, 1], [26, 3]]) line(ctx, [[x, -14], [x + (w ? Math.sin(v.t * 11 + q * 1.6) * 7 : 0), -4]], x % 4 ? g : "#e48f2a", 9);
      solid(ctx, () => rr(ctx, -40, -38, 74, 30, 15), g, v.own, e);
      for (const x of [-22, -10, 2]) line(ctx, [[x, -36], [x - 2, -27]], "#d67f1c", 4);
      const hy = on ? 0 : 8; ctx.translate(24, -38 + hy);
      for (const s of [-1, 1]) solid(ctx, () => poly(ctx, [[s * 17, -6], [s * 15, -27], [s * 3, -15]]), g, v.own, e);
      solid(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 20, 17, 0, 0, TAU); }, g, v.own, e);
      ctx.beginPath(); ctx.ellipse(3, 7, 11, 7, 0, 0, TAU); ctx.fillStyle = "#fff3df"; ctx.fill();
      eye(ctx, -5, -3, 5, v.t, !on); eye(ctx, 10, -3, 5, v.t, !on); circ(ctx, 4, 4, 2.6); ctx.fillStyle = "#ff7f8c"; ctx.fill();
      for (const s of [-1, 1]) line(ctx, [[3 + s * 9, 6], [3 + s * 20, 4]], "rgba(43,51,80,.45)", 1.5);
      if (!on) { if (dir < 0) ctx.scale(-1, 1); zzz(ctx, 14, -22, v.t); }
    });
  }
};
