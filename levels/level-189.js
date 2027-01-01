export default {
  id: "level-189",
  name: "Andockmanöver",
  room: "weltraum",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Setz die Rutsche unter die fallende Kugel. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 200, y: 140 },
    { type: "basket", id: "korb", x: 680, y: 600 },
    { type: "star", id: "stern", x: 920, y: 140 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "portal", count: 2 }, { type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 1080, y: 340 }, { type: "spring", x: 40, y: 560 }, { type: "ramp", x: 1140, y: 480, angle: -30 }, { type: "cannon", x: 980, y: 540, angle: -105 }, { type: "slide", x: 180, y: 380, flip: true }, { type: "portal", x: 80, y: 300 }],
  bonusSolution: [{ type: "portal", x: 1080, y: 340 }, { type: "spring", x: 40, y: 560 }, { type: "ramp", x: 1140, y: 480, angle: -30 }, { type: "cannon", x: 1040, y: 460, angle: -105 }, { type: "slide", x: 180, y: 380, flip: true }, { type: "portal", x: 80, y: 300 }]
};
