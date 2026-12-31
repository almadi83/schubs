export default {
  id: "level-24",
  name: "Zack und hoch",
  room: "dachboden",
  task: "Bring den Gummiball in den Korb.",
  hint: "Das Schnappbrett wirft die Kugel auf die Wippe.",
  fixed: [
    { type: "ball", id: "kugel", x: 180, y: 110 },
    { type: "seesaw", id: "wippe", x: 660, y: 600 },
    { type: "rubber", id: "ball", x: 570, y: 558 },
    { type: "basket", id: "korb", x: 950, y: 600 },
    { type: "shelf", x: 1060, y: 260, w: 40, h: 340 },
    { type: "metalball", id: "metall", x: 1170, y: 120 },
    { type: "bell", id: "gloeckchen", x: 960, y: 260 }
  ],
  inventory: [{ type: "snapper", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "ring", target: "gloeckchen" },
  parPieces: 1,
  solution: [ { type: "snapper", x: 180, y: 600 } ],
  bonusSolution: [ { type: "snapper", x: 180, y: 600 }, { type: "ramp", x: 1160, y: 180, angle: -15 } ]
};
