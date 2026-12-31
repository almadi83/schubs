// Blasse, unscharfe Räume. Werden einmal vorab gezeichnet.
import { rr, circ, line, poly, TAU } from "./draw.js";
const W = 1280, H = 720, FLOOR = 600;
const BASE = {
  garage: { wall: ["#eef4fb", "#dfe9f5"], floor: ["#cfd9e8", "#b9c6da"], ink: "#a9bcd6" },
  werkstatt: { wall: ["#fdf4e7", "#f6e8d2"], floor: ["#e6d2b4", "#d3ba96"], ink: "#dcc29b" },
  dachboden: { wall: ["#f3eefa", "#e5dcf2"], floor: ["#d3c5e2", "#bdaccf"], ink: "#c3b1da" },
  garten: { wall: ["#d9f0fc", "#eefaf1"], floor: ["#b9e2b0", "#97cc90"], ink: "#a9d8b4" }
};
const DECO = {
  garage(c, k) {
    c.globalAlpha = .38; rr(c, 760, 200, 400, 400, 12); c.fillStyle = k; c.fill();
    for (let i = 0; i < 6; i++) { c.globalAlpha = .35; rr(c, 775, 215 + i * 64, 370, 54, 6); c.fillStyle = "#fff"; c.fill(); }
    c.globalAlpha = .4; for (const y of [230, 360]) line(c, [[90, y], [470, y]], k, 12);
    for (const [x, y, w, h] of [[120, 170, 60, 54], [200, 186, 40, 38], [380, 160, 60, 64], [150, 300, 90, 54], [330, 314, 50, 40]]) { rr(c, x, y, w, h, 8); c.fillStyle = k; c.fill(); }
    for (const [x, y] of [[180, 535], [320, 535], [250, 420]]) { circ(c, x, y, 58); c.lineWidth = 26; c.strokeStyle = k; c.stroke(); }
  },
  werkstatt(c, k) {
    c.globalAlpha = .35; rr(c, 120, 120, 620, 260, 14); c.fillStyle = k; c.fill();
    c.globalAlpha = .6; for (let x = 150; x < 730; x += 38) for (let y = 145; y < 370; y += 38) { circ(c, x, y, 3.5); c.fillStyle = "#fff"; c.fill(); }
    c.globalAlpha = .5; line(c, [[230, 190], [230, 310]], "#fff", 14); rr(c, 196, 170, 68, 32, 8); c.fillStyle = "#fff"; c.fill();
    line(c, [[380, 230], [380, 330]], "#fff", 14); c.beginPath(); c.arc(380, 200, 28, .8, 5.5); c.lineWidth = 15; c.strokeStyle = "#fff"; c.stroke();
    poly(c, [[500, 180], [660, 200], [660, 240], [500, 260]]); c.fillStyle = "#fff"; c.fill();
    c.globalAlpha = .4; rr(c, 700, 440, 480, 30, 8); c.fillStyle = k; c.fill(); for (const x of [730, 1120]) { rr(c, x, 460, 28, 140, 4); c.fill(); }
    circ(c, 980, 180, 70); c.lineWidth = 12; c.strokeStyle = k; c.stroke(); line(c, [[980, 180], [980, 135]], k, 8); line(c, [[980, 180], [1012, 195]], k, 8);
  },
  dachboden(c, k) {
    c.globalAlpha = .4; line(c, [[-40, 330], [640, -90], [1320, 330]], k, 46); line(c, [[240, 150], [1040, 150]], k, 26);
    c.globalAlpha = .5; circ(c, 640, 270, 84); c.fillStyle = "#fff8dc"; c.fill(); c.lineWidth = 16; c.strokeStyle = k; c.stroke(); line(c, [[640, 190], [640, 350]], k, 9); line(c, [[560, 270], [720, 270]], k, 9);
    c.globalAlpha = .22; poly(c, [[575, 320], [705, 320], [900, 600], [560, 600]]); c.fillStyle = "#fff3b8"; c.fill();
    c.globalAlpha = .33; for (const [x, y, w, h] of [[70, 470, 170, 130], [110, 370, 120, 100], [1010, 440, 190, 160], [1050, 350, 110, 90]]) { rr(c, x, y, w, h, 8); c.fillStyle = k; c.fill(); line(c, [[x + 12, y + h / 3], [x + w - 12, y + h / 3]], "#fff", 6); }
  },
  garten(c, k) {
    c.globalAlpha = .6; circ(c, 1080, 170, 60); c.fillStyle = "#fff3b8"; c.fill();
    c.globalAlpha = .75; c.fillStyle = "#fff"; for (const [x, y, s] of [[240, 170, 1], [700, 130, 1.3]]) for (const [a, b, r] of [[0, 0, 36], [42, -14, 44], [88, 0, 34]]) { circ(c, x + a * s, y + b * s, r * s); c.fill(); }
    c.globalAlpha = .45; c.fillStyle = k; for (let x = -20; x < 1320; x += 92) { circ(c, x, 500, 74); c.fill(); } c.fillRect(0, 500, 1280, 110);
    c.globalAlpha = .55; c.fillStyle = "#fff"; for (let x = 10; x < 1280; x += 58) { rr(c, x, 480, 34, 130, 14); c.fill(); } c.fillRect(0, 515, 1280, 14); c.fillRect(0, 565, 1280, 14);
  }
};
export function room(ctx, name, blur = true) {
  const b = BASE[name];
  let g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, b.wall[0]); g.addColorStop(1, b.wall[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); if (blur && "filter" in ctx) ctx.filter = "blur(4px)"; DECO[name](ctx, b.ink); ctx.restore(); ctx.globalAlpha = 1;
  g = ctx.createLinearGradient(0, FLOOR, 0, H); g.addColorStop(0, b.floor[0]); g.addColorStop(1, b.floor[1]);
  ctx.fillStyle = g; ctx.fillRect(0, FLOOR, W, H - FLOOR); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(0, FLOOR, W, 4);
}
