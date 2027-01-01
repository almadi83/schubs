export default {
  id: "level-83",
  name: "Erster Stock",
  room: "baustelle",
  task: "Wecke den Hamster.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1140, y: 120 },
    { type: "conveyor", x: 920, y: 360 },
    { type: "hamster", id: "hamster", x: 1060, y: 600, flip: true },
    { type: "star", id: "stern", x: 1140, y: 520 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "lift", x: 280, y: 600 }, { type: "turbo", x: 1100, y: 340, flip: true }],
  bonusSolution: [{ type: "lift", x: 280, y: 600 }, { type: "turbo", x: 1180, y: 400, flip: true }]
};
