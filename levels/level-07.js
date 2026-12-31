export default {
  id: "level-07",
  name: "Umfallen erlaubt",
  room: "garage",
  task: "Läute die Glocke.",
  hint: "In der Reihe fehlen zwei Steine.",
  fixed: [
    { type: "shelf", x: 160, y: 240, w: 280, h: 16, angle: 15 },
    { type: "rubber", id: "anstoss", x: 70, y: 160 },
    { type: "shelf", x: 650, y: 400, w: 612, h: 20 },
    { type: "domino", x: 480, y: 400, count: 4 },
    { type: "domino", x: 760, y: 400, count: 4 },
    { type: "ball", id: "kugel", x: 938, y: 378 },
    { type: "bell", id: "glocke", x: 1040, y: 540 },
    { type: "star", id: "stern", x: 1000, y: 200 }
  ],
  inventory: [{ type: "domino", count: 2 }, { type: "spring", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "domino", x: 640, y: 400 }, { type: "domino", x: 700, y: 400 } ],
  bonusSolution: [ { type: "domino", x: 640, y: 400 }, { type: "domino", x: 700, y: 400 }, { type: "spring", x: 1000, y: 480, angle: 0 } ]
};
