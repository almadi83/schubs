export default {
  id: "level-69",
  name: "Rückfahrkarte",
  room: "bahnhof",
  task: "Wecke den Vogel.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "rubber", id: "kugel", x: 840, y: 120 },
    { type: "bucketbelt", x: 800, y: 140, flip: true },
    { type: "ball", id: "kugel2", x: 320, y: 120 },
    { type: "funnel", x: 720, y: 480 },
    { type: "bird", id: "vogel", x: 700, y: 600 },
    { type: "star", id: "stern", x: 420, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "button", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 880, y: 280 }, { type: "button", x: 300, y: 480 }, { type: "bucketbelt", x: 920, y: 300 }],
  bonusSolution: [{ type: "tipper", x: 880, y: 280 }, { type: "button", x: 280, y: 440 }, { type: "bucketbelt", x: 920, y: 300 }]
};
