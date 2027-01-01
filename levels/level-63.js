export default {
  id: "level-63",
  name: "Zweimal Eimer fahren",
  room: "bahnhof",
  task: "Puste die Kerze aus.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 220, y: 100 },
    { type: "bucketbelt", x: 260, y: 140 },
    { type: "rubber", id: "kugel2", x: 1080, y: 240 },
    { type: "horn", id: "troete", x: 620, y: 380 },
    { type: "shelf", x: 780, y: 440, w: 100 },
    { type: "candle", id: "kerze", x: 780, y: 440, lit: true },
    { type: "star", id: "stern", x: 700, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "tipper", x: 320, y: 280 }, { type: "button", x: 1080, y: 600 }, { type: "bucketbelt", x: 260, y: 340, flip: true }, { type: "turbo", x: 500, y: 440, angle: -15 }],
  bonusSolution: [{ type: "tipper", x: 320, y: 280 }, { type: "button", x: 1080, y: 600 }, { type: "bucketbelt", x: 260, y: 340, flip: true }, { type: "turbo", x: 520, y: 520, angle: -30 }]
};
