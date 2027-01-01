export default {
  id: "level-44",
  name: "Doppelschuss",
  room: "rummel",
  task: "Bring beide Kugeln in ihre Körbe.",
  hint: "Jede Kugel braucht ihre eigene Kanone.",
  fixed: [
    { type: "ball", id: "kugel1", x: 120, y: 110 },
    { type: "metalball", id: "kugel2", x: 1160, y: 110 },
    { type: "shelf", x: 400, y: 420, w: 40, h: 180 },
    { type: "shelf", x: 880, y: 420, w: 40, h: 180 },
    { type: "shelf", x: 640, y: 420, w: 40, h: 180 },
    { type: "basket", id: "korb1", x: 540, y: 600 },
    { type: "basket", id: "korb2", x: 760, y: 600 },
    { type: "star", id: "stern", x: 1140, y: 420 }
  ],
  inventory: [{ type: "cannon", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "all", goals: [{ type: "inside", object: "kugel1", target: "korb1" }, { type: "inside", object: "kugel2", target: "korb2" }] },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "cannon", x: 100, y: 260, angle: -60 }, { type: "cannon", x: 1160, y: 420, angle: -105 } ],
  bonusSolution: [ { type: "cannon", x: 100, y: 260, angle: -60 }, { type: "cannon", x: 1140, y: 500, angle: -105 } ]
};
