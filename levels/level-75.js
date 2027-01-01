export default {
  id: "level-75",
  name: "Umsteigen am Band",
  room: "bahnhof",
  task: "Läute die Glocke.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 960, y: 140 },
    { type: "bucketbelt", x: 1020, y: 240 },
    { type: "turbo", x: 940, y: 380 },
    { type: "ball", id: "kugel2", x: 360, y: 160 },
    { type: "bell", id: "glocke", x: 840, y: 540 },
    { type: "star", id: "stern", x: 300, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "button", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 1040, y: 380 }, { type: "button", x: 360, y: 480 }, { type: "bucketbelt", x: 1100, y: 400 }],
  bonusSolution: [{ type: "tipper", x: 1040, y: 380 }, { type: "button", x: 420, y: 420 }, { type: "bucketbelt", x: 1100, y: 400 }]
};
