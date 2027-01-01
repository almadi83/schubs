export default {
  id: "level-55",
  name: "Alles umsteigen",
  room: "bahnhof",
  task: "Puste die Kerze aus.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "rubber", id: "kugel", x: 240, y: 100 },
    { type: "spring", x: 220, y: 180, angle: 15 },
    { type: "ball", id: "kugel2", x: 900, y: 240 },
    { type: "horn", id: "troete", x: 720, y: 520, flip: true },
    { type: "shelf", x: 600, y: 580, w: 100 },
    { type: "candle", id: "kerze", x: 600, y: 580, lit: true },
    { type: "star", id: "stern", x: 60, y: 300 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "button", x: 880, y: 600 }, { type: "bucketbelt", x: 440, y: 380, flip: true }],
  bonusSolution: [{ type: "button", x: 880, y: 600 }, { type: "bucketbelt", x: 480, y: 380, flip: true }]
};
