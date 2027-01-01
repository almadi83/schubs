import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, circ, since } from "../render/draw.js";
// Klappkiste: hält eine Kugel fest, bis ein Knopf (oder ein Vogel) die Klappe öffnet. x/y = Mitte der Klappe
export default {
  type: "dispenser", name: "Klappkiste", material: "wood",
  foot: () => [box(-36, -66, 10, 74), box(26, -66, 10, 74), box(-36, 0, 72, 8)],
  create(sim, i) { const b = sim.body(i), f = sim.body(i); for (const x of [-31, 31]) sim.rect(b, 8, 64, { x, y: -32, friction: .1 }); sim.rect(f, 58, 8, { y: 4, data: { soft: true } }); },
  trigger(sim, i) { if (i.done) return; i.done = true; i.t = sim.time; i.bodies[1].setActive(false); sim.emit("clack", i.x, i.y); for (const [, b] of sim.dynamics()) b.setAwake(true); },
  draw(ctx, v) { at(ctx, v.p[0], 1, () => { rr(ctx, -34, -64, 68, 64, 6); ctx.fillStyle = "rgba(120,86,48,.35)"; ctx.fill(); }); },
  front(ctx, v) {
    const k = since(v.t, v.s.t, .25), a = v.s.done ? k * 1.5 : 0;
    at(ctx, v.p[0], 1, () => {
      for (const x of [-36, 26]) solid(ctx, () => rr(ctx, x, -66, 10, 68, 4), C.wood, false, "#8a5a28", 5);
      for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 30, 4); ctx.rotate(-s * a); line(ctx, [[0, 0], [-s * 29, 0]], "#8a5a28", 10); line(ctx, [[0, -1], [-s * 29, -1]], C.orange, 6); circ(ctx, 0, 0, 5); ctx.fillStyle = "#eef1f7"; ctx.fill(); ctx.restore(); }
    });
  }
};
