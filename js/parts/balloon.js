import { disc } from "../sim/shapes.js";
import { C, at, solid, line, circ, shade } from "../render/draw.js";
const R = 26; const COL = [C.red, C.purple, C.orange, C.green];
export default {
  type: "balloon", name: "Luftballon", material: "balloon", r: R, wind: .42, light: true,
  foot: () => [disc(0, 0, R + 2)],
  create(sim, i) { const b = sim.body(i, { type: "dynamic", gravity: -.22, damping: 1.4, fixedRotation: true }); sim.circle(b, R, { density: .12, friction: 0, restitution: .3 }); },
  pop(sim, i) {
    if (i.done) return; const p = sim.pos(i.bodies[0]);
    i.done = true; i.t = sim.time; i.at = p; for (const o of sim.insts) if (o.type === "rope" && !o.gone && (o.spec.a.id === i.id || o.spec.b.id === i.id) && i.id) o.part.cutAt(sim, o, p);
    sim.remove(i); sim.emit("pop", p.x, p.y, 1, { color: COL[i.spec.color || 0] }); sim.noise(p.x, p.y);
  },
  draw(ctx, v) {
    if (v.s.gone) return;
    at(ctx, v.p[0], 1, () => {
      const w = Math.sin(v.t * 2 + v.x) * 4;
      if (!v.spec.tied) line(ctx, [[0, 30], [w, 44], [-w, 58]], "rgba(43,51,80,.5)", 2);
      const c = COL[v.spec.color || 0];
      solid(ctx, () => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-18, 22, -R - 2, 8, -R, -6); ctx.bezierCurveTo(-R, -34, R, -34, R, -6); ctx.bezierCurveTo(R + 2, 8, 18, 22, 0, 30); ctx.closePath(); }, c, v.own, undefined, 0); shade(ctx, 0, -4, R + 1);
      ctx.beginPath(); ctx.ellipse(-10, -14, 5, 9, .5, 0, 7); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fill();
    });
  }
};
