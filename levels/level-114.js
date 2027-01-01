export default {
  id: "level-114",
  name: "Kanonenschlag",
  room: "strand",
  task: "Puste die Kerze aus.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 800, y: 140 },
    { type: "spring", x: 800, y: 280 },
    { type: "horn", id: "troete", x: 1180, y: 240, flip: true },
    { type: "shelf", x: 1020, y: 300, w: 100 },
    { type: "candle", id: "kerze", x: 1020, y: 300, lit: true },
    { type: "star", id: "stern", x: 940, y: 500 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 2 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 1100, y: 360, angle: -60 }, { type: "ramp", x: 840, y: 100, angle: 15 }, { type: "ramp", x: 1180, y: 500, angle: -15 }, { type: "spring", x: 1020, y: 560, angle: 30 }, { type: "spring", x: 620, y: 440, angle: 45 }],
  bonusSolution: [{ type: "cannon", x: 1100, y: 360, angle: -60 }, { type: "ramp", x: 840, y: 100, angle: 15 }, { type: "ramp", x: 1180, y: 500, angle: -15 }, { type: "spring", x: 1020, y: 560, angle: 30 }, { type: "spring", x: 640, y: 520, angle: 60 }]
};
