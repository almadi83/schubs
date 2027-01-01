export default {
  id: "level-158",
  name: "Zwischenlager",
  room: "fabrik",
  task: "Wecke den Hamster.",
  hint: "Der Turbostreifen macht schnell. Der rote Knopf öffnet die Kiste.",
  fixed: [
    { type: "rubber", id: "kugel", x: 560, y: 140 },
    { type: "button", x: 680, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 240, y: 220 },
    { type: "metalball", id: "kugel2", x: 240, y: 200 },
    { type: "shelf", x: 660, y: 460, w: 140 },
    { type: "hamster", id: "hamster", x: 660, y: 460, flip: true },
    { type: "star", id: "stern", x: 80, y: 500 }
  ],
  inventory: [{ type: "turbo", count: 4 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "turbo", x: 780, y: 380, angle: 30, flip: true }, { type: "turbo", x: 220, y: 320, angle: -30 }, { type: "turbo", x: 560, y: 220, angle: 30 }, { type: "turbo", x: 1120, y: 520, angle: -15 }],
  bonusSolution: [{ type: "turbo", x: 840, y: 420, angle: 30, flip: true }, { type: "turbo", x: 220, y: 320, angle: -30 }, { type: "turbo", x: 560, y: 220, angle: 30 }, { type: "turbo", x: 1120, y: 520, angle: -15 }]
};
