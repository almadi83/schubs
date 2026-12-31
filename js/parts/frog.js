import { box } from "../sim/shapes.js";
import { C, at, solid, eye, circ, line, since, TAU } from "../render/draw.js";
export default {
  type: "frog", stand: true, name: "Frosch", material: "soft", animal: true, flip: true,
  foot: () => [box(-26, -40, 52, 40)],
  create(sim, i) { const b = sim.body(i, { type: "dynamic", fixedRotation: true }); sim.poly(b, [[-26, 0], [26, 0], [26, -24], [14, -40], [-14, -40], [-26, -24]], { density: 1.6, friction: .9 }); },
  hit(sim, i, h) { if (h.speed > 60 && h.body.isDynamic() && !(sim.time - i.t < .9)) { i.pass = h.body; this.trigger(sim, i); } },
  trigger(sim, i) { i.t = sim.time; i.done = true; i.jump = 1; sim.emit("quak", i.x, i.y); },
  step(sim, i) {
    const b = i.bodies[0], v = sim.vel(b);
    if (i.jump && sim.time - i.t > .08) { i.jump = 0; i.fly = true; i.passUntil = sim.time + .3; // schlüpft unter dem Auslöser weg
      sim.setVel(b, 330 * i.dir, -470);
    }
    else if (i.fly && sim.time - i.t > .3 && Math.abs(v.y) < 5) { i.fly = false; sim.setVel(b, v.x * .2, v.y); }
  },
  busy: (sim, i) => !!i.jump,
  draw(ctx, v) {
    const fly = v.s.fly;
    at(ctx, v.p[0], v.dir, () => {
      const br = Math.sin(v.t * 3 + v.x) * 1;
      for (const s of [-1, 1]) line(ctx, fly ? [[s * 14, -8], [s * 14 - 14, 8]] : [[s * 14, -6], [s * 24, -3]], "#1f9a66", 9);
      solid(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -17, 25, 16 + br, 0, 0, TAU); }, C.green, v.own, "#157a4e");
      ctx.beginPath(); ctx.ellipse(4, -11, 16, 9, 0, 0, TAU); ctx.fillStyle = "#c9f3d8"; ctx.fill();
      for (const x of [-7, 11]) { circ(ctx, x, -34, 9); ctx.fillStyle = C.green; ctx.fill(); eye(ctx, x, -35, 6.5, v.t, false); }
      ctx.beginPath(); ctx.arc(5, -22, 9, .15 * Math.PI, .85 * Math.PI); ctx.strokeStyle = "#157a4e"; ctx.lineWidth = 2.5; ctx.stroke();
    });
  }
};
