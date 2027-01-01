export default {
  id: "level-119",
  name: "Ebbe und Flut",
  room: "strand",
  task: "Wecke den Vogel.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1180, y: 100 },
    { type: "ramp", x: 280, y: 440, angle: 15 },
    { type: "bird", id: "vogel", x: 1060, y: 600, flip: true },
    { type: "star", id: "stern", x: 1120, y: 200 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 200, y: 360 }, { type: "turbo", x: 1160, y: 140, flip: true }, { type: "ramp", x: 880, y: 220, angle: 15 }, { type: "ramp", x: 560, y: 360, angle: -15 }],
  bonusSolution: [{ type: "bumper", x: 200, y: 360 }, { type: "turbo", x: 1120, y: 220, flip: true, angle: 15 }, { type: "ramp", x: 880, y: 220, angle: 15 }, { type: "ramp", x: 560, y: 360, angle: -15 }]
};
