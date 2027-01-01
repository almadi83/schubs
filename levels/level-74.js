export default {
  id: "level-74",
  name: "Gepäckausgabe",
  room: "bahnhof",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 100, y: 120 },
    { type: "bell", x: 100, y: 320 },
    { type: "bird", x: 640, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 820, y: 180 },
    { type: "ball", id: "kugel2", x: 820, y: 160 },
    { type: "bucketbelt", x: 860, y: 300 },
    { type: "ball", id: "kugel3", x: 1100, y: 160 },
    { type: "basket", id: "korb", x: 360, y: 600 },
    { type: "star", id: "stern", x: 1200, y: 540 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "conveyor", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "board", x: 520, y: 480 }, { type: "conveyor", x: 720, y: 420, flip: true }, { type: "button", x: 1100, y: 400 }],
  bonusSolution: [{ type: "board", x: 520, y: 480 }, { type: "conveyor", x: 720, y: 420, flip: true }, { type: "button", x: 1060, y: 440 }]
};
