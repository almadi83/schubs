export default {
  id: "level-74",
  name: "Gepäckausgabe",
  room: "bahnhof",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "rubber", id: "kugel", x: 300, y: 140 },
    { type: "bell", x: 480, y: 540 },
    { type: "bird", x: 960, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 480, y: 180 },
    { type: "ball", id: "kugel2", x: 480, y: 160 },
    { type: "rubber", id: "kugel3", x: 1160, y: 140 },
    { type: "spring", x: 200, y: 400, angle: 30 },
    { type: "shelf", x: 820, y: 520, w: 160 },
    { type: "basket", id: "korb", x: 820, y: 520 },
    { type: "star", id: "stern", x: 1000, y: 520 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "conveyor", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bucketbelt", x: 440, y: 280 }, { type: "button", x: 1160, y: 600 }, { type: "board", x: 640, y: 440 }, { type: "conveyor", x: 320, y: 560 }],
  bonusSolution: [{ type: "bucketbelt", x: 440, y: 280 }, { type: "button", x: 1220, y: 560 }, { type: "board", x: 640, y: 440 }, { type: "conveyor", x: 320, y: 560 }]
};
