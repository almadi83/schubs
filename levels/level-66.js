export default {
  id: "level-66",
  name: "Fernbedienung",
  room: "bahnhof",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1060, y: 100 },
    { type: "button", x: 1240, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 380, y: 160 },
    { type: "rubber", id: "kugel2", x: 380, y: 140 },
    { type: "metalball", id: "kugel3", x: 80, y: 160 },
    { type: "basket", id: "korb", x: 600, y: 600 },
    { type: "star", id: "stern", x: 180, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "button", x: 60, y: 400 }, { type: "bucketbelt", x: 340, y: 400, flip: true }, { type: "conveyor", x: 1000, y: 440 }],
  bonusSolution: [{ type: "button", x: 40, y: 420 }, { type: "bucketbelt", x: 340, y: 400, flip: true }, { type: "conveyor", x: 1000, y: 440 }]
};
