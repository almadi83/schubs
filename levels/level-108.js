export default {
  id: "level-108",
  name: "Nachtschicht",
  room: "baustelle",
  task: "Puste die Kerze aus.",
  hint: "Die Rutsche macht aus Fallen Rollen. In der Reihe fehlt ein Stein.",
  fixed: [
    { type: "metalball", id: "kugel", x: 520, y: 140 },
    { type: "domino", x: 300, y: 600, flip: true },
    { type: "domino", x: 260, y: 600, count: 3, flip: true },
    { type: "button", x: 100, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 120, y: 180 },
    { type: "metalball", id: "kugel2", x: 120, y: 160 },
    { type: "horn", id: "troete", x: 120, y: 260 },
    { type: "shelf", x: 240, y: 320, w: 100 },
    { type: "candle", id: "kerze", x: 240, y: 320, lit: true },
    { type: "star", id: "stern", x: 680, y: 460 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "domino", count: 1 }, { type: "pipe", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 560, y: 220 }, { type: "pipe", x: 840, y: 360, angle: 15 }, { type: "domino", x: 340, y: 600 }, { type: "ramp", x: 1080, y: 480, angle: -30 }],
  bonusSolution: [{ type: "slide", x: 560, y: 220 }, { type: "pipe", x: 840, y: 320, angle: 15 }, { type: "domino", x: 340, y: 600 }, { type: "ramp", x: 1080, y: 480, angle: -30 }]
};
