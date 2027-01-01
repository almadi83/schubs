export default {
  id: "level-53",
  name: "Weckdienst",
  room: "bahnhof",
  task: "Wecke den Vogel.",
  hint: "Wo der Kipper steht, kippt der Eimer aus. Dreh die Feder passend.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1020, y: 140 },
    { type: "bucketbelt", x: 620, y: 220, flip: true },
    { type: "bird", id: "vogel", x: 80, y: 600, flip: true },
    { type: "star", id: "stern", x: 700, y: 540 }
  ],
  inventory: [{ type: "tipper", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 600, y: 360 }, { type: "spring", x: 1040, y: 420, angle: -15 }, { type: "conveyor", x: 740, y: 440, flip: true }],
  bonusSolution: [{ type: "tipper", x: 600, y: 360 }, { type: "spring", x: 1040, y: 420, angle: -15 }, { type: "conveyor", x: 820, y: 520, flip: true }]
};
