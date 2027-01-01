export default {
  id: "level-162",
  name: "Wartungsplan",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Was vom Band fällt, landet im Eimer. Der Kipper leert den Eimer unter dem Band.",
  fixed: [
    { type: "rubber", id: "kugel", x: 260, y: 120 },
    { type: "bell", id: "glocke", x: 1060, y: 480 },
    { type: "star", id: "stern", x: 360, y: 340 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "tipper", x: 220, y: 300 }, { type: "bucketbelt", x: 280, y: 160 }, { type: "ramp", x: 1160, y: 540, angle: -15 }, { type: "lift", x: 980, y: 600 }, { type: "bumper", x: 40, y: 540 }],
  bonusSolution: [{ type: "tipper", x: 220, y: 300 }, { type: "bucketbelt", x: 280, y: 160 }, { type: "ramp", x: 1160, y: 540, angle: -15 }, { type: "lift", x: 980, y: 600 }, { type: "bumper", x: 100, y: 500 }]
};
