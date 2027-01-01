export default {
  id: "level-11",
  name: "Pieks!",
  room: "werkstatt",
  task: "Lass alle drei Ballons platzen.",
  hint: "Ballons steigen nach oben. Leg ihnen Nadeln in den Weg.",
  fixed: [
    { type: "balloon", id: "ballon", x: 240, y: 540 },
    { type: "balloon", id: "ballon2", x: 1040, y: 540, color: 1 },
    { type: "balloon", id: "ballon3", x: 640, y: 540, color: 3 },
    { type: "shelf", x: 280, y: 340, w: 320, h: 16, angle: -10 },
    { type: "shelf", x: 1000, y: 340, w: 320, h: 16, angle: 10 },
    { type: "shelf", x: 660, y: 380, w: 180, h: 16, angle: -15 },
    { type: "star", id: "stern", x: 720, y: 420 }
  ],
  inventory: [{ type: "needle", count: 3, angle: 180 }],
  goal: { type: "pop", targets: ["ballon", "ballon2", "ballon3"] },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "needle", x: 500, y: 200, angle: 165 }, { type: "needle", x: 840, y: 240, angle: 180 }, { type: "needle", x: 640, y: 460, angle: -165 } ],
  bonusSolution: [ { type: "needle", x: 500, y: 260, angle: 165 }, { type: "needle", x: 780, y: 280, angle: 180 }, { type: "needle", x: 560, y: 440, angle: -165 } ]
};
