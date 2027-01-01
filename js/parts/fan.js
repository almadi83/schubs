import { box } from "../sim/shapes.js";
import { C, at, rr, solid, circ, line, TAU } from "../render/draw.js";
const REACH = 340, HALF = 60;
export default {
  type: "fan", name: "Ventilator", material: "metal", rotate: true, flip: true, angle: 0,
  foot: () => [box(-26, -38, 52, 76)],
  create(sim, i) { sim.rect(sim.body(i), 52, 76); i.spin = 0; },
  step(sim, i) {
    i.on = sim.isOn(i); if (!i.on) return;
    i.spin += .5; const ux = Math.cos(i.a) * i.dir, uy = Math.sin(i.a) * i.dir;
    const inside = p => { const dx = p.x - i.x, dy = p.y - i.y, l = dx * ux + dy * uy, q = Math.abs(-dx * uy + dy * ux); return l > 0 && l < REACH && q < HALF ? 1 - l / REACH * .6 : 0; };
    for (const [o, b] of sim.dynamics()) if (o.part.wind) { const q = sim.pos(b), k = inside(q); if (k && !sim.blocked(i, q, [i, o])) sim.accel(b, ux * 1500 * k * o.part.wind, uy * 1500 * k * o.part.wind); }
    for (const o of sim.insts) if (o.part.blow && inside(o.part.flame(sim, o)) && !sim.blocked(i, o.part.flame(sim, o), [i, o])) o.part.blow(sim, o);
    if (sim.steps % 30 === 0) sim.emit("wind", i.x, i.y);
  },
  draw(ctx, v) {
    const on = v.s.on ?? !v.spec.powered;
    at(ctx, v.p[0], v.dir, () => {
      if (on) for (let k = 0; k < 4; k++) { const q = (v.t * .9 + k * .27) % 1, y = -36 + k * 24; ctx.globalAlpha = Math.sin(q * Math.PI) * .55; line(ctx, [[40 + q * 190, y], [80 + q * 210, y + Math.sin(q * 6 + k) * 5]], "#7fb8e8", 4); }
      ctx.globalAlpha = 1;
      solid(ctx, () => rr(ctx, -27, -20, 34, 40, 12), v.own ? C.blue : "#8fa3c4", v.own);
      solid(ctx, () => rr(ctx, 0, -38, 27, 76, 13), "#f4f7fc", v.own);
      ctx.save(); ctx.translate(14, 0); const s = Math.sin((v.s.spin || 0) * 1.7);
      line(ctx, [[0, -30 * (.5 + .5 * Math.abs(s))], [0, 30 * (.5 + .5 * Math.abs(s))]], v.own ? C.blue : "#8fa3c4", 13); circ(ctx, 0, 0, 9); ctx.fillStyle = C.orange; ctx.fill(); ctx.restore();
    });
  }
};
