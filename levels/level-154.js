export default {
  id: "level-154",
  name: "Werksglocke",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Die Rutsche macht aus Fallen Rollen.",
  fixed: [
    { type: "ball", id: "kugel", x: 280, y: 100 },
    { type: "bucketbelt", x: 860, y: 260, flip: true },
    { type: "rubber", id: "kugel2", x: 980, y: 220 },
    { type: "bell", id: "glocke", x: 1240, y: 480 },
    { type: "star", id: "stern", x: 840, y: 540 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "slide", count: 1 }, { type: "cannon", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 360, y: 400, angle: -60 }, { type: "ramp", x: 280, y: 180, angle: -30 }, { type: "turbo", x: 100, y: 400 }, { type: "button", x: 960, y: 480 }, { type: "slide", x: 1120, y: 440 }],
  bonusSolution: [{ type: "cannon", x: 360, y: 400, angle: -60 }, { type: "ramp", x: 280, y: 180, angle: -30 }, { type: "turbo", x: 100, y: 400 }, { type: "button", x: 1020, y: 500 }, { type: "slide", x: 1120, y: 440 }]
};
