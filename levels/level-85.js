export default {
  id: "level-85",
  name: "Steinreihe",
  room: "baustelle",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "In der Reihe fehlt ein Stein. Das Rohr führt die Kugel genau.",
  fixed: [
    { type: "rubber", id: "kugel", x: 980, y: 140 },
    { type: "spring", x: 1000, y: 220, angle: -45 },
    { type: "domino", x: 720, y: 600, count: 2 },
    { type: "domino", x: 840, y: 600, count: 2 },
    { type: "button", x: 960, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 560, y: 300 },
    { type: "ball", id: "kugel2", x: 560, y: 280 },
    { type: "shelf", x: 560, y: 440, w: 160 },
    { type: "basket", id: "korb", x: 560, y: 440 },
    { type: "star", id: "stern", x: 400, y: 360 }
  ],
  inventory: [{ type: "domino", count: 1 }, { type: "pipe", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "domino", x: 800, y: 600 }, { type: "pipe", x: 200, y: 460, angle: 15 }],
  bonusSolution: [{ type: "domino", x: 800, y: 600 }, { type: "pipe", x: 120, y: 500, angle: 30 }]
};
