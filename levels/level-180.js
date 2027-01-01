export default {
  id: "level-180",
  name: "Wurmloch",
  room: "weltraum",
  task: "Bring den Gummiball in den Korb.",
  hint: "Was in die eine Tür rollt, kommt aus der anderen. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "rubber", id: "kugel", x: 300, y: 140 },
    { type: "basket", id: "korb", x: 1040, y: 600 },
    { type: "star", id: "stern", x: 540, y: 260 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 880, y: 320 }, { type: "portal", x: 440, y: 560 }, { type: "ramp", x: 260, y: 160, angle: 15 }, { type: "spring", x: 700, y: 580 }, { type: "turbo", x: 300, y: 540, angle: 15 }, { type: "ramp", x: 880, y: 440, angle: -15 }],
  bonusSolution: [{ type: "portal", x: 880, y: 320 }, { type: "portal", x: 440, y: 560 }, { type: "ramp", x: 260, y: 160, angle: 15 }, { type: "spring", x: 700, y: 580 }, { type: "turbo", x: 300, y: 540, angle: 15 }, { type: "ramp", x: 920, y: 480, angle: -30 }]
};
