export default {
  id: "level-144",
  name: "Schlagfertig",
  room: "fabrik",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Der Hammer schlägt zu, sobald ihn etwas berührt. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 120, y: 120 },
    { type: "basket", id: "korb", x: 1000, y: 600 },
    { type: "star", id: "stern", x: 1020, y: 240 }
  ],
  inventory: [{ type: "hammer", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "hammer", x: 960, y: 260 }, { type: "ramp", x: 620, y: 160, angle: -15 }, { type: "turbo", x: 140, y: 140, angle: -30 }, { type: "ramp", x: 1120, y: 420, angle: -30 }],
  bonusSolution: [{ type: "hammer", x: 960, y: 260 }, { type: "ramp", x: 620, y: 160, angle: -15 }, { type: "turbo", x: 180, y: 140, angle: -15 }, { type: "ramp", x: 1120, y: 420, angle: -30 }]
};
