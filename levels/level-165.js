export default {
  id: "level-165",
  name: "Großauftrag",
  room: "fabrik",
  task: "Wecke den Vogel.",
  hint: "Der Hammer schlägt zu, sobald ihn etwas berührt. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 1060, y: 120 },
    { type: "bird", id: "vogel", x: 60, y: 600, flip: true },
    { type: "star", id: "stern", x: 1020, y: 300 }
  ],
  inventory: [{ type: "hammer", count: 1 }, { type: "conveyor", count: 2 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "hammer", x: 360, y: 520, flip: true }, { type: "conveyor", x: 660, y: 400, flip: true }, { type: "ramp", x: 1020, y: 240, angle: -15 }, { type: "conveyor", x: 880, y: 340, flip: true }, { type: "ramp", x: 400, y: 560, angle: 15 }],
  bonusSolution: [{ type: "hammer", x: 360, y: 520, flip: true }, { type: "conveyor", x: 660, y: 400, flip: true }, { type: "ramp", x: 1100, y: 300, angle: -15 }, { type: "conveyor", x: 880, y: 340, flip: true }, { type: "ramp", x: 400, y: 560, angle: 15 }]
};
