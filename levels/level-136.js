export default {
  id: "level-136",
  name: "Gezeiten",
  room: "strand",
  task: "Wecke den Hamster.",
  hint: "Die Rutsche macht aus Fallen Rollen. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "rubber", id: "kugel", x: 760, y: 140 },
    { type: "spring", x: 320, y: 520, angle: -15 },
    { type: "bell", x: 680, y: 400 },
    { type: "bird", x: 160, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 640, y: 320 },
    { type: "ball", id: "kugel2", x: 640, y: 300 },
    { type: "hamster", id: "hamster", x: 1000, y: 600, flip: true },
    { type: "star", id: "stern", x: 780, y: 360 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "trampoline", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "trampoline", x: 640, y: 600 }, { type: "turbo", x: 740, y: 220, angle: 15, flip: true }, { type: "ramp", x: 480, y: 440, angle: -15 }, { type: "slide", x: 520, y: 520, flip: true }],
  bonusSolution: [{ type: "trampoline", x: 640, y: 600 }, { type: "turbo", x: 800, y: 300, angle: 15, flip: true }, { type: "ramp", x: 480, y: 440, angle: -15 }, { type: "slide", x: 520, y: 520, flip: true }]
};
