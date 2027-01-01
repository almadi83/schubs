export default {
  id: "level-109",
  name: "Gerüst mit Aussicht",
  room: "baustelle",
  task: "Wecke den Hamster.",
  hint: "Lass die Kugel in den Aufzug rollen. Dreh die Feder passend.",
  fixed: [
    { type: "rubber", id: "kugel", x: 680, y: 140 },
    { type: "spring", x: 200, y: 500, angle: 15 },
    { type: "ramp", x: 140, y: 200, angle: -30 },
    { type: "hamster", id: "hamster", x: 120, y: 600, flip: true },
    { type: "star", id: "stern", x: 480, y: 220 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "pipe", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 1200, y: 600, flip: true }, { type: "pipe", x: 980, y: 500, angle: 30 }, { type: "turbo", x: 1060, y: 460, angle: 30, flip: true }, { type: "spring", x: 280, y: 320, angle: -15 }, { type: "ramp", x: 640, y: 180, angle: 30 }],
  bonusSolution: [{ type: "lift", x: 1200, y: 600, flip: true }, { type: "pipe", x: 980, y: 500, angle: 30 }, { type: "turbo", x: 1060, y: 460, angle: 30, flip: true }, { type: "spring", x: 240, y: 280 }, { type: "ramp", x: 640, y: 180, angle: 30 }]
};
