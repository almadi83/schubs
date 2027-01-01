export default {
  id: "level-58",
  name: "Zwei Fahrgäste",
  room: "bahnhof",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 540, y: 140 },
    { type: "rubber", id: "kugel2", x: 220, y: 180 },
    { type: "ramp", x: 280, y: 460, angle: 45 },
    { type: "basket", id: "korb", x: 1000, y: 600 },
    { type: "star", id: "stern", x: 660, y: 280 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "bucketbelt", x: 500, y: 360 }, { type: "button", x: 220, y: 600 }, { type: "turbo", x: 460, y: 540, angle: -30 }],
  bonusSolution: [{ type: "bucketbelt", x: 540, y: 300 }, { type: "button", x: 220, y: 600 }, { type: "turbo", x: 460, y: 540, angle: -30 }]
};
