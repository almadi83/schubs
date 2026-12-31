import { box } from "../sim/shapes.js";
import { C, at, solid, rr, line, since, circ, screw } from "../render/draw.js";
export function toast(ctx, own) { solid(ctx, () => rr(ctx, -17, -17, 34, 34, 9), "#f3c47c", own, "#9a6327"); rr(ctx, -11, -11, 22, 22, 6); ctx.fillStyle = "#ffe3ae"; ctx.fill(); }
// Der Toast ist ein eigenes Teil "toast" mit der id, die im Toaster unter "toast" steht.
export default {
  type: "toaster", stand: true, name: "Toaster", material: "metal", flip: true,
  foot: () => [box(-50, -66, 100, 66)],
  create(sim, i) { const b = sim.body(i); sim.rect(b, 96, 60, { y: -30, friction: .3 }); sim.rect(b, 20, 12, { x: -50 * i.dir, y: -44 }); },
  hit(sim, i, h) { if (h.speed > 45 && h.other?.type !== "toast") this.trigger(sim, i); },
  trigger(sim, i) {
    if (i.t != null) return; i.t = sim.time; i.done = true; sim.emit("toaster", i.x, i.y);
    const t = sim.byId.get(i.spec.toast || "toast"); t?.part.launch(sim, t, i.x, i.y - 84);
  },
  draw(ctx, v) {
    const down = v.s.t != null && since(v.t, v.s.t, .2) >= 1;
    at(ctx, v.p[0], v.dir, () => {
      if (v.s.t == null) { ctx.save(); ctx.translate(0, -62); toast(ctx, false); ctx.restore(); }
      solid(ctx, () => rr(ctx, -62, down ? -42 : -50, 18, 12, 5), C.ink, v.own);
      solid(ctx, () => rr(ctx, -48, -60, 96, 56, 16), v.own ? "#ff8d73" : "#d9a99c", v.own);
      rr(ctx, -34, -58, 68, 7, 3); ctx.fillStyle = C.ink; ctx.fill(); line(ctx, [[-34, -40], [-34, -20]], "rgba(255,255,255,.6)", 5);
      circ(ctx, 26, -22, 8); ctx.fillStyle = "#fff"; ctx.fill(); line(ctx, [[26, -22], [30, -26]], C.ink, 3);
      for (const x of [-34, 26]) { rr(ctx, x, -5, 12, 5, 2); ctx.fillStyle = C.ink; ctx.fill(); } if (!v.own) screw(ctx, 0, -14, 3.5);
    });
  }
};
