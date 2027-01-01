import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, circ, screw } from "../render/draw.js";
// Aufzug: fährt eine Kugel nach oben und schubst sie dort zur Pfeilseite hinaus
const H = 200, UP = 150;
export default {
  type: "lift", name: "Aufzug", material: "metal", flip: true,
  foot: () => [box(-42, -H, 84, H)],
  create(sim, i) { sim.rect(sim.body(i), 84, 4, { y: -2, friction: .5, data: { soft: true } }); i.up = 0; i.state = "wait"; },
  step(sim, i) {
    if (i.state === "wait") for (const [o, b] of sim.dynamics()) {
      if (!o.part.rolls || o.part.r > 24 || o.carried || (i.last === o && sim.time - i.at < 1)) continue; const p = sim.pos(b); if (Math.abs(p.x - i.x) > 30 || p.y > i.y || p.y < i.y - 52) continue;
      i.load = o; o.carried = i; b.setActive(false); i.state = "up"; i.done = true; i.cx = p.x; sim.emit("clack", i.x, i.y); break;
    }
    if (i.state === "up") {
      i.up = Math.min(H - 20, i.up + UP / 60); i.cx += (i.x - i.cx) * .2; const o = i.load, b = o.bodies[0], top = i.up >= H - 20, y = i.y - 8 - i.up - o.part.r;
      b.setPosition(b.getPosition().clone().set((top ? i.x + i.dir * 46 : i.cx) / 50, y / 50)); if (sim.steps % 30 === 0) sim.emit("hum", i.x, i.y);
      if (top) { b.setActive(true); sim.setVel(b, i.dir * 200, 0); b.setAngularVelocity(0); o.carried = null; i.load = null; i.last = o; i.at = sim.time; i.state = "down"; sim.emit("clack", i.x, y); }
    } else if (i.state === "down") { i.up = Math.max(0, i.up - UP / 40); if (!i.up) i.state = "wait"; }
  },
  busy: (sim, i) => i.state === "up",
  draw(ctx, v) {
    const u = v.s.up || 0;
    at(ctx, v.p[0], v.dir, () => {
      rr(ctx, -34, -H + 6, 68, H - 10, 6); ctx.fillStyle = "rgba(61,139,253,.13)"; ctx.fill();
      for (const x of [-38, 38]) { line(ctx, [[x, -4], [x, -H + 8]], C.steelDark, 8); line(ctx, [[x - 1, -6], [x - 1, -H + 10]], "#dbe2ef", 4); }
      line(ctx, [[-10, -92], [0, -106], [10, -92]], "rgba(43,51,80,.3)", 6); line(ctx, [[-10, -66], [0, -80], [10, -66]], "rgba(43,51,80,.3)", 6);
      solid(ctx, () => rr(ctx, -44, -H, 88, 14, 6), v.own ? C.blue : "#8fa3c4", v.own, undefined, 5); line(ctx, [[12, -H + 2], [24, -H + 7], [12, -H + 12]], "#fff", 4); line(ctx, [[-20, -H + 7], [22, -H + 7]], "#fff", 4);
      solid(ctx, () => rr(ctx, -42, -12 - u, 84, 12, 5), v.own ? C.yellow : "#d8c38a", v.own, undefined, 6); circ(ctx, 0, -6 - u, 3.5); ctx.fillStyle = C.ink; ctx.fill(); if (!v.own) { screw(ctx, -36, -H + 7, 3); }
    });
  }
};
