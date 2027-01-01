export default {
  id: "level-77",
  name: "Level 77",
  room: "bahnhof",
  task: "Wecke den Vogel.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 1080, y: 100 },
    { type: "ball", id: "kugel2", x: 860, y: 140 },
    { type: "button", x: 840, y: 400 },
    { type: "conveyor", x: 620, y: 520, flip: true },
    { type: "bird", id: "vogel", x: 60, y: 600, flip: true },
    { type: "star", id: "stern", x: 760, y: 380 }
  ],
  inventory: [{ type: "bucketbelt", count: 2 }, { type: "tipper", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 1060, y: 300 }, { type: "bucketbelt", x: 1040, y: 160 }, { type: "bucketbelt", x: 900, y: 400 }],
  bonusSolution: [{ type: "tipper", x: 1060, y: 300 }, { type: "bucketbelt", x: 1060, y: 120 }, { type: "bucketbelt", x: 900, y: 400 }]
};
