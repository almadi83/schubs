export default {
  id: "level-38",
  name: "Dicker Reifen",
  room: "kueche",
  task: "Läute die Glocke.",
  hint: "Setz den Reifen oben auf die schräge Bahn.",
  fixed: [
    { type: "shelf", x: 220, y: 240, w: 360, h: 16, angle: 10 },
    { type: "shelf", x: 800, y: 300, w: 400, h: 20 },
    { type: "domino", x: 740, y: 300, count: 2 },
    { type: "domino", x: 900, y: 300, count: 2 },
    { type: "ball", id: "kugel", x: 984, y: 278 },
    { type: "bell", id: "glocke", x: 1100, y: 480 },
    { type: "star", id: "stern", x: 940, y: 380 }
  ],
  inventory: [{ type: "tire", count: 1 }, { type: "board", count: 1 }, { type: "domino", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "tire", x: 100, y: 160 }, { type: "board", x: 500, y: 300 }, { type: "domino", x: 840, y: 300 } ],
  bonusSolution: [ { type: "tire", x: 100, y: 160 }, { type: "board", x: 500, y: 300 }, { type: "domino", x: 840, y: 300 }, { type: "spring", x: 1040, y: 540, angle: -15 } ]
};
