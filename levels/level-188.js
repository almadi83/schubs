export default {
  id: "level-188",
  name: "Raumfrachter",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Der Prellpilz stößt immer von seiner Mitte weg. Die Kanone schießt in Rohrrichtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 100, y: 140 },
    { type: "ramp", x: 420, y: 200, angle: -30 },
    { type: "horn", id: "troete", x: 620, y: 400, flip: true },
    { type: "shelf", x: 480, y: 460, w: 100 },
    { type: "candle", id: "kerze", x: 480, y: 460, lit: true },
    { type: "star", id: "stern", x: 820, y: 540 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 220, y: 300, angle: -60 }, { type: "ramp", x: 120, y: 360, angle: 30 }, { type: "bumper", x: 340, y: 480 }, { type: "spring", x: 240, y: 440 }, { type: "spring", x: 680, y: 220 }, { type: "turbo", x: 820, y: 220, angle: 30, flip: true }],
  bonusSolution: [{ type: "cannon", x: 220, y: 300, angle: -60 }, { type: "ramp", x: 120, y: 360, angle: 30 }, { type: "bumper", x: 340, y: 480 }, { type: "spring", x: 240, y: 440 }, { type: "spring", x: 680, y: 220 }, { type: "turbo", x: 840, y: 220, angle: 15, flip: true }]
};
