export default {
  id: "level-191",
  name: "Gegenschub",
  room: "weltraum",
  task: "Läute die Glocke.",
  hint: "Setz die Rutsche unter die fallende Kugel. Dreh die Kanone zum Ziel.",
  fixed: [
    { type: "ball", id: "kugel", x: 600, y: 120 },
    { type: "spring", x: 580, y: 480 },
    { type: "button", x: 480, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1100, y: 240 },
    { type: "metalball", id: "kugel2", x: 1100, y: 220 },
    { type: "bell", id: "glocke", x: 960, y: 380 },
    { type: "star", id: "stern", x: 820, y: 540 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 240, y: 340, angle: -60 }, { type: "spring", x: 420, y: 280 }, { type: "ramp", x: 1100, y: 380, angle: -15 }, { type: "slide", x: 640, y: 200 }, { type: "ramp", x: 780, y: 280, angle: -30 }],
  bonusSolution: [{ type: "cannon", x: 240, y: 340, angle: -60 }, { type: "spring", x: 420, y: 280 }, { type: "ramp", x: 1100, y: 300, angle: -15 }, { type: "slide", x: 640, y: 200 }, { type: "ramp", x: 780, y: 280, angle: -30 }]
};
