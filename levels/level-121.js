export default {
  id: "level-121",
  name: "Leuchtturm aus",
  room: "strand",
  task: "Puste die Kerze aus.",
  hint: "Dreh die Feder passend. Der Trichter sammelt die Kugel ein.",
  fixed: [
    { type: "metalball", id: "kugel", x: 220, y: 140 },
    { type: "spring", x: 380, y: 560, angle: 30 },
    { type: "bell", x: 900, y: 500 },
    { type: "bird", x: 860, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 380, y: 200 },
    { type: "ball", id: "kugel2", x: 380, y: 180 },
    { type: "horn", id: "troete", x: 800, y: 320, flip: true },
    { type: "shelf", x: 700, y: 380, w: 100 },
    { type: "candle", id: "kerze", x: 700, y: 380, lit: true },
    { type: "star", id: "stern", x: 840, y: 520 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "ramp", x: 220, y: 340, angle: 45 }, { type: "ramp", x: 720, y: 480, angle: -15 }, { type: "funnel", x: 400, y: 300 }, { type: "spring", x: 1040, y: 500, angle: -30 }],
  bonusSolution: [{ type: "ramp", x: 220, y: 340, angle: 45 }, { type: "ramp", x: 720, y: 480, angle: -15 }, { type: "funnel", x: 400, y: 300 }, { type: "spring", x: 980, y: 460, angle: -30 }]
};
