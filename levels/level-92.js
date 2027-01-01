export default {
  id: "level-92",
  name: "Funkenflug",
  room: "baustelle",
  task: "Puste die Kerze aus.",
  hint: "Die Feder schießt in ihre Richtung. Das Rohr führt die Kugel genau.",
  fixed: [
    { type: "rubber", id: "kugel", x: 760, y: 140 },
    { type: "ramp", x: 940, y: 560, angle: -15 },
    { type: "button", x: 1000, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 160, y: 240 },
    { type: "metalball", id: "kugel2", x: 160, y: 220 },
    { type: "horn", id: "troete", x: 380, y: 420, flip: true },
    { type: "shelf", x: 280, y: 480, w: 100 },
    { type: "candle", id: "kerze", x: 280, y: 480, lit: true },
    { type: "star", id: "stern", x: 980, y: 320 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "pipe", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "pipe", x: 860, y: 440, angle: 30 }, { type: "spring", x: 460, y: 560, angle: 30 }, { type: "ramp", x: 200, y: 340, angle: 15 }],
  bonusSolution: [{ type: "pipe", x: 800, y: 360, angle: 15 }, { type: "spring", x: 460, y: 560, angle: 30 }, { type: "ramp", x: 200, y: 340, angle: 15 }]
};
