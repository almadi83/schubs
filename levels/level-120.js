export default {
  id: "level-120",
  name: "Wellenreiter",
  room: "strand",
  task: "Läute die Glocke.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 140, y: 100 },
    { type: "ramp", x: 560, y: 280, angle: 30 },
    { type: "bell", id: "glocke", x: 520, y: 560 },
    { type: "star", id: "stern", x: 320, y: 440 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "cannon", x: 140, y: 520, angle: -45 }, { type: "ramp", x: 340, y: 240, angle: -30 }, { type: "spring", x: 380, y: 480 }, { type: "spring", x: 540, y: 360, angle: -45 }],
  bonusSolution: [{ type: "cannon", x: 140, y: 520, angle: -45 }, { type: "ramp", x: 340, y: 240, angle: -30 }, { type: "spring", x: 380, y: 480 }, { type: "spring", x: 500, y: 340, angle: -30 }]
};
