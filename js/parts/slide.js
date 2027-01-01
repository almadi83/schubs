import { C, at, solid, line, screw } from "../render/draw.js";
// Viertelbogen: macht aus Fallen Rollen
const R = 110, N = 8, P = (k, r) => { const a = k / N * Math.PI / 2; return [-R / 2 + R - r * Math.cos(a), -R / 2 + r * Math.sin(a)]; };
const SEG = Array.from({ length: N }, (_, k) => [P(k, R), P(k + 1, R), P(k + 1, R + 12), P(k, R + 12)]);
export default {
  type: "slide", name: "Rutsche", material: "wood", flip: true, static: true,
  foot: () => SEG,
  create(sim, i) { const b = sim.body(i); for (const s of SEG) sim.poly(b, i.dir > 0 ? s : s.map(([x, y]) => [-x, y]), { friction: .05, data: { soft: true } }); },
  draw(ctx, v) {
    at(ctx, v.p[0], v.dir, () => {
      const c = { x: R / 2, y: -R / 2 };
      solid(ctx, () => { ctx.beginPath(); ctx.arc(c.x, c.y, R, Math.PI, Math.PI / 2, true); ctx.arc(c.x, c.y, R + 13, Math.PI / 2, Math.PI); ctx.closePath(); }, v.own ? C.green : "#9cc4ae", v.own);
      ctx.beginPath(); ctx.arc(c.x, c.y, R + 4, Math.PI * .97, Math.PI * .53, true); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.stroke();
      if (!v.own) { const q = P(1, R + 7), z = P(N - 1, R + 7); screw(ctx, q[0], q[1], 3); screw(ctx, z[0], z[1], 3); }
    });
  }
};
