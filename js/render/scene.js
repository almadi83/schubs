// Zeichnet eine Simulation. Liest nur, verändert nichts.
const lerp = (a, b, k) => a + (b - a) * k;

export function view(sim, i, k, t) {
  const p = i.poses.map(o => ({ x: lerp(o.px, o.x, k), y: lerp(o.py, o.y, k), a: lerp(o.pa, o.a, k) }));
  return { s: i, spec: i.spec, own: i.own, dir: i.dir, x: i.x, y: i.y, p, t,
    anchor(q) {
      const o = sim.byId.get(q.id); if (!o) return null; const b = o.poses[0] || { x: o.x, y: o.y, a: o.a, px: o.x, py: o.y, pa: o.a };
      const a = lerp(b.pa, b.a, k), c = Math.cos(a), s = Math.sin(a), dx = q.dx || 0, dy = q.dy || 0;
      return { x: lerp(b.px, b.x, k) + dx * c - dy * s, y: lerp(b.py, b.y, k) + dx * s + dy * c };
    } };
}
export function drawStatic(ctx, sim) { for (const i of sim.insts) if (i.part.static && !i.own) i.part.draw(ctx, view(sim, i, 1, 0)); }

export function drawScene(ctx, sim, k, t, skip) {
  const live = sim.insts.filter(i => i !== skip && !i.hidden && !(i.part.static && !i.own));
  const vs = live.map(i => [i, view(sim, i, k, t)]);
  const layer = f => { for (const [i, v] of vs) if (f(i)) i.part.draw(ctx, v); };
  const back = i => i.type === "gate" || i.part.front;
  layer(i => i.type === "rope"); layer(back);
  layer(i => i.type !== "rope" && !back(i) && !i.part.rolls);
  layer(i => i.part.rolls);
  for (const [i, v] of vs) i.part.front?.(ctx, v);
}
