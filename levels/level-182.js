export default {
  id: "level-182",
  name: "Meteorit",
  room: "weltraum",
  task: "Bring den Gummiball in den Korb.",
  hint: "Was in die eine Tür rollt, kommt aus der anderen. Die Kanone schießt in Rohrrichtung.",
  fixed: [
    { type: "rubber", id: "kugel", x: 660, y: 100 },
    { type: "bumper", x: 1120, y: 420 },
    { type: "basket", id: "korb", x: 280, y: 600 },
    { type: "star", id: "stern", x: 440, y: 360 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "cannon", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 1180, y: 560 }, { type: "portal", x: 120, y: 380 }, { type: "turbo", x: 100, y: 500, angle: -15 }, { type: "ramp", x: 620, y: 520, angle: 30 }, { type: "cannon", x: 520, y: 540, angle: -60 }],
  bonusSolution: [{ type: "portal", x: 1180, y: 560 }, { type: "portal", x: 120, y: 380 }, { type: "turbo", x: 100, y: 480, angle: -30 }, { type: "ramp", x: 620, y: 520, angle: 30 }, { type: "cannon", x: 520, y: 540, angle: -60 }]
};
