export default {
  id: "level-02",
  name: "Im Zickzack",
  room: "garage",
  task: "Bring die Kugel in den Korb.",
  hint: "Erst nach rechts, dann wieder nach links.",
  fixed: [
    { type: "ball", id: "kugel", x: 480, y: 100 },
    { type: "shelf", x: 440, y: 300, w: 360, h: 20 },
    { type: "shelf", x: 310, y: 320, w: 40, h: 280 },
    { type: "basket", id: "korb", x: 430, y: 600 },
    { type: "shelf", x: 960, y: 240, w: 40, h: 360 },
    { type: "star", id: "stern", x: 740, y: 300 }
  ],
  inventory: [{ type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 440, y: 220, angle: 15 }, { type: "ramp", x: 660, y: 380, angle: -30 } ],
  bonusSolution: [ { type: "ramp", x: 500, y: 200, angle: 60 }, { type: "ramp", x: 680, y: 360, angle: -30 } ]
};
