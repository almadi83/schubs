// Kleine Filme zur Belohnung: einer je zehn geschaffte Level. Nur gezeichnet, keine Videodateien.
import { LEVELS } from "../../levels/index.js";
import { PARTS } from "../parts/index.js";
import { room } from "../render/rooms.js";
import { C, TAU, at, circ, line, poly, rr, shade, solid, star } from "../render/draw.js";
import * as fx from "../render/particles.js";
import * as save from "../save.js";
import { btn, el } from "./dom.js";

const MAIN = LEVELS.filter(l => !l.unlock), COL = [C.red, C.orange, C.yellow, C.green, C.blue, C.purple], G = 600;
/** Zehnerblock eines Levels (1 = Level 1 bis 10), 0 bei Bonusleveln */
export const block = l => Math.floor((MAIN.indexOf(l) + 10) / 10) * (MAIN.includes(l) ? 1 : 0);
/** Blöcke, deren zehntes Level in dieser Liste liegt */
export const ends = list => list.filter(l => MAIN.indexOf(l) % 10 === 9).map(block);
/** Sind alle zehn Level des Blocks geschafft (nicht nur übersprungen)? */
export const full = n => n > 0 && n * 10 <= MAIN.length && MAIN.slice(n * 10 - 10, n * 10).every(l => save.stars(l.id)[0]);

// ---- Helfer ----
const cut = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), seg = (t, a, b) => cut((t - a) / (b - a)), soft = k => k * k * (3 - 2 * k), mix = (a, b, k) => a + (b - a) * k, arc = k => 4 * k * (1 - k);
const pop = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + Math.pow(2, -9 * k) * Math.sin((k * 9 - .75) * TAU / 3);
const snd = (type, x) => ({ type, ...x }), times = (n, f) => Array.from({ length: n }, (_, i) => f(i));
function put(c, type, x, y, o = {}) {
  const k = o.k || 1; c.save(); c.translate(x, y); c.scale(k, k);
  PARTS[type].draw(c, { p: [{ x: 0, y: 0, a: o.a || 0 }], x: 0, y: 0, s: o.s || {}, t: o.t || 0, dir: o.dir || 1, own: !!o.own, spec: o.spec || {}, anchor: () => null }); c.restore();
}
const cat = (c, x, y, t, o = {}) => put(c, "cat", x, y, { ...o, t, s: { done: !o.sleep, walk: o.walk } });
const frog = (c, x, y, t, o = {}) => put(c, "frog", x, y, { ...o, t, s: { fly: o.fly } });
const bird = (c, x, y, t, o = {}) => put(c, "bird", x, y + 34, { ...o, t, s: { done: true, t: -9 } });
const igel = (c, x, y, t, o = {}) => put(c, "hedgehog", x, y - 27 * (o.k || 1), { ...o, t, s: o.ball ? { done: true, t: -9 } : {} });
const hams = (c, x, y, t, o = {}) => put(c, "hamster", x, y, { ...o, t, s: { done: true, spin: t * (o.v || 5) } });
function words(c, text, x, y, size, color, k = 1, turn = 0) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(turn); c.scale(k, k); c.font = `700 ${size}px Fredoka, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
  c.lineWidth = size * .17; c.strokeStyle = "rgba(43,51,80,.25)"; c.strokeText(text, 4, 9); c.strokeStyle = "#fff"; c.strokeText(text, 0, 0); c.fillStyle = color; c.fillText(text, 0, 0); c.restore();
}
/** Buchstaben hüpfen einzeln herein */
function letters(c, text, x, y, size, t, gap = size * .68) { [...text].forEach((s, i) => words(c, s, x + (i - (text.length - 1) / 2) * gap, y - Math.max(0, Math.sin(t * 4 - i * .6)) * 14, size, COL[i % 6], pop(seg(t, i * .11, i * .11 + .7)))); }
const night = (c, a) => { c.fillStyle = `rgba(22,24,74,${a})`; c.fillRect(0, 0, 1280, 720); };
const sky = (c, a, b) => { const g = c.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, 1280, 720); };
const twinkle = (c, t, n = 40, a = 1) => { for (let i = 0; i < n; i++) { c.globalAlpha = a * (.5 + .5 * Math.sin(t * 2 + i * 1.7)); circ(c, (i * 397) % 1280, (i * 211) % 520, 1.5 + i % 3); c.fillStyle = "#fff"; c.fill(); } c.globalAlpha = 1; };
const bigStar = (c, x, y, r, k = 1, turn = 0) => { if (k <= 0) return; at(c, { x, y, a: turn }, 1, () => { c.scale(k, k); solid(c, () => star(c, 0, 0, r, .52), C.yellow, true, "#c98a12"); }); };
const balloon = (c, x, y, r, col, t = 0) => { line(c, [[x, y + r], [x + Math.sin(t * 2 + x) * 6, y + r + 36], [x, y + r + 70]], "rgba(43,51,80,.45)", 2.5); solid(c, () => { c.beginPath(); c.ellipse(x, y, r * .86, r, 0, 0, TAU); }, col, false, undefined, 5); shade(c, x, y, r * .86); };
const crown = (c, x, y, k = 1, a = 0) => at(c, { x, y, a }, 1, () => { c.scale(k, k); solid(c, () => poly(c, [[-26, 0], [-30, -30], [-13, -14], [0, -38], [13, -14], [30, -30], [26, 0]]), C.yellow, false, "#b87b0c", 5); [[-15, C.red], [0, C.blue], [15, C.red]].forEach(([q, f]) => { circ(c, q, -7, 4); c.fillStyle = f; c.fill(); }); });
const cloud = (c, x, y, k, col = "rgba(255,255,255,.85)") => { c.fillStyle = col; for (const [a, b, r] of [[-46, 4, 28], [-12, -14, 38], [32, -4, 32], [62, 8, 20]]) { circ(c, x + a * k, y + b * k, r * k); c.fill(); } };
const ball = (c, x, y, r, a = x / r) => { at(c, { x, y, a }, 1, () => { COL.forEach((f, i) => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, i * TAU / 6, (i + 1) * TAU / 6); c.closePath(); c.fillStyle = f; c.fill(); }); circ(c, 0, 0, r * .26); c.fillStyle = "#fff"; c.fill(); circ(c, 0, 0, r); c.lineWidth = 3; c.strokeStyle = "rgba(43,51,80,.6)"; c.stroke(); }); shade(c, x, y, r); };
const flame = (c, x, y, k, t) => { for (const [s, f] of [[1, C.orange], [.6, C.yellow], [.3, "#fff"]]) { const h = k * s * (70 + Math.sin(t * 30) * 12), w = k * s * 22; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * .8, y + h * .6, x, y + h); c.quadraticCurveTo(x + w * .8, y + h * .6, x + w, y); c.closePath(); c.fillStyle = f; c.fill(); } };
function rocket(c, x, y, k, a, t, burn) { at(c, { x, y, a }, 1, () => { c.scale(k, k); if (burn) flame(c, 0, 62, 1.5, t);
  for (const s of [-1, 1]) solid(c, () => poly(c, [[s * 30, 10], [s * 62, 66], [s * 26, 56]]), C.red, false); solid(c, () => { c.beginPath(); c.moveTo(0, -110); c.quadraticCurveTo(46, -60, 34, 62); c.lineTo(-34, 62); c.quadraticCurveTo(-46, -60, 0, -110); c.closePath(); }, "#f4f6fb", false); circ(c, 0, -22, 24); c.fillStyle = "#9fdcff"; c.fill(); c.lineWidth = 6; c.strokeStyle = C.blue; c.stroke(); }); }
const fire = (x, y, i) => () => { fx.fire(x, y, 46, COL[i % 6]); return snd(i % 2 ? "pop" : "cannon"); };
/** Salve: [Zeit, Feuerwerk] */
const salvo = (from, to, gap) => times(Math.floor((to - from) / gap), i => [from + i * gap, fire(140 + (i * 463) % 1000, 110 + (i * 197) % 230, i)]);
const sun = (c, x, y, r, t) => { for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + t * .2; line(c, [[x + Math.cos(a) * (r + 14), y + Math.sin(a) * (r + 14)], [x + Math.cos(a) * (r + 34), y + Math.sin(a) * (r + 34)]], "#ffdf70", 9); } circ(c, x, y, r); c.fillStyle = "#ffd84d"; c.fill(); };
const moon = (c, x, y, r, smile) => { circ(c, x, y, r + 26); c.fillStyle = "rgba(255,246,200,.16)"; c.fill(); circ(c, x, y, r); c.fillStyle = "#fff3c4"; c.fill(); for (const [a, b, q] of [[-.5, -.45, .16], [.55, .35, .13], [-.3, .6, .1], [.35, -.6, .09]]) { circ(c, x + a * r, y + b * r, q * r); c.fillStyle = "#f0dd9c"; c.fill(); }
  if (smile > 0) { c.globalAlpha = smile; for (const s of [-1, 1]) { circ(c, x + s * r * .28, y - r * .1, r * .09); c.fillStyle = C.ink; c.fill(); circ(c, x + s * r * .5, y + r * .14, r * .11); c.fillStyle = "rgba(255,120,130,.5)"; c.fill(); } c.beginPath(); c.arc(x, y + r * .06, r * .3, .12 * Math.PI, .88 * Math.PI); c.lineWidth = r * .07; c.lineCap = "round"; c.strokeStyle = C.ink; c.stroke(); c.globalAlpha = 1; } };

// ---- Filme: Raum, Länge, Ereignisse [Zeit, Geräusch oder Funktion], Bild ----
const F = [
  { room: "garage", len: 8, ev: [...times(9, i => [.3 + i * .6, snd("quak")]), [5.7, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      cat(c, 1120, G, t, { dir: -1, sleep: t < 3.4 });
      for (let i = 4; i >= 0; i--) { const u = t - i * .25, n = cut(Math.floor(u / .6), 0, 8), k = n >= 8 ? 0 : cut((u - n * .6) / .5), x = -60 - i * 20 + Math.min(8, n + soft(k)) * 118; frog(c, x + (4 - i) * 26 - 60, G - arc(k) * (90 + i * 26) - (t > 5.7 ? Math.abs(Math.sin(t * 7 + i)) * 40 : 0), t, { fly: k > 0 && k < 1, k: .8 + i * .14 }); }
      letters(c, "SUPER!", 640, 210, 130, t - 5.4);
    } },
  { room: "werkstatt", len: 8.5, ev: [...times(22, i => [.9 + i * .13, snd("domino")]), [3.9, snd("boing")], [5, () => { fx.burst(1010, 210, 50, C.yellow, 420); return snd("bell"); }], [5.5, snd("goal")], [5.6, () => { fx.confetti(); }]],
    draw(c, t) {
      igel(c, 70 + soft(seg(t, 0, .9)) * 45, G, t);
      for (let i = 0; i < 22; i++) { const a = soft(seg(t, .9 + i * .13, 1.35 + i * .13)) * (i === 21 ? 1.5 : 1.12), x = 190 + i * 33; c.save(); c.translate(x + 7, G); c.rotate(a); solid(c, () => rr(c, -14, -78, 14, 78, 4), COL[i % 6], false); for (const y of [-58, -22]) { circ(c, -7, y, 3); c.fillStyle = "#fff"; c.fill(); } c.restore(); }
      put(c, "spring", 960, G, { spec: {}, s: { t: t > 3.9 ? 3.9 : null }, t }); const k = seg(t, 3.9, 5); ball(c, 960 + 50 * k, G - 66 - soft(k) * 325, 26, k * 7);
      bigStar(c, 1010, 210, 90, t < 5 ? .7 : .7 + .6 * pop(seg(t, 5, 5.9)), t > 5 ? Math.sin(t * 4) * .15 : 0); letters(c, "KLACK!", 470, 230, 130, t - 5.4);
    } },
  { room: "dachboden", len: 8.5, ev: [...times(6, i => [.4 + i * 1.1, snd("tweet")]), [3.6, snd("meow")], [4.4, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const x = mix(-520, 640, soft(seg(t, 0, 4))) + (t > 6.9 ? Math.pow(t - 6.9, 2) * 420 : 0), y = 190 + Math.sin(t * 2) * 12;
      for (const s of [-1, 0, 1]) line(c, [[x + s * 300, y], [x + s * 300, y + 80]], "#8a5a28", 4);
      solid(c, () => { c.beginPath(); c.moveTo(x - 360, y + 80); for (let i = 1; i <= 12; i++) c.lineTo(x - 360 + i * 60, y + 80 + Math.sin(t * 5 - i * .7) * 9); for (let i = 12; i >= 0; i--) c.lineTo(x - 360 + i * 60, y + 220 + Math.sin(t * 5 - i * .7) * 9); c.closePath(); }, "#fff7e0", false, "#c9a66b"); words(c, "GESCHAFFT!", x, y + 152, 92, C.red);
      for (const s of [-1, 0, 1]) bird(c, x + s * 300, y, t + s, { k: 1.35 }); [["cat", 300], ["frog", 640], ["igel", 960]].forEach(([n, q], i) => { const h = t > 3.6 ? Math.abs(Math.sin(t * 6 + i)) * 46 : 0; ({ cat, frog, igel })[n](c, q, G - h, t, { k: 1.25 }); });
    } },
  { room: "kueche", len: 9, ev: [...times(8, i => [.6 + i * .6, snd("toaster")]), ...times(8, i => [1.5 + i * .6, snd("thud")]), [6.4, snd("meow")], [6.9, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      put(c, "toaster", 260, G, { k: 1.8, t, s: { t: t > .5 && (t - .6) % .6 < .25 && t < 5.2 ? t - 1 : null } });
      for (let i = 0; i < 8; i++) { const k = seg(t, .6 + i * .6, 1.5 + i * .6); if (k <= 0) continue; const ty = G - 26 - i * 43, w = t > 6.4 ? Math.sin(t * 5 + i * .3) * i * 1.4 : 0; c.save(); c.translate(mix(260, 820, k) + w, mix(G - 150, ty, k) - arc(k) * (250 - i * 8)); c.rotate(k < 1 ? k * TAU : 0); c.scale(1.9, 1.25); solid(c, () => rr(c, -17, -17, 34, 34, 9), "#f3c47c", false, "#9a6327", 5); rr(c, -11, -11, 22, 22, 6); c.fillStyle = "#ffe3ae"; c.fill(); c.restore(); }
      const k = seg(t, 5.7, 6.4), x = mix(1120, 825, k); cat(c, x + (t > 6.4 ? Math.sin(t * 5 + 2.4) * 11 : 0), mix(G, 236, soft(k)) - arc(k) * 130, t, { dir: -1, k: 1.15 }); letters(c, "LECKER!", 400, 200, 110, t - 6.7);
    } },
  { room: "rummel", len: 15, ev: [[.3, snd("hum")], [2.6, snd("tweet")], [3.6, snd("meow")], [5, snd("clack")], ...salvo(5.4, 13.6, .42), [7, snd("goal")], [12, () => { fx.confetti(); return snd("bigbell"); }]],
    draw(c, t) {
      const n = soft(seg(t, 2.5, 5)); night(c, n * .78); twinkle(c, t, 40, n); const X = 640, Y = 345, R = 220, a = t * .45;
      line(c, [[X - 130, G], [X, Y], [X + 130, G]], "#c98fd8", 18); for (const r of [R, R - 24]) { circ(c, X, Y, r); c.lineWidth = 8; c.strokeStyle = "#fff"; c.stroke(); }
      for (let i = 0; i < 8; i++) { const q = a + i * TAU / 8, x = X + Math.cos(q) * R, y = Y + Math.sin(q) * R; line(c, [[X, Y], [x, y]], "#e2b6ee", 6); }
      for (let i = 0; i < 32; i++) { const q = a + i * TAU / 32; circ(c, X + Math.cos(q) * (R - 12), Y + Math.sin(q) * (R - 12), 5); c.fillStyle = t > 5 && Math.floor(t * 4 + i) % 2 ? COL[i % 6] : "#fff6c9"; c.fill(); }
      for (let i = 0; i < 8; i++) { const q = a + i * TAU / 8, x = X + Math.cos(q) * R, y = Y + Math.sin(q) * R; c.save(); c.translate(x, y); c.scale(.72, .72); if (i % 4 === 0) cat(c, 0, 50, t); if (i % 4 === 1) frog(c, 0, 50, t, { k: 1.2 }); if (i % 4 === 2) igel(c, 0, 50, t); if (i % 4 === 3) bird(c, 0, 20, t); solid(c, () => { c.beginPath(); c.moveTo(-52, 28); c.lineTo(52, 28); c.quadraticCurveTo(46, 74, 0, 74); c.quadraticCurveTo(-46, 74, -52, 28); c.closePath(); }, COL[i % 6], false); line(c, [[-46, 28], [0, -14], [46, 28]], "#fff", 4); c.restore(); }
      circ(c, X, Y, 26); c.fillStyle = C.yellow; c.fill(); if (t > 6.6) { words(c, "50", 1090, 300, 220, C.yellow, pop(seg(t, 6.6, 7.4)) * (1 + Math.sin(t * 5) * .04), .08); letters(c, "LEVEL", 1090, 455, 84, t - 7.3); letters(c, "WOW!", 190, 330, 110, t - 9); }
    } },
  { room: "garten", len: 8, ev: [[.5, snd("snuffle")], [1.4, snd("whoosh")], [3, () => { fx.burst(960, 540, 30, "#fff", 400); return snd("domino"); }], [3.05, snd("clack")], [3.15, snd("thud")], [4, snd("squeak")], [4.3, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const k = seg(t, 1.2, 3), run = seg(t, 0, 1.2), x = mix(60, 260, run) + k * k * 700 + seg(t, 3, 4) * 130; igel(c, x, G, t, { ball: t > 1.2 && t < 4, a: t < 4 ? x / 27 : 0, k: 1.5, dir: t > 4 ? -1 : 1 });
      [[0, 0], [1, -1], [1, 1], [2, -2], [2, 0], [2, 2]].forEach(([r, q], i) => { const u = Math.max(0, t - 3 - r * .05), px = 960 + r * 46, f = u > 0, vx = 150 + i * 47, vy = 500 + i * 45, y = Math.min(0, -vy * u + 520 * u * u); at(c, { x: px + (f ? Math.min(u, 1.9) * vx * (i % 2 ? .7 : -1.2) : 0), y: G + q * 6 + y, a: f && y < 0 ? u * (i % 2 ? 7 : -7) : f ? (i % 2 ? 1.57 : -1.57) : 0 }, 1, () => { solid(c, () => { c.beginPath(); c.moveTo(-14, 0); c.quadraticCurveTo(-28, -44, -10, -72); c.quadraticCurveTo(-14, -104, 0, -106); c.quadraticCurveTo(14, -104, 10, -72); c.quadraticCurveTo(28, -44, 14, 0); c.closePath(); }, "#fff", false); line(c, [[-10, -74], [10, -74]], C.red, 6, "butt"); }); });
      letters(c, "ALLE NEUNE?", 640, 180, 100, t - 4.2); if (t > 5.6) words(c, "Na ja, sechs!", 640, 300, 60, C.purple, pop(seg(t, 5.6, 6.3)));
    } },
  { room: "bahnhof", len: 9, ev: [[.3, snd("honk")], ...times(14, i => [.6 + i * .5, () => { const x = mix(1500, -900, seg(.6 + i * .5, 0, 8)) - 70; fx.burst(x, 360, 8, "#fff", 120); return snd("puff"); }]), [3.6, snd("honk")], [4.2, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const x = mix(1500, -1400, seg(t, 0, 9)) , b = Math.abs(Math.sin(t * 9)) * 3; line(c, [[0, G - 2], [1280, G - 2]], "#76829c", 8, "butt");
      const wheel = (q, r) => { at(c, { x: q, y: G - r - 4, a: -t * 6 }, 1, () => { circ(c, 0, 0, r); c.fillStyle = C.ink; c.fill(); circ(c, 0, 0, r * .6); c.fillStyle = "#dfe5f1"; c.fill(); line(c, [[-r * .6, 0], [r * .6, 0]], "#76829c", 5); line(c, [[0, -r * .6], [0, r * .6]], "#76829c", 5); }); };
      [0, 1, 2, 3].forEach(i => { const q = x + 250 + i * 210; line(c, [[q - 120, G - 44], [q - 80, G - 44]], C.ink, 9); [() => frog(c, q, G - 96 - b, t, { dir: -1, k: 1.3 }), () => igel(c, q, G - 96 - b, t, { dir: -1, k: 1.3 }), () => hams(c, q, G - 70 - b, t), () => { for (const s of [-1, 1]) balloon(c, q + s * 34, G - 260 - b, 38, s < 0 ? C.red : C.yellow, t); cat(c, q, G - 96 - b, t, { dir: -1, k: 1.1 }); }][i](); solid(c, () => rr(c, q - 88, G - 110 - b, 176, 76, 12), COL[(i + 1) % 6], false); for (const s of [-50, 50]) wheel(q + s, 22); });
      solid(c, () => rr(c, x - 130, G - 150 - b, 180, 100, 30), C.red, false); solid(c, () => rr(c, x + 20, G - 230 - b, 110, 180, 14), C.blue, false); rr(c, x + 38, G - 208 - b, 70, 66, 8); c.fillStyle = "#dff3ff"; c.fill(); bird(c, x + 72, G - 148 - b, t, { dir: -1, k: .8 }); solid(c, () => poly(c, [[x - 92, G - 150 - b], [x - 104, G - 220 - b], [x - 44, G - 220 - b], [x - 56, G - 150 - b]]), C.ink, false); for (const s of [-90, -30]) wheel(x + s, 26); wheel(x + 74, 36); letters(c, "TSCHU TSCHU!", 640, 190, 110, t - 2.4);
    } },
  { room: "bahnhof", len: 9.8, ev: [...times(5, i => [.3 + i * .3, snd("squeak")]), [2, snd("meow")], [4.3, () => { fx.burst(640, 120, 50, C.yellow, 420); return snd("star"); }], [5, snd("pop")], [5.4, snd("pop")], [6.6, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const up = soft(seg(t, 1.7, 4.3)), down = soft(seg(t, 4.8, 6.6)), y = G - up * 300 + down * 300, x = 640 + Math.sin(t * 1.6) * 30 * up * (1 - down); for (let i = 0; i < 5; i++) { if (i === 1 && t > 5 || i === 3 && t > 5.4) continue; const k = pop(seg(t, .3 + i * .3, .9 + i * .3)); if (k > 0) { const bx = x + (i - 2) * 46, by = y - 190 - (i % 2) * 34; line(c, [[x, y - 40], [bx, by + 40]], "rgba(43,51,80,.5)", 2.5); solid(c, () => { c.beginPath(); c.ellipse(bx, by, 36 * k, 42 * k, 0, 0, TAU); }, COL[i], false, undefined, 5); shade(c, bx, by, 36 * k); } }
      cat(c, x, y, t, { k: 1.3, walk: up > 0 && down < 1 }); if (t < 4.3) bigStar(c, 640, 90, 50, 1, Math.sin(t * 3) * .2); else bigStar(c, x + 76, y - 70, 50, 1, t); frog(c, 300, G - (t > 6.6 ? Math.abs(Math.sin(t * 7)) * 60 : 0), t, { k: 1.2 }); igel(c, 980, G - (t > 6.6 ? Math.abs(Math.cos(t * 7)) * 50 : 0), t, { dir: -1, k: 1.2 }); letters(c, "STERN GEHOLT!", 640, 170, 110, t - 6.5);
    } },
  { room: "bahnhof", len: 9, ev: [...times(9, i => [.75 + i * .9, snd("tramp", { v: 500 })]), ...times(3, i => [1.2 + i * 2.7, snd("meow")]), ...times(3, i => [2.1 + i * 2.7, snd("quak")]), [6.6, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      [["cat", 300], ["frog", 640], ["igel", 980]].forEach(([n, x], i) => { const u = (t + .9 * 3 - .75 - i * .3) % .9 / .9, turn = Math.floor((t - .75 - i * .3) / .9) % 2 ? soft(u) * TAU : 0, h = arc(u) * (190 + i * 30); put(c, "trampoline", x, G, { k: 1.5, t }); at(c, { x, y: G - 74 - h, a: turn * (i % 2 ? -1 : 1) }, 1, () => ({ cat, frog, igel })[n](c, 0, 26, t, { k: 1.3, fly: true, walk: true })); });
      letters(c, "HÜPF HÜPF!", 640, 130, 120, t - 4.6);
    } },
  { room: "baustelle", len: 15, ev: [...times(3, i => [.9 + i * .7, snd("thud")]), ...times(10, i => [3.4 + i * .28, snd("ignite")]), [6.4, snd("wind")], [7, snd("puff")], [8, () => { fx.burst(640, 250, 60, null, 520); return snd("cannon"); }], [8.1, snd("meow")], ...salvo(8.6, 14, .5), [9, snd("goal")], [11.5, () => { fx.confetti(); }]],
    draw(c, t) {
      const n = soft(seg(t, 2.6, 3.4)) * (t > 8 ? .6 : 1); night(c, .7 * n); twinkle(c, t, 30, n); const out = soft(seg(t, 8, 8.5));
      [[300, 130, "#ff9fd0"], [225, 110, "#fff3df"], [150, 95, "#9fdcff"]].forEach(([w, h, f], i) => { const k = seg(t, .5 + i * .7, .9 + i * .7), y = G - [0, 130, 240][i], yy = mix(-200, y, k * k); if (k <= 0) return; solid(c, () => rr(c, 640 - w, yy - h, w * 2, h, 22), f, false); c.fillStyle = "#fff"; for (let q = -w + 24; q <= w - 20; q += 48) { circ(c, 640 + q, yy - h + 8, 25); c.fill(); } for (let q = -w + 50; q < w - 30; q += 90) bigStar(c, 640 + q, yy - h * .36, 15); });
      if (out > 0) cat(c, 640, 268 - out * 30 - Math.abs(Math.sin(t * 5)) * 24, t, { k: 1.6, walk: true }); if (out > 0) crown(c, 678, 268 - out * 30 - Math.abs(Math.sin(t * 5)) * 24 - 92, .9, .1);
      for (let i = 0; i < 10; i++) { const s = i < 5 ? i : i - 5, x = i < 5 ? 640 + (s - 2) * 100 : 640 + (s - 2) * 56, k = seg(t, 2.5, 3), y = i < 5 ? G - 246 : G - 342; if (i < 5 && Math.abs(x - 640) < 160) continue; if (k > 0 && !(i > 4 && out > 0)) put(c, "candle", x, y + 8, { k: .8, t, s: { lit: t > 3.4 + i * .28 && t < 7, out: 7 } }); }
      bird(c, mix(1400, 860, soft(seg(t, 5.8, 6.6))), 200, t, { dir: -1, k: 1.3 }); frog(c, 170, G - (out ? Math.abs(Math.sin(t * 6)) * 60 : 0), t, { k: 1.5 }); igel(c, 1110, G - (out ? Math.abs(Math.cos(t * 6)) * 50 : 0), t, { dir: -1, k: 1.5 });
      if (t > 8.8) { words(c, "100", 240, 240, 210, C.yellow, pop(seg(t, 8.8, 9.6)) * (1 + Math.sin(t * 5) * .04), -.08); letters(c, "HURRA!", 1040, 290, 100, t - 9.8); }
    } },
  { room: "baustelle", len: 9, ev: [...times(4, i => [1.1 + i * 1.2, snd("hum")]), ...times(4, i => [1.8 + i * 1.2, () => { fx.burst(355 + i * 190, 590, 12, "#d9c6a0", 200); return snd("thud"); }]), [6.2, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const i = cut(Math.floor((t - .6) / 1.2), 0, 3), u = t > 5.4 ? 1 : cut((t - .6 - i * 1.2) / 1.2), to = 355 + i * 190, x = t > 5.4 ? mix(925, 1180, soft(seg(t, 5.4, 6.2))) : mix(i ? to - 190 : 100, to, soft(seg(u, 0, .6))), low = u < .6 ? 0 : u < 1 ? 1 - Math.abs(seg(u, .6, 1) * 2 - 1) : 0;
      line(c, [[0, 92], [1280, 92]], C.orange, 22, "butt"); for (let q = 0; q < 1280; q += 50) line(c, [[q, 100], [q + 25, 84]], "#fff", 5); solid(c, () => rr(c, x - 40, 78, 80, 34, 8), C.blue, false); const hy = 170 + low * 205; line(c, [[x, 112], [x, hy]], C.ink, 5); circ(c, x, hy, 10); c.fillStyle = C.red; c.fill();
      const box = (q, y, k) => { solid(c, () => rr(c, q - 85, y - 190, 170, 190, 18), COL[k + 1], false); words(c, "TOLL"[k], q, y - 92, 150, C.red); }; for (let k = 0; k < 4; k++) { const land = .6 + k * 1.2 + .96; if (t > land) box(355 + k * 190, G - (t > 6.2 ? Math.abs(Math.sin(t * 6 - k * .7)) * 26 : 0), k); else if (k === i && t > .6 + k * 1.2 - .01) box(x, hy + 205, k); }
      frog(c, 120, G, t, { k: 1.3 }); igel(c, 1170, G, t, { dir: -1, k: 1.3 });
    } },
  { room: "baustelle", len: 9, ev: [[.5, snd("squeak")], ...times(13, i => [1.5 + i * .3, snd("clack")]), [5.6, () => { fx.confetti(); return snd("goal"); }], ...times(5, i => [5.9 + i * .5, snd("star")])],
    draw(c, t) {
      night(c, .72 - .2 * seg(t, 5.2, 5.8)); hams(c, 210, G, t, { k: 1.9, v: 2 + Math.min(t, 5) * 1.8 }); line(c, [[300, G - 30], [420, G - 20], [420, 230]], C.ink, 7); const at2 = k => ({ x: 420 + k * 800, y: 230 + arc(k) * 110 }); line(c, times(21, i => at2(i / 20)), C.ink, 6);
      for (let i = 0; i < 13; i++) { const p = at2((i + .5) / 13), on = t > 1.5 + i * .3 && !(t > 5.6 && Math.floor(t * 5 + i) % 3 === 0), f = COL[i % 6]; if (on) { c.globalAlpha = .28; circ(c, p.x, p.y + 30, 48); c.fillStyle = f; c.fill(); c.globalAlpha = 1; } rr(c, p.x - 8, p.y - 2, 16, 16, 4); c.fillStyle = "#76829c"; c.fill(); circ(c, p.x, p.y + 30, 19); c.fillStyle = on ? f : "#8089a8"; c.fill(); shade(c, p.x, p.y + 30, 19); }
      cat(c, 700, G - (t > 5.6 ? Math.abs(Math.sin(t * 6)) * 40 : 0), t, { k: 1.3, sleep: t < 3 }); frog(c, 960, G - (t > 5.6 ? Math.abs(Math.cos(t * 6)) * 50 : 0), t, { k: 1.3, dir: -1 }); letters(c, "LICHT AN!", 800, 130, 100, t - 5.5);
    } },
  { room: "strand", len: 9, ev: [...times(6, i => [.2 + i * 1.4, snd("whoosh")]), [2.2, snd("meow")], ...times(3, i => [3 + i * 1.1, snd("quak")]), [6.2, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const top = x => 470 + Math.sin(x / 150 - t * 2.2) * 42 + Math.sin(x / 67 - t * 3) * 10, wave = (off, f) => { c.beginPath(); c.moveTo(0, 720); for (let x = 0; x <= 1280; x += 32) c.lineTo(x, top(x + off * 2) + off); c.lineTo(1280, 720); c.closePath(); c.fillStyle = f; c.fill(); };
      wave(-26, "#8fd8f5"); for (let i = 0; i < 3; i++) { const k = seg(t, 3 + i * 1.1, 4.3 + i * 1.1); if (k > 0 && k < 1) frog(c, 300 + i * 330 + k * 130, 560 - arc(k) * 330, t, { fly: true, k: 1.3, a: k * 2 - 1 }); }
      const x = mix(-150, 760, soft(seg(t, 0, 5))) + seg(t, 7.4, 9) * 700, y = top(x), a = Math.atan2(top(x + 40) - top(x - 40), 80); wave(0, "#55b9ea"); at(c, { x, y: y - 8, a }, 1, () => { solid(c, () => { c.beginPath(); c.ellipse(0, 0, 120, 14, 0, 0, TAU); }, C.red, false); line(c, [[-90, 0], [90, 0]], "#fff", 5); cat(c, 0, -10, t, { k: 1.45 }); rr(c, 27, -88, 20, 12, 5); c.fillStyle = C.ink; c.fill(); rr(c, 50, -88, 20, 12, 5); c.fill(); }); wave(46, "#3a9fdb"); letters(c, "COOLE WELLE!", 640, 190, 110, t - 5.8);
    } },
  { room: "strand", len: 9, ev: [...times(7, i => [.9 + i * .9, snd(i < 6 ? "boing" : "pop")]), [6.4, () => { fx.burst(640, 260, 60, null, 480); fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      line(c, [[640, G], [640, 400]], "#fff", 10); for (let y = 405; y < 530; y += 24) line(c, [[622, y], [658, y]], "#fff", 4); const u = (t - 0) / .9, n = Math.floor(u), k = u - n, L = n % 2 === 0, x = mix(L ? 1000 : 280, L ? 280 : 1000, k), R = 34 + Math.min(n, 6) * 9;
      frog(c, 250, G - (!L && k < .25 || L && k > .8 ? 60 : 0), t, { k: 1.7, fly: !L && k < .25 }); igel(c, 1030, G - (L && k < .25 || !L && k > .8 ? 60 : 0), t, { dir: -1, k: 1.7 }); if (t < 6.35) ball(c, t > 5.4 ? mix(280, 640, seg(t, 5.4, 6.3)) : x, t > 5.4 ? mix(470, 250, soft(seg(t, 5.4, 6.3))) : 470 - arc(k) * 260, R + (t > 5.4 ? seg(t, 5.4, 6.35) * 60 : 0), t * 3); bird(c, 640, 360, t, { k: .9 }); letters(c, "PENG!", 640, 200, 150, t - 6.4);
    } },
  { room: "strand", len: 16, ev: [[.4, snd("ignite")], [1.6, snd("ignite")], [2.6, snd("wind")], [4, snd("tweet")], [5, snd("meow")], [6.2, snd("quak")], ...times(6, i => [7.2 + i * .5, snd("star")]), ...salvo(9.6, 15, .42), [10, snd("goal")], [13, () => { fx.confetti(); return snd("bigbell"); }]],
    draw(c, t) {
      const n = soft(seg(t, 5, 8)); sky(c, "#7cc8f8", "#e8f7ff"); sun(c, 1080, 130 + n * 560, 54, t); if (n) { c.globalAlpha = n; sky(c, "#171a4f", "#5b4a9c"); c.globalAlpha = 1; twinkle(c, t, 60, n); moon(c, 1060, 150 + (1 - n) * 500, 66, seg(t, 9, 10)); }
      for (let i = 0; i < 6; i++) cloud(c, ((i * 290 - t * (30 + i * 9)) % 1600 + 1600) % 1600 - 150, 120 + (i * 151) % 520, .8 + i % 3 * .35, n > .5 ? "rgba(190,180,240,.35)" : "rgba(255,255,255,.85)");
      for (let i = 0; i < 6; i++) { const k = seg(t, 7.2 + i * .5, 8.1 + i * .5); if (k > 0 && k < 1) { const x = 1240 - i * 130 - k * 420, y = 40 + i * 22 + k * 230; line(c, [[x + 120, y - 66], [x, y]], "rgba(255,246,190,.7)", 5); bigStar(c, x, y, 16); } }
      [[300, 360, 1, C.red, 0], [650, 300, 1.25, C.yellow, 1], [980, 400, .95, C.green, 2]].forEach(([x, y, k, f, i]) => { const up = soft(seg(t, .3 + i * .5, 3.4 + i * .5)), px = x + Math.sin(t * .7 + i) * 24, py = mix(980, y, up) + Math.sin(t * 1.3 + i * 2) * 16; c.save(); c.translate(px, py); c.scale(k, k); for (const s of [-34, 34]) line(c, [[s * 1.5, 40], [s, 128]], "#8a5a28", 4); flame(c, 0, 96, -.7, t); if (i === 0) frog(c, 0, 140, t, { k: 1.1 }); if (i === 1) cat(c, 0, 140, t); if (i === 2) igel(c, 0, 140, t, { dir: -1, k: 1.1 }); solid(c, () => rr(c, -46, 126, 92, 52, 12), "#dba56a", false);
        solid(c, () => { c.beginPath(); c.arc(0, -40, 104, Math.PI * .86, Math.PI * .14); c.lineTo(40, 66); c.lineTo(-40, 66); c.closePath(); }, f, false); for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 46, -40, 18, 84, s * -.1, 0, TAU); c.fillStyle = "rgba(255,255,255,.45)"; c.fill(); } shade(c, 0, -40, 102); c.restore(); });
      if (t > 9.6) { words(c, "150", 640, 150, 230, C.yellow, pop(seg(t, 9.6, 10.5)) * (1 + Math.sin(t * 5) * .04)); letters(c, "HOCH HINAUS!", 640, 630, 100, t - 11); }
    } },
  { room: "fabrik", len: 9.5, ev: [...times(6, i => [.3 + i * .9, snd("hum")]), [5.6, snd("patter")], [6, snd("patter")], [6.4, () => { fx.burst(640, 420, 60, null, 480); return snd("cannon"); }], [6.5, snd("quak")], [7, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const s = Math.min(t, 5.2) * 190; solid(c, () => rr(c, -30, 500, 1340, 36, 18), C.ink, false); for (let i = 0; i < 18; i++) { at(c, { x: 20 + i * 76, y: 518, a: s / 14 }, 1, () => { circ(c, 0, 0, 13); c.fillStyle = "#dfe5f1"; c.fill(); line(c, [[-9, 0], [9, 0]], "#76829c", 4); }); }
      for (let i = 0; i < 7; i++) { const x = 1240 - i * 220 + s - 1588 + 1200, mine = i === 1, w = mine && t > 5.4 ? Math.sin(t * 40) * 6 * seg(t, 5.4, 6.3) : 0, px = mine ? mix(-348 + 980, 640, 1) - 980 + Math.min(980, s * .992) + w : x; if (px < -120 || px > 1400 || i > 4) continue; const k = mine ? 1.45 : 1, open = mine ? soft(seg(t, 6.4, 6.9)) : 0; if (open) frog(c, px, 470 - arc(seg(t, 6.4, 7.6)) * 260 - (t > 7.6 ? Math.abs(Math.sin(t * 7)) * 50 : 0), t, { k: 2.2, fly: t < 7.6 });
        c.save(); c.translate(px, 496); c.scale(k, k); solid(c, () => rr(c, -60, -100, 120, 100, 10), COL[i % 6], false); c.fillStyle = "#fff"; c.fillRect(-11, -100, 22, 100); at(c, { x: open * 700, y: -100 - open * 560, a: open * 5 }, 1, () => { solid(c, () => rr(c, -66, -20, 132, 26, 8), COL[(i + 1) % 6], false); for (const q of [-1, 1]) { c.beginPath(); c.ellipse(q * 20, -32, 20, 12, q * .5, 0, TAU); c.fillStyle = "#fff"; c.fill(); } }); c.restore(); }
      letters(c, "ÜBERRASCHUNG!", 640, 130, 104, t - 6.8);
    } },
  { room: "fabrik", len: 9.5, ev: [[.9, snd("clack")], [1.8, snd("bell")], [2.7, snd("boing")], [3.6, snd("ignite")], [4.4, () => { fx.burst(300, 470, 24, "#fff", 300); return snd("cannon"); }], [5.9, () => { fx.burst(1020, 330, 40, null, 420); return snd("bigbell"); }], [6.4, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const pts = [[0, 1160, 130], [.9, 930, 190], [1.8, 690, 200], [2.7, 420, 330], [3.5, 230, 500]]; for (const [x, y, a] of [[1060, 190, -.2], [800, 244, -.1]]) at(c, { x, y, a }, 1, () => solid(c, () => rr(c, -110, -10, 220, 20, 9), C.blue, false)); put(c, "bell", 690, 90, { k: 1.3, t, s: { t: t > 1.8 ? 1.8 : null, swing: t > 1.8 ? Math.sin(t * 12) * Math.exp(1.8 - t) * .5 : 0 } }); put(c, "bumper", 420, 376, { k: 1.2, t, s: { t: t > 2.7 ? 2.7 : null } });
      if (t < 3.5) { let i = 0; while (i < 3 && t > pts[i + 1][0]) i++; const [a, x, y] = pts[i], [b, p, q] = pts[i + 1], k = seg(t, a, b); ball(c, mix(x, p, k), mix(y, q, k * k) - (i > 1 ? arc(k) * 70 : 0) , 26); }
      const k = seg(t, 4.4, 5.9); at(c, { x: 210, y: 540, a: -.5 + (t > 4.4 && t < 4.6 ? .08 : 0) }, 1, () => { solid(c, () => rr(c, -60, -48, 190, 96, 40), C.ink, false); rr(c, 118, -54, 24, 108, 10); c.fillStyle = C.red; c.fill(); }); circ(c, 200, 560, 44); c.fillStyle = "#b57c43"; c.fill(); circ(c, 200, 560, 16); c.fillStyle = C.yellow; c.fill();
      solid(c, () => rr(c, 1012, 330, 14, 270, 5), C.wood, false); if (k > 0) igel(c, k < 1 ? mix(310, 1000, k) : 1020 , k < 1 ? mix(480, 330, k) - arc(k) * 190 : 330, t, { ball: k < 1, a: k * 14, k: 1.5 }); if (k >= 1) solid(c, () => poly(c, [[1026, 180 + 0], [1150, 215], [1026, 250]]), C.red, false); line(c, [[1019, 332], [1019, 170]], C.woodDark, 9); letters(c, "VOLLTREFFER!", 590, 250, 104, t - 6.2);
    } },
  { room: "weltraum", len: 9, ev: [[.3, snd("wind")], ...times(5, i => [1 + i * 1.3, () => { fx.burst(260 + i * 180, 560, 10, "#d8d4ea", 130); return snd("tramp", { v: 200 }); }]), [3, snd("meow")], [6.9, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      sky(c, "#14164a", "#4b3f8f"); twinkle(c, t, 70); circ(c, 1050, 170, 90); c.fillStyle = "#57b8f0"; c.fill(); c.fillStyle = "#6fd48f"; for (const [x, y, r] of [[1020, 140, 32], [1085, 190, 38], [1030, 220, 18]]) { circ(c, x, y, r); c.fill(); } shade(c, 1050, 170, 90); c.beginPath(); c.ellipse(640, 850, 1000, 290, 0, 0, TAU); c.fillStyle = "#c9c4de"; c.fill(); for (const [x, y, r] of [[180, 660, 50], [560, 620, 36], [930, 670, 60]]) { c.beginPath(); c.ellipse(x, y, r, r * .32, 0, 0, TAU); c.fillStyle = "#aaa4c6"; c.fill(); }
      const helm = (x, y, r) => { circ(c, x, y, r); c.fillStyle = "rgba(190,230,255,.3)"; c.fill(); c.lineWidth = 5; c.strokeStyle = "#fff"; c.stroke(); c.beginPath(); c.arc(x, y, r * .75, Math.PI * 1.1, Math.PI * 1.4); c.stroke(); }; const u = cut((t - 1) / 1.3, 0, 4), n = Math.floor(u), k = u - n, x = 260 + u * 180, y = 565 - arc(k) * 230; cat(c, x, y, t, { k: 1.5, walk: k > 0, a: 0 }); helm(x + 37, y - 58, 50); const fx2 = 200 + seg(t, 2, 8) * 560, fy = 300 + Math.sin(t) * 40; at(c, { x: fx2, y: fy, a: t * .6 }, 1, () => { frog(c, 0, 20, t, { k: 1.2, fly: true }); helm(0, -12, 44); });
      line(c, [[1090, 575], [1090, 400]], "#fff", 7); const f = soft(seg(t, 6.2, 6.8)); c.fillStyle = C.red; c.fillRect(1094, 404, 130 * f, 78); if (f > .8) bigStar(c, 1158, 443, 26, f); letters(c, "MONDHÜPFER!", 560, 140, 104, t - 6.7);
    } },
  { room: "weltraum", len: 10, ev: [[.3, snd("hum")], [1, snd("hum")], [2.2, snd("whoosh")], [2.6, snd("meow")], ...times(5, i => [4.2 + i * .35, snd("clack")]), [6.6, snd("whoosh")], [7.6, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      night(c, .45); twinkle(c, t, 30); const x = t < 8.6 ? mix(-250, 640, soft(seg(t, 0, 2))) : 640 + Math.pow(t - 8.6, 2) * 900, y = 190 + Math.sin(t * 3) * 10, beam = Math.min(seg(t, 2, 2.3), 1 - seg(t, 7.6, 7.9)), up = soft(seg(t, 2.5, 3.9)) * (1 - soft(seg(t, 6.3, 7.5)));
      if (beam > 0) { c.globalAlpha = beam * .55; poly(c, [[x - 70, y + 30], [x + 70, y + 30], [x + 210, G], [x - 210, G]]); c.fillStyle = "#c9ffb0"; c.fill(); c.globalAlpha = 1; } const inside = t > 3.9 && t < 6.3; if (!inside) { const cy = mix(G, y + 60, up), k = mix(1.4, .5, up); cat(c, 640, cy, t, { k, sleep: t < 2.2, walk: up > 0 }); if (t > 5) { at(c, { x: 640 + 34 * k, y: cy - 62 * k, a: .1 }, 1, () => { c.scale(k, k); solid(c, () => poly(c, [[-24, 0], [0, -58], [24, 0]]), C.purple, false); bigStar(c, 0, -58, 12); for (const q of [-12, 2]) bigStar(c, q, -12 - (q > 0 ? 14 : 0), 5); }); } }
      at(c, { x, y: y + (inside ? Math.sin(t * 34) * 5 : 0), a: Math.sin(t * 2) * .06 }, 1, () => { c.beginPath(); c.arc(0, -10, 78, Math.PI, 0); c.closePath(); c.fillStyle = "rgba(190,240,255,.75)"; c.fill(); c.lineWidth = 4; c.strokeStyle = "#fff"; c.stroke(); for (const s of [-1, 1]) { circ(c, s * 26, -40, 19); c.fillStyle = C.green; c.fill(); circ(c, s * 26, -42, 10); c.fillStyle = "#fff"; c.fill(); circ(c, s * 26, -38, 5); c.fillStyle = C.ink; c.fill(); } solid(c, () => { c.beginPath(); c.ellipse(0, 8, 170, 38, 0, 0, TAU); }, "#b9a8ff", false); for (let i = -3; i < 4; i++) { circ(c, i * 42, 12, 9); c.fillStyle = Math.floor(t * 6 + i + 9) % 2 ? C.yellow : C.red; c.fill(); } }); frog(c, 250, G, t, { k: 1.3 }); igel(c, 1040, G, t, { dir: -1, k: 1.3 }); letters(c, "SCHICKER HUT!", 640, 340, 100, t - 7.5);
    } },
  // Level 200: fünf Akte
  { room: "weltraum", len: 31, ev: [[.3, snd("snuffle")], ...times(5, i => [.8 + i * .8, snd("hum")]), [4.6, snd("clack")], ...[5, 6, 7].map(x => [x, snd("plop", { n: x - 5 })]), [8, () => { fx.burst(640, 560, 60, "#fff", 420); return snd("cannon"); }], ...times(5, i => [8.2 + i * .5, snd("whoosh")]), ...times(5, i => [11 + i * .8, snd("star")]), [15.6, () => { fx.burst(860, 420, 30, "#fff3c4", 300); return snd("thud"); }], [16.4, snd("meow")], [17, snd("quak")], [18.2, snd("whoosh")], [19.4, snd("goal")], ...salvo(19.7, 29.5, .33), [21, () => { fx.confetti(); return snd("bigbell"); }], [25, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const go = t - 8;
      if (t < 8) { night(c, .2); line(c, [[520, G], [520, 210]], C.steelDark, 16); for (let y = 240; y < G; y += 60) line(c, [[500, y], [540, y + 30]], C.steelDark, 6); const sh = t > 7 ? Math.sin(t * 50) * 3 : 0; rocket(c, 640 + sh, 456, 2.1, 0, t, t > 7.4);
        [["cat", 0], ["frog", 1], ["igel", 2]].forEach(([n, i]) => { const x = mix(-90 - i * 120, 575 - i * 20, soft(seg(t, .2 + i * .3, 3 + i * .5))), k = seg(t, 3 + i * .5, 3.5 + i * .5); if (k < 1) ({ cat, frog, igel })[n](c, mix(x, 640, k), mix(G, 410, k) - arc(k) * 100, t, { k: 1.4 * (1 - k * .6), walk: true, fly: k > 0 }); }); if (t > 4.6) cat(c, 634, 424, t, { k: .55 }); for (let i = 0; i < 3; i++) { const u = t - 5 - i; if (u > 0 && u < 1) words(c, String(3 - i), 1000, 300, 300, COL[i], pop(seg(u, 0, .5)) * (1 - seg(u, .8, 1))); } return; }
      if (t < 15.2) { const k = seg(go, 0, 2.4); sky(c, "#7cc8f8", "#e8f7ff"); c.globalAlpha = k; sky(c, "#0e1040", "#40368a"); c.globalAlpha = 1; for (let i = 0; i < 50; i++) { const q = (i * 97 + t * (260 + i * 9)) % 760 - 20; c.globalAlpha = k; line(c, [[(i * 397) % 1280, q], [(i * 397) % 1280, q + 16 + i % 20]], "#fff", 2 + i % 2); } c.globalAlpha = 1; for (let i = 0; i < 6; i++) cloud(c, (i * 260) % 1300, -200 + i * 90 + go * 620, 1.2);
        const pl = (a, x, r, f, ring) => { const y = -250 + (t - a) * 300; if (y < -240 || y > 950) return; if (ring) { c.beginPath(); c.ellipse(x, y, r * 1.7, r * .4, -.3, 0, TAU); c.lineWidth = 16; c.strokeStyle = "#ffe0a0"; c.stroke(); } circ(c, x, y, r); c.fillStyle = f; c.fill(); shade(c, x, y, r); }; pl(9.6, 220, 90, "#ff9f7a"); pl(10.6, 1060, 110, "#ffcf6a", true); pl(12, 200, 120, "#8fd0ff"); for (let i = 0; i < 5; i++) bigStar(c, 640 + Math.sin((11 + i * .8) * 1.4) * 130, 330 - 110 - (11 + i * .8 - t) * 420, 34, t > 11 + i * .8 ? 0 : 1, t * 2);
        const x = 640 + Math.sin(t * 1.4) * 130; rocket(c, x, mix(456, 380, k), 1.7, Math.cos(t * 1.4) * .2, t, true); cat(c, x - 6, mix(456, 380, k) - 24, t, { k: .46 }); return; }
      const u = t - 15.2; sky(c, "#0e1040", "#40368a"); twinkle(c, t, 70); const R = mix(900, 250, soft(seg(t, 18.2, 19.4))), mx = 640, my = mix(1330, 400, soft(seg(t, 18.2, 19.4)));
      moon(c, mx, my, R, seg(t, 19.2, 19.8)); if (t < 18.2) { const l = soft(seg(u, 0, .5)); rocket(c, 860, mix(-150, 330, l), 1.4, 0, t, l < 1); [["cat", 0], ["frog", 1], ["igel", 2]].forEach(([n, i]) => { const k = seg(u, .7 + i * .25, 1.3 + i * .25); if (k > 0) ({ cat, frog, igel })[n](c, mix(860, 640 - i * 170, k), mix(400, 436 + i * 24, k) - arc(k) * 150 - (k >= 1 ? Math.abs(Math.sin(t * 4 + i)) * 60 : 0), t, { k: 1.4, fly: true, walk: true }); }); return; }
      const b = i => t > 19 ? Math.abs(Math.sin(t * 5 + i * 1.1)) * 34 : 0; if (t > 19) { for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + t * .5, r = 320 + Math.sin(t * 2 + i) * 14; bigStar(c, 640 + Math.cos(a) * r * 1.5, 400 + Math.sin(a) * r * .9, 20, pop(seg(t, 19 + i * .08, 19.8 + i * .08)), t); } }
      if (t > 19.3) { for (const x of [190, 375, 905, 1110]) cloud(c, x - 8, 596, 1.15); cat(c, 190, 585 - b(0), t, { k: 1.8 }); frog(c, 380, 590 - b(1), t, { k: 1.7 }); igel(c, 910, 590 - b(2), t, { k: 1.7, dir: -1 }); hams(c, 1110, 590, t, { k: 1.4 }); for (const s of [0, 1, 2, 3]) bird(c, 640 + Math.cos(t * .9 + s * 1.57) * 520, 190 + Math.sin(t * .9 + s * 1.57) * 110, t + s, { k: 1.2, dir: Math.sin(t * .9 + s * 1.57) > 0 ? -1 : 1 }); crown(c, 232, 585 - b(0) - 100, 1.1, .1); }
      if (t > 20) { words(c, "200", 640, 180, 270, C.yellow, pop(seg(t, 20, 21)) * (1 + Math.sin(t * 5) * .04)); } if (t > 22.5) letters(c, "MEISTER-SCHUBSER!", 640, 662, 100, t - 22.5, 70);
    } },
  { room: "labor", len: 9, ev: [...times(4, i => [.5 + i * .6, snd("plop", { n: i % 3 })]), [3, () => { fx.burst(640, 470, 40, C.green, 300); return snd("puff"); }], [3.3, snd("squeak")], [4.6, () => { fx.burst(640, 420, 40, C.purple, 360); return snd("puff"); }], [4.9, snd("meow")], [6.3, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const k = t < 3 ? 1.5 : t < 4.6 ? mix(1.5, .45, pop(seg(t, 3, 3.6))) : t < 6.2 ? mix(.45, 3.6, pop(seg(t, 4.6, 5.4))) : mix(3.6, 1.7, pop(seg(t, 6.2, 6.8))); for (const [x, f, i] of [[250, C.green, 0], [1030, C.purple, 1]]) { solid(c, () => { c.beginPath(); c.moveTo(x - 24, 360); c.lineTo(x + 24, 360); c.lineTo(x + 24, 430); c.lineTo(x + 96, 585); c.quadraticCurveTo(x + 98, 600, x + 80, 600); c.lineTo(x - 80, 600); c.quadraticCurveTo(x - 98, 600, x - 96, 585); c.lineTo(x - 24, 430); c.closePath(); }, "#e8f8ff", false); poly(c, [[x - 54, 500], [x + 54, 500], [x + 90, 590], [x - 90, 590]]); c.fillStyle = f; c.fill(); for (let b = 0; b < 6; b++) { const q = (t * .7 + b * .17 + i * .4) % 1; c.globalAlpha = 1 - q; circ(c, x + Math.sin(b * 9) * 26, 560 - q * 330, 6 + b % 3 * 4); c.fillStyle = f; c.fill(); c.globalAlpha = 1; } }
      cat(c, 620, G - (t > 6.4 ? Math.abs(Math.sin(t * 6)) * 30 : 0), t, { k, walk: t > 6.4 }); bird(c, 900, 250 + Math.sin(t * 2) * 20, t, { dir: -1, k: 1.2 }); letters(c, "HOKUSPOKUS!", 640, 150, 116, t - 6.2);
    } },
  { room: "labor", len: 9.5, ev: [[.5, snd("clack")], ...times(4, i => [1.2 + i * .7, snd("star")]), [4.4, () => { fx.burst(640, 400, 50, "#fff", 420); return snd("ignite"); }], [5.4, () => { fx.confetti(); return snd("goal"); }], [6.5, snd("star")], [7.5, snd("star")]],
    draw(c, t) {
      night(c, .8 * seg(t, 0, .5)); const P = [[150, 500], [420, 160], [860, 160], [1130, 500], [640, 400]], n = cut((t - .6) / .8, 0, 4); for (let i = 0; i < Math.floor(n + .999); i++) { const k = cut(n - i), [a, b] = P[i], [p, q] = P[i + 1]; for (const [w, o] of [[34, .2], [16, .4], [6, .9]]) line(c, [[a, b], [mix(a, p, k), mix(b, q, k)]], `rgba(255,228,110,${o})`, w, "butt"); }
      if (n >= 4) { const u = soft(seg(t, 3.9, 4.8)); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + (t - 3.9) * .5; c.globalAlpha = .55; c.beginPath(); c.moveTo(640, 400); c.arc(640, 400, 760 * u, a, a + TAU / 24); c.closePath(); c.fillStyle = COL[i % 6]; c.fill(); } c.globalAlpha = 1; }
      put(c, "sunlamp", 130, 520, { a: -.9, k: 1.5, t, s: { path: null } }); for (const [x, y, a] of [[420, 160, -.45], [860, 160, .45], [1130, 500, -1.35]]) put(c, "mirror", x, y, { a, k: 1.5, t }); at(c, { x: 640, y: 400, a: t }, 1, () => solid(c, () => poly(c, times(6, i => [Math.cos(i * TAU / 6) * 58, Math.sin(i * TAU / 6) * 58])), "#e8f8ff", false, "#8cbbe0")); shade(c, 640, 400, 56); if (t > 4.4) { frog(c, 330, G - Math.abs(Math.sin(t * 6)) * 50, t, { k: 1.4 }); cat(c, 900, G - Math.abs(Math.cos(t * 6)) * 40, t, { dir: -1, k: 1.3 }); } letters(c, "LICHTERTANZ!", 640, 230, 116, t - 5.2);
    } },
  { room: "labor", len: 9.5, ev: [...times(5, i => [.5 + i * .5, snd("quak")]), ...times(8, i => [3.2 + i * .25, snd("plop", { n: i % 3 })]), [5.4, snd("bell")], [5.9, snd("honk")], [6.6, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      const lv = [[-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0]], pyr = [[-1, 0], [0, 0], [1, 0], [-.5, 1], [.5, 1]]; lv.forEach(([a], i) => { const k = soft(seg(t, .2 + i * .5, .8 + i * .5)), u = soft(seg(t, 3 + i * .3, 3.8 + i * .3)), [p, q] = pyr[i], w = t > 5 ? Math.sin(t * 4) * (q + 1) * 5 : 0; frog(c, mix(mix(-120, 640 + a * 170, k), 640 + p * 118, u) + w, G - arc(k) * 120 - u * q * 88 - arc(u) * 110, t, { k: 1.9, fly: k < 1 || u > 0 && u < 1 }); });
      const k = seg(t, 4.8, 5.5); if (k > 0) hams(c, mix(1400, 640, k) + Math.sin(t * 4) * (k >= 1 ? 15 : 0), mix(300, G - 172, k) - arc(k) * 170, t, { k: 1.25 }); igel(c, 170, G, t, { k: 1.4 }); cat(c, 1120, G, t, { dir: -1, k: 1.3 }); letters(c, "FROSCHTURM!", 640, 160, 120, t - 6.4);
    } },
  { room: "schloss", len: 9.5, ev: [[.3, snd("honk")], [.9, snd("honk")], ...times(6, i => [1.2 + i * .45, snd("patter")]), [4.9, snd("star")], [5.4, () => { fx.burst(640, 380, 40, C.yellow, 380); return snd("quak"); }], [6.1, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t) {
      solid(c, () => poly(c, [[430, G], [480, 540], [800, 540], [850, G]]), C.red, false); for (const s of [-1, 1]) { const x = 640 + s * 460; solid(c, () => poly(c, [[x, 440], [x - s * 130, 400], [x - s * 130, 490], [x, 462]]), C.yellow, false); (s < 0 ? cat : igel)(c, x + s * 30, G, t, { dir: -s, k: 1.5 }); }
      const k = soft(seg(t, 1, 4)), hop = Math.abs(Math.sin(seg(t, 1, 4) * Math.PI * 6)) * 36, x = mix(-90, 640, k), y = mix(G, 540, seg(t, 3, 4)) - hop - (t > 6 ? Math.abs(Math.sin(t * 6)) * 40 : 0); solid(c, () => { c.beginPath(); c.moveTo(x - 18, y - 52); c.lineTo(x + 20, y - 52); c.lineTo(x + 30, y); c.quadraticCurveTo(x - 50, y + 10, x - 120, y + 2 - Math.sin(t * 5) * 6); c.closePath(); }, C.purple, false); frog(c, x, y, t, { k: 2, fly: hop > 5 });
      const d = seg(t, 4, 5.4), cy = d < 1 ? mix(-60, 540 - 80, soft(d)) : y - 82; crown(c, x + 4, cy, 1.5); if (d < 1) for (const s of [-1, 1]) bird(c, x + 4 + s * 60, cy - 40, t + s, { k: 1, dir: -s }); letters(c, "FROSCHKÖNIG!", 640, 190, 120, t - 6);
    } },
  // Level 250: Reise durch alle Räume und großes Fest
  { room: "schloss", len: 30, rooms: ["garage", "werkstatt", "dachboden", "kueche", "rummel", "garten", "bahnhof", "baustelle", "strand", "fabrik", "weltraum", "labor", "schloss"], ev: [[.2, snd("thud")], ...times(12, i => [1 + i * .9, () => { fx.burst(640, 400, 14, COL[i % 6], 320); return snd(["boing", "whoosh", "domino", "bell"][i % 4]); }]), [12.6, () => { fx.burst(640, 480, 60, "#fff", 500); return snd("bigbell"); }], ...times(6, i => [13.4 + i * .5, snd(["meow", "quak", "snuffle", "squeak", "tweet", "star"][i])]), [17, snd("goal")], ...salvo(17.6, 28.6, .33), [18.4, () => { fx.confetti(); return snd("bigbell"); }], [23, () => { fx.confetti(); return snd("goal"); }]],
    draw(c, t, f) {
      const n = f.bgs.length - 1;
      if (t < 12.6) { const u = cut((t - .6) / .9, 0, n), i = Math.min(n, Math.floor(u)), k = soft(seg(u - i, .45, 1)); c.drawImage(f.bgs[i], -k * 1280, 0, 1280, 720); if (k > 0 && i < n) c.drawImage(f.bgs[i + 1], 1280 - k * 1280, 0, 1280, 720); const r = 60 + Math.min(u, 12) * 9, x = 640 + Math.sin(t * 2) * 30, y = G - r - Math.abs(Math.sin((t - .6) * Math.PI / .9)) * 70; ball(c, x, y, r, t * 5); [["frog", -1], ["igel", -2], ["cat", -3]].forEach(([a, q], j) => { const s = seg(t, 1 + j * 2.6, 2 + j * 2.6); ({ cat, frog, igel })[a](c, mix(-150, x + q * 105 - r, soft(s)), G - Math.abs(Math.sin(t * 7 + j)) * 34, t, { k: 1.3, walk: true, fly: true }); }); bird(c, mix(1400, 980, soft(seg(t, 8, 10))), 220 + Math.sin(t * 3) * 20, t, { k: 1.4, dir: 1 }); return; }
      const d = soft(seg(t, 15.5, 17.4)); night(c, .74 * d); twinkle(c, t, 50, d); const open = pop(seg(t, 12.6, 13.6)); for (let i = 0; i < 16; i++) { const a = i * TAU / 16 + t * .25; c.globalAlpha = .22 * open; c.beginPath(); c.moveTo(640, 330); c.arc(640, 330, 800, a, a + TAU / 32); c.closePath(); c.fillStyle = COL[i % 6]; c.fill(); } c.globalAlpha = 1;
      solid(c, () => rr(c, 400, 520, 480, 80, 16), C.purple, false); solid(c, () => rr(c, 490, 450, 300, 74, 16), C.red, false); const j = i => t > 17 ? Math.abs(Math.sin(t * 5 + i * 1.1)) * 32 : 0, come = i => pop(seg(t, 13.3 + i * .5, 14.1 + i * .5)), A = [[cat, 640, 452, 1.7], [frog, 455, 522, 1.6], [igel, 825, 522, 1.6], [hams, 220, G, 1.5], [bird, 1060, 430, 1.6]]; A.forEach(([fn, x, y, k], i) => { const s = come(i); if (s > 0) { fn(c, x, y - (i < 3 ? j(i) : 0), t, { k: k * s, dir: i === 2 || i === 4 ? -1 : 1 }); if (i < 3) crown(c, x + [41, 4, -14][i], y - j(i) - [96, 70, 82][i], s, 0); } }); put(c, "toaster", 1060, G, { k: 1.5 * Math.max(.01, come(4)), t, s: {} }); for (let i = 0; i < 6; i++) balloon(c, 70 + i * 228, 660 - ((t - 14) * 46 + i * 97) % 760 + 60, 34, COL[i], t);
      if (t > 17.6) words(c, "250", 640, 180, 280, C.yellow, pop(seg(t, 17.6, 18.6)) * (1 + Math.sin(t * 5) * .04)); if (t > 20) letters(c, "ALLES GESCHAFFT!", 640, 652, 104, t - 20, 72);
    } }
];
export const COUNT = F.length;

/** Spielt Film n über dem laufenden Bildschirm. done() kommt genau einmal: am Ende oder nach "Weiter". */
export function film(app, n, done) {
  const f = F[(n - 1) % F.length], run = { bgs: [] }, todo = [...f.ev].sort((a, b) => a[0] - b[0]), old = document.body.dataset.room; let t = 0, bg, next = 0, over = false;
  const box = el("div", "film"), b = btn("next", "Weiter", () => end(), "txt small skip"); b.hidden = true; box.append(b); app.ui.append(box); app.ui.classList.add("cinema"); document.body.dataset.room = f.room; fx.clear();
  const me = {
    get time() { return t; }, name: n,
    resize() { bg = app.layer(c => room(c, f.room)); run.bgs = (f.rooms || []).map(r => app.layer(c => room(c, r))); },
    frame(ctx, dt) {
      t += dt; while (next < todo.length && todo[next][0] <= t) { const e = todo[next++][1], s = typeof e === "function" ? e() : e; if (s) app.sound(s); }
      if (t > 1.2) b.hidden = false; ctx.save(); ctx.drawImage(bg, 0, 0, 1280, 720); f.draw(ctx, t, run); ctx.restore(); fx.draw(ctx, dt);
      const dark = Math.max(1 - t / .35, (t - f.len + .4) / .4); if (dark > 0) { ctx.fillStyle = `rgba(255,255,255,${Math.min(1, dark)})`; ctx.fillRect(0, 0, 1280, 720); } if (t >= f.len) end();
    },
    close() { over = true; box.remove(); app.ui.classList.remove("cinema"); document.body.dataset.room = old; fx.clear(); }
  };
  function end() { if (over) return; me.close(); done(); }
  me.resize(); return me;
}
