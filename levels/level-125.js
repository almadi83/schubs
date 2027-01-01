export default {
  id: "level-125",
  name: "Brandung",
  room: "strand",
  task: "Läute die Glocke.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "ball", id: "kugel", x: 1040, y: 140 },
    { type: "ramp", x: 800, y: 340, angle: -15 },
    { type: "bell", id: "glocke", x: 40, y: 420 },
    { type: "star", id: "stern", x: 260, y: 540 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 1160, y: 280 }, { type: "turbo", x: 640, y: 420, angle: 15, flip: true }, { type: "ramp", x: 1000, y: 160, angle: 15 }, { type: "trampoline", x: 100, y: 600 }],
  bonusSolution: [{ type: "bumper", x: 1160, y: 280 }, { type: "turbo", x: 620, y: 360, flip: true }, { type: "ramp", x: 1000, y: 160, angle: 15 }, { type: "trampoline", x: 100, y: 600 }]
};
