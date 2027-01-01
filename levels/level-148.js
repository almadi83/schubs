export default {
  id: "level-148",
  name: "Vogel im Werk",
  room: "fabrik",
  task: "Wecke den Vogel.",
  hint: "Was vom Band fällt, landet im Eimer. Der Kipper leert den Eimer unter dem Band.",
  fixed: [
    { type: "rubber", id: "kugel", x: 960, y: 120 },
    { type: "lift", x: 440, y: 600, flip: true },
    { type: "bird", id: "vogel", x: 340, y: 600 },
    { type: "star", id: "stern", x: 1020, y: 420 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "tipper", x: 1060, y: 300 }, { type: "bucketbelt", x: 1000, y: 160, flip: true }, { type: "ramp", x: 200, y: 540, angle: 15 }, { type: "conveyor", x: 1140, y: 500, flip: true }],
  bonusSolution: [{ type: "tipper", x: 1060, y: 300 }, { type: "bucketbelt", x: 1000, y: 160, flip: true }, { type: "ramp", x: 200, y: 540, angle: 15 }, { type: "conveyor", x: 1140, y: 440, flip: true }]
};
