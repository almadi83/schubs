export default {
  id: "level-196",
  name: "Sternenkorb",
  room: "weltraum",
  task: "Bring den Gummiball in den Korb.",
  hint: "Was in die eine Tür rollt, kommt aus der anderen. Die Kanone schießt in Rohrrichtung.",
  fixed: [
    { type: "rubber", id: "kugel", x: 900, y: 120 },
    { type: "ramp", x: 240, y: 300, angle: 15 },
    { type: "shelf", x: 760, y: 280, w: 160 },
    { type: "basket", id: "korb", x: 760, y: 280 },
    { type: "star", id: "stern", x: 640, y: 540 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "cannon", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 1100, y: 420 }, { type: "portal", x: 380, y: 260 }, { type: "turbo", x: 880, y: 540, angle: -15 }, { type: "turbo", x: 1200, y: 540, angle: -30 }, { type: "cannon", x: 460, y: 460, angle: -75 }],
  bonusSolution: [{ type: "portal", x: 1180, y: 500 }, { type: "portal", x: 380, y: 260 }, { type: "turbo", x: 880, y: 540, angle: -15 }, { type: "turbo", x: 1200, y: 540, angle: -30 }, { type: "cannon", x: 460, y: 460, angle: -75 }]
};
