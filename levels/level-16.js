export default {
  id: "level-16",
  name: "Schnipp schnapp",
  room: "werkstatt",
  task: "Befrei die Kugel. Sie soll in den Korb.",
  hint: "Die Schere schneidet, wenn etwas auf ihren Griff fällt.",
  fixed: [
    { type: "rubber", id: "ball", x: 340, y: 110 },
    { type: "ball", id: "kugel", x: 576, y: 320 },
    { type: "rope", id: "seil", a: { x: 576, y: 100 }, b: { id: "kugel", dy: -20 } },
    { type: "basket", id: "korb", x: 820, y: 600 },
    { type: "shelf", x: 940, y: 400, w: 40, h: 200 },
    { type: "shelf", x: 300, y: 480, w: 160, h: 120 },
    { type: "star", id: "stern", x: 440, y: 320 }
  ],
  inventory: [{ type: "scissors", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 360, y: 160, angle: 30 }, { type: "scissors", x: 540, y: 260, angle: 0 }, { type: "ramp", x: 620, y: 420, angle: 30 } ],
  bonusSolution: [ { type: "ramp", x: 360, y: 220, angle: 30 }, { type: "scissors", x: 540, y: 260, angle: 0 }, { type: "ramp", x: 620, y: 420, angle: 30 } ]
};
