export default {
  id: "level-79",
  name: "Achterbahnsteig",
  room: "bahnhof",
  task: "Puste die Kerze aus.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 1060, y: 120 },
    { type: "bucketbelt", x: 480, y: 260 },
    { type: "ball", id: "kugel2", x: 80, y: 220 },
    { type: "horn", id: "troete", x: 500, y: 440 },
    { type: "shelf", x: 660, y: 500, w: 100 },
    { type: "candle", id: "kerze", x: 660, y: 500, lit: true },
    { type: "star", id: "stern", x: 720, y: 120 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 2 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "button", x: 100, y: 600 }, { type: "conveyor", x: 320, y: 380 }, { type: "conveyor", x: 1100, y: 160, flip: true }, { type: "spring", x: 860, y: 420, angle: -15 }],
  bonusSolution: [{ type: "button", x: 100, y: 600 }, { type: "conveyor", x: 320, y: 380 }, { type: "conveyor", x: 1100, y: 160, flip: true }, { type: "spring", x: 920, y: 380 }]
};
