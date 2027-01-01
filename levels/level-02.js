export default {
  id: "level-02",
  name: "Im Zickzack",
  room: "garage",
  task: "Bring die Kugel in den Korb.",
  hint: "Nach rechts, nach links und wieder nach rechts.",
  fixed: [
    { type: "ball", id: "kugel", x: 480, y: 100 },
    { type: "shelf", x: 360, y: 140, w: 40, h: 460 },
    { type: "shelf", x: 860, y: 140, w: 40, h: 460 },
    { type: "shelf", x: 770, y: 400, w: 140, h: 16 },
    { type: "basket", id: "korb", x: 740, y: 600 },
    { type: "star", id: "stern", x: 500, y: 260 }
  ],
  inventory: [{ type: "ramp", count: 3 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 520, y: 200, angle: 15 }, { type: "ramp", x: 720, y: 300, angle: -30 }, { type: "ramp", x: 560, y: 440, angle: 30 } ],
  bonusSolution: [ { type: "ramp", x: 480, y: 260, angle: 45 }, { type: "ramp", x: 720, y: 300, angle: -30 }, { type: "ramp", x: 560, y: 440, angle: 30 } ]
};
