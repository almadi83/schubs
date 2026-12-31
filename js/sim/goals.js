// Ziele: jede Bedingung ist eine kleine Funktion. "done" setzt das Teil selbst.
const HOLD = 24; // Schritte, die etwas im Korb bleiben muss
const list = g => g.targets || [g.target];
const flag = (sim, g) => list(g).every(id => sim.byId.get(id)?.done);

const CHECK = {
  ring: flag, pop: flag, wake: flag, star: flag, honk: flag, toast: flag, snip: flag,
  light: (sim, g) => list(g).every(id => sim.byId.get(id).lit),
  blowout: (sim, g) => list(g).every(id => !sim.byId.get(id).lit),
  all: (sim, g, k) => g.goals.map((x, i) => met(sim, x, k + i)).every(Boolean),
  inside(sim, g, key) {
    const o = sim.byId.get(g.object), t = sim.byId.get(g.target);
    const ok = o && !o.gone && o.bodies[0] && t.part.contains(sim, t, sim.pos(o.bodies[0]));
    const n = ok ? (sim.hold.get(key) || 0) + 1 : 0;
    sim.hold.set(key, n);
    return n >= (g.hold || HOLD);
  }
};
export function met(sim, g, key) { return CHECK[g.type](sim, g, key); }
