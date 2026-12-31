import { at } from "../render/draw.js";
import { toast } from "./toaster.js";
export default {
  type: "toast", name: "Toast", material: "soft", wind: .55, light: true,
  launch(sim, i, x, y) {
    const b = sim.body(i, { type: "dynamic", x, y, a: 0, spin: 1 }); i.out = true;
    sim.rect(b, 34, 34, { density: .5, friction: .5, restitution: .15 }); sim.setVel(b, 0, -(i.spec.power || 720)); b.setAngularVelocity(1.5);
  },
  draw(ctx, v) { if (v.s.out && v.p[0]) at(ctx, v.p[0], 1, () => toast(ctx, false)); }
};
