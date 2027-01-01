export default {
  id: "level-104",
  name: "Zwei Kisten tief",
  room: "baustelle",
  task: "Läute die Glocke.",
  hint: "In der Reihe fehlt ein Stein. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 120 },
    { type: "button", x: 340, y: 300, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 600, y: 260 },
    { type: "ball", id: "kugel2", x: 600, y: 240 },
    { type: "conveyor", x: 960, y: 420 },
    { type: "domino", x: 1160, y: 600, flip: true },
    { type: "domino", x: 1120, y: 600, flip: true },
    { type: "button", x: 1000, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 1020, y: 260 },
    { type: "ball", id: "kugel3", x: 1020, y: 240 },
    { type: "bell", id: "glocke", x: 1160, y: 500 },
    { type: "star", id: "stern", x: 60, y: 420 }
  ],
  inventory: [{ type: "domino", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "domino", x: 1080, y: 600 }, { type: "spring", x: 300, y: 500 }, { type: "ramp", x: 120, y: 260, angle: 30 }, { type: "turbo", x: 640, y: 480, angle: -30 }, { type: "ramp", x: 420, y: 420, angle: -30 }],
  bonusSolution: [{ type: "domino", x: 1080, y: 600 }, { type: "spring", x: 300, y: 500 }, { type: "ramp", x: 160, y: 240, angle: 30 }, { type: "turbo", x: 640, y: 480, angle: -30 }, { type: "ramp", x: 420, y: 420, angle: -30 }]
};
