export default {
  id: "level-109",
  name: "Gerüst mit Rutsche",
  room: "baustelle",
  task: "Puste die Kerze aus.",
  hint: "Dreh die Feder passend. Das Rohr führt die Kugel genau.",
  fixed: [
    { type: "ball", id: "kugel", x: 1100, y: 120 },
    { type: "button", x: 1240, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 440, y: 160 },
    { type: "ball", id: "kugel2", x: 440, y: 140 },
    { type: "horn", id: "troete", x: 600, y: 240 },
    { type: "shelf", x: 700, y: 300, w: 100 },
    { type: "candle", id: "kerze", x: 700, y: 300, lit: true },
    { type: "star", id: "stern", x: 500, y: 520 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "pipe", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "ramp", x: 1160, y: 140, angle: -45 }, { type: "pipe", x: 920, y: 500, angle: -45 }, { type: "conveyor", x: 400, y: 280 }, { type: "spring", x: 600, y: 340, angle: -45 }],
  bonusSolution: [{ type: "ramp", x: 1160, y: 140, angle: -45 }, { type: "pipe", x: 920, y: 500, angle: -45 }, { type: "conveyor", x: 400, y: 240 }, { type: "spring", x: 600, y: 340, angle: -45 }]
};
