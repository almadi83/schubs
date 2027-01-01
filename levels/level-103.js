export default {
  id: "level-103",
  name: "Bauplan B",
  room: "baustelle",
  task: "Wecke den Hamster.",
  hint: "Setz die Rutsche unter die fallende Kugel. In der Reihe fehlt ein Stein.",
  fixed: [
    { type: "rubber", id: "kugel", x: 380, y: 140 },
    { type: "turbo", x: 420, y: 520, angle: -15, flip: true },
    { type: "domino", x: 860, y: 600 },
    { type: "domino", x: 900, y: 600 },
    { type: "button", x: 980, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 640, y: 160 },
    { type: "rubber", id: "kugel2", x: 640, y: 140 },
    { type: "shelf", x: 480, y: 360, w: 140 },
    { type: "hamster", id: "hamster", x: 480, y: 360 },
    { type: "star", id: "stern", x: 880, y: 280 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "domino", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "domino", x: 820, y: 600 }, { type: "slide", x: 840, y: 360 }, { type: "conveyor", x: 660, y: 280 }, { type: "spring", x: 1060, y: 440, angle: -30 }, { type: "ramp", x: 920, y: 480, angle: -15 }],
  bonusSolution: [{ type: "domino", x: 820, y: 600 }, { type: "slide", x: 840, y: 360 }, { type: "conveyor", x: 660, y: 280 }, { type: "spring", x: 1120, y: 500, angle: -30 }, { type: "ramp", x: 920, y: 480, angle: -15 }]
};
