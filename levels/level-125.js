export default {
  id: "level-125",
  name: "Brandung",
  room: "strand",
  task: "Läute die Glocke.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1140, y: 100 },
    { type: "ramp", x: 1020, y: 140, angle: 15 },
    { type: "bell", id: "glocke", x: 340, y: 540 },
    { type: "star", id: "stern", x: 500, y: 540 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 1160, y: 320 }, { type: "ramp", x: 120, y: 500, angle: 15 }, { type: "trampoline", x: 760, y: 600 }, { type: "ramp", x: 400, y: 460, angle: 30 }, { type: "turbo", x: 960, y: 420, angle: -30, flip: true }],
  bonusSolution: [{ type: "bumper", x: 1160, y: 320 }, { type: "ramp", x: 120, y: 500, angle: 15 }, { type: "trampoline", x: 760, y: 600 }, { type: "ramp", x: 400, y: 460, angle: 30 }, { type: "turbo", x: 900, y: 440, angle: -15, flip: true }]
};
