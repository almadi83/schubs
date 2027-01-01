export default {
  id: "level-32",
  name: "Rohrpost",
  room: "kueche",
  task: "Bring die Kugel in den Korb.",
  hint: "Im Rohr kann die Kugel nicht herunterfallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 180, y: 110 },
    { type: "shelf", x: 540, y: 460, w: 40, h: 140 },
    { type: "basket", id: "korb", x: 700, y: 600 },
    { type: "shelf", x: 820, y: 400, w: 40, h: 200 },
    { type: "star", id: "stern", x: 460, y: 380 }
  ],
  inventory: [{ type: "pipe", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "pipe", x: 240, y: 220, angle: 15 }, { type: "pipe", x: 440, y: 320, angle: 30 } ],
  bonusSolution: [ { type: "pipe", x: 180, y: 200, angle: 15 }, { type: "pipe", x: 380, y: 400, angle: 30 } ]
};
