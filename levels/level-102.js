export default {
  id: "level-102",
  name: "Vesperglocke",
  room: "baustelle",
  task: "Läute die Glocke.",
  hint: "Die Feder schießt in ihre Richtung. Ein Brett hilft über die Lücke.",
  fixed: [
    { type: "ball", id: "kugel", x: 720, y: 100 },
    { type: "button", x: 600, y: 420, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 180, y: 180 },
    { type: "ball", id: "kugel2", x: 180, y: 160 },
    { type: "bell", id: "glocke", x: 1060, y: 380 },
    { type: "star", id: "stern", x: 1100, y: 540 }
  ],
  inventory: [{ type: "spring", count: 2 }, { type: "board", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "ramp", x: 740, y: 300, angle: -30 }, { type: "ramp", x: 960, y: 500, angle: -45 }, { type: "spring", x: 840, y: 560, angle: 45 }, { type: "spring", x: 160, y: 320, angle: 45 }, { type: "board", x: 480, y: 260 }],
  bonusSolution: [{ type: "ramp", x: 740, y: 300, angle: -30 }, { type: "ramp", x: 980, y: 520, angle: -45 }, { type: "spring", x: 840, y: 560, angle: 45 }, { type: "spring", x: 160, y: 320, angle: 45 }, { type: "board", x: 480, y: 260 }]
};
