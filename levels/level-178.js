export default {
  id: "level-178",
  name: "Schwerelos",
  room: "weltraum",
  task: "Wecke den Hamster.",
  hint: "Der Aufzug bringt die Kugel nach oben. Was in die eine Tür rollt, kommt aus der anderen.",
  fixed: [
    { type: "rubber", id: "kugel", x: 340, y: 120 },
    { type: "ramp", x: 540, y: 360, angle: 15 },
    { type: "hamster", id: "hamster", x: 940, y: 600 },
    { type: "star", id: "stern", x: 60, y: 540 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 340, y: 380 }, { type: "portal", x: 1020, y: 260 }, { type: "turbo", x: 1040, y: 520, angle: 30, flip: true }, { type: "lift", x: 200, y: 600, flip: true }, { type: "spring", x: 100, y: 440, angle: 30 }],
  bonusSolution: [{ type: "portal", x: 340, y: 380 }, { type: "portal", x: 1060, y: 240 }, { type: "turbo", x: 1040, y: 520, angle: 30, flip: true }, { type: "lift", x: 200, y: 600, flip: true }, { type: "spring", x: 100, y: 440, angle: 30 }]
};
