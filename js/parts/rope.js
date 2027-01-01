import { PulleyJoint, RopeJoint, Vec2 } from "../../vendor/planck.js";
import { S } from "../sim/world.js";
import { C, circ, line, since, screw } from "../render/draw.js";
const v2 = p => new Vec2(p.x / S, p.y / S);
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/** Flaschenzug mit echtem Seil: kann ziehen, aber nie schieben */
class Tackle extends PulleyJoint {
  slack() { const A = this.getBodyA(), B = this.getBodyB(), d = (b, l, g) => { const p = b.getWorldPoint(l); return Math.hypot(p.x - g.x, p.y - g.y); }; return this.total - d(A, this.la, this.ga) - d(B, this.lb, this.gb); }
  initVelocityConstraints(step) { this.loose = this.slack() > .02; if (this.loose) this.m_impulse = 0; super.initVelocityConstraints(step); }
  solveVelocityConstraints(step) {
    if (this.loose) return; const a = this.m_bodyA.c_velocity, b = this.m_bodyB.c_velocity, old = [a.v.x, a.v.y, a.w, b.v.x, b.v.y, b.w], j0 = this.m_impulse;
    super.solveVelocityConstraints(step); const j1 = this.m_impulse; if (j1 >= 0) return;
    const k = j0 / (j0 - j1), m = (o, n) => o + (n - o) * k; this.m_impulse = 0;
    a.v.x = m(old[0], a.v.x); a.v.y = m(old[1], a.v.y); a.w = m(old[2], a.w); b.v.x = m(old[3], b.v.x); b.v.y = m(old[4], b.v.y); b.w = m(old[5], b.w);
  }
  solvePositionConstraints(step) {
    const len = (b, l, g) => { const { c, a } = b.c_position, q = b.getLocalCenter(), x = l.x - q.x, y = l.y - q.y, k = Math.cos(a), s = Math.sin(a); return Math.hypot(c.x + x * k - y * s - g.x, c.y + x * s + y * k - g.y); };
    if (this.loose || this.total - len(this.m_bodyA, this.la, this.ga) - len(this.m_bodyB, this.lb, this.gb) > 0) return true; // schlaff: nichts zu tun
    return super.solvePositionConstraints(step);
  }
}
const STOP = 30; // näher kommt kein Ende an seine Rolle heran
/** Ende: fester Punkt {x,y} oder {id,dx,dy} an einem Teil */
function end(sim, e) { return e.id ? sim.toWorld(sim.byId.get(e.id), e.dx || 0, e.dy || 0) : e; }
export function segDist(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy || 1;
  const k = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l));
  return Math.hypot(p.x - a.x - k * dx, p.y - a.y - k * dy);
}
export default {
  type: "rope", name: "Seil mit Rolle",
  link(sim, i) {
    const { a, b, via = [] } = i.spec, A = sim.byId.get(a.id)?.bodies[0], B = sim.byId.get(b.id)?.bodies[0];
    const la = new Vec2((a.dx || 0) / S, (a.dy || 0) / S), lb = new Vec2((b.dx || 0) / S, (b.dy || 0) / S);
    const pa = end(sim, a), pb = end(sim, b);
    if (A && B && via.length) {
      const g1 = via[0], g2 = via[via.length - 1];
      const sum = dist(pa, g1) + dist(pb, g2);
      i.joint = new Tackle({ bodyA: A, bodyB: B, groundAnchorA: v2(g1), groundAnchorB: v2(g2), localAnchorA: la, localAnchorB: lb,
        lengthA: dist(pa, g1) / S, lengthB: dist(pb, g2) / S, ratio: 1, collideConnected: true });
      Object.assign(i.joint, { total: sum / S, la, lb, ga: v2(g1), gb: v2(g2) });
      i.stops = [[A, la, g1], [B, lb, g2]].map(([body, loc, g]) => sim.world.createJoint(new RopeJoint({ bodyA: sim.ground, bodyB: body, localAnchorA: v2(g), localAnchorB: loc, maxLength: (sum - STOP) / S, collideConnected: true })));
    } else {
      const [body, loc, p, fix] = A ? [A, la, pa, via.length ? via[0] : pb] : [B, lb, pb, via.length ? via[via.length - 1] : pa];
      i.joint = new RopeJoint({ bodyA: sim.ground, bodyB: body, localAnchorA: v2(fix), localAnchorB: loc, maxLength: dist(p, fix) / S, collideConnected: true });
      i.single = { body, loc, fix, max: dist(p, fix) };
    }
    sim.world.createJoint(i.joint);
  },
  step(sim, i) { // Anschlag: Was oben ankommt, stößt an die Rolle und fliegt nicht darüber hinaus
    if (i.cut != null) return;
    if (i.single) { // Schnur bleibt straff, auch wenn etwas Schweres gegen einen leichten Ballon drückt
      const { body: b, loc, fix, max } = i.single; if (!b.getFixtureList()) return; const w = b.getWorldPoint(loc), dx = w.x * S - fix.x, dy = w.y * S - fix.y, d = Math.hypot(dx, dy), over = d - max;
      if (over > 2) { const ux = dx / d, uy = dy / d, c = b.getPosition(), v = sim.vel(b), out = v.x * ux + v.y * uy; b.setPosition(new Vec2(c.x - ux * over / S, c.y - uy * over / S)); if (out > 0) sim.setVel(b, v.x - ux * out, v.y - uy * out); }
      return;
    }
    if (!i.stops) return; const via = i.spec.via;
    for (const [e, g] of [[i.spec.a, via[0]], [i.spec.b, via[via.length - 1]]]) { const b = sim.byId.get(e.id).bodies[0], p = end(sim, e), v = sim.vel(b); if (v.y < 0 && p.y + v.y / 60 < g.y + STOP) sim.setVel(b, v.x, Math.max(0, (g.y + STOP - p.y) * 10)); }
  },
  points(sim, i) { return i.cut != null ? [] : [end(sim, i.spec.a), ...(i.spec.via || []), end(sim, i.spec.b)]; },
  near(sim, i, p, r) { const q = this.points(sim, i); for (let k = 1; k < q.length; k++) if (segDist(p, q[k - 1], q[k]) < r) return true; return false; },
  cutAt(sim, i, p) {
    if (i.cut != null) return;
    i.last = this.points(sim, i); i.cutP = p; i.cut = sim.time; i.done = true;
    for (const j of [i.joint, ...(i.stops || [])]) sim.world.destroyJoint(j); i.joint = null; sim.emit("snap", p.x, p.y);
  },
  draw(ctx, v) {
    const i = v.s, via = v.spec.via || [];
    for (const p of via) {
      circ(ctx, p.x, p.y, 15); ctx.fillStyle = C.steel; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = C.ink; ctx.stroke();
      circ(ctx, p.x, p.y, 9); ctx.fillStyle = "#dfe5f1"; ctx.fill(); screw(ctx, p.x, p.y);
    }
    const draw = pts => { line(ctx, pts, "#8a5a28", 8); line(ctx, pts, "#f1c98b", 4.5); };
    const e = q => q.id ? v.anchor(q) : q;
    if (i.cut == null) draw([e(v.spec.a), ...via, e(v.spec.b)]);
    else {
      const k = since(v.t, i.cut, .5); if (k >= 1) return; ctx.globalAlpha = 1 - k;
      const pts = i.last, c = i.cutP; let s = 1, best = 1e9;
      for (let n = 1; n < pts.length; n++) { const d = segDist(c, pts[n - 1], pts[n]); if (d < best) { best = d; s = n; } }
      draw([...pts.slice(0, s), { x: c.x - 10, y: c.y + k * 40 }]); draw([{ x: c.x + 10, y: c.y + k * 40 }, ...pts.slice(s)]); ctx.globalAlpha = 1;
    }
    for (const q of [v.spec.a, v.spec.b]) if (!q.id) screw(ctx, q.x, q.y, 6);
  }
};
