export default {
  id: "level-138",
  name: "Ahoi",
  room: "strand",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 100 },
    { type: "ramp", x: 440, y: 260, angle: -45 },
    { type: "ramp", x: 980, y: 360, angle: -45 },
    { type: "basket", id: "korb", x: 1180, y: 600 },
    { type: "star", id: "stern", x: 900, y: 180 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "funnel", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 500, y: 140, angle: -60 }, { type: "funnel", x: 1180, y: 380 }, { type: "ramp", x: 100, y: 120, angle: 15 }, { type: "spring", x: 340, y: 360 }, { type: "spring", x: 760, y: 460, angle: 30 }],
  bonusSolution: [{ type: "cannon", x: 500, y: 140, angle: -60 }, { type: "funnel", x: 1180, y: 380 }, { type: "ramp", x: 100, y: 120, angle: 15 }, { type: "spring", x: 340, y: 360 }, { type: "spring", x: 800, y: 420, angle: 30 }]
};
