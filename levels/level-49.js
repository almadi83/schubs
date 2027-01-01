export default {
  id: "level-49",
  name: "Drei auf einen Streich",
  room: "rummel",
  task: "Bring alle drei Kugeln in ihre Körbe.",
  hint: "Jede Kugel braucht genau ein Teil.",
  fixed: [
    { type: "ball", id: "kugel1", x: 160, y: 110 },
    { type: "basket", id: "korb1", x: 260, y: 600 },
    { type: "shelf", x: 420, y: 80, w: 20, h: 520 },
    { type: "rubber", id: "kugel2", x: 520, y: 110 },
    { type: "shelf", x: 720, y: 460, w: 140, h: 140 },
    { type: "basket", id: "korb2", x: 720, y: 460 },
    { type: "shelf", x: 820, y: 80, w: 20, h: 520 },
    { type: "metalball", id: "kugel3", x: 1160, y: 110 },
    { type: "basket", id: "korb3", x: 940, y: 600 },
    { type: "star", id: "stern", x: 500, y: 440 }
  ],
  inventory: [{ type: "pinwheel", count: 1 }, { type: "cannon", count: 1 }, { type: "magnet", count: 1 }],
  goal: { type: "all", goals: [{ type: "inside", object: "kugel1", target: "korb1" }, { type: "inside", object: "kugel2", target: "korb2" }, { type: "inside", object: "kugel3", target: "korb3" }] },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "pinwheel", x: 140, y: 240 }, { type: "cannon", x: 520, y: 440, angle: -75 }, { type: "magnet", x: 1020, y: 220, angle: 45 } ],
  bonusSolution: [ { type: "pinwheel", x: 140, y: 240 }, { type: "cannon", x: 500, y: 500, angle: -75 }, { type: "magnet", x: 1020, y: 220, angle: 45 } ]
};
