export default {
  id: "level-71",
  name: "Licht aus im Tunnel",
  room: "bahnhof",
  task: "Puste die Kerze aus.",
  hint: "Wo der Kipper steht, kippt der Eimer aus. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 700, y: 140 },
    { type: "bucketbelt", x: 720, y: 220 },
    { type: "bucketbelt", x: 300, y: 260 },
    { type: "rubber", id: "kugel2", x: 920, y: 160 },
    { type: "horn", id: "troete", x: 60, y: 380 },
    { type: "shelf", x: 160, y: 440, w: 100 },
    { type: "candle", id: "kerze", x: 160, y: 440, lit: true },
    { type: "star", id: "stern", x: 1140, y: 540 }
  ],
  inventory: [{ type: "tipper", count: 1 }, { type: "button", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 640, y: 360 }, { type: "button", x: 900, y: 480 }, { type: "spring", x: 580, y: 440, angle: -15 }],
  bonusSolution: [{ type: "tipper", x: 640, y: 360 }, { type: "button", x: 880, y: 520 }, { type: "spring", x: 580, y: 440, angle: -15 }]
};
