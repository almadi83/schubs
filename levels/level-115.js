export default {
  id: "level-115",
  name: "Möwenpost",
  room: "strand",
  task: "Bring die Metallkugel aus der Kiste in den Korb.",
  hint: "Der Turbostreifen macht schnell. Such zuerst die Stelle für die Rampe.",
  fixed: [
    { type: "rubber", id: "kugel", x: 640, y: 120 },
    { type: "turbo", x: 260, y: 560, angle: 15, flip: true },
    { type: "bell", x: 40, y: 540 },
    { type: "bird", x: 380, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 260, y: 280 },
    { type: "metalball", id: "kugel2", x: 260, y: 260 },
    { type: "shelf", x: 520, y: 460, w: 160 },
    { type: "basket", id: "korb", x: 520, y: 460 },
    { type: "star", id: "stern", x: 880, y: 340 }
  ],
  inventory: [{ type: "turbo", count: 1 }, { type: "ramp", count: 3 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "ramp", x: 900, y: 460, angle: -45 }, { type: "ramp", x: 620, y: 160, angle: 15 }, { type: "turbo", x: 260, y: 420, angle: -30 }, { type: "ramp", x: 520, y: 320, angle: 30 }],
  bonusSolution: [{ type: "ramp", x: 900, y: 460, angle: -45 }, { type: "ramp", x: 680, y: 220, angle: 15 }, { type: "turbo", x: 260, y: 420, angle: -30 }, { type: "ramp", x: 520, y: 320, angle: 30 }]
};
