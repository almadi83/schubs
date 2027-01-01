export default {
  id: "level-63",
  name: "Zweimal Eimer fahren",
  room: "bahnhof",
  task: "Puste die Kerze aus.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "rubber", id: "kugel", x: 420, y: 120 },
    { type: "bucketbelt", x: 420, y: 160 },
    { type: "metalball", id: "kugel2", x: 920, y: 140 },
    { type: "conveyor", x: 620, y: 540 },
    { type: "horn", id: "troete", x: 700, y: 460, flip: true },
    { type: "shelf", x: 560, y: 520, w: 100 },
    { type: "candle", id: "kerze", x: 560, y: 520, lit: true },
    { type: "star", id: "stern", x: 60, y: 500 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "button", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 460, y: 300 }, { type: "bucketbelt", x: 400, y: 320, flip: true }, { type: "button", x: 920, y: 480 }],
  bonusSolution: [{ type: "tipper", x: 460, y: 300 }, { type: "bucketbelt", x: 440, y: 320, flip: true }, { type: "button", x: 920, y: 480 }]
};
