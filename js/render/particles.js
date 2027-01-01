import { C, TAU } from "./draw.js";
const COL = [C.red, C.blue, C.yellow, C.green, C.purple, C.orange], MAX = 160;
let list = [];
export function clear() { list = []; }
function add(p) { if (list.length < MAX) list.push(p); }
export function burst(x, y, n, color, speed = 260) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = speed * (.4 + Math.random() * .6); add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 3 + Math.random() * 4, c: color || COL[i % 6], t: .6, d: .6, g: 500 }); } }
/** Feuerwerk: Kugel aus Funken, die langsam verglüht */
export function fire(x, y, n, color) { for (let i = 0; i < n; i++) { const a = i / n * TAU * 2, s = (i % 2 ? 250 : 140) * (.85 + Math.random() * .3); add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 4 + Math.random() * 3, c: i % 5 ? color : "#fff", t: 1.2, d: 1, g: 150 }); } }
export function confetti() { for (let i = 0; i < 110; i++) add({ x: Math.random() * 1280, y: -20 - Math.random() * 260, vx: Math.random() * 80 - 40, vy: 150 + Math.random() * 160, r: 6 + Math.random() * 5, c: COL[i % 6], t: 4.2, d: 1, g: 0, w: Math.random() * 6, q: 1 }); }
export function draw(ctx, dt) {
  list = list.filter(p => (p.t -= dt) > 0);
  for (const p of list) { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; ctx.globalAlpha = Math.min(1, p.t / p.d); ctx.fillStyle = p.c;
    if (p.q) { p.w += dt * 5; ctx.save(); ctx.translate(p.x + Math.sin(p.w) * 12, p.y); ctx.rotate(p.w); ctx.scale(1, Math.cos(p.w * 1.3)); ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 1.6); ctx.restore(); } else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill(); } }
  ctx.globalAlpha = 1;
}
