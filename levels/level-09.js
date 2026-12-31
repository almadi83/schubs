export default {
  id: "level-09",
  name: "Quak und weg",
  room: "garage",
  task: "Bring den Gummiball in den Korb.",
  hint: "Setz den Frosch dahin, wo die Kugel landet.",
  fixed: [
    { type: "ball", id: "kugel", x: 380, y: 110 },
    { type: "shelf", x: 390, y: 500, w: 340, h: 100 },
    { type: "shelf", x: 640, y: 440, w: 160, h: 160 },
    { type: "rubber", id: "ball", x: 670, y: 420 },
    { type: "basket", id: "korb", x: 810, y: 600 },
    { type: "shelf", x: 920, y: 300, w: 40, h: 300 },
    { type: "star", id: "stern", x: 540, y: 220 }
  ],
  inventory: [{ type: "frog", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "frog", x: 380, y: 500 } ],
  bonusSolution: [ { type: "frog", x: 420, y: 500 }, { type: "ramp", x: 440, y: 240, angle: 15 } ]
};
