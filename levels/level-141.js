export default {
  id: "level-141",
  name: "Schichtbeginn",
  room: "fabrik",
  task: "Wecke den Hamster.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 400, y: 140 },
    { type: "hamster", id: "hamster", x: 80, y: 600, flip: true },
    { type: "star", id: "stern", x: 780, y: 420 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "lift", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "tipper", x: 500, y: 360 }, { type: "turbo", x: 1140, y: 480, angle: -15, flip: true }, { type: "bucketbelt", x: 440, y: 220, flip: true }, { type: "lift", x: 1020, y: 600 }, { type: "turbo", x: 580, y: 520, angle: 15 }],
  bonusSolution: [{ type: "tipper", x: 500, y: 360 }, { type: "turbo", x: 1140, y: 480, angle: -15, flip: true }, { type: "bucketbelt", x: 440, y: 220, flip: true }, { type: "lift", x: 1020, y: 600 }, { type: "turbo", x: 600, y: 440 }]
};
