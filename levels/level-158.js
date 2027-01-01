export default {
  id: "level-158",
  name: "Zwischenlager",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Der Hammer schlägt zu, sobald ihn etwas berührt. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1140, y: 100 },
    { type: "turbo", x: 1140, y: 260, angle: 30 },
    { type: "bell", id: "glocke", x: 60, y: 480 },
    { type: "star", id: "stern", x: 520, y: 320 }
  ],
  inventory: [{ type: "hammer", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 2 }, { type: "ramp", count: 2 }, { type: "spring", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "hammer", x: 1140, y: 380, flip: true }, { type: "turbo", x: 900, y: 520, angle: 30, flip: true }, { type: "conveyor", x: 1080, y: 540, flip: true }, { type: "conveyor", x: 380, y: 500 }, { type: "ramp", x: 480, y: 460, angle: -15 }, { type: "ramp", x: 180, y: 500, angle: 15 }],
  bonusSolution: [{ type: "hammer", x: 1140, y: 380, flip: true }, { type: "turbo", x: 860, y: 500, angle: 45, flip: true }, { type: "conveyor", x: 1080, y: 540, flip: true }, { type: "conveyor", x: 380, y: 500 }, { type: "ramp", x: 480, y: 460, angle: -15 }, { type: "ramp", x: 180, y: 500, angle: 15 }]
};
