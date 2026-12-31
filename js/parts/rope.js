import { PulleyJoint, RopeJoint, Vec2 } from "../../vendor/planck.js";
import { S } from "../sim/world.js";
import { C, circ, line, since, screw } from "../render/draw.js";
const v2 = p => new Vec2(p.x / S, p.y / S);
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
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
      i.joint = new PulleyJoint({ bodyA: A, bodyB: B, groundAnchorA: v2(g1), groundAnchorB: v2(g2), localAnchorA: la, localAnchorB: lb,
        lengthA: dist(pa, g1) / S, lengthB: dist(pb, g2) / S, ratio: 1, collideConnected: true });
    } else {
      const [body, loc, p, fix] = A ? [A, la, pa, via.length ? via[0] : pb] : [B, lb, pb, via.length ? via[via.length - 1] : pa];
      i.joint = new RopeJoint({ bodyA: sim.ground, bodyB: body, localAnchorA: v2(fix), localAnchorB: loc, maxLength: dist(p, fix) / S, collideConnected: true });
    }
    sim.world.createJoint(i.joint);
  },
  points(sim, i) { return i.cut != null ? [] : [end(sim, i.spec.a), ...(i.spec.via || []), end(sim, i.spec.b)]; },
  near(sim, i, p, r) { const q = this.points(sim, i); for (let k = 1; k < q.length; k++) if (segDist(p, q[k - 1], q[k]) < r) return true; return false; },
  cutAt(sim, i, p) {
    if (i.cut != null) return;
    i.last = this.points(sim, i); i.cutP = p; i.cut = sim.time; i.done = true;
    sim.world.destroyJoint(i.joint); i.joint = null; sim.emit("snap", p.x, p.y);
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
