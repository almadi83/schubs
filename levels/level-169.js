export default {
  id: "level-169",
  name: "Lastenaufzug",
  room: "fabrik",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 640, y: 120 },
    { type: "conveyor", x: 560, y: 220 },
    { type: "shelf", x: 180, y: 440, w: 160 },
    { type: "basket", id: "korb", x: 180, y: 440 },
    { type: "star", id: "stern", x: 560, y: 380 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "bumper", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "tipper", x: 700, y: 380 }, { type: "bumper", x: 500, y: 440 }, { type: "lift", x: 380, y: 600 }, { type: "slide", x: 600, y: 460, flip: true }, { type: "bucketbelt", x: 760, y: 240 }],
  bonusSolution: [{ type: "tipper", x: 640, y: 380 }, { type: "bumper", x: 500, y: 440 }, { type: "lift", x: 380, y: 600 }, { type: "slide", x: 600, y: 460, flip: true }, { type: "bucketbelt", x: 760, y: 240 }]
};
