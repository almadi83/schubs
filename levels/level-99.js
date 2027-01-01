export default {
  id: "level-99",
  name: "Rutschpartie",
  room: "baustelle",
  task: "Wecke den Hamster.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "metalball", id: "kugel", x: 200, y: 120 },
    { type: "hamster", id: "hamster", x: 300, y: 600 },
    { type: "star", id: "stern", x: 860, y: 400 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 980, y: 600 }, { type: "ramp", x: 220, y: 180, angle: 30 }, { type: "spring", x: 1060, y: 440 }, { type: "slide", x: 1160, y: 360, flip: true }],
  bonusSolution: [{ type: "lift", x: 980, y: 600 }, { type: "ramp", x: 220, y: 180, angle: 30 }, { type: "spring", x: 1060, y: 440 }, { type: "slide", x: 1120, y: 320, flip: true }]
};
