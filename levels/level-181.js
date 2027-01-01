export default {
  id: "level-181",
  name: "Satellit",
  room: "weltraum",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 560, y: 140 },
    { type: "spring", x: 580, y: 220, angle: -15 },
    { type: "basket", id: "korb", x: 740, y: 600 },
    { type: "star", id: "stern", x: 580, y: 300 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "spring", count: 2 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "bucketbelt", x: 880, y: 400, flip: true }, { type: "turbo", x: 220, y: 440, angle: 30 }, { type: "spring", x: 360, y: 540, angle: 15 }, { type: "ramp", x: 360, y: 320, angle: -30 }, { type: "tipper", x: 820, y: 540 }, { type: "spring", x: 900, y: 560, angle: -30 }],
  bonusSolution: [{ type: "bucketbelt", x: 880, y: 400, flip: true }, { type: "turbo", x: 220, y: 440, angle: 30 }, { type: "spring", x: 380, y: 560 }, { type: "ramp", x: 360, y: 320, angle: -30 }, { type: "tipper", x: 820, y: 540 }, { type: "spring", x: 900, y: 560, angle: -30 }]
};
