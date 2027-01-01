export default {
  id: "level-84",
  name: "Frischluft",
  room: "baustelle",
  task: "Puste die Kerze aus.",
  hint: "Die Rutsche macht aus Fallen Rollen. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 460, y: 120 },
    { type: "horn", id: "troete", x: 1040, y: 520 },
    { type: "shelf", x: 1180, y: 580, w: 100 },
    { type: "candle", id: "kerze", x: 1180, y: 580, lit: true },
    { type: "star", id: "stern", x: 820, y: 320 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 420, y: 420, flip: true }, { type: "spring", x: 280, y: 500, angle: 45 }, { type: "conveyor", x: 640, y: 380 }, { type: "ramp", x: 840, y: 440, angle: 15 }],
  bonusSolution: [{ type: "slide", x: 420, y: 420, flip: true }, { type: "spring", x: 280, y: 500, angle: 45 }, { type: "conveyor", x: 700, y: 340 }, { type: "ramp", x: 840, y: 440, angle: 15 }]
};
