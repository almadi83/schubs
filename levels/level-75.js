export default {
  id: "level-75",
  name: "Umsteigen am Band",
  room: "bahnhof",
  task: "Läute die Glocke.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 100, y: 140 },
    { type: "bucketbelt", x: 180, y: 180 },
    { type: "ball", id: "kugel2", x: 1060, y: 260 },
    { type: "bell", id: "glocke", x: 340, y: 560 },
    { type: "star", id: "stern", x: 80, y: 360 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "button", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "tipper", x: 280, y: 320 }, { type: "bucketbelt", x: 260, y: 420, flip: true }, { type: "button", x: 1080, y: 600 }, { type: "ramp", x: 520, y: 500, angle: -30 }],
  bonusSolution: [{ type: "tipper", x: 280, y: 320 }, { type: "bucketbelt", x: 200, y: 380, flip: true }, { type: "button", x: 1080, y: 600 }, { type: "ramp", x: 520, y: 500, angle: -30 }]
};
