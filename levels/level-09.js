export default {
  id: "level-09",
  name: "Quak und weg",
  room: "garage",
  task: "Bring den Gummiball in den Korb.",
  hint: "Setz den Frosch dahin, wo die Kugel landet.",
  fixed: [
    { type: "ball", id: "kugel", x: 120, y: 110 },
    { type: "shelf", x: 540, y: 500, w: 280, h: 100 },
    { type: "shelf", x: 760, y: 440, w: 160, h: 160 },
    { type: "rubber", id: "ball", x: 790, y: 420 },
    { type: "basket", id: "korb", x: 930, y: 600 },
    { type: "shelf", x: 1040, y: 300, w: 40, h: 300 },
    { type: "star", id: "stern", x: 380, y: 480 }
  ],
  inventory: [{ type: "frog", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 140, y: 200, angle: 15 }, { type: "ramp", x: 300, y: 380, angle: 15 }, { type: "frog", x: 520, y: 500 } ],
  bonusSolution: [ { type: "ramp", x: 140, y: 200, angle: 45 }, { type: "ramp", x: 240, y: 380, angle: -15 }, { type: "frog", x: 560, y: 500 } ]
};
