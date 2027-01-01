export default {
  id: "level-187",
  name: "Sternschnuppe",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Setz die Rutsche unter die fallende Kugel. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "ball", id: "kugel", x: 340, y: 120 },
    { type: "ramp", x: 880, y: 360, angle: 15 },
    { type: "horn", id: "troete", x: 680, y: 440 },
    { type: "shelf", x: 780, y: 500, w: 100 },
    { type: "candle", id: "kerze", x: 780, y: 500, lit: true },
    { type: "star", id: "stern", x: 440, y: 120 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "bumper", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 1240, y: 220 }, { type: "slide", x: 440, y: 440 }, { type: "spring", x: 1020, y: 420, angle: 15 }, { type: "ramp", x: 560, y: 500, angle: -15 }, { type: "turbo", x: 380, y: 260, angle: -15 }, { type: "portal", x: 440, y: 340 }],
  bonusSolution: [{ type: "portal", x: 1240, y: 220 }, { type: "slide", x: 440, y: 440 }, { type: "spring", x: 1020, y: 420, angle: 15 }, { type: "ramp", x: 560, y: 500, angle: -15 }, { type: "turbo", x: 320, y: 180, angle: -15 }, { type: "portal", x: 440, y: 340 }]
};
