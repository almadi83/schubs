export default {
  id: "level-136",
  name: "Gezeiten",
  room: "strand",
  task: "Wecke beide Vögel.",
  hint: "Das Trampolin wirft zurück, was darauffällt. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1100, y: 140 },
    { type: "turbo", x: 580, y: 420, angle: -30, flip: true },
    { type: "bell", x: 200, y: 500 },
    { type: "bird", x: 800, y: 600, flip: true, pulls: "kiste2", id: "vogel2" },
    { type: "dispenser", id: "kiste2", x: 640, y: 260 },
    { type: "rubber", id: "kugel2", x: 640, y: 240 },
    { type: "bird", id: "vogel", x: 620, y: 600 },
    { type: "star", id: "stern", x: 160, y: 280 }
  ],
  inventory: [{ type: "trampoline", count: 1 }, { type: "turbo", count: 2 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", targets: ["vogel2", "vogel"] },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "trampoline", x: 380, y: 600 }, { type: "ramp", x: 200, y: 440, angle: -15 }, { type: "turbo", x: 1140, y: 460, angle: -15, flip: true }, { type: "ramp", x: 820, y: 480, angle: 30 }, { type: "turbo", x: 980, y: 520, angle: 15, flip: true }],
  bonusSolution: [{ type: "trampoline", x: 320, y: 600 }, { type: "ramp", x: 200, y: 440, angle: -15 }, { type: "turbo", x: 1140, y: 460, angle: -15, flip: true }, { type: "ramp", x: 820, y: 480, angle: 30 }, { type: "turbo", x: 980, y: 520, angle: 15, flip: true }]
};
