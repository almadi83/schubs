export default {
  id: "level-113",
  name: "Kerze am Meer",
  room: "strand",
  task: "Puste die Kerze aus.",
  hint: "Setz die Rutsche unter die fallende Kugel. Triffst du den Pilz seitlich, geht es zur Seite.",
  fixed: [
    { type: "ball", id: "kugel", x: 920, y: 140 },
    { type: "funnel", x: 660, y: 120 },
    { type: "horn", id: "troete", x: 660, y: 440, flip: true },
    { type: "shelf", x: 560, y: 500, w: 100 },
    { type: "candle", id: "kerze", x: 560, y: 500, lit: true },
    { type: "star", id: "stern", x: 380, y: 540 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "spring", count: 2 }, { type: "turbo", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 880, y: 240 }, { type: "turbo", x: 1120, y: 180, angle: 15, flip: true }, { type: "spring", x: 780, y: 500 }, { type: "slide", x: 960, y: 380, flip: true }, { type: "spring", x: 480, y: 280, angle: 30 }],
  bonusSolution: [{ type: "bumper", x: 900, y: 300 }, { type: "turbo", x: 1120, y: 180, angle: 15, flip: true }, { type: "spring", x: 780, y: 500 }, { type: "slide", x: 960, y: 380, flip: true }, { type: "spring", x: 480, y: 280, angle: 30 }]
};
