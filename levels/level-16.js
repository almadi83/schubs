export default {
  id: "level-16",
  name: "Schnipp schnapp",
  room: "werkstatt",
  task: "Befrei die Kugel. Sie soll in den Korb.",
  hint: "Die Schere schneidet, wenn etwas auf ihren Griff fällt.",
  fixed: [
    { type: "rubber", id: "ball", x: 480, y: 110 },
    { type: "ball", id: "kugel", x: 576, y: 380 },
    { type: "rope", id: "seil", a: { x: 576, y: 120 }, b: { id: "kugel", dy: -20 } },
    { type: "basket", id: "korb", x: 580, y: 600 },
    { type: "shelf", x: 380, y: 480, w: 160, h: 120 },
    { type: "shelf", x: 780, y: 480, w: 160, h: 120 },
    { type: "star", id: "stern", x: 400, y: 440 }
  ],
  inventory: [{ type: "scissors", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "scissors", x: 540, y: 340, angle: 0 } ],
  bonusSolution: [ { type: "scissors", x: 540, y: 340, angle: 15 } ]
};
