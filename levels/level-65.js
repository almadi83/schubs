export default {
  id: "level-65",
  name: "Bummelzug",
  room: "bahnhof",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 440, y: 120 },
    { type: "bucketbelt", x: 460, y: 180, flip: true },
    { type: "rubber", id: "kugel2", x: 920, y: 200 },
    { type: "basket", id: "korb", x: 80, y: 600 },
    { type: "star", id: "stern", x: 60, y: 280 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "tipper", x: 420, y: 320 }, { type: "bucketbelt", x: 440, y: 360 }, { type: "button", x: 940, y: 480 }, { type: "turbo", x: 200, y: 480, angle: 30, flip: true }],
  bonusSolution: [{ type: "tipper", x: 420, y: 320 }, { type: "bucketbelt", x: 440, y: 360 }, { type: "button", x: 940, y: 480 }, { type: "turbo", x: 180, y: 420, angle: 45, flip: true }]
};
