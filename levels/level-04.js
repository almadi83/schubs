export default {
  id: "level-04",
  name: "Die Lücke",
  room: "garage",
  task: "Läute die Glocke.",
  hint: "Die Kugel braucht eine Brücke.",
  fixed: [
    { type: "shelf", x: 260, y: 260, w: 400, h: 16, angle: 4 },
    { type: "ball", id: "kugel", x: 100, y: 200 },
    { type: "shelf", x: 900, y: 350, w: 380, h: 16, angle: 4 },
    { type: "bell", id: "glocke", x: 1140, y: 350 },
    { type: "shelf", x: 580, y: 540, w: 160, h: 60 },
    { type: "star", id: "stern", x: 580, y: 180 }
  ],
  inventory: [{ type: "board", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "board", x: 580, y: 300 } ],
  bonusSolution: [ { type: "spring", x: 460, y: 320, angle: 15 } ]
};
