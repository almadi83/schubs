export default {
  id: "level-29",
  name: "Doppelt gemoppelt",
  room: "dachboden",
  task: "Bring beide Kugeln in ihre Körbe.",
  hint: "Links und rechts laufen gleichzeitig.",
  fixed: [
    { type: "ball", id: "kugel1", x: 460, y: 110 },
    { type: "basket", id: "korb1", x: 180, y: 600 },
    { type: "shelf", x: 300, y: 480, w: 40, h: 120 },
    { type: "shelf", x: 480, y: 500, w: 160, h: 100 },
    { type: "shelf", x: 640, y: 80, w: 40, h: 520 },
    { type: "rubber", id: "kugel2", x: 800, y: 110 },
    { type: "shelf", x: 1040, y: 400, w: 200, h: 200 },
    { type: "basket", id: "korb2", x: 1040, y: 400 },
    { type: "shelf", x: 1160, y: 220, w: 40, h: 380 },
    { type: "star", id: "stern", x: 1000, y: 160 }
  ],
  inventory: [{ type: "conveyor", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "all", goals: [{ type: "inside", object: "kugel1", target: "korb1" }, { type: "inside", object: "kugel2", target: "korb2" }] },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 440, y: 260, angle: -30 }, { type: "spring", x: 800, y: 540, angle: 15 } ],
  bonusSolution: [ { type: "ramp", x: 440, y: 260, angle: -30 }, { type: "spring", x: 820, y: 480, angle: 15 } ]
};
