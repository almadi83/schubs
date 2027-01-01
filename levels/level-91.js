export default {
  id: "level-91",
  name: "Kran gesucht",
  room: "baustelle",
  task: "Läute die Glocke.",
  hint: "Setz die Rutsche unter die fallende Kugel. Dreh die Feder passend.",
  fixed: [
    { type: "metalball", id: "kugel", x: 380, y: 140 },
    { type: "board", x: 440, y: 540 },
    { type: "board", x: 320, y: 560 },
    { type: "bell", id: "glocke", x: 60, y: 500 },
    { type: "star", id: "stern", x: 380, y: 440 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 420, y: 260 }, { type: "ramp", x: 140, y: 560, angle: 15 }, { type: "ramp", x: 520, y: 480, angle: -30 }, { type: "spring", x: 640, y: 420, angle: -45 }],
  bonusSolution: [{ type: "slide", x: 420, y: 260 }, { type: "ramp", x: 140, y: 560, angle: 15 }, { type: "ramp", x: 500, y: 440, angle: -15 }, { type: "spring", x: 640, y: 420, angle: -45 }]
};
