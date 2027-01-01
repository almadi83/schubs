export default {
  id: "level-191",
  name: "Gegenschub",
  room: "weltraum",
  task: "Läute die Glocke.",
  hint: "Setz die Rutsche unter die fallende Kugel. Dreh die Kanone zum Ziel.",
  fixed: [
    { type: "ball", id: "kugel", x: 180, y: 120 },
    { type: "bumper", x: 80, y: 140 },
    { type: "button", x: 480, y: 220, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 940, y: 300 },
    { type: "ball", id: "kugel2", x: 940, y: 280 },
    { type: "bell", id: "glocke", x: 1140, y: 520 },
    { type: "star", id: "stern", x: 220, y: 520 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "cannon", count: 1 }, { type: "spring", count: 3 }, { type: "ramp", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 780, y: 260, angle: -60 }, { type: "spring", x: 1120, y: 200, angle: -45 }, { type: "ramp", x: 620, y: 280, angle: -15 }, { type: "spring", x: 420, y: 360 }, { type: "spring", x: 160, y: 240, angle: 30 }, { type: "slide", x: 980, y: 420 }],
  bonusSolution: [{ type: "cannon", x: 780, y: 260, angle: -60 }, { type: "spring", x: 1120, y: 200, angle: -45 }, { type: "ramp", x: 580, y: 280, angle: -15 }, { type: "spring", x: 420, y: 360 }, { type: "spring", x: 160, y: 240, angle: 30 }, { type: "slide", x: 980, y: 420 }]
};
