export default {
  id: "level-11",
  name: "Pieks!",
  room: "werkstatt",
  task: "Lass den Ballon platzen.",
  hint: "Der Ballon steigt nach oben. Leg ihm die Nadel in den Weg.",
  fixed: [
    { type: "balloon", id: "ballon", x: 380, y: 540 },
    { type: "shelf", x: 420, y: 340, w: 320, h: 16, angle: -10 },
    { type: "shelf", x: 800, y: 200, w: 320, h: 16, angle: 10 },
    { type: "shelf", x: 940, y: 480, w: 200, h: 120 },
    { type: "star", id: "stern", x: 600, y: 240 }
  ],
  inventory: [{ type: "needle", count: 1, angle: 180 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "needle", x: 600, y: 260, angle: 180 } ],
  bonusSolution: [ { type: "needle", x: 620, y: 200, angle: 165 } ]
};
