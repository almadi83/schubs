export default {
  id: "level-24",
  name: "Zack und hoch",
  room: "dachboden",
  task: "Bring den Gummiball in den Korb.",
  hint: "Das Schnappbrett wirft die Kugel auf die Wippe.",
  fixed: [
    { type: "ball", id: "kugel", x: 80, y: 110 },
    { type: "seesaw", id: "wippe", x: 800, y: 600 },
    { type: "rubber", id: "ball", x: 710, y: 558 },
    { type: "basket", id: "korb", x: 1020, y: 600 },
    { type: "shelf", x: 1130, y: 260, w: 40, h: 340 },
    { type: "star", id: "stern", x: 80, y: 360 }
  ],
  inventory: [{ type: "snapper", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 100, y: 300, angle: 15 }, { type: "snapper", x: 320, y: 600 } ],
  bonusSolution: [ { type: "ramp", x: 100, y: 380, angle: 15 }, { type: "snapper", x: 320, y: 600 } ]
};
