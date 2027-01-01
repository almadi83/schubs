export default {
  id: "level-12",
  name: "Rückenwind",
  room: "werkstatt",
  task: "Lass den Ballon platzen.",
  hint: "Ein Ventilator pustet den Ballon zum nächsten.",
  fixed: [
    { type: "balloon", id: "ballon", x: 240, y: 540, color: 1 },
    { type: "needle", id: "nadel", x: 980, y: 190, angle: -90 },
    { type: "needle", id: "nadel2", x: 980, y: 250, angle: -90 },
    { type: "shelf", x: 1020, y: 130, w: 30, h: 470 },
    { type: "shelf", x: 590, y: 130, w: 820, h: 16 },
    { type: "shelf", x: 560, y: 420, w: 40, h: 180 },
    { type: "star", id: "stern", x: 400, y: 380 }
  ],
  inventory: [{ type: "fan", count: 2 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "fan", x: 180, y: 500, angle: 0 }, { type: "fan", x: 480, y: 300, angle: -15 } ],
  bonusSolution: [ { type: "fan", x: 160, y: 440, angle: 0 }, { type: "fan", x: 480, y: 240, angle: -15 } ]
};
