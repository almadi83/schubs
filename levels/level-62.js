export default {
  id: "level-62",
  name: "Weichen stellen",
  room: "bahnhof",
  task: "Wecke den Hamster.",
  hint: "Die Feder schießt in ihre Richtung. Ein Brett hilft über die Lücke.",
  fixed: [
    { type: "ball", id: "kugel", x: 280, y: 120 },
    { type: "turbo", x: 420, y: 440, angle: 15 },
    { type: "bell", x: 720, y: 540 },
    { type: "bird", x: 1080, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 820, y: 260 },
    { type: "metalball", id: "kugel2", x: 820, y: 240 },
    { type: "shelf", x: 1120, y: 500, w: 140 },
    { type: "hamster", id: "hamster", x: 1120, y: 500, flip: true },
    { type: "star", id: "stern", x: 1220, y: 460 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "spring", x: 800, y: 440, angle: 30 }, { type: "ramp", x: 240, y: 340, angle: 30 }, { type: "board", x: 1020, y: 320 }],
  bonusSolution: [{ type: "spring", x: 840, y: 460, angle: 45 }, { type: "ramp", x: 240, y: 340, angle: 30 }, { type: "board", x: 1020, y: 320 }]
};
