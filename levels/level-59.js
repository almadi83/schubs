export default {
  id: "level-59",
  name: "Die lange Abfahrt",
  room: "bahnhof",
  task: "Läute die Glocke.",
  hint: "Wo der Kipper steht, kippt der Eimer aus. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 780, y: 140 },
    { type: "bucketbelt", x: 780, y: 180 },
    { type: "bell", id: "glocke", x: 860, y: 560 },
    { type: "star", id: "stern", x: 980, y: 540 }
  ],
  inventory: [{ type: "tipper", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 840, y: 320 }, { type: "ramp", x: 820, y: 400, angle: -15 }, { type: "turbo", x: 620, y: 480, angle: 15 }],
  bonusSolution: [{ type: "tipper", x: 840, y: 320 }, { type: "ramp", x: 820, y: 400, angle: -15 }, { type: "turbo", x: 620, y: 480 }]
};
