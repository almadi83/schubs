export default {
  id: "level-148",
  name: "Vogel im Werk",
  room: "fabrik",
  task: "Wecke den Vogel.",
  hint: "Was vom Band fällt, landet im Eimer. Der Kipper leert den Eimer unter dem Band.",
  fixed: [
    { type: "rubber", id: "kugel", x: 640, y: 120 },
    { type: "lift", x: 480, y: 600, flip: true },
    { type: "bird", id: "vogel", x: 260, y: 600 },
    { type: "star", id: "stern", x: 620, y: 480 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "bumper", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "tipper", x: 620, y: 420 }, { type: "bucketbelt", x: 560, y: 280, flip: true }, { type: "conveyor", x: 1100, y: 560, flip: true }, { type: "bumper", x: 80, y: 540 }, { type: "turbo", x: 720, y: 500, angle: 30 }],
  bonusSolution: [{ type: "tipper", x: 560, y: 420 }, { type: "bucketbelt", x: 560, y: 280, flip: true }, { type: "conveyor", x: 1100, y: 560, flip: true }, { type: "bumper", x: 80, y: 540 }, { type: "turbo", x: 720, y: 500, angle: 30 }]
};
