export default {
  id: "level-111",
  name: "Strandwecker",
  room: "strand",
  task: "Wecke den Vogel.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 520, y: 140 },
    { type: "shelf", x: 820, y: 480, w: 120 },
    { type: "bird", id: "vogel", x: 820, y: 480, flip: true },
    { type: "star", id: "stern", x: 580, y: 280 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 320, y: 340 }, { type: "ramp", x: 520, y: 180, angle: -15 }, { type: "ramp", x: 580, y: 460, angle: -15 }, { type: "turbo", x: 420, y: 460 }],
  bonusSolution: [{ type: "bumper", x: 300, y: 340 }, { type: "ramp", x: 520, y: 180, angle: -15 }, { type: "ramp", x: 580, y: 460, angle: -15 }, { type: "turbo", x: 420, y: 460 }]
};
