export default {
  id: "level-181",
  name: "Satellit",
  room: "weltraum",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 900, y: 140 },
    { type: "spring", x: 260, y: 540, angle: 45 },
    { type: "basket", id: "korb", x: 600, y: 600 },
    { type: "star", id: "stern", x: 400, y: 260 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bucketbelt", x: 260, y: 120, flip: true }, { type: "turbo", x: 880, y: 180, flip: true }, { type: "spring", x: 760, y: 200, angle: -30 }, { type: "turbo", x: 580, y: 180, angle: 30, flip: true }, { type: "tipper", x: 180, y: 260 }],
  bonusSolution: [{ type: "bucketbelt", x: 260, y: 120, flip: true }, { type: "turbo", x: 880, y: 180, flip: true }, { type: "spring", x: 760, y: 200, angle: -30 }, { type: "turbo", x: 640, y: 160, angle: 30, flip: true }, { type: "tipper", x: 180, y: 260 }]
};
