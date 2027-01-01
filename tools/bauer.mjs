// Entwirft Kettenreaktionen: simuliert die Kugel, setzt ein Teil in ihre Bahn, simuliert weiter … und prüft streng.
// node tools/bauer.mjs 51 200 ausgabeordner [Sekunden je Level]   (Rezepte unten, Ergebnis ist reproduzierbar genug zum Nacharbeiten)
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads"; import { fileURLToPath } from "node:url"; import fs from "node:fs";
import { Sim, run, FLOOR, W } from "../js/sim/world.js"; import { valid, footprint, snap } from "../js/sim/build.js"; import { PARTS } from "../js/parts/index.js"; import { fits, tolerance, spare } from "./lab.mjs";
const NIE = { type: "all", goals: [{ type: "ring", target: "nie" }] }, rad = Math.PI / 180;
const HIDE = new Set(["ramp", "board", "turbo", "spring", "trampoline", "bumper", "slide", "funnel", "pipe", "conveyor", "bucketbelt", "tipper", "lift", "cannon", "fan", "portal", "button", "domino", "hammer", "hedgehog", "pinwheel", "mirror", "lens"]);

export function design(seed, cfg) {
  let r = seed % 2147483646 + 1; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, R = (a, b) => a + (b - a) * rnd(), pick = a => a[Math.floor(rnd() * a.length)], sgn = () => (rnd() < .5 ? -1 : 1);
  const balls = ["ball", "ball", "rubber", "metalball"], chain = []; let n = 1, active = "kugel";
  const start = { type: cfg.ball || pick(balls), id: "kugel", x: snap(R(80, 1200)), y: snap(R(100, 150)) };
  const all = () => [start, ...chain], rad0 = t => PARTS[t].r || 22;
  const trace = (specs, ref) => { const s = new Sim({ fixed: specs, goal: NIE }), T = {}; for (const i of s.insts) if (i.part.rolls || i.type === "hedgehog") T[i.id] = []; let apart = false; while (s.time < (cfg.sec || 20) && !s.idle) { s.step(); s.events.length = 0; for (const id in T) { const i = s.byId.get(id), b = i.bodies[0], p = s.pos(b), v = b.isActive() ? s.vel(b) : { x: 0, y: 0 }; T[id].push([p.x, p.y, v.x, v.y, b.isActive() ? 1 : 0]); } if (ref && !apart) { const k = s.steps - 1, a = T[active][k], b = ref.T[active][k]; if (!b || Math.hypot(a[0] - b[0], a[1] - b[1]) >= 4) { if (k < from) return null; apart = true; } else if (k > ref.at + 90) return null; } } return { s, T, done: s.insts.map(i => !!i.done) }; };
  const spot = () => ({ x: snap(R(100, 1180)), y: snap(R(150, 330)) });
  const box2 = at => { const id = "kugel" + ++n, q = at || spot(), t = pick(balls); return { id, specs: [{ type: "dispenser", id: "kiste" + n, x: q.x, y: q.y }, { type: t, id, x: q.x, y: q.y - rad0(t) }] }; };
  // Lichtweg rückwärts vom Brennpunkt: Lupe, ein oder zwei Spiegel, Lampe
  const beam = (F, id, two) => {
    let d = pick([0, 0, 180, 180, 180, 0, 90, 30, 150, -30, -150]), x = F.x - 140 * Math.cos(d * rad), y = F.y - 140 * Math.sin(d * rad); const out = [{ type: "lens", x, y, ...(d % 180 && { angle: d > 90 ? d - 180 : d < -90 ? d + 180 : d }) }];
    for (let k = two ? 2 : 1; k > 0; k--) { const l = snap(R(70, 420)), turn = pick([30, 45, 60]) * sgn(); x -= Math.cos(d * rad) * l; y -= Math.sin(d * rad) * l; const m = d + turn; out.push({ type: "mirror", x, y, angle: ((m % 180) + 270) % 180 - 90 }); d = d + 2 * turn; }
    const l = snap(R(90, 420)); return [{ type: "sunlamp", id, x: x - Math.cos(d * rad) * l, y: y - Math.sin(d * rad) * l, angle: ((d % 360) + 540) % 360 - 180, off: true }, ...out];
  };
  const light = (p, q, two) => {
    const k = ++n, lamp = "lampe" + k, press = { type: "button", x: p.x + R(-20, 20), y: p.y > 540 ? 600 : p.y + q + 26, opens: lamp }, x = snap(R(100, 1180)), t = pick(balls);
    if (rnd() < .6) { const y = snap(R(90, 200)), h = 20 * Math.floor(R(5, 8)), id = "kugel" + k; return { go: id, specs: [press, ...beam({ x, y: y + 60 }, lamp, two), { type: t, id, x, y: y + h + rad0(t), raw: 1 }, { type: "rope", a: { x, y }, b: { id, dy: -rad0(t) } }] }; }
    const b = box2(), y = snap(R(260, 440)), bx = snap(R(80, 1200)); return { go: b.id, specs: [press, { type: "shelf", x, y, w: 100 }, { type: "shelf", x, y: y - 148, w: 90, raw: 1 }, { type: "candle", x, y, lit: false }, { type: "balloon", x, y: y - 104, raw: 1 }, ...beam({ x, y: y - 60 }, lamp, two), { type: "bird", x: bx, y: 600, flip: b.specs[0].x < bx, pulls: b.specs[0].id }, ...b.specs] };
  };
  // Jede Zutat bekommt Ort, Tempo und Radius und liefert neue Teile
  const OPS = {
    ramp(p, v, q) { const a = pick([15, 15, 30, 30, 45]) * sgn(), t = R(-60, 60), nx = Math.sin(a * rad), ny = -Math.cos(a * rad); return [{ type: "ramp", x: p.x - nx * (q + 8) + Math.cos(a * rad) * t, y: p.y - ny * (q + 8) + Math.sin(a * rad) * t, angle: a }]; },
    board(p, v, q) { if (Math.abs(v.x) < 60) return; return [{ type: "board", x: p.x + R(-60, 60), y: p.y + q + 8 }]; },
    turbo(p, v, q) { const a = pick([0, 15, 30, -15, -30]), nx = Math.sin(a * rad), ny = -Math.cos(a * rad), t = R(-50, 50); return [{ type: "turbo", x: p.x - nx * (q + 8) + Math.cos(a * rad) * t, y: p.y - ny * (q + 8) + Math.sin(a * rad) * t, angle: a, flip: rnd() < .5 }]; },
    spring(p, v, q) { const a = pick([0, 15, 30, 45]) * sgn(), nx = Math.sin(a * rad), ny = -Math.cos(a * rad); return [{ type: "spring", x: p.x - nx * (q + 20), y: p.y - ny * (q + 20), angle: a }]; },
    trampoline(p, v) { if (p.y < 480 || v.y < 200) return; return [{ type: "trampoline", x: p.x + R(-40, 40), y: 600 }]; },
    bumper(p, v, q) { const a = Math.atan2(v.y, v.x) + R(-.8, .8); return [{ type: "bumper", x: p.x + Math.cos(a) * (q + 32), y: p.y + Math.sin(a) * (q + 32) }]; },
    slide(p, v) { if (v.y < 150 || Math.abs(v.x) > 200) return; const d = v.x > 40 ? -1 : v.x < -40 ? 1 : sgn(), e = rnd() < .5 ? d : -d; return [{ type: "slide", x: p.x + 30 * e, y: p.y + 60, flip: e < 0 }]; },
    funnel(p, v) { if (v.y < 60) return; return [{ type: "funnel", x: p.x + R(-50, 50), y: p.y + 60 }]; },
    pipe(p, v) { const d = Math.sign(v.x) || sgn(), a = pick([15, 30, 45]) * d; return [{ type: "pipe", x: p.x + 105 * d * Math.cos(a * rad), y: p.y + 105 * d * Math.sin(a * rad), angle: a }]; },
    conveyor(p, v, q) { return [{ type: "conveyor", x: p.x + R(-80, 80), y: p.y + q + 6, flip: rnd() < .5 }]; },
    belt(p, v, q) { if (p.y > 420 || v.y < 0) return; const b = { type: "bucketbelt", x: p.x + R(-80, 80), y: p.y + q + 6, flip: rnd() < .5 }, d = b.flip ? -1 : 1; return [b, { type: "tipper", x: b.x + R(-110, 110), y: snap(b.y) + 140 }]; },
    beltButton(p, v, q) { if (p.y > 420 || v.y < 0) return; const b = { type: "bucketbelt", x: p.x + R(-80, 80), y: p.y + q + 6, flip: rnd() < .5 }, x = snap(R(80, 1200)), t = pick(balls), id = "kugel" + ++n; return [b, { type: t, id, x, y: snap(R(100, 260)) }, { type: "button", x: x + R(-20, 20), y: pick([600, 600, 480, 400]) }]; },
    lift(p, v, q) { if (Math.abs(v.x) < 70 || p.y < 330) return; return [{ type: "lift", x: p.x + R(-10, 10), y: p.y > 555 ? 600 : p.y + q + 8, flip: rnd() < .5 }]; },
    cannon(p, v, q) { const l = Math.hypot(v.x, v.y) || 1; return [{ type: "cannon", x: p.x + v.x / l * (q + 34), y: p.y + v.y / l * (q + 34), angle: pick([-30, -45, -60, -75, -105, -120, -135, -150]) }]; },
    fan(p, v) { const d = sgn(); return [{ type: "fan", x: p.x - d * R(70, 180), y: p.y + R(-20, 40), flip: d < 0 }]; },
    portal(p) { const q = spot(); return [{ type: "portal", x: p.x, y: p.y }, { type: "portal", x: q.x, y: q.y + R(0, 120) }]; },
    hammer(p) { const d = sgn(); return [{ type: "hammer", x: p.x + 120 * d, y: p.y + R(30, 60), flip: d < 0 }]; },
    pinwheel(p, v) { return [{ type: "pinwheel", x: p.x + R(-60, 60), y: p.y + 90 }]; },
    relay(p, v, q) { const d = box2(); return { go: d.id, specs: [{ type: "button", x: p.x + R(-20, 20), y: p.y > 540 ? 600 : p.y + q + 26, opens: d.specs[0].id }, ...d.specs] }; },
    bird(p, v, q) { const d = box2(), a = Math.atan2(v.y, v.x), x = snap(R(80, 1200)); return { go: d.id, specs: [{ type: "bell", x: p.x + Math.cos(a) * (q + 26), y: p.y + Math.sin(a) * (q + 26) }, { type: "bird", x, y: 600, flip: d.specs[0].x < x, pulls: d.specs[0].id }, ...d.specs] }; },
    dominos(p, v) { if (p.y < 560 || Math.abs(v.x) < 90) return; const d = Math.sign(v.x), x = snap(p.x + d * 60), m = 3 + Math.floor(rnd() * 4), g = 1 + Math.floor(rnd() * (m - 2)), b = box2(), D = (k, c) => ({ type: "domino", x: x + d * 40 * k, y: 600, ...(c > 1 && { count: c }), ...(d < 0 && { flip: true }) }); return { go: b.id, specs: [D(0, g), D(g, 1), D(g + 1, m - g - 1), { type: "button", x: x + d * (40 * (m - 1) + 80), y: 600, opens: b.specs[0].id }, ...b.specs] }; },
    light: (p, v, q) => light(p, q), light2: (p, v, q) => light(p, q, true),
    hedgehog(p, v) { if (p.y < 540) return; const id = "igel" + ++n, d = Math.sign(v.x) || sgn(); return { go: id, specs: [{ type: "hedgehog", id, x: p.x + d * 52, y: 600, flip: d < 0 }] }; }
  };
  const on = (p, q, list) => { const y = p.y > 530 ? 600 : snap(p.y + q); return list(y, y < 600 ? [{ type: "shelf", x: 0, y, w: 160 }] : []); };
  const ENDS = {
    basket(p, v) { if (v.y < 100 || active.startsWith("igel")) return; const y = p.y > 470 ? 600 : snap(p.y + 50), x = snap(p.x + R(-15, 15)); return { goal: { type: "inside", object: active, target: "korb" }, specs: [...(y < 600 ? [{ type: "shelf", x, y, w: 160 }] : []), { type: "basket", id: "korb", x, y }] }; },
    bell(p, v, q) { const a = Math.atan2(v.y, v.x); return { goal: { type: "ring", target: "glocke" }, specs: [{ type: "bell", id: "glocke", x: p.x + Math.cos(a) * (q + 26), y: p.y + Math.sin(a) * (q + 26) }] }; },
    horn(p, v, q) { const a = Math.atan2(v.y, v.x); return { goal: { type: "honk", target: "troete" }, specs: [{ type: "horn", id: "troete", x: p.x + Math.cos(a) * (q + 24), y: p.y + Math.sin(a) * (q + 24), flip: rnd() < .5 }] }; },
    hamster(p, v, q) { const d = Math.sign(v.x) || sgn(), x = snap(p.x + d * (Math.abs(v.x) > 80 ? 70 : 20)), y = p.y > 470 ? 600 : snap(p.y + 130); return { goal: { type: "wake", target: "hamster" }, specs: [...(y < 600 ? [{ type: "shelf", x, y, w: 140 }] : []), { type: "hamster", id: "hamster", x, y, flip: d > 0 }] }; },
    birdie(p, v, q) { const d = Math.sign(v.x) || sgn(), x = snap(p.x + d * 30), y = p.y > 520 ? 600 : snap(p.y + 60); return { goal: { type: "wake", target: "vogel" }, specs: [...(y < 600 ? [{ type: "shelf", x, y, w: 120 }] : []), { type: "bird", id: "vogel", x, y, flip: d > 0 }] }; },
    glow(p, v, q) { const k = ++n, x = snap(R(100, 1180)), y = snap(R(260, 560)); return { goal: { type: "light", target: "kerze" }, specs: [{ type: "button", x: p.x + R(-20, 20), y: p.y > 540 ? 600 : p.y + q + 26, opens: "lampe" + k }, ...beam({ x, y: y - 60 }, "lampe" + k), { type: "shelf", x, y, w: 100 }, { type: "candle", id: "kerze", x, y, lit: false }] }; },
    pop(p, v, q) { const k = ++n, x = snap(R(100, 1180)), y = snap(R(200, 460)); return { goal: { type: "pop", target: "ballon" }, specs: [{ type: "button", x: p.x + R(-20, 20), y: p.y > 540 ? 600 : p.y + q + 26, opens: "lampe" + k }, ...beam({ x, y }, "lampe" + k), { type: "shelf", x, y: y - 44, w: 90, raw: 1 }, { type: "balloon", id: "ballon", x, y, raw: 1 }] }; },
    candle(p, v, q) { const a = Math.atan2(v.y, v.x), h = { type: "horn", id: "troete", x: snap(p.x + Math.cos(a) * (q + 24)), y: snap(p.y + Math.sin(a) * (q + 24)), flip: rnd() < .5 }, x = h.x + (h.flip ? -1 : 1) * snap(R(90, 170)); if (h.y > 540) return; return { goal: { type: "blowout", target: "kerze" }, specs: [h, { type: "shelf", x, y: h.y + 60, w: 100 }, { type: "candle", id: "kerze", x, y: h.y + 60, lit: true }] }; }
  };
  const fix = s => { if (s.type === "rope") return s; const q = s.raw ? { ...s } : { ...s, x: snap(s.x), y: snap(s.y) }; delete q.raw; if (!q.flip) delete q.flip; if (!q.angle) delete q.angle; return q; };
  const ground = specs => specs.every(s => !PARTS[s.type].stand || s.y === FLOOR || specs.some(o => o.type === "shelf" && o.y === s.y));
  let from = 2, tr = trace(all());
  const put = (make, last) => {
    for (let k = 0; k < (last ? 60 : 30); k++) {
      const T = tr.T[active], hi = T.length - 2; if (hi - from < 8) return false; const at = Math.floor(from + (hi - from) * Math.pow(rnd(), last ? .8 : 1.3)), m = T[at]; if (!m[4]) continue;
      const save = n; let o = make({ x: m[0], y: m[1] }, { x: m[2], y: m[3] }, active.startsWith("igel") ? 27 : rad0(all().find(s => s.id === active).type)); if (!o) { n = save; continue; } if (Array.isArray(o)) o = { specs: o };
      const specs = o.specs.map(fix), have = all(); let ok = ground(specs); for (let i = 0; ok && i < specs.length; i++) ok = valid({ fixed: [...have, ...specs.slice(0, i)] }, [], specs[i]) && !(specs[i].id?.startsWith("kugel") && specs.length > 1 && 0); if (!ok) { n = save; continue; }
      tr.at = at; const t2 = trace([...have, ...specs], tr); if (!t2) { n = save; continue; } const A = t2.T[active]; let d = 0; while (d < T.length && d < A.length && Math.hypot(T[d][0] - A[d][0], T[d][1] - A[d][1]) < 4) d++;
      if (d < from || d > at + 90) { n = save; continue; }
      const mine = t2.s.insts.slice(-specs.length); if (mine.some(i => "done" in i.part || ["bucketbelt", "lift", "button", "portal", "cannon", "hedgehog", "bell", "horn", "spring", "bumper", "turbo", "hammer", "bird", "trampoline", "dispenser", "sunlamp", "rope", "balloon"].includes(i.type) && !i.done)) { n = save; continue; }
      if (tr.done.some((x, i) => x && !t2.done[i])) { n = save; continue; }
      let next = o.go || active, B = t2.T[next], f = o.go ? 0 : d + 6; while (o.go && f < B.length && Math.hypot(B[f][0] - B[0][0], B[f][1] - B[0][1]) < 3) f++; if (!o.go) { while (f < B.length && !B[f][4]) f++; if (specs[0].type === "bucketbelt") { while (f < B.length && B[f][4]) f++; while (f < B.length && !B[f][4]) f++; } }
      if (specs[0].type === "portal") f = Math.max(f, d + 12);
      if (!last) { let len = 0; for (let i = f + 1; i < B.length; i++) { const s = Math.hypot(B[i][0] - B[i - 1][0], B[i][1] - B[i - 1][1]); if (s < 60) len += s; } if (len < 220) { n = save; continue; } }
      chain.push(...specs); tr = t2; active = next; from = f; return o;
    } return false;
  };
  // Kette bauen. Klemmt es, wird der letzte Schritt zurückgenommen oder ein anderes freies Teil probiert
  const list = [...cfg.must]; while (list.length < cfg.steps) list.splice(Math.floor(rnd() * (list.length + 1)), 0, pick(cfg.ops));
  const back = []; let fails = 0; for (let k = 0; k < list.length;) { const old = [chain.length, tr, active, from, n]; if (put(OPS[list[k]])) { back.push(old); k++; continue; } if (++fails > (cfg.fails || 3)) return null; if (!cfg.must.includes(list[k])) list[k] = pick(cfg.ops); if (fails % 2 === 0 && back.length) { const o = back.pop(); k--; chain.length = o[0]; [, tr, active, from, n] = o; } }
  let goal = null, extra = null; let end = put(ENDS[cfg.end], true);
  // Passt das Ziel nicht: andere Ziele, dann den letzten Schritt zurücknehmen
  for (let k = 0; !end && k < (cfg.hide > 5 ? 8 : 0); k++) { if (k % 3 === 2 && back.length > cfg.hide / 2 - 1) { const o = back.pop(); chain.length = o[0]; [, tr, active, from, n] = o; const op = pick(cfg.ops), was = [chain.length, tr, active, from, n]; if (put(OPS[op])) back.push(was); } end = put(ENDS[pick(cfg.hard ? LAST : ENDL)], true); }
  if (!end) return null; goal = end.goal;
  const fixed = all(), idx = chain.map((c, i) => i + 1).filter(i => HIDE.has(fixed[i].type) && !fixed[i].opens && !fixed[i].count), types = cfg.show || [];
  const full = run({ fixed, goal }, []); if (!full.done || full.doneAt > (cfg.sec || 20) + 4) return null;
  if (idx.length < cfg.hide) return null; let best = null;
  // Jedes Teil einzeln prüfen: nötig? verzeiht es ein Rasterfeld Abstand?
  const info = new Map(), base = i => { const t = { ...fixed[i] }; delete t.id; return { rest: { fixed: fixed.filter((_, k) => k !== i), goal }, t }; };
  for (const i of idx) { const { rest, t } = base(i); if (run(rest, []).done) continue; const q = tolerance(rest, [t]); if (q.n > 1 && q.ok / q.n >= .25) info.set(i, q); }
  const use = [...info.keys()]; if (use.length < cfg.hide || types.some(t => !use.some(i => fixed[i].type === t))) return null;
  for (let k = 0; k < 8; k++) {
    const sub = use.map(i => [rnd() + info.get(i).ok / info.get(i).n * .6, i]).sort((a, b) => b[0] - a[0]).map(a => a[1]), firsts = types.map(t => sub.find(i => fixed[i].type === t)), chosen = []; for (const i of [...firsts, ...sub]) if (!chosen.includes(i) && chosen.length < cfg.hide && new Set([...chosen, i].map(j => fixed[j].type)).size <= (cfg.kinds || 5)) chosen.push(i);
    if (chosen.length < cfg.hide) continue; const solution = chosen.map(i => base(i).t), level = { fixed: fixed.filter((_, i) => !chosen.includes(i)), goal, bonus: null };
    let ok = 0, m = 0; for (const i of chosen) { ok += info.get(i).ok; m += info.get(i).n; } if (ok / m < (cfg.tol || .4)) continue;
    if (!fits(level, solution) || run(level, []).done || !run(level, solution).done || spare(level, solution).length) continue;
    const t = tolerance(level, solution); if (t.rate < (cfg.tol || .4) || t.n < 2) continue;
    const st = bonus(level, solution, rnd); if (!st) continue; if (!best || t.rate > best.score) best = { level: { ...level, fixed: [...level.fixed, st.star] }, solution, bonusSolution: st.sol, score: t.rate, tol: t.rate };
    if (k > 2 && best) break;
  }
  if (!best) return null;
  let x0 = 1e9, x1 = 0, len = 0; for (const T of Object.values(tr.T)) for (let i = 1; i < T.length; i++) { x0 = Math.min(x0, T[i][0]); x1 = Math.max(x1, T[i][0]); }
  const kinds = new Set(chain.map(c => c.type)).size; return { ...best, time: full.doneAt, score: best.tol * .6 + Math.min(1, (x1 - x0) / 900) * .5 + kinds * .06 + Math.min(1, full.doneAt / 9) * .2, kinds: [...new Set(chain.map(c => c.type))] };
}
/** Sternplatz: liegt neben der normalen Bahn, aber auf der Bahn einer leicht anderen Lösung */
function bonus(level, sol, rnd) {
  const path = s => { const P = []; const e = run(level, s, { bonus: true, trace: m => { if (m.steps % 3 === 0) for (const [o, b] of m.dynamics()) if (b.isActive() && o.part.rolls) { const p = m.pos(b); P.push([p.x, p.y]); } } }); return { e, P }; };
  const base = path(sol).P, feet = [...level.fixed, ...sol].filter(s => !PARTS[s.type].rolls).flatMap(footprint), cand = [];
  const far = (x, y) => base.every(b => Math.hypot(b[0] - x, b[1] - y) > 58), free = (x, y) => x > 40 && x < W - 40 && y > 100 && y < 560 && feet.every(f => { const xs = f.map(p => p[0]), ys = f.map(p => p[1]); return x < Math.min(...xs) - 20 || x > Math.max(...xs) + 20 || y < Math.min(...ys) - 20 || y > Math.max(...ys) + 20; });
  for (let k = 0; k < 40; k++) {
    const i = Math.floor(rnd() * sol.length), s = sol.map((o, j) => j === i ? { ...o, x: o.x + Math.round((rnd() * 2 - 1) * 4) * 20, y: PARTS[o.type].stand ? o.y : o.y + Math.round((rnd() * 2 - 1) * 4) * 20 } : { ...o }); if (PARTS[s[i].type].rotate && rnd() < .5) { s[i].angle = (s[i].angle || 0) + (rnd() < .5 ? 15 : -15); if (!s[i].angle) delete s[i].angle; }
    if (!fits(level, s)) continue; const { e, P } = path(s); if (!e.done) continue;
    for (const [x, y] of P) { const X = snap(x), Y = snap(y); if (Math.hypot(X - x, Y - y) > 12 || !far(X, Y) || !free(X, Y)) continue; cand.push({ X, Y, s, d: Math.min(...base.map(b => Math.hypot(b[0] - X, b[1] - Y))) }); }
    if (cand.length > 60) break;
  }
  cand.sort((a, b) => b.d - a.d); for (const c of cand.slice(0, 6)) { const star = { type: "star", id: "stern", x: c.X, y: c.Y }, l = { ...level, fixed: [...level.fixed, star], bonus: { type: "star", target: "stern" } }; const e = run(l, c.s, { bonus: true }); if (e.done && e.bonus && !run(l, sol, { bonus: true }).bonus) return { star, sol: c.s }; }
  return null;
}
// ---- Rezepte: Kapitel, neues Teil, Ziel, Zahl der Spielerteile ----
const LAST = ["glow", "basket", "pop", "bell", "basket", "hamster", "glow", "candle", "pop", "horn"], GIVES = { belt: 2, beltButton: 2, portal: 2, light: 2, light2: 3, relay: 0, bird: 0, glow: 2, pop: 2 }, ENDL = ["basket", "bell", "hamster", "basket", "horn", "candle", "basket", "birdie"];
const KAP = {
  bahnhof: { ops: ["ramp", "ramp", "spring", "turbo", "conveyor", "board", "funnel"], new: ["belt", "beltButton", "belt", "relay", "beltButton", "bird"], show: { belt: ["tipper", "bucketbelt"], beltButton: ["button", "bucketbelt"] } },
  baustelle: { ops: ["ramp", "ramp", "turbo", "pipe", "board", "spring", "conveyor"], new: ["lift", "slide", "lift", "slide", "dominos", "relay"], show: { lift: ["lift"], slide: ["slide"], dominos: ["domino"] } },
  strand: { ops: ["ramp", "spring", "funnel", "ramp", "slide", "turbo"], new: ["bumper", "trampoline", "bumper", "hedgehog", "bird", "cannon"], show: { bumper: ["bumper"], trampoline: ["trampoline"], hedgehog: ["hedgehog"], cannon: ["cannon"] } },
  fabrik: { ops: ["ramp", "ramp", "slide", "conveyor", "turbo", "bumper"], new: ["belt", "lift", "relay", "hammer", "dominos", "beltButton", "cannon"], show: { belt: ["tipper"], lift: ["lift"], hammer: ["hammer"], dominos: ["domino"], beltButton: ["button"], cannon: ["cannon"] } },
  weltraum: { ops: ["ramp", "ramp", "bumper", "slide", "turbo", "spring"], new: ["portal", "lift", "portal", "belt", "portal", "relay", "cannon"], show: { portal: ["portal"], lift: ["lift"], belt: ["bucketbelt"], cannon: ["cannon"] } },
  // Ab 201: Listen ganzer Zutatenfolgen, je Level zwei bis vier
  labor: { ops: ["ramp", "ramp", "slide", "turbo", "bumper", "lift", "conveyor", "spring", "funnel"], sets: [["light", "belt"], ["light", "slide", "lift"], ["light2", "ramp"], ["belt", "light"], ["light", "portal"], ["cannon", "light"], ["light", "light"], ["light", "dominos"], ["bird", "light2"], ["beltButton", "light"]] },
  schloss: { ops: ["ramp", "ramp", "slide", "turbo", "bumper", "lift", "conveyor", "spring", "cannon", "portal"], sets: [["light2", "belt", "portal"], ["light", "light2", "lift"], ["belt", "relay", "light"], ["light", "portal", "cannon", "slide"], ["dominos", "light2", "belt"], ["light", "beltButton", "lift"], ["portal", "light2", "relay"], ["light", "bird", "light"], ["lift", "light", "hammer"], ["belt", "light", "portal", "light"]] }
};
export const ROOMS = Object.keys(KAP);
export function recipe(nr) {
  const k = Math.floor((nr - 51) / 30), i = (nr - 51) % 30, room = ROOMS[k], K = KAP[room], hide = nr > 240 ? 10 : nr > 230 ? 9 : nr > 215 ? 8 : nr > 200 ? 7 : nr >= 150 ? 6 : nr > 100 ? 5 : nr > 60 ? 4 : 3;
  const need = (must, more) => must.length + Math.max(1, hide - [...must, more].reduce((n, o) => n + (GIVES[o] ?? (o === more ? 0 : 1)), 0) + (i % 3 ? 1 : 0));
  if (K.sets) { const must = K.sets[i % K.sets.length], end = LAST[(nr * 3) % LAST.length]; return { room, must, show: nr === 201 ? ["mirror", "lens"] : ["lens"], hide, steps: need(must, end) + (hide > 8 ? 2 : 0), ops: K.ops, end, tol: .34, sec: 32, fails: hide > 8 ? 20 : 9, kinds: 6, hard: true }; }
  const a = K.new[i % K.new.length], late = i >= 12 || k > 2, b = K.new[(i * 3 + 1) % K.new.length], must = late && b !== a ? [a, b] : [a], show = [(K.show[a] || [])[i % 2] || (K.show[a] || [])[0]].filter(Boolean), end = ENDL[(nr * 3 + k) % ENDL.length];
  return { room, must, show, hide, steps: need(must, end) + (hide > 5 ? 1 : 0), ops: K.ops, end, tol: hide > 3 ? .36 : .42, fails: hide > 5 ? 12 : 5, sec: 24 };
}
if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url)) {
  const [a, b, out, sec = 40] = process.argv.slice(2), jobs = []; for (let i = +a; i <= +b; i++) if (!fs.existsSync(`${out}/${i}.json`)) jobs.push(i);
  for (let k = 0; k < 4; k++) { const w = new Worker(fileURLToPath(import.meta.url), { workerData: +sec }); const next = () => (jobs.length ? w.postMessage(jobs.shift()) : w.terminate()); w.on("message", ({ nr, best, tries, good }) => { if (best) fs.writeFileSync(`${out}/${nr}.json`, JSON.stringify(best)); console.log(nr, best ? "✓" : "✗", tries, good, best && best.tol.toFixed(2), best && best.kinds.join(",")); next(); }); w.on("error", e => { throw e; }); next(); }
} else if (!isMainThread && workerData > 0) parentPort.on("message", nr => {
  const plan = recipe(nr), K = KAP[plan.room], t0 = Date.now(); let best = null, tries = 0, good = 0; while (Date.now() - t0 < workerData * (best ? 1000 : 3000) && good < 16) { let d = null, cfg = plan;
    // Klappt es lange nicht: anderes Ziel, dann auch ein anderes Hauptteil
    if (Date.now() - t0 > workerData * 900 && !best && tries % 3) { const L = plan.hard ? LAST : ENDL, end = L[(nr + tries) % L.length]; cfg = { ...plan, end }; if (tries % 3 === 2) { const must = plan.hard ? (tries % 2 ? K.sets[tries % K.sets.length] : ["belt", "light", "portal", "light"]) : [K.new[(nr + tries) % K.new.length]]; cfg = { ...cfg, must, show: plan.hard ? ["lens"] : (K.show[must[0]] || []).slice(0, 1), steps: plan.steps + 1 }; } }
    try { d = design(nr * 7919 + tries * 104729 + (+process.env.SEED || 0), cfg); } catch (e) { if (!tries) console.log(nr, e.stack); } tries++; if (d) { good++; if (!best || d.score > best.score) best = d; } } parentPort.postMessage({ nr, best, tries, good });
});
