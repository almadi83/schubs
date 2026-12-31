export default {
  id: "level-13",
  name: "Aufwachen!",
  room: "werkstatt",
  task: "Weck den Hamster.",
  hint: "Die Kugel muss das Laufrad treffen.",
  fixed: [
    { type: "ball", id: "kugel", x: 220, y: 110 },
    { type: "shelf", x: 420, y: 480, w: 40, h: 120 },
    { type: "shelf", x: 900, y: 100, w: 40, h: 220 },
    { type: "hamster", id: "hamster", x: 880, y: 600 },
    { type: "shelf", x: 720, y: 540, w: 40, h: 60 },
    { type: "star", id: "stern", x: 420, y: 420 }
  ],
  inventory: [{ type: "ramp", count: 2 }, { type: "board", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 240, y: 180, angle: 45 }, { type: "ramp", x: 440, y: 360, angle: 15 } ],
  bonusSolution: [ { type: "ramp", x: 240, y: 180, angle: 45 }, { type: "ramp", x: 480, y: 440, angle: 15 } ]
};
