export default {
  id: "level-88",
  name: "Feierabendglocke",
  room: "baustelle",
  task: "Läute die Glocke.",
  hint: "Die Rutsche macht aus Fallen Rollen. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1080, y: 120 },
    { type: "board", x: 540, y: 580 },
    { type: "bell", id: "glocke", x: 40, y: 540 },
    { type: "star", id: "stern", x: 780, y: 420 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "slide", x: 1060, y: 240, flip: true }, { type: "ramp", x: 720, y: 500, angle: -30 }, { type: "conveyor", x: 880, y: 360, flip: true }],
  bonusSolution: [{ type: "slide", x: 1060, y: 240, flip: true }, { type: "ramp", x: 720, y: 500, angle: -30 }, { type: "conveyor", x: 960, y: 380, flip: true }]
};
