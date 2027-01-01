export default {
  id: "level-72",
  name: "Anschlusszug",
  room: "bahnhof",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 720, y: 140 },
    { type: "button", x: 100, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1020, y: 220 },
    { type: "rubber", id: "kugel2", x: 1020, y: 200 },
    { type: "ball", id: "kugel3", x: 600, y: 100 },
    { type: "basket", id: "korb", x: 860, y: 600 },
    { type: "star", id: "stern", x: 840, y: 380 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "conveyor", x: 660, y: 560, flip: true }, { type: "bucketbelt", x: 1080, y: 380 }, { type: "button", x: 600, y: 480 }],
  bonusSolution: [{ type: "conveyor", x: 660, y: 560, flip: true }, { type: "bucketbelt", x: 1060, y: 300 }, { type: "button", x: 600, y: 480 }]
};
