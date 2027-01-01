export default {
  id: "level-135",
  name: "Im hohen Bogen",
  room: "strand",
  task: "Wecke den Vogel.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "ball", id: "kugel", x: 180, y: 140 },
    { type: "bird", id: "vogel", x: 80, y: 600, flip: true },
    { type: "star", id: "stern", x: 80, y: 400 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "funnel", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 140, y: 300 }, { type: "spring", x: 1060, y: 540, angle: -30 }, { type: "funnel", x: 1040, y: 380 }, { type: "trampoline", x: 720, y: 600 }],
  bonusSolution: [{ type: "bumper", x: 220, y: 240 }, { type: "spring", x: 1060, y: 540, angle: -30 }, { type: "funnel", x: 1040, y: 380 }, { type: "trampoline", x: 720, y: 600 }]
};
