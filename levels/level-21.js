export default {
  id: "level-21",
  name: "Lichterkette",
  room: "dachboden",
  task: "Zünde die große Kerze an.",
  hint: "Die brennende Kerze muss ganz nah an den Docht.",
  fixed: [
    { type: "conveyor", x: 160, y: 300, w: 200 },
    { type: "candle", id: "feuer", x: 120, y: 300, movable: true },
    { type: "candle", id: "docht", x: 970, y: 380, lit: false },
    { type: "shelf", x: 1000, y: 380, w: 120, h: 220 },
    { type: "shelf", x: 540, y: 540, w: 160, h: 60 },
    { type: "rubber", id: "ball", x: 1160, y: 110 },
    { type: "star", id: "stern", x: 900, y: 440 }
  ],
  inventory: [{ type: "conveyor", count: 3 }, { type: "ramp", count: 1 }],
  goal: { type: "light", target: "docht" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "conveyor", x: 380, y: 320 }, { type: "conveyor", x: 600, y: 340 }, { type: "conveyor", x: 820, y: 360 } ],
  bonusSolution: [ { type: "conveyor", x: 380, y: 320 }, { type: "conveyor", x: 600, y: 340 }, { type: "conveyor", x: 780, y: 380 } ]
};
