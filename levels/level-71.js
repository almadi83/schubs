export default {
  id: "level-71",
  name: "Licht aus im Tunnel",
  room: "bahnhof",
  task: "Puste die Kerze aus.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 340, y: 140 },
    { type: "ball", id: "kugel2", x: 620, y: 200 },
    { type: "button", x: 620, y: 600 },
    { type: "horn", id: "troete", x: 860, y: 460, flip: true },
    { type: "shelf", x: 720, y: 520, w: 100 },
    { type: "candle", id: "kerze", x: 720, y: 520, lit: true },
    { type: "star", id: "stern", x: 940, y: 460 }
  ],
  inventory: [{ type: "bucketbelt", count: 2 }, { type: "tipper", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "tipper", x: 300, y: 320 }, { type: "turbo", x: 480, y: 480, angle: -15 }, { type: "bucketbelt", x: 240, y: 360, flip: true }, { type: "bucketbelt", x: 280, y: 180 }],
  bonusSolution: [{ type: "tipper", x: 300, y: 320 }, { type: "turbo", x: 500, y: 540, angle: -30 }, { type: "bucketbelt", x: 240, y: 360, flip: true }, { type: "bucketbelt", x: 280, y: 180 }]
};
