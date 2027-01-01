export default {
  id: "level-57",
  name: "Abgefedert",
  room: "bahnhof",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 460, y: 120 },
    { type: "basket", id: "korb", x: 860, y: 600 },
    { type: "star", id: "stern", x: 680, y: 200 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "tipper", x: 940, y: 380 }, { type: "bucketbelt", x: 960, y: 240 }, { type: "spring", x: 440, y: 240, angle: 45 }],
  bonusSolution: [{ type: "tipper", x: 940, y: 380 }, { type: "bucketbelt", x: 960, y: 240 }, { type: "spring", x: 420, y: 260, angle: 45 }]
};
