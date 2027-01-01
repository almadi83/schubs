export default {
  id: "level-120",
  name: "Wellenreiter",
  room: "strand",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 540, y: 140 },
    { type: "spring", x: 460, y: 240 },
    { type: "basket", id: "korb", x: 720, y: 600 },
    { type: "star", id: "stern", x: 220, y: 400 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 60, y: 380, angle: -45 }, { type: "ramp", x: 580, y: 340, angle: -30 }, { type: "funnel", x: 720, y: 440 }, { type: "turbo", x: 420, y: 520, flip: true }, { type: "spring", x: 140, y: 580 }],
  bonusSolution: [{ type: "cannon", x: 60, y: 380, angle: -45 }, { type: "ramp", x: 580, y: 340, angle: -30 }, { type: "funnel", x: 720, y: 440 }, { type: "turbo", x: 380, y: 460, flip: true, angle: 15 }, { type: "spring", x: 140, y: 580 }]
};
