export default {
  id: "level-51",
  name: "Eimer an Bord",
  room: "bahnhof",
  task: "Läute die Glocke.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 380, y: 120 },
    { type: "bell", id: "glocke", x: 760, y: 520 },
    { type: "star", id: "stern", x: 440, y: 240 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 680, y: 480 }, { type: "bucketbelt", x: 640, y: 340, flip: true }, { type: "conveyor", x: 360, y: 160 }],
  bonusSolution: [{ type: "tipper", x: 680, y: 480 }, { type: "bucketbelt", x: 640, y: 340, flip: true }, { type: "conveyor", x: 300, y: 220 }]
};
