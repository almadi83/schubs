export default {
  id: "level-135",
  name: "Im hohen Bogen",
  room: "strand",
  task: "Wecke den Vogel.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "ball", id: "kugel", x: 940, y: 100 },
    { type: "bird", id: "vogel", x: 1220, y: 600 },
    { type: "star", id: "stern", x: 1200, y: 260 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 960, y: 160 }, { type: "trampoline", x: 160, y: 600 }, { type: "spring", x: 60, y: 420, angle: 15 }, { type: "ramp", x: 580, y: 140, angle: -30 }, { type: "turbo", x: 840, y: 120, angle: 30, flip: true }],
  bonusSolution: [{ type: "bumper", x: 920, y: 220 }, { type: "trampoline", x: 160, y: 600 }, { type: "spring", x: 60, y: 420, angle: 15 }, { type: "ramp", x: 580, y: 140, angle: -30 }, { type: "turbo", x: 840, y: 120, angle: 30, flip: true }]
};
