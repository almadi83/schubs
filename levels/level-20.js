export default {
  id: "level-20",
  name: "Alles rutscht",
  room: "werkstatt",
  task: "Läute die Glocke.",
  hint: "Schere an den Anfang, Feder ans Ende.",
  fixed: [
    { type: "shelf", x: 310, y: 340, w: 440, h: 16, angle: 15 },
    { type: "sled", id: "schlitten", x: 230, y: 319, angle: 15 },
    { type: "rope", id: "seil", a: { x: 40, y: 220 }, b: { id: "schlitten", dx: -50, dy: -30 } },
    { type: "ball", id: "kugel", x: 60, y: 100 },
    { type: "shelf", x: 740, y: 440, w: 480, h: 160 },
    { type: "domino", x: 660, y: 440, count: 7 },
    { type: "rubber", id: "ball", x: 970, y: 420 },
    { type: "bell", id: "glocke", big: true, x: 1190, y: 280 },
    { type: "star", id: "stern", x: 920, y: 340 }
  ],
  inventory: [{ type: "scissors", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "scissors", x: 80, y: 180, angle: 105 }, { type: "spring", x: 1040, y: 520, angle: 15 } ],
  bonusSolution: [ { type: "scissors", x: 80, y: 180, angle: 105 }, { type: "spring", x: 1040, y: 520, angle: 30 } ]
};
