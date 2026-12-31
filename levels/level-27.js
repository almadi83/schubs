export default {
  id: "level-27",
  name: "Zieh, Vogel, zieh!",
  room: "dachboden",
  task: "Weck den Hamster.",
  hint: "Der Vogel hört die Tröte und zieht den Stift heraus.",
  fixed: [
    { type: "ball", id: "kugel", x: 200, y: 110 },
    { type: "shelf", x: 160, y: 500, w: 160, h: 100 },
    { type: "shelf", x: 600, y: 180, w: 120, h: 16 },
    { type: "bird", id: "vogel", x: 600, y: 180, pulls: "schlitten" },
    { type: "shelf", x: 840, y: 400, w: 420, h: 16, angle: 15 },
    { type: "sled", id: "schlitten", x: 720, y: 368, angle: 15, held: true },
    { type: "hamster", id: "hamster", x: 1160, y: 600 },
    { type: "star", id: "stern", x: 460, y: 540 }
  ],
  inventory: [{ type: "horn", count: 1 }, { type: "ramp", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 120, y: 180, angle: 30 }, { type: "horn", x: 300, y: 540 } ],
  bonusSolution: [ { type: "ramp", x: 160, y: 180, angle: 45 }, { type: "horn", x: 300, y: 540 } ]
};
