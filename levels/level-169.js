export default {
  id: "level-169",
  name: "Lastenaufzug",
  room: "fabrik",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 140 },
    { type: "bumper", x: 700, y: 400 },
    { type: "basket", id: "korb", x: 1200, y: 600 },
    { type: "star", id: "stern", x: 260, y: 460 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "lift", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 2 }, { type: "trampoline", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "tipper", x: 180, y: 380 }, { type: "bucketbelt", x: 180, y: 240, flip: true }, { type: "turbo", x: 420, y: 220, flip: true }, { type: "lift", x: 800, y: 600, flip: true }, { type: "conveyor", x: 1060, y: 460 }, { type: "conveyor", x: 240, y: 400 }],
  bonusSolution: [{ type: "tipper", x: 180, y: 380 }, { type: "bucketbelt", x: 180, y: 240, flip: true }, { type: "turbo", x: 420, y: 220, flip: true }, { type: "lift", x: 800, y: 600, flip: true }, { type: "conveyor", x: 1060, y: 460 }, { type: "conveyor", x: 240, y: 480 }]
};
