export default {
  id: "level-79",
  name: "Achterbahnsteig",
  room: "bahnhof",
  task: "Puste die Kerze aus.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "rubber", id: "kugel", x: 280, y: 120 },
    { type: "metalball", id: "kugel2", x: 1000, y: 180 },
    { type: "board", x: 480, y: 140 },
    { type: "horn", id: "troete", x: 460, y: 500 },
    { type: "shelf", x: 600, y: 560, w: 100 },
    { type: "candle", id: "kerze", x: 600, y: 560, lit: true },
    { type: "star", id: "stern", x: 760, y: 440 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "button", x: 1000, y: 600 }, { type: "spring", x: 580, y: 280, angle: -15 }, { type: "bucketbelt", x: 360, y: 160, flip: true }],
  bonusSolution: [{ type: "button", x: 1000, y: 600 }, { type: "spring", x: 580, y: 280, angle: -15 }, { type: "bucketbelt", x: 300, y: 240, flip: true }]
};
