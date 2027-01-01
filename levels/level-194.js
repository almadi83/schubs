export default {
  id: "level-194",
  name: "Mondhamster",
  room: "weltraum",
  task: "Wecke den Hamster.",
  hint: "Der Prellpilz stößt immer von seiner Mitte weg. Was in die eine Tür rollt, kommt aus der anderen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1000, y: 120 },
    { type: "spring", x: 340, y: 560, angle: -45 },
    { type: "hamster", id: "hamster", x: 80, y: 600, flip: true },
    { type: "star", id: "stern", x: 320, y: 200 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "ramp", count: 3 }, { type: "pipe", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 1100, y: 360 }, { type: "ramp", x: 460, y: 480, angle: -15 }, { type: "ramp", x: 1000, y: 160, angle: -30 }, { type: "bumper", x: 740, y: 300 }, { type: "portal", x: 380, y: 260 }, { type: "ramp", x: 880, y: 300, angle: -15 }],
  bonusSolution: [{ type: "portal", x: 1100, y: 360 }, { type: "ramp", x: 460, y: 480, angle: -15 }, { type: "ramp", x: 1000, y: 160, angle: -30 }, { type: "bumper", x: 740, y: 300 }, { type: "portal", x: 320, y: 200 }, { type: "ramp", x: 880, y: 300, angle: -15 }]
};
