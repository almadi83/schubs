export default {
  id: "level-51",
  name: "Eimer an Bord",
  room: "bahnhof",
  task: "Läute die Glocke.",
  hint: "Wo der Kipper steht, kippt der Eimer aus. Such zuerst die Stelle für die Rampe.",
  fixed: [
    { type: "rubber", id: "kugel", x: 820, y: 120 },
    { type: "bucketbelt", x: 760, y: 160, flip: true },
    { type: "bell", id: "glocke", x: 260, y: 540 },
    { type: "star", id: "stern", x: 840, y: 540 }
  ],
  inventory: [{ type: "tipper", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "tipper", x: 740, y: 300 }, { type: "ramp", x: 880, y: 420, angle: -45 }],
  bonusSolution: [{ type: "tipper", x: 740, y: 300 }, { type: "ramp", x: 940, y: 480, angle: -45 }]
};
