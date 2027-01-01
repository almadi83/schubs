export default {
  id: "level-04",
  name: "Die Lücke",
  room: "garage",
  task: "Läute die Glocke.",
  hint: "Die Kugel braucht zwei Brücken.",
  fixed: [
    { type: "shelf", x: 180, y: 260, w: 240, h: 16, angle: 4 },
    { type: "ball", id: "kugel", x: 90, y: 200 },
    { type: "shelf", x: 590, y: 324, w: 180, h: 16, angle: 4 },
    { type: "shelf", x: 1000, y: 386, w: 240, h: 16, angle: 4 },
    { type: "bell", id: "glocke", x: 1160, y: 390 },
    { type: "shelf", x: 400, y: 560, w: 160, h: 40 },
    { type: "shelf", x: 780, y: 560, w: 160, h: 40 },
    { type: "star", id: "stern", x: 400, y: 160 }
  ],
  inventory: [{ type: "board", count: 2 }, { type: "spring", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "board", x: 400, y: 300 }, { type: "board", x: 780, y: 360 } ],
  bonusSolution: [ { type: "spring", x: 360, y: 340, angle: 15 }, { type: "board", x: 780, y: 360 } ]
};
