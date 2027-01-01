export default {
  id: "level-55",
  name: "Alles umsteigen",
  room: "bahnhof",
  task: "Puste die Kerze aus.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 580, y: 100 },
    { type: "rubber", id: "kugel2", x: 980, y: 180 },
    { type: "spring", x: 420, y: 480, angle: -15 },
    { type: "horn", id: "troete", x: 700, y: 520 },
    { type: "shelf", x: 860, y: 580, w: 100 },
    { type: "candle", id: "kerze", x: 860, y: 580, lit: true },
    { type: "star", id: "stern", x: 1220, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "button", x: 980, y: 400 }, { type: "bucketbelt", x: 660, y: 140 }, { type: "turbo", x: 80, y: 440, angle: -30 }],
  bonusSolution: [{ type: "button", x: 920, y: 440 }, { type: "bucketbelt", x: 660, y: 140 }, { type: "turbo", x: 80, y: 440, angle: -30 }]
};
