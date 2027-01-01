export default {
  id: "level-87",
  name: "Hoch hinaus",
  room: "baustelle",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 1100, y: 140 },
    { type: "basket", id: "korb", x: 500, y: 600 },
    { type: "star", id: "stern", x: 840, y: 240 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "lift", x: 340, y: 600 }, { type: "turbo", x: 1000, y: 460, angle: 30, flip: true }, { type: "ramp", x: 1160, y: 400, angle: -15 }],
  bonusSolution: [{ type: "lift", x: 340, y: 600 }, { type: "turbo", x: 1020, y: 420, angle: 45, flip: true }, { type: "ramp", x: 1160, y: 400, angle: -15 }]
};
