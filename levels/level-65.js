export default {
  id: "level-65",
  name: "Doppelstockzug",
  room: "bahnhof",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 280, y: 140 },
    { type: "bucketbelt", x: 340, y: 220 },
    { type: "rubber", id: "kugel2", x: 940, y: 200 },
    { type: "ramp", x: 600, y: 460, angle: -15 },
    { type: "basket", id: "korb", x: 480, y: 600 },
    { type: "star", id: "stern", x: 1180, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "button", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 320, y: 360 }, { type: "bucketbelt", x: 320, y: 380, flip: true }, { type: "button", x: 920, y: 400 }],
  bonusSolution: [{ type: "tipper", x: 320, y: 360 }, { type: "bucketbelt", x: 320, y: 380, flip: true }, { type: "button", x: 900, y: 480 }]
};
