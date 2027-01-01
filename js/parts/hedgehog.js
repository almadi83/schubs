import { box } from "../sim/shapes.js";
import { C, at, circ, solid, eye, poly, zzz, TAU } from "../render/draw.js";
const R = 27;
// Rollt sich bei einem Treffer ein und kugelt in Blickrichtung los. Seine Stacheln lassen Ballons platzen.
export default {
  type: "hedgehog", stand: true, name: "Igel", material: "soft", animal: true, flip: true, r: R,
  foot: () => [box(-28, -54, 56, 54)],
  create(sim, i) { const b = sim.body(i, { type: "dynamic", fixedRotation: true, y: i.y - R }); sim.circle(b, R, { density: 1.3, friction: .8, restitution: .1 }); },
  hit(sim, i, h) { if (h.other?.type === "balloon") h.other.part.pop(sim, h.other); else if (h.speed > 45 && h.body.isDynamic()) this.trigger(sim, i); },
  trigger(sim, i) { if (i.done) return; i.done = true; i.t = sim.time; i.bodies[0].setFixedRotation(false); sim.emit("snuffle", i.x, i.y); },
  step(sim, i) {
    if (!i.done || sim.time - i.t < .25 || sim.time - i.t > 4) return; const b = i.bodies[0], v = sim.vel(b); let ground = false;
    for (let c = b.getContactList(); c; c = c.next) if (c.contact.isTouching() && !c.other.isDynamic()) ground = true;
    if (ground) sim.setVel(b, v.x + Math.max(-14, Math.min(14, 280 * i.dir - v.x)), v.y);
  },
  busy: (sim, i) => i.done && sim.time - i.t < .3,
  draw(ctx, v) {
    const p = v.p[0], spikes = (r, n, a0, a1) => { ctx.beginPath(); for (let k = 0; k <= n * 2; k++) { const a = a0 + (a1 - a0) * k / (n * 2), q = k % 2 ? r + 9 : r - 1; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); };
    if (v.s.done && v.t - v.s.t > .15) return at(ctx, p, 1, () => { solid(ctx, () => spikes(R - 4, 14, 0, TAU), "#8a5f46", v.own, "#4d3222", 5); circ(ctx, 5, 3, 10); ctx.fillStyle = "#f2cfa6"; ctx.fill(); eye(ctx, 8, 1, 3.5, v.t, true); });
    at(ctx, p, v.dir, () => {
      solid(ctx, () => spikes(R - 2, 11, Math.PI * .86, Math.PI * 1.98), "#8a5f46", v.own, "#4d3222", 6);
      solid(ctx, () => { ctx.beginPath(); ctx.moveTo(-20, 8); ctx.quadraticCurveTo(-4, -12, 14, -6); ctx.lineTo(33, 8); ctx.quadraticCurveTo(28, 21, 8, 22); ctx.lineTo(-14, 22); ctx.quadraticCurveTo(-24, 18, -20, 8); ctx.closePath(); }, "#f2cfa6", v.own, "#8a5f46", 0);
      circ(ctx, 33, 7, 4); ctx.fillStyle = C.ink; ctx.fill(); eye(ctx, 16, 2, 4.5, v.t, false); for (const x of [-10, 10]) { circ(ctx, x, 21, 5); ctx.fillStyle = "#d9a877"; ctx.fill(); }
    });
  }
};
