export default {
  id: "level-88",
  name: "Feierabendglocke",
  room: "baustelle",
  task: "Läute die Glocke.",
  hint: "Die Rutsche macht aus Fallen Rollen. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 1160, y: 140 },
    { type: "turbo", x: 480, y: 360, angle: -15, flip: true },
    { type: "bell", id: "glocke", x: 60, y: 440 },
    { type: "star", id: "stern", x: 580, y: 280 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 1140, y: 280, flip: true }, { type: "spring", x: 740, y: 440 }, { type: "conveyor", x: 300, y: 400 }, { type: "board", x: 980, y: 360 }],
  bonusSolution: [{ type: "slide", x: 1120, y: 280, flip: true }, { type: "spring", x: 740, y: 440 }, { type: "conveyor", x: 300, y: 400 }, { type: "board", x: 980, y: 360 }]
};
