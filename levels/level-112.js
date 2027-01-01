export default {
  id: "level-112",
  name: "Sprung ins Wasser",
  room: "strand",
  task: "Wecke den Hamster.",
  hint: "Die Rutsche macht aus Fallen Rollen. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "metalball", id: "kugel", x: 460, y: 140 },
    { type: "spring", x: 840, y: 560, angle: 45 },
    { type: "hamster", id: "hamster", x: 1120, y: 600 },
    { type: "star", id: "stern", x: 800, y: 380 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "trampoline", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "trampoline", x: 560, y: 600 }, { type: "ramp", x: 340, y: 480, angle: 15 }, { type: "slide", x: 420, y: 220, flip: true }, { type: "turbo", x: 180, y: 400, angle: 30 }],
  bonusSolution: [{ type: "trampoline", x: 560, y: 600 }, { type: "ramp", x: 340, y: 480, angle: 15 }, { type: "slide", x: 420, y: 220, flip: true }, { type: "turbo", x: 200, y: 360, angle: 15 }]
};
