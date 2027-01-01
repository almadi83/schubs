export default {
  id: "level-195",
  name: "Lichtjahre",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Fang die Kugel mit dem Eimerband. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 1040, y: 100 },
    { type: "horn", id: "troete", x: 640, y: 240 },
    { type: "shelf", x: 800, y: 300, w: 100 },
    { type: "candle", id: "kerze", x: 800, y: 300, lit: true },
    { type: "star", id: "stern", x: 720, y: 240 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 2 }, { type: "funnel", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "bucketbelt", x: 980, y: 140 }, { type: "spring", x: 780, y: 500, angle: -15 }, { type: "ramp", x: 400, y: 400, angle: 30 }, { type: "ramp", x: 900, y: 420, angle: -30 }, { type: "tipper", x: 960, y: 280 }, { type: "spring", x: 280, y: 360, angle: 45 }],
  bonusSolution: [{ type: "bucketbelt", x: 980, y: 140 }, { type: "spring", x: 780, y: 500, angle: -15 }, { type: "ramp", x: 400, y: 400, angle: 30 }, { type: "ramp", x: 880, y: 400, angle: -45 }, { type: "tipper", x: 960, y: 280 }, { type: "spring", x: 280, y: 360, angle: 45 }]
};
