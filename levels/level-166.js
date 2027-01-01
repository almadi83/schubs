export default {
  id: "level-166",
  name: "Umspannwerk",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Die Kanone schießt in Rohrrichtung. In der Reihe fehlt ein Stein.",
  fixed: [
    { type: "metalball", id: "kugel", x: 360, y: 120 },
    { type: "turbo", x: 340, y: 380, angle: 15 },
    { type: "domino", x: 780, y: 600, count: 2 },
    { type: "domino", x: 900, y: 600, count: 3 },
    { type: "button", x: 1060, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 860, y: 160 },
    { type: "metalball", id: "kugel2", x: 860, y: 140 },
    { type: "bell", id: "glocke", x: 640, y: 300 },
    { type: "star", id: "stern", x: 720, y: 380 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "domino", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "domino", x: 860, y: 600 }, { type: "cannon", x: 740, y: 240, angle: -120 }, { type: "conveyor", x: 900, y: 260, flip: true }, { type: "ramp", x: 680, y: 180, angle: -30 }],
  bonusSolution: [{ type: "domino", x: 860, y: 600 }, { type: "cannon", x: 760, y: 280, angle: -105 }, { type: "conveyor", x: 900, y: 260, flip: true }, { type: "ramp", x: 680, y: 180, angle: -30 }]
};
