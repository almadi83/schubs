import { Vec2 } from "../../vendor/planck.js";
import { box } from "../sim/shapes.js";
import { C, at, rr, solid, line, circ, screw, TAU } from "../render/draw.js";
// Sonnenlampe: kräftiger Lichtstrahl geradeaus. Spiegel lenken ihn um, eine Lupe bündelt ihn: Dort wird es heiß.
// off: erst aus, bis ein Knopf (opens) sie einschaltet
export const FOCUS = 140; const LONG = 1600, HOT = 40, MIRROR = 42, LENS = 38;
const on = (sim, i) => (!i.spec.off || i.done) && sim.isOn(i);
/** Erster Treffer auf einem festen oder beweglichen Körper */
function wall(sim, p, d, far, skip) {
  let best = far; sim.world.rayCast(new Vec2(p.x / 50, p.y / 50), new Vec2((p.x + d.x * far) / 50, (p.y + d.y * far) / 50), (f, q, n, k) => { const o = f.getBody().getUserData().inst; if (o && (skip === o || o.type === "mirror" || o.type === "lens")) return -1; best = k * far; return k; }); return best;
}
/** Schnitt mit einem flachen Teil: liefert Abstand und Lage auf der Fläche */
function cross(p, d, o, half) { const ux = Math.cos(o.a), uy = Math.sin(o.a), den = d.x * uy - d.y * ux; if (Math.abs(den) < .05) return null; const rx = o.x - p.x, ry = o.y - p.y, k = (rx * uy - ry * ux) / den, s = (rx * d.y - ry * d.x) / den; return k > 2 && Math.abs(s) < half ? k : null; }
function trace(sim, i) {
  let p = { x: i.x + Math.cos(i.a) * 36, y: i.y + Math.sin(i.a) * 36 }, d = { x: Math.cos(i.a), y: Math.sin(i.a) }; const path = [p]; i.focus = null; i.cone = null;
  for (let n = 0; n < 7; n++) {
    let best = wall(sim, p, d, LONG, n ? null : i), hit = null;
    for (const o of sim.insts) { if (o.type !== "mirror" && o.type !== "lens") continue; const flat = o.type === "mirror" ? o : { x: o.x, y: o.y, a: o.a + Math.PI / 2 }, k = cross(p, d, flat, o.type === "mirror" ? MIRROR : LENS); if (k != null && k < best) { best = k; hit = o; } }
    p = { x: p.x + d.x * best, y: p.y + d.y * best }; path.push(p); if (!hit) break;
    if (hit.type === "mirror") { const ux = Math.cos(hit.a), uy = Math.sin(hit.a), q = 2 * (d.x * ux + d.y * uy); d = { x: q * ux - d.x, y: q * uy - d.y }; continue; }
    let ax = Math.cos(hit.a), ay = Math.sin(hit.a); const side = ax * d.x + ay * d.y; if (Math.abs(side) < .8) break; if (side < 0) { ax = -ax; ay = -ay; }
    const c = { x: hit.x, y: hit.y }, e = { x: ax, y: ay }, far = wall(sim, c, e, FOCUS, null), f = { x: c.x + ax * far, y: c.y + ay * far }; i.cone = { c, f, e, far }; if (far > FOCUS - 34) i.focus = f; break;
  }
  i.path = path;
}
export default {
  type: "sunlamp", name: "Sonnenlampe", material: "metal", rotate: true, angle: 0,
  foot: () => [box(-36, -32, 72, 64)],
  create(sim, i) { const b = sim.body(i); sim.rect(b, 68, 56, { friction: .3 }); },
  link(sim, i) { trace(sim, i); i.aim = !on(sim, i); }, // beim Bauen ist der Strahl schon zu sehen, bei ausgeschalteter Lampe nur schwach,
  trigger(sim, i) { if (i.done) return; i.done = true; i.t = sim.time; sim.emit("clack", i.x, i.y); },
  step(sim, i) {
    if (!on(sim, i)) { i.path = i.focus = i.cone = null; return; } i.aim = false; i.done = true; trace(sim, i); const f = i.focus; i.warm = false; if (!f) return;
    for (const o of sim.insts) {
      if (o.gone) continue; let near = false;
      if (o.type === "candle") { if (o.lit || o.out > sim.time - 1) continue; const q = o.part.flame(sim, o); near = Math.hypot(q.x - f.x, q.y - f.y) < 32; }
      else if (o.type === "rope") near = o.cut == null && o.part.near(sim, o, f, 20);
      else if (o.type === "balloon" && o.bodies[0]) { const q = sim.pos(o.bodies[0]); near = Math.hypot(q.x - f.x, q.y - f.y) < 42; }
      if (!near) continue; i.warm = true; o.glow = (o.glow || 0) + 1; if (o.glow < HOT) continue;
      if (o.type === "candle") { o.lit = true; o.done = true; sim.emit("ignite", f.x, f.y); } else if (o.type === "rope") o.part.cutAt(sim, o, f); else o.part.pop(sim, o);
    }
  },
  busy: (sim, i) => !!i.warm,
  draw(ctx, v) { // Strahl liegt hinter allen Teilen
    const s = v.s; if (!s.path) return; const q = s.path, glow = s.aim ? .28 : .8 + Math.sin(v.t * 7) * .1;
    for (const [w, a] of [[30, .2], [16, .32], [6, .55]]) line(ctx, q, `rgba(255,214,70,${a * glow})`, w, "butt");
    if (s.cone) { const { c, f, e } = s.cone, nx = -e.y * 34, ny = e.x * 34; for (const [k, a] of [[1, .3], [.55, .45]]) { ctx.beginPath(); ctx.moveTo(c.x + nx * k, c.y + ny * k); ctx.lineTo(f.x, f.y); ctx.lineTo(c.x - nx * k, c.y - ny * k); ctx.closePath(); ctx.fillStyle = `rgba(255,190,50,${a * glow})`; ctx.fill(); } }
  },
  front(ctx, v) {
    const s = v.s, lit = !!s.path && !s.aim; if (s.focus && lit) { const f = s.focus, r = 8 + Math.sin(v.t * 14) * 2; circ(ctx, f.x, f.y, r + 9); ctx.fillStyle = "rgba(255,160,40,.35)"; ctx.fill(); circ(ctx, f.x, f.y, r); ctx.fillStyle = "#fffbe0"; ctx.fill(); }
    at(ctx, v.p[0], 1, () => {
      solid(ctx, () => rr(ctx, -36, -18, 30, 36, 10), v.own ? "#3a4468" : "#7b859f", v.own);
      solid(ctx, () => { ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(26, -31); ctx.lineTo(26, 31); ctx.lineTo(-14, 18); ctx.closePath(); }, v.own ? C.orange : "#d9a877", v.own);
      ctx.beginPath(); ctx.ellipse(27, 0, 9, 30, 0, 0, TAU); ctx.fillStyle = lit ? "#fff3a0" : "#c9d2e6"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = lit ? "#f0a91c" : "#76829c"; ctx.stroke();
      for (const a of [-.5, 0, .5]) line(ctx, [[2 + Math.abs(a) * -4, a * 22], [14, a * 30]], "rgba(255,255,255,.6)", 3); if (!v.own) screw(ctx, -24, 0, 3.5);
    });
  }
};
