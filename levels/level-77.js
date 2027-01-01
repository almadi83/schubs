export default {
  id: "level-77",
  name: "Frühzug",
  room: "bahnhof",
  task: "Wecke den Vogel.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 980, y: 140 },
    { type: "ball", id: "kugel2", x: 700, y: 100 },
    { type: "button", x: 700, y: 600 },
    { type: "bird", id: "vogel", x: 1220, y: 600 },
    { type: "star", id: "stern", x: 60, y: 480 }
  ],
  inventory: [{ type: "bucketbelt", count: 2 }, { type: "tipper", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "tipper", x: 860, y: 360 }, { type: "bucketbelt", x: 520, y: 400, flip: true }, { type: "spring", x: 800, y: 380, angle: -15 }, { type: "bucketbelt", x: 940, y: 220 }],
  bonusSolution: [{ type: "tipper", x: 860, y: 360 }, { type: "bucketbelt", x: 520, y: 400, flip: true }, { type: "spring", x: 760, y: 380, angle: -30 }, { type: "bucketbelt", x: 940, y: 220 }]
};
