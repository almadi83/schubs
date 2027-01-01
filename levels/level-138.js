export default {
  id: "level-138",
  name: "Ahoi",
  room: "strand",
  task: "Läute die Glocke.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 740, y: 120 },
    { type: "turbo", x: 780, y: 460, angle: -30 },
    { type: "bell", id: "glocke", x: 620, y: 140 },
    { type: "star", id: "stern", x: 820, y: 320 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "cannon", x: 660, y: 200, angle: -30 }, { type: "spring", x: 960, y: 400, angle: -15 }, { type: "turbo", x: 1060, y: 140, angle: 15, flip: true }, { type: "turbo", x: 1120, y: 380, angle: 15, flip: true }],
  bonusSolution: [{ type: "cannon", x: 660, y: 200, angle: -30 }, { type: "spring", x: 900, y: 400, angle: -30 }, { type: "turbo", x: 1060, y: 140, angle: 15, flip: true }, { type: "turbo", x: 1120, y: 380, angle: 15, flip: true }]
};
