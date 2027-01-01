export default {
  id: "level-182",
  name: "Meteorit",
  room: "weltraum",
  task: "Bring den Gummiball in den Korb.",
  hint: "Was in die eine Tür rollt, kommt aus der anderen. Die Kanone schießt in Rohrrichtung.",
  fixed: [
    { type: "rubber", id: "kugel", x: 580, y: 140 },
    { type: "spring", x: 200, y: 580 },
    { type: "shelf", x: 920, y: 360, w: 160 },
    { type: "basket", id: "korb", x: 920, y: 360 },
    { type: "star", id: "stern", x: 1100, y: 280 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 360, y: 480 }, { type: "spring", x: 460, y: 280, angle: -45 }, { type: "ramp", x: 640, y: 440, angle: -30 }, { type: "cannon", x: 1200, y: 340, angle: -45 }, { type: "turbo", x: 440, y: 440, angle: 30, flip: true }, { type: "portal", x: 1040, y: 240 }],
  bonusSolution: [{ type: "portal", x: 360, y: 480 }, { type: "spring", x: 460, y: 280, angle: -45 }, { type: "ramp", x: 640, y: 440, angle: -30 }, { type: "cannon", x: 1200, y: 340, angle: -45 }, { type: "turbo", x: 440, y: 440, angle: 30, flip: true }, { type: "portal", x: 1100, y: 300 }]
};
