export default {
  id: "level-12",
  name: "Rückenwind",
  room: "werkstatt",
  task: "Lass den Ballon platzen.",
  hint: "Der Ventilator pustet den Ballon zur Nadel.",
  fixed: [
    { type: "balloon", id: "ballon", x: 420, y: 540, color: 1 },
    { type: "needle", id: "nadel", x: 860, y: 220, angle: -90 },
    { type: "needle", id: "nadel2", x: 860, y: 280, angle: -90 },
    { type: "shelf", x: 900, y: 160, w: 30, h: 440 },
    { type: "shelf", x: 660, y: 420, w: 40, h: 180 },
    { type: "star", id: "stern", x: 500, y: 520 }
  ],
  inventory: [{ type: "fan", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "fan", x: 380, y: 340, angle: 0 } ],
  bonusSolution: [ { type: "fan", x: 400, y: 460, angle: -15 } ]
};
