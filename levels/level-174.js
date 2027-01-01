export default {
  id: "level-174",
  name: "Mondfähre",
  room: "weltraum",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Kipper leert den Eimer unter dem Band.",
  fixed: [
    { type: "ball", id: "kugel", x: 480, y: 140 },
    { type: "basket", id: "korb", x: 1000, y: 600 },
    { type: "star", id: "stern", x: 580, y: 380 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bucketbelt", x: 360, y: 280, flip: true }, { type: "ramp", x: 520, y: 160, angle: -30 }, { type: "turbo", x: 420, y: 520, angle: -15 }, { type: "ramp", x: 680, y: 480, angle: -15 }, { type: "tipper", x: 340, y: 420 }],
  bonusSolution: [{ type: "bucketbelt", x: 360, y: 280, flip: true }, { type: "ramp", x: 520, y: 160, angle: -30 }, { type: "turbo", x: 440, y: 440, angle: -15 }, { type: "ramp", x: 680, y: 480, angle: -15 }, { type: "tipper", x: 340, y: 420 }]
};
