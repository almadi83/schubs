export default {
  id: "level-155",
  name: "Umgeleitet",
  room: "fabrik",
  task: "Bring die Tröte zum Tröten.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1160, y: 120 },
    { type: "conveyor", x: 920, y: 480, flip: true },
    { type: "horn", id: "troete", x: 240, y: 340, flip: true },
    { type: "star", id: "stern", x: 580, y: 420 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "lift", count: 1 }, { type: "turbo", count: 2 }, { type: "ramp", count: 1 }, { type: "funnel", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "tipper", x: 1020, y: 380 }, { type: "bucketbelt", x: 1100, y: 240 }, { type: "lift", x: 120, y: 520 }, { type: "ramp", x: 560, y: 540, angle: 30 }, { type: "turbo", x: 720, y: 540, flip: true }, { type: "turbo", x: 360, y: 500, flip: true }],
  bonusSolution: [{ type: "tipper", x: 1020, y: 380 }, { type: "bucketbelt", x: 1100, y: 240 }, { type: "lift", x: 120, y: 520 }, { type: "ramp", x: 560, y: 540, angle: 30 }, { type: "turbo", x: 680, y: 480, flip: true, angle: 15 }, { type: "turbo", x: 360, y: 500, flip: true }]
};
