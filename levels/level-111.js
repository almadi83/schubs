export default {
  id: "level-111",
  name: "Strandwecker",
  room: "strand",
  task: "Wecke den Vogel.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Dreh die Feder passend.",
  fixed: [
    { type: "rubber", id: "kugel", x: 940, y: 120 },
    { type: "bird", id: "vogel", x: 1000, y: 600, flip: true },
    { type: "star", id: "stern", x: 520, y: 200 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 900, y: 460 }, { type: "spring", x: 340, y: 480, angle: 15 }, { type: "ramp", x: 440, y: 540, angle: 15 }, { type: "ramp", x: 420, y: 300, angle: -30 }, { type: "turbo", x: 1180, y: 440, angle: 15, flip: true }],
  bonusSolution: [{ type: "bumper", x: 900, y: 460 }, { type: "spring", x: 340, y: 480, angle: 15 }, { type: "ramp", x: 440, y: 540, angle: 15 }, { type: "ramp", x: 360, y: 240, angle: -45 }, { type: "turbo", x: 1180, y: 440, angle: 15, flip: true }]
};
