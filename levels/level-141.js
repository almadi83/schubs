export default {
  id: "level-141",
  name: "Schichtbeginn",
  room: "fabrik",
  task: "Wecke den Hamster.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 920, y: 140 },
    { type: "shelf", x: 120, y: 540, w: 140 },
    { type: "hamster", id: "hamster", x: 120, y: 540 },
    { type: "star", id: "stern", x: 1160, y: 240 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "lift", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "tipper", x: 900, y: 360 }, { type: "ramp", x: 820, y: 480, angle: -30 }, { type: "bucketbelt", x: 920, y: 220 }, { type: "lift", x: 260, y: 600, flip: true }],
  bonusSolution: [{ type: "tipper", x: 900, y: 360 }, { type: "ramp", x: 820, y: 480, angle: -30 }, { type: "bucketbelt", x: 1000, y: 220 }, { type: "lift", x: 260, y: 600, flip: true }]
};
