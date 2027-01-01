export default {
  id: "level-127",
  name: "Seevogel",
  room: "strand",
  task: "Wecke beide Vögel.",
  hint: "Setz die Rutsche unter die fallende Kugel. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 1060, y: 140 },
    { type: "bell", x: 940, y: 260 },
    { type: "bird", x: 980, y: 600, flip: true, pulls: "kiste2", id: "vogel2" },
    { type: "dispenser", id: "kiste2", x: 340, y: 200 },
    { type: "metalball", id: "kugel2", x: 340, y: 180 },
    { type: "trampoline", x: 180, y: 600 },
    { type: "bird", id: "vogel", x: 60, y: 600, flip: true },
    { type: "star", id: "stern", x: 1060, y: 520 }
  ],
  inventory: [{ type: "slide", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "wake", targets: ["vogel2", "vogel"] },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 1040, y: 220, flip: true }, { type: "slide", x: 460, y: 360, flip: true }, { type: "spring", x: 620, y: 240, angle: -30 }, { type: "turbo", x: 360, y: 320, angle: -30 }],
  bonusSolution: [{ type: "slide", x: 1080, y: 160, flip: true }, { type: "slide", x: 460, y: 360, flip: true }, { type: "spring", x: 620, y: 240, angle: -30 }, { type: "turbo", x: 360, y: 320, angle: -30 }]
};
