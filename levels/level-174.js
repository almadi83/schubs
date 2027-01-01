export default {
  id: "level-174",
  name: "Mondfähre",
  room: "weltraum",
  task: "Wecke den Hamster.",
  hint: "Was vom Band fällt, landet im Eimer. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "metalball", id: "kugel", x: 140, y: 140 },
    { type: "shelf", x: 1020, y: 540, w: 140 },
    { type: "hamster", id: "hamster", x: 1020, y: 540, flip: true },
    { type: "star", id: "stern", x: 1120, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "bumper", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 2 }, { type: "turbo", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "bucketbelt", x: 600, y: 240 }, { type: "ramp", x: 500, y: 500, angle: 15 }, { type: "bumper", x: 260, y: 280 }, { type: "spring", x: 600, y: 560, angle: 15 }, { type: "ramp", x: 120, y: 180, angle: 15 }, { type: "tipper", x: 620, y: 380 }],
  bonusSolution: [{ type: "bucketbelt", x: 640, y: 200 }, { type: "ramp", x: 500, y: 500, angle: 15 }, { type: "bumper", x: 260, y: 280 }, { type: "spring", x: 600, y: 560, angle: 15 }, { type: "ramp", x: 120, y: 180, angle: 15 }, { type: "tipper", x: 620, y: 380 }]
};
