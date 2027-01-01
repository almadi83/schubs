export default {
  id: "level-155",
  name: "Umgeleitet",
  room: "fabrik",
  task: "Bring die Tröte zum Tröten.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 280, y: 120 },
    { type: "conveyor", x: 300, y: 180 },
    { type: "horn", id: "troete", x: 1180, y: 440 },
    { type: "star", id: "stern", x: 740, y: 400 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "lift", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "tipper", x: 480, y: 360 }, { type: "turbo", x: 400, y: 520, angle: -15 }, { type: "lift", x: 1060, y: 580 }, { type: "turbo", x: 760, y: 520 }, { type: "bucketbelt", x: 500, y: 220 }],
  bonusSolution: [{ type: "tipper", x: 480, y: 360 }, { type: "turbo", x: 460, y: 460, angle: -15 }, { type: "lift", x: 1060, y: 580 }, { type: "turbo", x: 760, y: 520 }, { type: "bucketbelt", x: 500, y: 220 }]
};
