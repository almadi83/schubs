import { disc } from "../sim/shapes.js";
import { C, at, circ, solid, since, star, TAU } from "../render/draw.js";
// Zaubertüren wirken paarweise: Was in die eine rollt, kommt mit demselben Schwung aus der anderen
const R = 34;
export default {
  type: "portal", name: "Zaubertür", material: "soft",
  foot: () => [disc(0, 0, R + 4)],
  create(sim, i) { sim.body(i); },
  twin(sim, i) { const all = sim.insts.filter(o => o.type === "portal"), k = all.indexOf(i); return all[k % 2 ? k - 1 : k + 1]; },
  step(sim, i) {
    const t = this.twin(sim, i); if (!t) return;
    for (const [o, b] of sim.dynamics()) {
      if (!o.part.rolls || o.part.r > 24 || o.carried) continue; const p = sim.pos(b), d = Math.hypot(p.x - i.x, p.y - i.y);
      if (i.hold === o) { if (d > R + o.part.r) i.hold = null; continue; }
      if (d > 20) continue;
      t.hold = o; b.setPosition(b.getPosition().clone().set((t.x + p.x - i.x) / 50, (t.y + p.y - i.y) / 50)); o.poses[0].x = t.x + p.x - i.x; o.poses[0].y = t.y + p.y - i.y; i.t = t.t = sim.time; i.done = t.done = true; sim.emit("whoosh", i.x, i.y); return;
    }
  },
  draw(ctx, v) {
    const k = since(v.t, v.s.t, .5), z = 1 + (k < 1 ? Math.sin(k * Math.PI) * .15 : 0);
    at(ctx, v.p[0], 1, () => {
      ctx.scale(z, z); solid(ctx, () => circ(ctx, 0, 0, R + 4), v.own ? C.purple : "#a79fd0", v.own);
      const g = ctx.createRadialGradient(0, 0, 3, 0, 0, R - 3); g.addColorStop(0, "#fff"); g.addColorStop(.35, "#8ee6ff"); g.addColorStop(1, "#3b2f8f"); circ(ctx, 0, 0, R - 3); ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,255,255,.7)"; for (let n = 0; n < 3; n++) { ctx.beginPath(); ctx.arc(0, 0, 9 + n * 8, v.t * (2 - n * .4) + n * 2, v.t * (2 - n * .4) + n * 2 + TAU * .45); ctx.stroke(); }
      star(ctx, Math.cos(v.t) * 18, Math.sin(v.t) * 18, 5); ctx.fillStyle = C.yellow; ctx.fill();
    });
  }
};
