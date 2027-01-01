export default {
  id: "level-121",
  name: "Leuchtturm aus",
  room: "strand",
  task: "Puste die Kerze aus.",
  hint: "Setz die Rutsche unter die fallende Kugel. Dreh die Feder passend.",
  fixed: [
    { type: "metalball", id: "kugel", x: 80, y: 100 },
    { type: "funnel", x: 240, y: 360 },
    { type: "bell", x: 180, y: 480 },
    { type: "bird", x: 560, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 980, y: 300 },
    { type: "ball", id: "kugel2", x: 980, y: 280 },
    { type: "horn", id: "troete", x: 700, y: 460, flip: true },
    { type: "shelf", x: 600, y: 520, w: 100 },
    { type: "candle", id: "kerze", x: 600, y: 520, lit: true },
    { type: "star", id: "stern", x: 1060, y: 280 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 2 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "spring", x: 960, y: 480, angle: 30 }, { type: "ramp", x: 1120, y: 380, angle: -45 }, { type: "ramp", x: 300, y: 440, angle: -30 }, { type: "spring", x: 1220, y: 300, angle: -45 }, { type: "slide", x: 120, y: 200 }],
  bonusSolution: [{ type: "spring", x: 980, y: 480, angle: 15 }, { type: "ramp", x: 1120, y: 380, angle: -45 }, { type: "ramp", x: 300, y: 440, angle: -30 }, { type: "spring", x: 1220, y: 300, angle: -45 }, { type: "slide", x: 120, y: 200 }]
};
