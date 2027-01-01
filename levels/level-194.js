export default {
  id: "level-194",
  name: "Mondhamster",
  room: "weltraum",
  task: "Wecke den Hamster.",
  hint: "Der Prellpilz stößt immer von seiner Mitte weg. Was in die eine Tür rollt, kommt aus der anderen.",
  fixed: [
    { type: "ball", id: "kugel", x: 560, y: 120 },
    { type: "spring", x: 540, y: 420, angle: 15 },
    { type: "hamster", id: "hamster", x: 500, y: 600, flip: true },
    { type: "star", id: "stern", x: 760, y: 520 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 2 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 380, y: 360 }, { type: "portal", x: 1200, y: 420 }, { type: "bumper", x: 220, y: 560 }, { type: "spring", x: 960, y: 580 }, { type: "spring", x: 1100, y: 400, angle: 45 }],
  bonusSolution: [{ type: "portal", x: 380, y: 360 }, { type: "portal", x: 1200, y: 420 }, { type: "bumper", x: 220, y: 560 }, { type: "spring", x: 960, y: 580 }, { type: "spring", x: 1080, y: 340, angle: 60 }]
};
