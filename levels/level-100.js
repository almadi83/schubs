export default {
  id: "level-100",
  name: "Hundert ist rund",
  room: "baustelle",
  task: "Puste die Kerze aus.",
  hint: "Die Rutsche macht aus Fallen Rollen. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 120, y: 120 },
    { type: "domino", x: 1040, y: 600, count: 2 },
    { type: "domino", x: 1120, y: 600 },
    { type: "domino", x: 1160, y: 600 },
    { type: "button", x: 1240, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1140, y: 220 },
    { type: "rubber", id: "kugel2", x: 1140, y: 200 },
    { type: "horn", id: "troete", x: 1000, y: 440, flip: true },
    { type: "shelf", x: 880, y: 500, w: 100 },
    { type: "candle", id: "kerze", x: 880, y: 500, lit: true },
    { type: "star", id: "stern", x: 740, y: 260 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 480, y: 280 }, { type: "spring", x: 100, y: 240, angle: 15 }, { type: "board", x: 300, y: 160 }, { type: "ramp", x: 1120, y: 320, angle: -45 }],
  bonusSolution: [{ type: "slide", x: 480, y: 280 }, { type: "spring", x: 100, y: 240, angle: 15 }, { type: "board", x: 300, y: 160 }, { type: "ramp", x: 1160, y: 300, angle: -45 }]
};
