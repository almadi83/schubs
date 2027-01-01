export default {
  id: "level-115",
  name: "Möwenpost",
  room: "strand",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Dreh die Feder passend. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 980, y: 120 },
    { type: "funnel", x: 840, y: 240 },
    { type: "bell", x: 220, y: 280 },
    { type: "bird", x: 500, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 560, y: 200 },
    { type: "ball", id: "kugel2", x: 560, y: 180 },
    { type: "shelf", x: 500, y: 480, w: 160 },
    { type: "basket", id: "korb", x: 500, y: 480 },
    { type: "star", id: "stern", x: 380, y: 540 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "turbo", count: 2 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "turbo", x: 620, y: 220, angle: -30, flip: true }, { type: "ramp", x: 340, y: 340, angle: 15 }, { type: "ramp", x: 1000, y: 160, angle: -15 }, { type: "spring", x: 860, y: 540, angle: -30 }, { type: "turbo", x: 640, y: 440, angle: 30, flip: true }],
  bonusSolution: [{ type: "turbo", x: 620, y: 220, angle: -30, flip: true }, { type: "ramp", x: 300, y: 360, angle: 15 }, { type: "ramp", x: 1000, y: 160, angle: -15 }, { type: "spring", x: 860, y: 540, angle: -30 }, { type: "turbo", x: 640, y: 440, angle: 30, flip: true }]
};
