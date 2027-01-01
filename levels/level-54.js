export default {
  id: "level-54",
  name: "Kiste auf Abruf",
  room: "bahnhof",
  task: "Wecke den Hamster.",
  hint: "Die Feder schießt in ihre Richtung. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 120 },
    { type: "button", x: 1160, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 720, y: 260 },
    { type: "metalball", id: "kugel2", x: 720, y: 240 },
    { type: "shelf", x: 1100, y: 440, w: 140 },
    { type: "hamster", id: "hamster", x: 1100, y: 440, flip: true },
    { type: "star", id: "stern", x: 1220, y: 400 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "conveyor", x: 440, y: 320 }, { type: "spring", x: 720, y: 480, angle: 15 }, { type: "turbo", x: 620, y: 400 }],
  bonusSolution: [{ type: "conveyor", x: 440, y: 320 }, { type: "spring", x: 720, y: 480, angle: 15 }, { type: "turbo", x: 560, y: 440 }]
};
