export default {
  id: "level-64",
  name: "Ankunft im Korb",
  room: "bahnhof",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Ein Brett hilft über die Lücke.",
  fixed: [
    { type: "ball", id: "kugel", x: 1060, y: 140 },
    { type: "rubber", id: "kugel2", x: 160, y: 120 },
    { type: "button", x: 140, y: 400 },
    { type: "basket", id: "korb", x: 1140, y: 600 },
    { type: "star", id: "stern", x: 1000, y: 460 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "bucketbelt", x: 1060, y: 220 }, { type: "ramp", x: 820, y: 360, angle: 15 }, { type: "board", x: 960, y: 400 }],
  bonusSolution: [{ type: "bucketbelt", x: 1060, y: 220 }, { type: "ramp", x: 820, y: 360, angle: 15 }, { type: "board", x: 1000, y: 480 }]
};
