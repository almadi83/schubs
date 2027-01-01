export default {
  id: "level-104",
  name: "Zwei Kisten tief",
  room: "baustelle",
  task: "Läute die Glocke.",
  hint: "In der Reihe fehlt ein Stein. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 520, y: 100 },
    { type: "button", x: 220, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 260, y: 260 },
    { type: "ball", id: "kugel2", x: 260, y: 240 },
    { type: "domino", x: 660, y: 600, count: 2 },
    { type: "domino", x: 740, y: 600 },
    { type: "button", x: 860, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 620, y: 260 },
    { type: "ball", id: "kugel3", x: 620, y: 240 },
    { type: "ramp", x: 600, y: 320, angle: 30 },
    { type: "bell", id: "glocke", x: 860, y: 500 },
    { type: "star", id: "stern", x: 360, y: 460 }
  ],
  inventory: [{ type: "domino", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "domino", x: 780, y: 600 }, { type: "conveyor", x: 520, y: 120, flip: true }, { type: "conveyor", x: 300, y: 160, flip: true }, { type: "turbo", x: 240, y: 540, angle: 15 }],
  bonusSolution: [{ type: "domino", x: 780, y: 600 }, { type: "conveyor", x: 520, y: 120, flip: true }, { type: "conveyor", x: 300, y: 160, flip: true }, { type: "turbo", x: 220, y: 460, angle: 15 }]
};
