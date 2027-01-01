export default {
  id: "level-154",
  name: "Werksglocke",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Die Rutsche macht aus Fallen Rollen.",
  fixed: [
    { type: "ball", id: "kugel", x: 160, y: 120 },
    { type: "bucketbelt", x: 900, y: 280, flip: true },
    { type: "ball", id: "kugel2", x: 380, y: 100 },
    { type: "bell", id: "glocke", x: 820, y: 480 },
    { type: "star", id: "stern", x: 280, y: 540 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "slide", count: 1 }, { type: "cannon", count: 1 }, { type: "conveyor", count: 2 }, { type: "ramp", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 480, y: 480, angle: -60 }, { type: "ramp", x: 920, y: 540, angle: 15 }, { type: "slide", x: 980, y: 460, flip: true }, { type: "conveyor", x: 220, y: 160 }, { type: "button", x: 380, y: 480 }, { type: "conveyor", x: 1180, y: 380, flip: true }],
  bonusSolution: [{ type: "cannon", x: 480, y: 480, angle: -60 }, { type: "ramp", x: 920, y: 540, angle: 15 }, { type: "slide", x: 980, y: 460, flip: true }, { type: "conveyor", x: 160, y: 160 }, { type: "button", x: 380, y: 480 }, { type: "conveyor", x: 1180, y: 380, flip: true }]
};
