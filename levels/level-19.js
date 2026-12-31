export default {
  id: "level-19",
  name: "Guten Morgen",
  room: "werkstatt",
  task: "Weck den Vogel.",
  hint: "Der Vogel hört die Tröte nur, wenn sie nah genug ist.",
  fixed: [
    { type: "ball", id: "kugel", x: 200, y: 110 },
    { type: "shelf", x: 1120, y: 280, w: 160, h: 16 },
    { type: "bird", id: "vogel", x: 1120, y: 280, flip: true },
    { type: "shelf", x: 760, y: 100, w: 40, h: 220 },
    { type: "shelf", x: 240, y: 520, w: 200, h: 80 },
    { type: "star", id: "stern", x: 320, y: 480 }
  ],
  inventory: [{ type: "horn", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 220, y: 240, angle: 45 }, { type: "horn", x: 700, y: 560 } ],
  bonusSolution: [ { type: "ramp", x: 140, y: 300, angle: 45 }, { type: "horn", x: 700, y: 560 } ]
};
