export default {
  id: "level-116",
  name: "Kanonenboot",
  room: "strand",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 1140, y: 100 },
    { type: "funnel", x: 1180, y: 200 },
    { type: "basket", id: "korb", x: 220, y: 600 },
    { type: "star", id: "stern", x: 360, y: 380 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "cannon", x: 920, y: 460, angle: -120 }, { type: "spring", x: 40, y: 560 }, { type: "turbo", x: 580, y: 240, flip: true }, { type: "turbo", x: 1180, y: 300, angle: -30, flip: true }],
  bonusSolution: [{ type: "cannon", x: 920, y: 460, angle: -120 }, { type: "spring", x: 40, y: 560 }, { type: "turbo", x: 560, y: 320, flip: true, angle: -15 }, { type: "turbo", x: 1180, y: 300, angle: -30, flip: true }]
};
