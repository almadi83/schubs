export default {
  id: "level-47",
  name: "Hammerhart",
  room: "rummel",
  task: "Läute die Glocke.",
  hint: "Der Hammer stößt die Steine an. In der Reihe fehlt einer.",
  fixed: [
    { type: "ball", id: "kugel", x: 200, y: 110 },
    { type: "shelf", x: 742, y: 400, w: 406, h: 20 },
    { type: "domino", x: 580, y: 400, count: 2 },
    { type: "domino", x: 740, y: 400, count: 4 },
    { type: "ball", id: "kugel2", x: 920, y: 378 },
    { type: "bell", id: "glocke", x: 1020, y: 490 },
    { type: "star", id: "stern", x: 200, y: 260 }
  ],
  inventory: [{ type: "ramp", count: 2 }, { type: "hammer", count: 1 }, { type: "domino", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 240, y: 200, angle: 15 }, { type: "hammer", x: 540, y: 240 }, { type: "domino", x: 880, y: 400 } ],
  bonusSolution: [ { type: "ramp", x: 320, y: 260, angle: 30 }, { type: "hammer", x: 460, y: 160 }, { type: "domino", x: 900, y: 360 } ]
};
