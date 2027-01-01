export default {
  id: "level-188",
  name: "Raumfrachter",
  room: "weltraum",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Kipper leert den Eimer unter dem Band.",
  fixed: [
    { type: "metalball", id: "kugel", x: 240, y: 120 },
    { type: "turbo", x: 720, y: 420 },
    { type: "shelf", x: 1060, y: 500, w: 160 },
    { type: "basket", id: "korb", x: 1060, y: 500 },
    { type: "star", id: "stern", x: 480, y: 340 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "turbo", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bucketbelt", x: 260, y: 200, flip: true }, { type: "turbo", x: 520, y: 500, angle: -30 }, { type: "turbo", x: 400, y: 420, angle: 30 }, { type: "ramp", x: 860, y: 460, angle: -45 }, { type: "tipper", x: 340, y: 340 }],
  bonusSolution: [{ type: "bucketbelt", x: 260, y: 200, flip: true }, { type: "turbo", x: 520, y: 500, angle: -30 }, { type: "turbo", x: 400, y: 420, angle: 30 }, { type: "ramp", x: 860, y: 460, angle: -45 }, { type: "tipper", x: 400, y: 360 }]
};
