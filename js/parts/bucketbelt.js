import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, circ, poly, screw } from "../render/draw.js";
// Förderband mit Eimer: Was vorne herunterrollt, fällt in den Eimer und fährt unter dem Band zurück.
// Dort wartet es, bis ein Knopf gedrückt wird. Ein Kipper unter der Bahn leert den Eimer schon unterwegs.
const w = s => s.w || 200, OUT = 42, DEEP = 72, BW = 76, BH = 58, RUN = 130; // DEEP: Mitte des Eimers unter der Bandfläche
export default {
  type: "bucketbelt", name: "Eimerband", material: "rubber", flip: true,
  foot: s => [box(-w(s) / 2, 0, w(s), 30), box(-w(s) / 2 - OUT - BW / 2, DEEP - BH / 2, w(s) + 2 * OUT + BW, BH + 2)],
  create(sim, i) { sim.rect(sim.body(i), w(i.spec), 30, { y: 15, friction: .3 }); i.run = 0; i.end = w(i.spec) / 2 + OUT; i.off = i.end; i.tilt = 0; i.state = "wait"; },
  bucket: i => ({ x: i.x + i.off * i.dir, y: i.y + DEEP }),
  trigger(sim, i) { i.armed = true; if (i.load) this.dump(sim, i); },
  dump(sim, i) { if (i.state === "tip" || !i.load) return; i.state = "tip"; i.at = sim.time; sim.emit("clack", i.x + i.off * i.dir, i.y + DEEP); },
  step(sim, i) {
    const sp = 190 * i.dir, top = i.bodies[0]; i.run += sp / 60;
    for (const [, b] of sim.dynamics()) for (let c = b.getContactList(); c; c = c.next) {
      if (c.other !== top || !c.contact.isTouching() || sim.pos(b).y > i.y + 4) continue;
      const v = sim.vel(b), d = sp - v.x; sim.setVel(b, v.x + Math.max(-15, Math.min(15, d)), v.y); break;
    }
    const q = this.bucket(i);
    if (i.state === "wait") for (const [o, b] of sim.dynamics()) {
      if (!o.part.rolls || o.part.r > 24 || o.carried) continue; const p = sim.pos(b); if (Math.abs(p.x - q.x) > BW / 2 || p.y < q.y - BH / 2 - 8 || p.y > q.y + 20) continue;
      i.load = o; o.carried = i; b.setActive(false); i.state = "go"; i.done = true; sim.emit("clack", q.x, q.y); break;
    }
    if (i.state === "go") {
      i.off = Math.max(-i.end, i.off - RUN / 60); const z = this.bucket(i);
      if (sim.insts.some(k => k.type === "tipper" && Math.abs(k.x - z.x) < 14 && k.y - z.y > 0 && k.y - z.y < 90)) this.dump(sim, i);
      else if (i.off <= -i.end) { i.state = "hold"; if (i.armed) this.dump(sim, i); }
    } else if (i.state === "tip") {
      const k = sim.time - i.at; i.tilt = Math.min(1, k / .25);
      if (k > .2 && i.load) { const o = i.load, b = o.bodies[0], z = this.bucket(i), x = z.x - i.dir * (BW / 2 + o.part.r + 2); this.move(sim, o, x, z.y); b.setActive(true); sim.setVel(b, -i.dir * 60, 0); b.setAngularVelocity(0); o.carried = null; i.load = null; }
      if (k > .9) { i.state = "back"; i.tilt = 0; i.armed = false; }
    } else if (i.state === "back") { i.off = Math.min(i.end, i.off + RUN / 30); if (i.off >= i.end) i.state = "wait"; }
    if (i.load) { const z = this.bucket(i); this.move(sim, i.load, z.x, z.y - 4); }
    if (sim.steps % 30 === 0) sim.emit("hum", i.x, i.y);
  },
  move(sim, o, x, y) { const b = o.bodies[0]; b.setPosition(b.getPosition().clone().set(x / 50, y / 50)); },
  busy: (sim, i) => i.state === "go" || i.state === "tip",
  draw(ctx, v) {
    const W = w(v.spec), run = v.s.run || 0, e = W / 2 + OUT;
    at(ctx, v.p[0], 1, () => {
      line(ctx, [[-e, 36], [e, 36]], C.steelDark, 5); for (const x of [-e, e]) { circ(ctx, x, 36, 7); ctx.fillStyle = C.steel; ctx.fill(); }
      solid(ctx, () => rr(ctx, -W / 2, 0, W, 30, 15), v.own ? "#3a4468" : "#5b647f", v.own);
      rr(ctx, -W / 2 + 6, 6, W - 12, 18, 9); ctx.fillStyle = "#dfe5f1"; ctx.fill();
      ctx.save(); rr(ctx, -W / 2, 0, W, 30, 15); ctx.clip(); const o = ((run % 24) + 24) % 24;
      for (let x = -W / 2 - 24 + o; x < W / 2; x += 24) line(ctx, [[x, 0], [x, 5]], "#c9d2e6", 4, "butt"); for (let x = -W / 2 - o; x < W / 2 + 24; x += 24) line(ctx, [[x, 25], [x, 30]], "#c9d2e6", 4, "butt"); ctx.restore();
      const d = v.dir; for (let x = -W / 2 + 40; x < W / 2 - 25; x += 34) line(ctx, [[x - 5 * d, 10], [x + 3 * d, 15], [x - 5 * d, 20]], C.orange, 4);
      for (const x of [-W / 2 + 15, W / 2 - 15]) { ctx.save(); ctx.translate(x, 15); ctx.rotate(run / 15); circ(ctx, 0, 0, 9); ctx.fillStyle = C.steel; ctx.fill(); line(ctx, [[-6, 0], [6, 0]], C.ink, 2.5); ctx.restore(); }
      if (!v.own) { screw(ctx, -W / 2 + 30, 15, 3); screw(ctx, W / 2 - 30, 15, 3); }
    });
    this.pail(ctx, v, () => { poly(ctx, [[-36, -28], [36, -28], [29, 28], [-29, 28]]); ctx.fillStyle = "#4b6c88"; ctx.fill(); });
  },
  pail(ctx, v, fn) { const off = v.s.off ?? w(v.spec) / 2 + OUT, k = v.s.tilt || 0; at(ctx, { x: v.x + off * v.dir, y: v.y + DEEP }, v.dir, () => { ctx.rotate(-k * 1.3); fn(); }); },
  front(ctx, v) {
    this.pail(ctx, v, () => { ctx.beginPath(); ctx.moveTo(-34, -24); ctx.lineTo(0, -38); ctx.lineTo(34, -24); ctx.lineWidth = 4; ctx.strokeStyle = C.steelDark; ctx.stroke(); solid(ctx, () => poly(ctx, [[-37, -12], [37, -12], [30, 29], [-30, 29]]), v.own ? C.orange : "#d9a877", v.own, undefined, 5); line(ctx, [[-32, 6], [32, 6]], "#fff", 5, "butt"); });
  }
};
