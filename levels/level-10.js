export default {
  id: "level-10",
  name: "Garagenkonzert",
  room: "garage",
  task: "Läute die Glocke.",
  hint: "Rampe, Dominos, Feder: eins nach dem anderen.",
  fixed: [
    { type: "rubber", id: "anstoss", x: 160, y: 110 },
    { type: "shelf", x: 546, y: 380, w: 452, h: 20 },
    { type: "domino", x: 440, y: 380, count: 3 },
    { type: "domino", x: 640, y: 380, count: 3 },
    { type: "ball", id: "kugel", x: 757, y: 358 },
    { type: "bell", id: "glocke", big: true, x: 1040, y: 330 },
    { type: "shelf", x: 1130, y: 500, w: 200, h: 100 },
    { type: "star", id: "stern", x: 140, y: 320 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "domino", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 160, y: 280, angle: 45 }, { type: "domino", x: 580, y: 380 }, { type: "spring", x: 820, y: 500, angle: 15 } ],
  bonusSolution: [ { type: "ramp", x: 140, y: 380, angle: 15 }, { type: "domino", x: 580, y: 380 }, { type: "spring", x: 800, y: 460, angle: 30 } ]
};
