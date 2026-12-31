export default {
  id: "level-28",
  name: "Licht aus!",
  room: "dachboden",
  task: "Puste die Kerze aus.",
  hint: "Auch die Tröte kann pusten.",
  fixed: [
    { type: "rubber", id: "wecker", x: 140, y: 110 },
    { type: "hamster", id: "hamster", x: 380, y: 600 },
    { type: "conveyor", id: "band", x: 620, y: 280, w: 240, powered: "hamster" },
    { type: "ball", id: "kugel", x: 560, y: 258 },
    { type: "shelf", x: 1060, y: 440, w: 160, h: 160 },
    { type: "candle", id: "kerze", x: 1040, y: 440 },
    { type: "shelf", x: 560, y: 540, w: 120, h: 60 },
    { type: "star", id: "stern", x: 260, y: 300 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "horn", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 220, y: 300, angle: 30 }, { type: "horn", x: 880, y: 380 } ],
  bonusSolution: [ { type: "ramp", x: 140, y: 360, angle: 30 }, { type: "horn", x: 880, y: 380 } ]
};
