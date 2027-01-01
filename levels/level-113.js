export default {
  id: "level-113",
  name: "Kerze am Meer",
  room: "strand",
  task: "Puste die Kerze aus.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Dreh die Feder passend.",
  fixed: [
    { type: "rubber", id: "kugel", x: 500, y: 120 },
    { type: "spring", x: 240, y: 420, angle: -15 },
    { type: "horn", id: "troete", x: 780, y: 500, flip: true },
    { type: "shelf", x: 660, y: 560, w: 100 },
    { type: "candle", id: "kerze", x: 660, y: 560, lit: true },
    { type: "star", id: "stern", x: 140, y: 540 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 520, y: 520 }, { type: "ramp", x: 940, y: 540, angle: -15 }, { type: "turbo", x: 260, y: 220 }, { type: "spring", x: 1080, y: 440, angle: 45 }],
  bonusSolution: [{ type: "bumper", x: 520, y: 520 }, { type: "ramp", x: 940, y: 540, angle: -15 }, { type: "turbo", x: 260, y: 220 }, { type: "spring", x: 1060, y: 440, angle: 45 }]
};
