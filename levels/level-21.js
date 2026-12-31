export default {
  id: "level-21",
  name: "Lichterkette",
  room: "dachboden",
  task: "Zünde die große Kerze an.",
  hint: "Die brennende Kerze muss ganz nah an den Docht.",
  fixed: [
    { type: "conveyor", x: 260, y: 320, w: 200 },
    { type: "candle", id: "feuer", x: 220, y: 320, movable: true },
    { type: "candle", id: "docht", x: 830, y: 380, lit: false },
    { type: "shelf", x: 860, y: 380, w: 120, h: 220 },
    { type: "shelf", x: 540, y: 540, w: 160, h: 60 },
    { type: "rubber", id: "ball", x: 1040, y: 110 },
    { type: "star", id: "stern", x: 1180, y: 260 }
  ],
  inventory: [{ type: "conveyor", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "light", target: "docht" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "conveyor", x: 480, y: 340 }, { type: "conveyor", x: 700, y: 360 } ],
  bonusSolution: [ { type: "conveyor", x: 480, y: 340 }, { type: "conveyor", x: 700, y: 360 }, { type: "ramp", x: 1020, y: 280, angle: 30 } ]
};
