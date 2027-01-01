export default {
  id: "level-122",
  name: "Flaschenpost",
  room: "strand",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Die Kanone schießt in Rohrrichtung. Eine Rampe lenkt die Kugel um.",
  fixed: [
    { type: "ball", id: "kugel", x: 1020, y: 140 },
    { type: "spring", x: 380, y: 440, angle: -15 },
    { type: "shelf", x: 200, y: 500, w: 160 },
    { type: "basket", id: "korb", x: 200, y: 500 },
    { type: "star", id: "stern", x: 760, y: 340 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "ramp", count: 3 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "cannon", x: 600, y: 500, angle: -150 }, { type: "ramp", x: 780, y: 460, angle: -15 }, { type: "ramp", x: 920, y: 400, angle: -15 }, { type: "ramp", x: 1040, y: 340, angle: -15 }],
  bonusSolution: [{ type: "cannon", x: 600, y: 500, angle: -150 }, { type: "ramp", x: 780, y: 460, angle: -15 }, { type: "ramp", x: 860, y: 380 }, { type: "ramp", x: 1040, y: 340, angle: -15 }]
};
