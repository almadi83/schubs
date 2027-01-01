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
  rummel: { wall: ["#a9b4f5", "#ffdcea"], floor: ["#f6cf82", "#e7b45e"] },
  bahnhof: { wall: ["#b7e3ef", "#e9f8f4"], floor: ["#d3c3ae", "#b9a68d"] },
  baustelle: { wall: ["#ffdf9e", "#fff4d2"], floor: ["#e0b98a", "#c99c68"] },
  strand: { wall: ["#9adcf8", "#e2f8ff"], floor: ["#fbe3a6", "#efcd80"] },
  fabrik: { wall: ["#c5d3ee", "#eaf0fb"], floor: ["#b3bdd6", "#98a4c3"] },
  weltraum: { wall: ["#a79bea", "#dccff8"], floor: ["#cfc6ee", "#b0a3dd"] },
  labor: { wall: ["#aee3e0", "#e6f8f2"], floor: ["#c4d6df", "#a3bccb"] },
  schloss: { wall: ["#f3c3de", "#fdeaf3"], floor: ["#d8bde6", "#bd9bd2"] }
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
  },
  bahnhof(c) {
    for (let x = 0; x < W; x += 160) { c.globalAlpha = .28; c.fillStyle = "#fff"; c.fillRect(x, 0, 80, FLOOR); }
    poly(c, [[-20, 150], [640, 60], [1300, 150], [1300, 190], [640, 100], [-20, 190]]); fill(c, "#f2a564", .6); for (const x of [110, 640, 1170]) box(c, x - 13, 110, 26, 490, 6, "#f2a564", .45);
    dot(c, 640, 250, 74, "#fff", .85); ring(c, 640, 250, 74, 14, "#ff8f93", .7); stroke(c, [[640, 250], [640, 200]], "#7f8fc0", 9, .7); stroke(c, [[640, 250], [676, 268]], "#7f8fc0", 9, .7);
    box(c, 180, 380, 190, 170, 16, "#ff8f93", .6); box(c, 360, 430, 130, 120, 14, "#86b8ff", .6); box(c, 205, 405, 120, 70, 10, "#fff", .75); box(c, 450, 380, 28, 60, 6, "#86b8ff", .6); for (const x of [225, 320, 440]) { dot(c, x, 560, 34, "#8ea4cc", .6); dot(c, x, 560, 12, "#fff", .7); } for (const [x, y, r] of [[470, 340, 22], [500, 305, 30], [545, 275, 38]]) dot(c, x, y, r, "#fff", .7);
    for (const [x, f] of [[760, "#7fdcb4"], [960, "#ffd45c"]]) { box(c, x, 400, 180, 150, 14, f, .6); for (const q of [20, 100]) box(c, x + q, 425, 60, 60, 8, "#fff", .75); dot(c, x + 45, 560, 30, "#8ea4cc", .6); dot(c, x + 135, 560, 30, "#8ea4cc", .6); } stroke(c, [[120, 594], [1200, 594]], "#8ea4cc", 9, .5);
  },
  baustelle(c) {
    dot(c, 200, 180, 62, "#fff3a0", .9); for (const [x, y] of [[420, 150], [900, 120]]) for (const [a, b, r] of [[0, 0, 32], [40, -14, 40], [82, 0, 30]]) dot(c, x + a, y + b, r, "#fff", .8);
    stroke(c, [[1060, 600], [1060, 130]], "#ffab4d", 26, .65); stroke(c, [[560, 150], [1220, 150]], "#ffab4d", 22, .65); for (let y = 190; y < 590; y += 62) stroke(c, [[1050, y], [1070, y + 40]], "#fff", 5, .7); stroke(c, [[640, 150], [640, 300]], "#8ea4cc", 5, .7); box(c, 585, 300, 110, 62, 8, "#86b8ff", .6);
    for (const [x, h, f] of [[120, 300, "#ff9fa2"], [330, 210, "#7fd6c6"]]) { box(c, x, 600 - h, 190, h, 8, f, .5); for (let y = 620 - h; y < 560; y += 70) for (const q of [24, 110]) box(c, x + q, y, 56, 44, 6, "#fff", .7); }
    for (let r = 0; r < 4; r++) for (let k = 0; k < 6 - r; k++) box(c, 700 + k * 52 + r * 26, 570 - r * 32, 48, 28, 5, r % 2 ? "#ff8f93" : "#ffb08a", .55);
    for (const x of [60, 590, 1180]) { poly(c, [[x - 28, 600], [x + 28, 600], [x, 510]]); fill(c, "#ff9a3c", .65); box(c, x - 15, 556, 30, 13, 3, "#fff", .8); }
  },
  strand(c) {
    dot(c, 1050, 170, 92, "#fff3a0", .5); dot(c, 1050, 170, 60, "#ffdf5c", .9); for (const [x, y] of [[180, 160], [620, 120]]) for (const [a, b, r] of [[0, 0, 36], [44, -14, 44], [90, 0, 34]]) dot(c, x + a, y + b, r, "#fff", .85);
    box(c, -20, 400, W + 40, 150, 4, "#69c2ee", .6); for (let r = 0; r < 3; r++) for (let x = -20 + r * 30; x < W; x += 110) { c.beginPath(); c.arc(x + 30, 430 + r * 38, 28, .15 * Math.PI, .85 * Math.PI); c.globalAlpha = .6; c.lineWidth = 6; c.strokeStyle = "#fff"; c.stroke(); } box(c, -20, 530, W + 40, 90, 30, "#fbe3a6", .95);
    poly(c, [[300, 396], [470, 396], [430, 440], [335, 440]]); fill(c, "#ff8f93", .75); poly(c, [[380, 220], [380, 385], [480, 385]]); fill(c, "#fff", .9); poly(c, [[370, 250], [370, 385], [300, 385]]); fill(c, "#ffd45c", .85);
    stroke(c, [[800, 600], [830, 330]], "#e09b6a", 12, .7); for (let i = 0; i < 6; i++) { const a = Math.PI + .1 + i * .5; c.beginPath(); c.moveTo(832, 330); c.arc(832, 345, 140, a, a + .5); c.closePath(); fill(c, i % 2 ? "#fff" : "#ff8f93", .7); }
    for (const [x, h, f] of [[90, 90, "#f2c56b"], [150, 130, "#f2c56b"], [210, 90, "#f2c56b"]]) { box(c, x, 600 - h, 62, h, 4, f, .8); for (const q of [0, 24, 48]) box(c, x + q, 588 - h, 14, 16, 2, f, .8); } dot(c, 1120, 560, 40, "#fff", .8); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(1120, 560); c.arc(1120, 560, 40, i * TAU / 3, i * TAU / 3 + TAU / 6); c.closePath(); fill(c, PARTY[i], .8); } star(c, 620, 575, 26, "#ff9a7a", .75);
  },
  fabrik(c) {
    for (let y = 0; y < FLOOR; y += 60) for (let x = y % 120 ? -50 : 0; x < W; x += 110) box(c, x + 3, y + 3, 104, 54, 5, "#fff", .22);
    for (const [x, f] of [[120, "#ff9fa2"], [480, "#7fd6c6"], [840, "#ffc76b"]]) { box(c, x, 130, 250, 170, 14, "#fff", .75); for (const q of [16, 92, 168]) box(c, x + q, 146, 66, 138, 6, "#bfe6ff", .8); box(c, x, 390, 200, 210, 16, f, .5); dot(c, x + 100, 460, 42, "#fff", .75); stroke(c, [[x + 100, 460], [x + 124, 436]], "#ff8f93", 8, .8); for (const q of [40, 100, 160]) dot(c, x + q, 550, 13, PARTY[(q / 20) % 5], .8); }
    stroke(c, [[-10, 90], [720, 90], [720, 350], [1290, 350]], "#8ea4cc", 30, .45); stroke(c, [[-10, 82], [712, 82]], "#fff", 6, .6);
    const gear = (x, y, r, f) => { for (let i = 0; i < 10; i++) { const a = i * TAU / 10; dot(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * .2, f, .6); } ring(c, x, y, r * .78, r * .4, f, .6); }; gear(1160, 210, 74, "#c3a8ff"); gear(1210, 480, 60, "#86b8ff"); gear(400, 500, 52, "#c3a8ff");
  },
  weltraum(c) {
    for (let i = 0; i < 46; i++) star(c, (i * 277) % W, 30 + (i * 149) % 540, 5 + (i * 7) % 11, "#fff", .55 + (i % 3) * .15);
    dot(c, 250, 230, 105, "#ffb98a", .75); for (const [y, w, h] of [[190, 170, 18], [236, 200, 22], [280, 150, 16]]) box(c, 250 - w / 2, y, w, h, 9, "#fff", .4); c.save(); c.translate(250, 230); c.rotate(-.35); c.beginPath(); c.ellipse(0, 0, 175, 36, 0, 0, TAU); c.globalAlpha = .7; c.lineWidth = 14; c.strokeStyle = "#fff0a0"; c.stroke(); c.restore();
    dot(c, 1080, 180, 64, "#8fe3d0", .75); for (const [x, y, r] of [[1060, 165, 14], [1100, 200, 18], [1096, 150, 9]]) dot(c, x, y, r, "#fff", .5); dot(c, 620, 130, 34, "#ff9fd0", .7);
    c.save(); c.translate(800, 330); c.rotate(.5); poly(c, [[-40, 60], [-80, 110], [-36, 100]]); fill(c, "#ff8f93", .8); poly(c, [[40, 60], [80, 110], [36, 100]]); fill(c, "#ff8f93", .8); c.beginPath(); c.moveTo(0, -130); c.quadraticCurveTo(62, -50, 40, 100); c.lineTo(-40, 100); c.quadraticCurveTo(-62, -50, 0, -130); fill(c, "#fff", .85); dot(c, 0, -20, 24, "#86b8ff", .85); poly(c, [[-22, 104], [22, 104], [0, 170]]); fill(c, "#ffd45c", .85); c.restore();
    for (const [x, r] of [[140, 130], [480, 190], [1000, 160]]) { c.beginPath(); c.ellipse(x, 615, r * 1.5, r * .55, 0, 0, TAU); fill(c, "#efe8ff", .75); } for (const [x, y, r] of [[420, 560, 26], [520, 585, 18], [980, 570, 24], [110, 585, 18]]) { c.beginPath(); c.ellipse(x, y, r * 1.5, r * .6, 0, 0, TAU); fill(c, "#c8bbef", .8); }
  },
  labor(c) {
    for (let x = 0; x < W; x += 64) for (let y = 0; y < 330; y += 64) box(c, x + 3, y + 3, 58, 58, 6, "#fff", .25);
    for (const y of [210, 350]) box(c, 90, y, 430, 14, 5, "#8fb0c4", .7); [["#ff9fa2", 120, 210], ["#ffd45c", 220, 210], ["#86b8ff", 330, 210], ["#c3a8ff", 430, 210], ["#7fdcb4", 170, 350], ["#ffb36b", 290, 350], ["#ff9fd0", 410, 350]].forEach(([f, x, y]) => { poly(c, [[x + 18, y - 78], [x + 38, y - 78], [x + 38, y - 48], [x + 60, y], [x - 4, y], [x + 18, y - 48]]); fill(c, "#fff", .75); poly(c, [[x + 10, y - 30], [x + 46, y - 30], [x + 60, y], [x - 4, y]]); fill(c, f, .8); });
    box(c, 690, 110, 480, 230, 18, "#5fae97", .55); stroke(c, [[730, 180], [860, 180]], "#fff", 7, .8); stroke(c, [[730, 220], [820, 260], [900, 200]], "#fff", 7, .8); ring(c, 1000, 210, 46, 7, "#fff", .8); ring(c, 1100, 250, 30, 7, "#fff", .8); stroke(c, [[740, 300], [1120, 300]], "#fff", 5, .6);
    box(c, 640, 452, 560, 30, 9, "#8fb0c4", .7); for (const x of [670, 1140]) box(c, x, 482, 30, 120, 4, "#8fb0c4", .6); dot(c, 780, 400, 48, "#fff", .7); dot(c, 780, 412, 36, "#7fdcb4", .7); box(c, 766, 330, 28, 40, 5, "#fff", .7); for (const [x, y, r] of [[770, 400, 7], [792, 415, 9], [780, 300, 8], [792, 275, 6]]) dot(c, x, y, r, "#fff", .9); box(c, 940, 350, 130, 100, 12, "#ffd45c", .6); for (let i = 0; i < 3; i++) dot(c, 970 + i * 35, 420, 10, PARTY[i], .9); box(c, 958, 366, 94, 32, 6, "#fff", .8); box(c, 130, 470, 380, 130, 14, "#c3a8ff", .4); for (const x of [150, 330]) box(c, x, 490, 160, 90, 10, "#fff", .5);
  },
  schloss(c) {
    for (let y = 0, r = 0; y < FLOOR; y += 58, r++) for (let x = r % 2 ? -60 : 0; x < W; x += 120) box(c, x + 3, y + 3, 114, 52, 7, "#fff", .2);
    for (const x of [230, 640, 1050]) { c.beginPath(); c.moveTo(x - 80, 380); c.lineTo(x - 80, 190); c.quadraticCurveTo(x - 76, 90, x, 76); c.quadraticCurveTo(x + 76, 90, x + 80, 190); c.lineTo(x + 80, 380); c.closePath(); fill(c, "#aee0ff", .9); c.globalAlpha = .8; c.lineWidth = 15; c.strokeStyle = "#c98fd8"; c.stroke(); stroke(c, [[x, 82], [x, 380]], "#fff", 7, .8); stroke(c, [[x - 78, 230], [x + 78, 230]], "#fff", 7, .8); star(c, x - 38, 170, 18, "#ffd45c", .8); dot(c, x + 38, 310, 20, "#ff9fd0", .7); }
    for (const [x, f] of [[435, "#ff8f93"], [845, "#86b8ff"]]) { stroke(c, [[x - 60, 120], [x + 60, 120]], "#ffd45c", 10, .9); poly(c, [[x - 48, 124], [x + 48, 124], [x + 48, 330], [x, 290], [x - 48, 330]]); fill(c, f, .7); star(c, x, 205, 32, "#ffd45c", .9); }
    for (const x of [40, 1240]) { box(c, x - 34, 120, 68, 480, 10, "#e2b6ee", .7); box(c, x - 46, 104, 92, 34, 10, "#c98fd8", .7); box(c, x - 46, 566, 92, 34, 10, "#c98fd8", .7); }
    box(c, 560, 430, 160, 170, 18, "#ffd45c", .6); poly(c, [[556, 440], [556, 380], [600, 415], [640, 365], [680, 415], [724, 380], [724, 440]]); fill(c, "#ffd45c", .75); box(c, 584, 470, 112, 90, 16, "#ff8f93", .6); for (const x of [330, 950]) { stroke(c, [[x, 600], [x, 470]], "#c98fd8", 12, .6); dot(c, x, 450, 24, "#ffe98f", .9); }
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
