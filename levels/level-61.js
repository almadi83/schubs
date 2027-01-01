export default {
  id: "level-61",
  name: "Pünktlich um neun",
  room: "bahnhof",
  task: "Wecke den Vogel.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Dreh die Feder passend.",
  fixed: [
    { type: "metalball", id: "kugel", x: 980, y: 100 },
    { type: "bucketbelt", x: 1020, y: 200 },
    { type: "ball", id: "kugel2", x: 180, y: 140 },
    { type: "shelf", x: 380, y: 320, w: 120 },
    { type: "bird", id: "vogel", x: 380, y: 320 },
    { type: "star", id: "stern", x: 280, y: 540 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "button", x: 180, y: 400 }, { type: "spring", x: 540, y: 500 }, { type: "conveyor", x: 860, y: 360, flip: true }, { type: "board", x: 680, y: 460 }],
  bonusSolution: [{ type: "button", x: 140, y: 320 }, { type: "spring", x: 540, y: 500 }, { type: "conveyor", x: 860, y: 360, flip: true }, { type: "board", x: 680, y: 460 }]
};
