export default {
  id: "level-119",
  name: "Ebbe und Flut",
  room: "strand",
  task: "Wecke den Vogel.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Dreh die Feder passend.",
  fixed: [
    { type: "rubber", id: "kugel", x: 640, y: 140 },
    { type: "ramp", x: 940, y: 560, angle: -15 },
    { type: "bird", id: "vogel", x: 580, y: 600, flip: true },
    { type: "star", id: "stern", x: 1220, y: 540 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "spring", count: 2 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 1140, y: 300 }, { type: "ramp", x: 320, y: 460, angle: -45 }, { type: "spring", x: 900, y: 420, angle: 15 }, { type: "turbo", x: 660, y: 500 }, { type: "spring", x: 1080, y: 480 }],
  bonusSolution: [{ type: "bumper", x: 1180, y: 380 }, { type: "ramp", x: 320, y: 460, angle: -45 }, { type: "spring", x: 900, y: 420, angle: 15 }, { type: "turbo", x: 660, y: 500 }, { type: "spring", x: 1080, y: 480 }]
};
