import { C, star, at, since } from "../render/draw.js";
// Versteckter Bonus: wird eingesammelt, wenn ein bewegtes Teil ihn streift
export default {
  type: "star", name: "Glitzerstern",
  step(sim, i) {
    if (i.done) return;
    for (const [o, b] of sim.dynamics()) {
      const p = sim.pos(b), r = o.part.r || 24; if (o.part.animal && !o.done) continue;
      if (Math.hypot(p.x - i.x, p.y - i.y) < r + 16) { i.done = true; i.t = sim.time; sim.emit("star", i.x, i.y); return; }
    }
  },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .5); if (v.s.done && k >= 1) return;
    at(ctx, { x: v.x, y: v.y - k * (v.s.done ? 40 : 0), a: Math.sin(v.t * 2) * .15 }, 1, () => {
      if (v.s.done) ctx.globalAlpha = 1 - k; const r = 17 + Math.sin(v.t * 3) * 1.5;
      star(ctx, 0, 0, r + 8, .6); ctx.fillStyle = "rgba(255,207,51,.3)"; ctx.fill();
      star(ctx, 0, 0, r, .52); ctx.fillStyle = C.yellow; ctx.fill(); ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.strokeStyle = "#fff"; ctx.stroke(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#c98a12"; ctx.stroke(); ctx.globalAlpha = 1;
    });
  }
};
