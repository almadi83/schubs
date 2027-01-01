export default {
  id: "level-195",
  name: "Lichtjahre",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 1040, y: 100 },
    { type: "horn", id: "troete", x: 320, y: 400 },
    { type: "shelf", x: 480, y: 460, w: 100 },
    { type: "candle", id: "kerze", x: 480, y: 460, lit: true },
    { type: "star", id: "stern", x: 740, y: 340 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bucketbelt", x: 980, y: 140 }, { type: "tipper", x: 960, y: 280 }, { type: "ramp", x: 920, y: 380, angle: -30 }, { type: "spring", x: 640, y: 540 }, { type: "ramp", x: 800, y: 460, angle: -15 }],
  bonusSolution: [{ type: "bucketbelt", x: 980, y: 140 }, { type: "tipper", x: 960, y: 280 }, { type: "ramp", x: 840, y: 320, angle: -30 }, { type: "spring", x: 640, y: 540 }, { type: "ramp", x: 800, y: 460, angle: -15 }]
};
