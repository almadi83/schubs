export default {
  id: "level-83",
  name: "Erster Stock",
  room: "baustelle",
  task: "Wecke den Hamster.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1020, y: 120 },
    { type: "turbo", x: 680, y: 540, angle: 30, flip: true },
    { type: "hamster", id: "hamster", x: 500, y: 600, flip: true },
    { type: "star", id: "stern", x: 900, y: 420 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 220, y: 520, flip: true }, { type: "ramp", x: 1080, y: 440, angle: -15 }, { type: "turbo", x: 80, y: 500, angle: -15 }, { type: "conveyor", x: 900, y: 520, flip: true }],
  bonusSolution: [{ type: "lift", x: 220, y: 520, flip: true }, { type: "ramp", x: 1020, y: 420, angle: -15 }, { type: "turbo", x: 80, y: 500, angle: -15 }, { type: "conveyor", x: 900, y: 520, flip: true }]
};
