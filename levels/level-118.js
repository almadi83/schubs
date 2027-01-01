export default {
  id: "level-118",
  name: "Nebelhorn",
  room: "strand",
  task: "Bring die Tröte zum Tröten.",
  hint: "Das Trampolin wirft zurück, was darauffällt. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1020, y: 120 },
    { type: "ramp", x: 1080, y: 140, angle: -30 },
    { type: "horn", id: "troete", x: 320, y: 440, flip: true },
    { type: "star", id: "stern", x: 80, y: 540 }
  ],
  inventory: [{ type: "trampoline", count: 1 }, { type: "turbo", count: 2 }, { type: "funnel", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "trampoline", x: 880, y: 600 }, { type: "turbo", x: 980, y: 500, angle: -15, flip: true }, { type: "funnel", x: 740, y: 300 }, { type: "turbo", x: 700, y: 540, angle: 30, flip: true }],
  bonusSolution: [{ type: "trampoline", x: 880, y: 600 }, { type: "turbo", x: 980, y: 500, angle: -15, flip: true }, { type: "funnel", x: 740, y: 300 }, { type: "turbo", x: 740, y: 500, angle: 30, flip: true }]
};
