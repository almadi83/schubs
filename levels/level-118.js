export default {
  id: "level-118",
  name: "Nebelhorn",
  room: "strand",
  task: "Bring die Tröte zum Tröten.",
  hint: "Das Trampolin wirft zurück, was darauffällt. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "rubber", id: "kugel", x: 140, y: 100 },
    { type: "turbo", x: 440, y: 560, angle: -15 },
    { type: "horn", id: "troete", x: 740, y: 360, flip: true },
    { type: "star", id: "stern", x: 620, y: 300 }
  ],
  inventory: [{ type: "trampoline", count: 1 }, { type: "spring", count: 3 }, { type: "funnel", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "trampoline", x: 800, y: 600 }, { type: "spring", x: 100, y: 560, angle: -15 }, { type: "spring", x: 200, y: 520 }, { type: "spring", x: 1000, y: 540, angle: -30 }, { type: "funnel", x: 180, y: 200 }],
  bonusSolution: [{ type: "trampoline", x: 800, y: 600 }, { type: "spring", x: 100, y: 560, angle: -15 }, { type: "spring", x: 200, y: 520 }, { type: "spring", x: 1000, y: 540, angle: -30 }, { type: "funnel", x: 100, y: 260 }]
};
