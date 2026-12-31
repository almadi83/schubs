import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, circ, screw } from "../render/draw.js";
const w = s => s.w || 200;
export default {
  type: "conveyor", name: "Förderband", material: "rubber", flip: true,
  foot: s => [box(-w(s) / 2, 0, w(s), 30)],
  create(sim, i) { sim.rect(sim.body(i), w(i.spec), 30, { y: 15, friction: .3 }); i.run = 0; },
  step(sim, i) {
    const on = i.on = sim.isOn(i); if (!on) return;
    const sp = (i.spec.speed || 190) * i.dir; i.run += sp / 60;
    for (const [o, b] of sim.dynamics()) {
      for (let c = b.getContactList(); c; c = c.next) {
        if (c.other !== i.bodies[0] || !c.contact.isTouching()) continue;
        if (sim.pos(b).y > i.y + 4) continue;
        const v = sim.vel(b), d = sp - v.x, m = 900 / 60;
        sim.setVel(b, v.x + Math.max(-m, Math.min(m, d)), v.y); break;
      }
    }
    if (sim.steps % 30 === 0) sim.emit("hum", i.x, i.y);
  },
  draw(ctx, v) {
    const W = w(v.spec), run = v.s.run || 0, on = v.s.on ?? !v.spec.powered;
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -W / 2, 0, W, 30, 15), v.own ? "#3a4468" : "#5b647f", v.own);
      rr(ctx, -W / 2 + 6, 6, W - 12, 18, 9); ctx.fillStyle = "#dfe5f1"; ctx.fill();
      ctx.save(); rr(ctx, -W / 2, 0, W, 30, 15); ctx.clip();
      const o = ((run % 24) + 24) % 24;
      for (let x = -W / 2 - 24 + o; x < W / 2; x += 24) line(ctx, [[x, 0], [x, 5]], "#c9d2e6", 4, "butt");
      const p = -o; for (let x = -W / 2 + p; x < W / 2 + 24; x += 24) line(ctx, [[x, 25], [x, 30]], "#c9d2e6", 4, "butt");
      ctx.restore();
      const d = v.dir; for (let x = -W / 2 + 40; x < W / 2 - 25; x += 34) line(ctx, [[x - 5 * d, 10], [x + 3 * d, 15], [x - 5 * d, 20]], on ? C.orange : "#aab3c8", 4);
      for (const x of [-W / 2 + 15, W / 2 - 15]) { ctx.save(); ctx.translate(x, 15); ctx.rotate(run / 15); circ(ctx, 0, 0, 9); ctx.fillStyle = C.steel; ctx.fill(); line(ctx, [[-6, 0], [6, 0]], C.ink, 2.5); ctx.restore(); }
      if (!v.own) { screw(ctx, -W / 2 + 30, 15, 3); screw(ctx, W / 2 - 30, 15, 3); }
    });
  }
};
