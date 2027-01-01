export default {
  id: "level-64",
  name: "Ankunft im Korb",
  room: "bahnhof",
  task: "Bring den Gummiball in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "rubber", id: "kugel", x: 500, y: 140 },
    { type: "board", x: 840, y: 380 },
    { type: "metalball", id: "kugel2", x: 260, y: 140 },
    { type: "basket", id: "korb", x: 820, y: 600 },
    { type: "star", id: "stern", x: 760, y: 240 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }, { type: "funnel", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bucketbelt", x: 1060, y: 380 }, { type: "turbo", x: 580, y: 460, angle: -30 }, { type: "button", x: 260, y: 600 }, { type: "funnel", x: 540, y: 200 }],
  bonusSolution: [{ type: "bucketbelt", x: 1060, y: 380 }, { type: "turbo", x: 560, y: 420, angle: -15 }, { type: "button", x: 260, y: 600 }, { type: "funnel", x: 540, y: 200 }]
};
