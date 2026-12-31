export default {
  id: "level-30",
  name: "Das große Finale",
  room: "dachboden",
  task: "Läute die große Glocke.",
  hint: "Drei Lücken hat die Kette. Fang links oben an.",
  fixed: [
    { type: "rubber", id: "anstoss", x: 100, y: 110 },
    { type: "shelf", x: 370, y: 260, w: 324, h: 16 },
    { type: "domino", x: 300, y: 260, count: 2 },
    { type: "domino", x: 460, y: 260 },
    { type: "ball", id: "kugel1", x: 512, y: 238 },
    { type: "hamster", id: "hamster", x: 560, y: 600 },
    { type: "conveyor", id: "band", x: 720, y: 340, w: 200, powered: "hamster" },
    { type: "ball", id: "kugel2", x: 680, y: 318 },
    { type: "shelf", x: 660, y: 180, w: 100, h: 16 },
    { type: "bird", id: "vogel", x: 660, y: 180, pulls: "schlitten" },
    { type: "shelf", x: 960, y: 240, w: 340, h: 16, angle: 15 },
    { type: "sled", id: "schlitten", x: 860, y: 213, angle: 15, held: true },
    { type: "bell", id: "glocke", big: true, x: 1200, y: 400 },
    { type: "star", id: "stern", x: 260, y: 520 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "domino", count: 1 }, { type: "horn", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "domino", x: 400, y: 260 }, { type: "ramp", x: 120, y: 160, angle: 30 }, { type: "horn", x: 880, y: 420 } ],
  bonusSolution: [ { type: "domino", x: 400, y: 260 }, { type: "ramp", x: 60, y: 220, angle: 60 }, { type: "horn", x: 920, y: 360 } ]
};
