export default {
  id: "level-107",
  name: "Dachdecker",
  room: "baustelle",
  task: "Wecke den Hamster.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "metalball", id: "kugel", x: 660, y: 120 },
    { type: "board", x: 1040, y: 580 },
    { type: "hamster", id: "hamster", x: 1220, y: 600, flip: true },
    { type: "star", id: "stern", x: 520, y: 520 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 760, y: 600 }, { type: "ramp", x: 540, y: 460, angle: 15 }, { type: "ramp", x: 720, y: 140, angle: -30 }, { type: "slide", x: 900, y: 500 }],
  bonusSolution: [{ type: "lift", x: 760, y: 600 }, { type: "ramp", x: 520, y: 540, angle: 15 }, { type: "ramp", x: 720, y: 140, angle: -30 }, { type: "slide", x: 900, y: 500 }]
};
