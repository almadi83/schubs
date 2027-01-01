export default {
  id: "level-112",
  name: "Sprung ins Wasser",
  room: "strand",
  task: "Wecke den Hamster.",
  hint: "Das Trampolin wirft zurück, was darauffällt. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 160, y: 120 },
    { type: "spring", x: 1220, y: 320 },
    { type: "hamster", id: "hamster", x: 60, y: 600, flip: true },
    { type: "star", id: "stern", x: 400, y: 240 }
  ],
  inventory: [{ type: "trampoline", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "trampoline", x: 840, y: 600 }, { type: "spring", x: 1240, y: 520, angle: -45 }, { type: "ramp", x: 940, y: 240, angle: 15 }, { type: "spring", x: 140, y: 200, angle: 45 }, { type: "ramp", x: 1120, y: 480, angle: 30 }],
  bonusSolution: [{ type: "trampoline", x: 840, y: 600 }, { type: "spring", x: 1240, y: 520, angle: -45 }, { type: "ramp", x: 940, y: 240, angle: 15 }, { type: "spring", x: 100, y: 260, angle: 45 }, { type: "ramp", x: 1120, y: 480, angle: 30 }]
};
