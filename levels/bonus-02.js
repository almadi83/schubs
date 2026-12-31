export default {
  id: "bonus-02",
  name: "Alle aufwachen!",
  room: "garten",
  task: "Weck alle Tiere.",
  hint: "Kugel, Frosch und Tröte machen den Anfang.",
  unlock: 55,
  fixed: [
    { type: "ball", id: "kugel", x: 180, y: 110 },
    { type: "rubber", id: "ball", x: 620, y: 110 },
    { type: "shelf", x: 270, y: 460, w: 340, h: 140 },
    { type: "frog", id: "frosch", x: 400, y: 460 },
    { type: "hamster", id: "hamster", x: 540, y: 600 },
    { type: "cat", id: "katze", x: 1140, y: 600, flip: true },
    { type: "shelf", x: 1100, y: 260, w: 120, h: 16 },
    { type: "bird", id: "vogel", x: 1100, y: 260, flip: true },
    { type: "star", id: "stern", x: 660, y: 380 }
  ],
  inventory: [{ type: "ramp", count: 2 }, { type: "horn", count: 1 }],
  goal: { type: "wake", targets: ["frosch", "hamster", "katze", "vogel"] },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 200, y: 260, angle: 30 }, { type: "horn", x: 640, y: 320 } ],
  bonusSolution: [ { type: "ramp", x: 120, y: 220, angle: 30 }, { type: "horn", x: 560, y: 360 } ]
};
