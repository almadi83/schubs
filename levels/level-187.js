export default {
  id: "level-187",
  name: "Sternschnuppe",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Der Schwung bleibt beim Türwechsel erhalten. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 1020, y: 120 },
    { type: "bumper", x: 1060, y: 400 },
    { type: "horn", id: "troete", x: 920, y: 460 },
    { type: "shelf", x: 1020, y: 520, w: 100 },
    { type: "candle", id: "kerze", x: 1020, y: 520, lit: true },
    { type: "star", id: "stern", x: 700, y: 200 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 280, y: 280 }, { type: "portal", x: 920, y: 260 }, { type: "turbo", x: 340, y: 340, angle: -15 }, { type: "spring", x: 800, y: 520 }, { type: "ramp", x: 640, y: 400, angle: 30 }],
  bonusSolution: [{ type: "portal", x: 280, y: 280 }, { type: "portal", x: 920, y: 260 }, { type: "turbo", x: 360, y: 320, angle: -30 }, { type: "spring", x: 800, y: 520 }, { type: "ramp", x: 640, y: 400, angle: 30 }]
};
