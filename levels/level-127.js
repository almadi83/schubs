export default {
  id: "level-127",
  name: "Seevogel",
  room: "strand",
  task: "Wecke beide Vögel.",
  hint: "Setz die Rutsche unter die fallende Kugel. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "rubber", id: "kugel", x: 120, y: 120 },
    { type: "ramp", x: 340, y: 300, angle: 15 },
    { type: "bell", x: 40, y: 500 },
    { type: "bird", x: 720, y: 600, flip: true, pulls: "kiste2", id: "vogel2" },
    { type: "dispenser", id: "kiste2", x: 500, y: 260 },
    { type: "ball", id: "kugel2", x: 500, y: 240 },
    { type: "bird", id: "vogel", x: 820, y: 600, flip: true },
    { type: "star", id: "stern", x: 760, y: 520 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "wake", targets: ["vogel2", "vogel"] },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "trampoline", x: 980, y: 600 }, { type: "turbo", x: 540, y: 340, angle: 15 }, { type: "turbo", x: 320, y: 480, angle: 15, flip: true }, { type: "spring", x: 100, y: 560, angle: 15 }, { type: "slide", x: 1200, y: 440, flip: true }],
  bonusSolution: [{ type: "trampoline", x: 980, y: 600 }, { type: "turbo", x: 460, y: 300, angle: 30 }, { type: "turbo", x: 320, y: 480, angle: 15, flip: true }, { type: "spring", x: 100, y: 560, angle: 15 }, { type: "slide", x: 1200, y: 440, flip: true }]
};
