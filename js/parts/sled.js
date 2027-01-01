import { box } from "../sim/shapes.js";
import { C, at, solid, rr, circ, line } from "../render/draw.js";
// held: ein Stift hält ihn fest, bis ein Vogel daran zieht
export default {
  type: "sled", name: "Schlitten", material: "wood",
  foot: () => [box(-50, -48, 100, 48)],
  create(sim, i) {
    const b = sim.body(i, { type: "dynamic", spin: .5 });
    sim.rect(b, 100, 32, { y: -30, density: i.spec.density || 1, friction: .5 });
    for (const x of [-34, 34]) sim.circle(b, 13, { x, y: -13, friction: 0, density: .5 });
    if (i.spec.held) b.setGravityScale(0), i.held = true;
  },
  step(sim, i) { if (i.held) { const b = i.bodies[0]; sim.setVel(b, 0, 0); b.setAngularVelocity(0); } },
  trigger(sim, i) { if (i.held) { i.held = false; i.done = true; i.freeAt = sim.time; i.bodies[0].setGravityScale(1); sim.emit("clack", i.x, i.y); } },
  draw(ctx, v) {
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -50, -46, 100, 32, 8), "#e58a4e", v.own, "#7d431b"); line(ctx, [[-38, -36], [38, -36]], "rgba(255,255,255,.5)", 4); line(ctx, [[-38, -26], [38, -26]], "rgba(125,67,27,.35)", 3);
      for (const x of [-34, 34]) { circ(ctx, x, -13, 13); ctx.fillStyle = C.ink; ctx.fill(); circ(ctx, x, -13, 6); ctx.fillStyle = "#dfe5f1"; ctx.fill(); const q = v.p[0].x / 13 + x, c = Math.cos(q) * 10, s = Math.sin(q) * 10; line(ctx, [[x - c, -13 - s], [x + c, -13 + s]], "#8d97ad", 2.5); }
      if (v.s.held) { line(ctx, [[-20, -58], [-20, -10]], C.red, 6); circ(ctx, -20, -60, 7); ctx.fillStyle = C.red; ctx.fill(); }
    });
  }
};
