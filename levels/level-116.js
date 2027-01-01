export default {
  id: "level-116",
  name: "Kanonenboot",
  room: "strand",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 200, y: 120 },
    { type: "turbo", x: 160, y: 200, angle: 30 },
    { type: "shelf", x: 1200, y: 440, w: 160 },
    { type: "basket", id: "korb", x: 1200, y: 440 },
    { type: "star", id: "stern", x: 600, y: 180 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 920, y: 540, angle: -75 }, { type: "spring", x: 440, y: 480, angle: 30 }, { type: "funnel", x: 820, y: 440 }, { type: "ramp", x: 320, y: 340, angle: -30 }, { type: "ramp", x: 780, y: 540, angle: 15 }],
  bonusSolution: [{ type: "cannon", x: 920, y: 540, angle: -75 }, { type: "spring", x: 440, y: 400, angle: 15 }, { type: "funnel", x: 820, y: 440 }, { type: "ramp", x: 320, y: 340, angle: -30 }, { type: "ramp", x: 780, y: 540, angle: 15 }]
};
