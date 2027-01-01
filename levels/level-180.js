export default {
  id: "level-180",
  name: "Wurmloch",
  room: "weltraum",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Die Rutsche macht aus Fallen Rollen. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 1040, y: 120 },
    { type: "basket", id: "korb", x: 100, y: 600 },
    { type: "star", id: "stern", x: 60, y: 160 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 960, y: 300 }, { type: "portal", x: 180, y: 240 }, { type: "spring", x: 1060, y: 420, angle: -45 }, { type: "slide", x: 1180, y: 180, flip: true }, { type: "ramp", x: 920, y: 340, angle: 30 }, { type: "turbo", x: 1080, y: 180, angle: -30 }],
  bonusSolution: [{ type: "portal", x: 960, y: 300 }, { type: "portal", x: 180, y: 240 }, { type: "spring", x: 1060, y: 440, angle: -30 }, { type: "slide", x: 1180, y: 180, flip: true }, { type: "ramp", x: 920, y: 340, angle: 30 }, { type: "turbo", x: 1080, y: 180, angle: -30 }]
};
