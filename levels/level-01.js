export default {
  id: "level-01",
  name: "Ab in den Korb",
  room: "garage",
  task: "Bring die Kugel in den Korb.",
  hint: "Leg die Rampe schräg unter die Kugel.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 130 },
    { type: "shelf", x: 640, y: 480, w: 100, h: 120 },
    { type: "basket", id: "korb", x: 800, y: 600 },
    { type: "shelf", x: 960, y: 480, w: 100, h: 120 },
    { type: "star", id: "stern", x: 560, y: 240 }
  ],
  inventory: [{ type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "ramp", x: 440, y: 320, angle: 30 } ],
  bonusSolution: [ { type: "ramp", x: 460, y: 260, angle: 15 } ]
};
