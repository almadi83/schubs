// Bunte, leicht unscharfe Räume. Werden einmal vorab gezeichnet.
// Regel: kräftige Farben, aber hell und ohne dunkle Konturen. So heben sich die Teile mit ihrem dunklen Rand immer ab.
import { rr, circ, line, poly, TAU } from "./draw.js";
const W = 1280, H = 720, FLOOR = 600;
const BASE = {
  garage: { wall: ["#bfe0fb", "#dcefff"], floor: ["#a9bddb", "#8fa6c9"] },
  werkstatt: { wall: ["#ffe0a8", "#fff0cf"], floor: ["#deab70", "#c98f55"] },
  dachboden: { wall: ["#d9c6f7", "#f1e2fb"], floor: ["#bf9fdd", "#a583c9"] },
  garten: { wall: ["#8fd4f7", "#dff6ff"], floor: ["#8fd684", "#6fbf68"] },
  kueche: { wall: ["#bdeee0", "#e2faf1"], floor: ["#f0bb87", "#e0a06a"] },
  rummel: { wall: ["#a9b4f5", "#ffdcea"], floor: ["#f6cf82", "#e7b45e"] }
};
const fill = (c, color, a = 1) => { c.globalAlpha = a; c.fillStyle = color; c.fill(); };
const box = (c, x, y, w, h, r, color, a) => { rr(c, x, y, w, h, r); fill(c, color, a); };
const dot = (c, x, y, r, color, a) => { circ(c, x, y, r); fill(c, color, a); };
const stroke = (c, pts, color, w, a = 1) => { c.globalAlpha = a; line(c, pts, color, w); };
const ring = (c, x, y, r, w, color, a) => { circ(c, x, y, r); c.globalAlpha = a; c.lineWidth = w; c.strokeStyle = color; c.stroke(); };
function star(c, x, y, r, color, a) { c.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .48 : r, w = i * TAU / 10 - TAU / 4; c.lineTo(x + Math.cos(w) * q, y + Math.sin(w) * q); } c.closePath(); fill(c, color, a); }
function bunting(c, x0, y0, x1, y1, n, cols, a = .7) {
  const at = k => [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * 34];
  stroke(c, Array.from({ length: n + 1 }, (_, i) => at(i / n)), "#fff", 5, .8);
  for (let i = 0; i < n; i++) { const p = at((i + .12) / n), q = at((i + .88) / n); poly(c, [p, q, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 40]]); fill(c, cols[i % cols.length], a); }
}
const PARTY = ["#ff8f93", "#ffd45c", "#7fdcb4", "#86b8ff", "#c3a8ff"];
const DECO = {
  garage(c) {
    for (let x = 0; x < W; x += 128) { c.globalAlpha = .28; c.fillStyle = "#fff"; c.fillRect(x, 0, 64, FLOOR); }
    box(c, 770, 190, 400, 410, 16, "#7fb2ee", .55); for (let i = 0; i < 6; i++) box(c, 786, 206 + i * 66, 368, 54, 8, i % 2 ? "#ffe08a" : "#fff", .6);
    for (const y of [240, 372]) stroke(c, [[80, y], [480, y]], "#f2a564", 14, .6);
    [[110, 176, 62, 56, "#ff9a9d"], [190, 194, 44, 40, "#ffd45c"], [380, 166, 62, 66, "#7fdcb4"], [260, 200, 70, 34, "#c3a8ff"], [140, 306, 92, 58, "#8ec1ff"], [330, 320, 54, 44, "#ffb36b"]].forEach(([x, y, w, h, f]) => box(c, x, y, w, h, 9, f, .6));
    for (const [x, y, f] of [[180, 535, "#8ea4cc"], [320, 535, "#8ea4cc"], [250, 420, "#8ea4cc"]]) { ring(c, x, y, 58, 26, f, .5); dot(c, x, y, 18, "#ffd45c", .55); }
    bunting(c, 500, 84, 1290, 84, 12, PARTY, .6); star(c, 620, 300, 46, "#8ec1ff", .6); ring(c, 620, 300, 66, 10, "#ff9a9d", .5);
  },
  werkstatt(c) {
    for (let y = 0; y < FLOOR; y += 75) { c.globalAlpha = .3; c.fillStyle = y % 150 ? "#ffcf80" : "#fff6de"; c.fillRect(0, y, W, 75); }
    box(c, 110, 110, 640, 280, 18, "#79cdbb", .6); for (let x = 142; x < 735; x += 38) for (let y = 138; y < 378; y += 38) dot(c, x, y, 3.5, "#fff", .75);
    stroke(c, [[230, 190], [230, 320]], "#ffb36b", 16, .85); box(c, 190, 166, 80, 38, 9, "#ff8f93", .85);
    stroke(c, [[380, 230], [380, 340]], "#86b8ff", 16, .85); c.beginPath(); c.arc(380, 200, 28, .8, 5.5); c.lineWidth = 16; c.strokeStyle = "#86b8ff"; c.stroke();
    poly(c, [[500, 180], [660, 200], [660, 240], [500, 264]]); fill(c, "#fff3c9", .9); box(c, 655, 194, 50, 58, 12, "#c3a8ff", .85);
    box(c, 700, 440, 490, 32, 9, "#f09a55", .6); for (const x of [730, 1126]) box(c, x, 468, 32, 132, 4, "#f09a55", .55);
    [["#ff8f93", 760], ["#86b8ff", 830], ["#ffd45c", 900]].forEach(([f, x]) => { box(c, x, 388, 52, 52, 8, f, .65); box(c, x, 400, 52, 12, 2, "#fff", .6); });
    dot(c, 1010, 190, 78, "#fff", .75); ring(c, 1010, 190, 78, 15, "#ff8f93", .7); stroke(c, [[1010, 190], [1010, 138]], "#7f8fc0", 9, .7); stroke(c, [[1010, 190], [1046, 206]], "#7f8fc0", 9, .7);
  },
  dachboden(c) {
    for (let x = -40; x < W; x += 106) { c.globalAlpha = .26; c.fillStyle = "#fff"; c.fillRect(x, 0, 53, FLOOR); }
    stroke(c, [[-40, 330], [640, -90], [1320, 330]], "#e09b6a", 46, .55); stroke(c, [[240, 150], [1040, 150]], "#e09b6a", 26, .5);
    dot(c, 640, 270, 88, "#ffe98f", .9); dot(c, 675, 250, 24, "#fff", .9); ring(c, 640, 270, 88, 17, "#e09b6a", .65); stroke(c, [[640, 186], [640, 354]], "#e09b6a", 9, .6); stroke(c, [[556, 270], [724, 270]], "#e09b6a", 9, .6);
    poly(c, [[575, 320], [705, 320], [900, 600], [560, 600]]); fill(c, "#fff0a0", .4);
    [[70, 470, 170, 130, "#ff9fa2"], [110, 370, 120, 100, "#7fd6c6"], [1010, 440, 190, 160, "#86b8ff"], [1050, 350, 110, 90, "#ffc76b"]].forEach(([x, y, w, h, f]) => { box(c, x, y, w, h, 10, f, .62); box(c, x + w / 2 - 12, y, 24, h, 2, "#fff", .45); });
    [[150, 210, 20], [330, 250, 14], [960, 230, 18], [1130, 220, 24], [420, 420, 13], [860, 380, 15]].forEach(([x, y, r]) => star(c, x, y, r, "#fff", .8));
    stroke(c, [[330, 600], [330, 470]], "#c98fd8", 12, .55); poly(c, [[280, 480], [380, 480], [355, 410], [305, 410]]); fill(c, "#ff9fd0", .65);
  },
  garten(c) {
    c.lineWidth = 17; ["#ff9a9d", "#ffd45c", "#8fe0a0", "#86b8ff", "#c3a8ff"].forEach((f, i) => { c.globalAlpha = .5; c.beginPath(); c.arc(430, 520, 370 - i * 17, Math.PI, TAU); c.strokeStyle = f; c.stroke(); });
    dot(c, 1090, 170, 92, "#fff3a0", .45); dot(c, 1090, 170, 62, "#ffdf5c", .9);
    for (const [x, y, s] of [[200, 170, 1], [700, 130, 1.3], [930, 290, .8]]) for (const [a, b, r] of [[0, 0, 36], [42, -14, 44], [88, 0, 34]]) dot(c, x + a * s, y + b * s, r * s, "#fff", .85);
    for (const [x, r, f] of [[120, 260, "#a5e39a"], [620, 300, "#93d98c"], [1150, 280, "#a5e39a"]]) dot(c, x, 720, r, f, .8);
    for (let x = 10; x < W; x += 58) box(c, x, 492, 34, 118, 14, "#fff", .7); c.fillRect(0, 525, W, 13); c.fillRect(0, 570, W, 13);
    for (let i = 0; i < 12; i++) { const x = 50 + i * 108, y = 560 - (i % 3) * 22, f = PARTY[i % 5]; stroke(c, [[x, y], [x, 600]], "#62b862", 6, .7); for (let k = 0; k < 5; k++) dot(c, x + Math.cos(k * TAU / 5) * 12, y + Math.sin(k * TAU / 5) * 12, 9, f, .8); dot(c, x, y, 7, "#fff3a0", .9); }
  },
  kueche(c) {
    for (let y = 330, r = 0; y < FLOOR; y += 54, r++) for (let x = 0, k = 0; x < W; x += 54, k++) box(c, x + 3, y + 3, 48, 48, 7, (r + k) % 2 ? "#fff" : "#8adcc6", .5);
    box(c, 470, 90, 300, 220, 18, "#fff", .8); box(c, 486, 106, 268, 188, 10, "#9fdcff", .85); dot(c, 690, 160, 30, "#ffe27a", .95); dot(c, 560, 300, 70, "#a5e39a", .0); stroke(c, [[620, 106], [620, 294]], "#fff", 10, .9); stroke(c, [[486, 200], [754, 200]], "#fff", 10, .9);
    for (const [x, s] of [[440, 1], [800, -1]]) { poly(c, [[x, 80], [x + 110 * s, 80], [x + 30 * s, 320], [x, 320]]); fill(c, "#ff9fa2", .7); for (const [a, b] of [[20, 130], [50, 105], [18, 220], [26, 180]]) dot(c, x + a * s, b, 8, "#fff", .8); }
    stroke(c, [[70, 210], [370, 210]], "#f2a564", 14, .7); [["#ff8f93", 90], ["#ffd45c", 160], ["#86b8ff", 230], ["#c3a8ff", 300]].forEach(([f, x], i) => { box(c, x, 146 - (i % 2) * 16, 50, 58 + (i % 2) * 16, 10, f, .75); box(c, x + 4, 136 - (i % 2) * 16, 42, 14, 5, "#fff", .8); });
    box(c, 930, 100, 290, 130, 16, "#ffb36b", .6); for (const x of [945, 1080]) { box(c, x, 114, 125, 102, 10, "#ffd7a8", .8); dot(c, x + 62, 165, 8, "#fff", .9); }
    box(c, 990, 380, 220, 220, 16, "#fff", .7); box(c, 1012, 440, 176, 120, 12, "#ff9fa2", .55); for (let i = 0; i < 4; i++) dot(c, 1026 + i * 50, 410, 11, PARTY[i], .8);
    box(c, 110, 460, 360, 140, 14, "#ffd45c", .5); for (const x of [126, 300]) box(c, x, 480, 154, 104, 10, "#fff3c0", .65);
  },
  rummel(c) {
    for (const [x, y, r] of [[90, 120, 5], [330, 90, 4], [520, 170, 5], [760, 110, 4], [980, 100, 6], [1200, 210, 4], [460, 320, 4]]) star(c, x, y, r * 3, "#fff", .75);
    const X = 300, Y = 310, R = 190; stroke(c, [[X, Y], [X - 110, 600]], "#ff9fa2", 16, .6); stroke(c, [[X, Y], [X + 110, 600]], "#ff9fa2", 16, .6); ring(c, X, Y, R, 14, "#fff", .75);
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8, x = X + Math.cos(a) * R, y = Y + Math.sin(a) * R; stroke(c, [[X, Y], [x, y]], "#fff", 6, .6); box(c, x - 26, y - 4, 52, 40, 14, PARTY[i % 5], .8); } dot(c, X, Y, 26, "#ffd45c", .9);
    const tent = (x, y, w, h, f) => { const n = 8, q = w / n; for (let i = 0; i < n; i++) { poly(c, [[x + w / 2, y], [x + i * q, y + h * .42], [x + (i + 1) * q, y + h * .42]]); fill(c, i % 2 ? "#fff" : f, .75); poly(c, [[x + i * q, y + h * .42], [x + (i + 1) * q, y + h * .42], [x + (i + 1) * q - (i < 4 ? 0 : 0), y + h], [x + i * q, y + h]]); fill(c, i % 2 ? "#fff" : f, .6); } stroke(c, [[x + w / 2, y], [x + w / 2, y - 46]], "#fff", 6, .8); poly(c, [[x + w / 2, y - 48], [x + w / 2 + 46, y - 34], [x + w / 2, y - 20]]); fill(c, "#ffd45c", .9); };
    tent(780, 210, 400, 390, "#ff8f93"); tent(600, 400, 190, 200, "#7fd6c6");
    bunting(c, -20, 76, 640, 84, 11, PARTY); bunting(c, 640, 84, 1300, 76, 11, PARTY);
  }
};
const FLOORS = { // Muster unterhalb der Bodenkante
  garage: c => { for (let x = -40; x < W; x += 120) { poly(c, [[x, 604], [x + 60, 604], [x + 20, 720], [x - 40, 720]]); fill(c, "#fff", .14); } },
  garten: c => { for (let x = 0; x < W; x += 26) { poly(c, [[x, 612], [x + 6, 596], [x + 13, 612]]); fill(c, "#7ccb73", 1); } }
};
const planks = c => { for (let x = 0; x < W; x += 160) { c.globalAlpha = .18; c.fillStyle = "#fff"; c.fillRect(x, 604, 80, 116); } };
// Die Deko wird klein gezeichnet und groß aufgezogen: dadurch weich, ohne teuren Filter. Je Raum nur einmal.
const SOFT = 512 / W, soft = {};
function deco(name) {
  if (soft[name]) return soft[name]; const c = document.createElement("canvas"); c.width = 512; c.height = Math.ceil(H * SOFT);
  const x = c.getContext("2d"); x.scale(SOFT, SOFT); DECO[name](x); return soft[name] = c;
}
export function room(ctx, name) {
  const b = BASE[name];
  let g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, b.wall[0]); g.addColorStop(1, b.wall[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingQuality = "high"; ctx.drawImage(deco(name), 0, 0, W, Math.ceil(H * SOFT) / SOFT);
  ctx.globalAlpha = .2; ctx.fillStyle = b.wall[1]; ctx.fillRect(0, 0, W, FLOOR); ctx.globalAlpha = 1; // Dunst davor: hält die Deko hinten
  g = ctx.createLinearGradient(0, FLOOR, 0, H); g.addColorStop(0, b.floor[0]); g.addColorStop(1, b.floor[1]);
  ctx.fillStyle = g; ctx.fillRect(0, FLOOR, W, H - FLOOR); (FLOORS[name] || planks)(ctx); ctx.globalAlpha = 1; ctx.fillStyle = "rgba(255,255,255,.65)"; ctx.fillRect(0, FLOOR, W, 4);
}
