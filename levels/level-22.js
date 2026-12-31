export default {
  id: "level-22",
  name: "Heiße Schnur",
  room: "dachboden",
  task: "Befrei die Kugel. Sie soll in den Korb.",
  hint: "Eine Flamme brennt das Seil durch.",
  fixed: [
    { type: "ball", id: "kugel", x: 560, y: 260 },
    { type: "rope", id: "seil", a: { x: 180, y: 160 }, b: { id: "kugel", dy: -20 }, via: [{ x: 560, y: 160 }] },
    { type: "shelf", x: 360, y: 220, w: 120, h: 16 },
    { type: "shelf", x: 560, y: 480, w: 140, h: 120 },
    { type: "basket", id: "korb", x: 820, y: 600 },
    { type: "shelf", x: 940, y: 400, w: 40, h: 200 },
    { type: "star", id: "stern", x: 540, y: 380 }
  ],
  inventory: [{ type: "candle", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "candle", x: 340, y: 220 }, { type: "ramp", x: 600, y: 340, angle: 30 } ],
  bonusSolution: [ { type: "candle", x: 340, y: 220 }, { type: "ramp", x: 600, y: 420, angle: 15 } ]
};
