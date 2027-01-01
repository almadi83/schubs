export default {
  id: "level-122",
  name: "Flaschenpost",
  room: "strand",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 860, y: 120 },
    { type: "spring", x: 1220, y: 440, angle: -45 },
    { type: "shelf", x: 100, y: 420, w: 160 },
    { type: "basket", id: "korb", x: 100, y: 420 },
    { type: "star", id: "stern", x: 420, y: 360 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 860, y: 200, angle: -30 }, { type: "ramp", x: 580, y: 380, angle: -30 }, { type: "ramp", x: 400, y: 500, angle: 15 }, { type: "spring", x: 280, y: 520 }, { type: "turbo", x: 1020, y: 420, angle: 30, flip: true }],
  bonusSolution: [{ type: "cannon", x: 860, y: 200, angle: -30 }, { type: "ramp", x: 600, y: 400, angle: -45 }, { type: "ramp", x: 400, y: 500, angle: 15 }, { type: "spring", x: 280, y: 520 }, { type: "turbo", x: 1020, y: 420, angle: 30, flip: true }]
};
