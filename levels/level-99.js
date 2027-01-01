export default {
  id: "level-99",
  name: "Rutschpartie",
  room: "baustelle",
  task: "Wecke den Hamster.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "rubber", id: "kugel", x: 960, y: 140 },
    { type: "hamster", id: "hamster", x: 280, y: 600, flip: true },
    { type: "star", id: "stern", x: 1220, y: 460 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "lift", x: 1140, y: 600, flip: true }, { type: "ramp", x: 940, y: 200, angle: 45 }, { type: "slide", x: 1000, y: 500, flip: true }],
  bonusSolution: [{ type: "lift", x: 1140, y: 600, flip: true }, { type: "ramp", x: 960, y: 220, angle: 45 }, { type: "slide", x: 1000, y: 500, flip: true }]
};
