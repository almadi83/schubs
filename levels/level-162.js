export default {
  id: "level-162",
  name: "Wartungsplan",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Was vom Band fällt, landet im Eimer. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 400, y: 100 },
    { type: "bell", id: "glocke", x: 780, y: 480 },
    { type: "star", id: "stern", x: 440, y: 500 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "lift", count: 1 }, { type: "bumper", count: 2 }, { type: "turbo", count: 1 }, { type: "pipe", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "tipper", x: 400, y: 360 }, { type: "bumper", x: 280, y: 540 }, { type: "turbo", x: 600, y: 400, angle: 30 }, { type: "bucketbelt", x: 420, y: 220 }, { type: "bumper", x: 920, y: 480 }, { type: "lift", x: 1020, y: 600, flip: true }],
  bonusSolution: [{ type: "tipper", x: 400, y: 360 }, { type: "bumper", x: 260, y: 560 }, { type: "turbo", x: 600, y: 400, angle: 30 }, { type: "bucketbelt", x: 420, y: 220 }, { type: "bumper", x: 920, y: 480 }, { type: "lift", x: 1020, y: 600, flip: true }]
};
