// Simulation ohne DOM: läuft im Browser und in Node gleich.
import { World, Vec2, Box, Circle, Polygon } from "../../vendor/planck.js";
import { PARTS } from "../parts/index.js";
import { met } from "./goals.js";

export const S = 50;          // Pixel pro Meter
export const DT = 1 / 60;
export const GRAVITY = 900;   // px/s²
export const W = 1280, H = 720, FLOOR = 600;

const v2 = (x, y) => new Vec2(x / S, y / S);

export class Sim {
  constructor(level, placed = []) {
    this.level = level;
    this.world = new World({ gravity: new Vec2(0, GRAVITY / S), allowSleep: false });
    this.time = 0; this.steps = 0;
    this.events = [];          // für Ton und Partikel
    this.queue = [];
    this.insts = []; this.byId = new Map();
    this.done = false; this.bonus = false; this.still = 0;
    this.hold = new Map();
    this._bounds();
    for (const s of level.fixed) this.add(s, false);
    // feste Reihenfolge, damit das Ergebnis nie von der Bau-Reihenfolge abhängt
    const key = s => [s.type, s.x, s.y, s.angle || 0].join("|");
    for (const s of [...placed].sort((a, b) => (key(a) < key(b) ? -1 : 1))) this.add(s, true);
    for (const i of this.insts) i.part.link?.(this, i);
    this.world.on("begin-contact", c => this._begin(c));
    this.world.on("pre-solve", c => {
      if (c.getFixtureA().getUserData()?.soft || c.getFixtureB().getUserData()?.soft) c.setRestitution(0);
      const a = c.getFixtureA().getBody(), b = c.getFixtureB().getBody(), ia = a.getUserData().inst, ib = b.getUserData().inst;
      if ((ia?.passUntil > this.time && ia.pass === b) || (ib?.passUntil > this.time && ib.pass === a)) c.setEnabled(false);
    });
  }

  _bounds() {
    const b = this.world.createBody({ type: "static" });
    this.ground = b;
    b.setUserData({ inst: null });
    const wall = (x, y, w, h) => b.createFixture({
      shape: new Box(w / 2 / S, h / 2 / S, v2(x, y)), friction: 0.6, restitution: 0.1 });
    wall(W / 2, FLOOR + 60, W + 400, 120);
    wall(W / 2, -60, W + 400, 120);
    wall(-60, H / 2, 120, H + 200);
    wall(W + 60, H / 2, 120, H + 200);
  }

  add(spec, own) {
    const part = PARTS[spec.type];
    if (!part) throw new Error("Unbekanntes Teil: " + spec.type);
    const inst = { spec, part, type: spec.type, own, id: spec.id, bodies: [], poses: [],
      dir: spec.flip ? -1 : 1, x: spec.x, y: spec.y, a: (spec.angle || 0) * Math.PI / 180 };
    this.insts.push(inst);
    if (spec.id) this.byId.set(spec.id, inst);
    part.create?.(this, inst);
    return inst;
  }

  // ---- Bausteine für Teile (alles in Pixeln) ----
  body(inst, o = {}) {
    const b = this.world.createBody({
      type: o.type || "static", position: v2(o.x ?? inst.x, o.y ?? inst.y), angle: o.a ?? inst.a,
      bullet: !!o.bullet, fixedRotation: !!o.fixedRotation,
      linearDamping: o.damping || 0, angularDamping: o.spin || 0, gravityScale: o.gravity ?? 1 });
    b.setUserData({ inst });
    inst.bodies.push(b);
    const p = b.getPosition();
    const x = p.x * S, y = p.y * S, a = b.getAngle();
    inst.poses.push({ x, y, a, px: x, py: y, pa: a });
    return b;
  }
  _fix(b, shape, o) {
    return b.createFixture({ shape, density: o.density ?? 1, friction: o.friction ?? 0.5,
      restitution: o.restitution ?? 0.05, userData: o.data || null });
  }
  rect(b, w, h, o = {}) { return this._fix(b, new Box(w / 2 / S, h / 2 / S, v2(o.x || 0, o.y || 0), o.a || 0), o); }
  circle(b, r, o = {}) { return this._fix(b, new Circle(v2(o.x || 0, o.y || 0), r / S), o); }
  poly(b, pts, o = {}) { return this._fix(b, new Polygon(pts.map(p => v2(p[0], p[1]))), o); }

  /** Volle Kugel statt Scheibe: Trägheit 2/5 m r² */
  sphere(b, r) { const m = b.getMass(); b.setMassData({ mass: m, center: new Vec2(0, 0), I: 0.4 * m * (r / S) ** 2 }); }
  /** Liegt eine feste Wand oder ein festes Teil zwischen zwei Punkten? */
  blocked(p, q, skip = []) {
    let hit = false; if (Math.hypot(p.x - q.x, p.y - q.y) < 1) return false;
    this.world.rayCast(v2(p.x, p.y), v2(q.x, q.y), f => { const b = f.getBody(); if (b.isDynamic() || skip.includes(b.getUserData().inst)) return -1; hit = true; return 0; });
    return hit;
  }

  pos(b) { const p = b.getPosition(); return { x: p.x * S, y: p.y * S }; }
  vel(b) { const p = b.getLinearVelocity(); return { x: p.x * S, y: p.y * S }; }
  setVel(b, x, y) { b.setLinearVelocity(v2(x, y)); }
  accel(b, ax, ay) { const v = this.vel(b); this.setVel(b, v.x + ax * DT, v.y + ay * DT); }
  toWorld(inst, dx, dy) {       // Punkt relativ zum Teil, bewegte Teile eingeschlossen
    const b = inst.bodies[0];
    if (b) { const p = b.getWorldPoint(v2(dx, dy)); return { x: p.x * S, y: p.y * S }; }
    const c = Math.cos(inst.a), s = Math.sin(inst.a);
    return { x: inst.x + dx * c - dy * s, y: inst.y + dx * s + dy * c };
  }
  remove(inst) { for (const b of inst.bodies) this.world.destroyBody(b); inst.bodies = []; inst.gone = true; }

  *dynamics() {
    for (const i of this.insts) for (const b of i.bodies) if (b.isDynamic()) yield [i, b];
  }
  emit(type, x, y, v = 1, extra) { this.events.push({ type, x, y, v, ...extra }); }
  noise(x, y) { for (const i of this.insts) i.part.hear?.(this, i, Math.hypot(i.x - x, i.y - y)); }
  trigger(id) { const i = this.byId.get(id); if (i) i.part.trigger?.(this, i); }
  isOn(inst) { return !inst.spec.powered || !!this.byId.get(inst.spec.powered)?.done; }

  _begin(c) {
    const fa = c.getFixtureA(), fb = c.getFixtureB(), a = fa.getBody(), b = fb.getBody();
    const wm = c.getWorldManifold(null);
    const n = wm?.normal, p = wm?.points?.[0];
    const va = a.getLinearVelocity(), vb = b.getLinearVelocity();
    let speed = 0;
    if (n) speed = Math.abs((va.x - vb.x) * n.x + (va.y - vb.y) * n.y) * S;
    // Drehbewegung mitzählen (kippende Dominos)
    if (p) {
      const wa = a.getLinearVelocityFromWorldPoint(p), wb = b.getLinearVelocityFromWorldPoint(p);
      speed = Math.max(speed, Math.abs((wa.x - wb.x) * n.x + (wa.y - wb.y) * n.y) * S);
    }
    this.queue.push({ a, b, ia: a.getUserData().inst, ib: b.getUserData().inst, speed,
      x: p ? p.x * S : a.getPosition().x * S, y: p ? p.y * S : a.getPosition().y * S });
  }

  step() {
    for (const i of this.insts) if (!i.gone) i.part.step?.(this, i);
    this.world.step(DT, 8, 4);
    const q = this.queue; this.queue = [];
    for (const h of q) {
      if (h.speed > 70) this.emit("impact", h.x, h.y, h.speed, { m: [h.ia?.part.material, h.ib?.part.material] });
      if (h.ia && !h.ia.gone) h.ia.part.hit?.(this, h.ia, { other: h.ib, body: h.b, speed: h.speed, x: h.x, y: h.y });
      if (h.ib && !h.ib.gone) h.ib.part.hit?.(this, h.ib, { other: h.ia, body: h.a, speed: h.speed, x: h.x, y: h.y });
    }
    this.steps++; this.time = this.steps * DT;
    let fast = 0;
    for (const i of this.insts) for (let k = 0; k < i.bodies.length; k++) {
      const b = i.bodies[k], o = i.poses[k], p = b.getPosition();
      o.px = o.x; o.py = o.y; o.pa = o.a;
      o.x = p.x * S; o.y = p.y * S; o.a = b.getAngle();
      if (b.isDynamic()) fast = Math.max(fast, Math.hypot(o.x - o.px, o.y - o.py) / DT);
    }
    this.still = fast < 6 ? this.still + 1 : 0;
    if (!this.done && met(this, this.level.goal, "goal")) { this.done = true; this.doneAt = this.time; this.emit("goal", 0, 0); }
    if (!this.bonus && this.level.bonus && met(this, this.level.bonus, "bonus")) { this.bonus = true; this.emit("bonus", 0, 0); }
  }

  // Alles ruht und nichts steht mehr aus
  get idle() { return this.still > 150 && !this.insts.some(i => i.part.busy?.(this, i)); }
}

/** Lässt ein Level ohne Darstellung laufen. */
export function run(level, placed, { seconds = 60, extra = 2.5, bonus = false, trace } = {}) {
  const sim = new Sim(level, placed);
  while (sim.time < seconds) {
    sim.step(); sim.events.length = 0;
    trace?.(sim);
    if (sim.done && (!bonus || sim.bonus || sim.time > sim.doneAt + extra)) break;
    if (sim.done && sim.time > sim.doneAt + extra) break;
    if (sim.idle) break;
  }
  return sim;
}
