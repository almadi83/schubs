export default {
  id: "level-89",
  name: "Umweg durchs Rohr",
  room: "baustelle",
  task: "Bring die Tröte zum Tröten.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 1020, y: 100 },
    { type: "ramp", x: 1080, y: 360, angle: -30 },
    { type: "horn", id: "troete", x: 160, y: 380, flip: true },
    { type: "star", id: "stern", x: 280, y: 540 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "turbo", count: 1 }, { type: "pipe", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "lift", x: 320, y: 440, flip: true }, { type: "turbo", x: 660, y: 520, angle: 30, flip: true }, { type: "pipe", x: 880, y: 400, angle: -15 }],
  bonusSolution: [{ type: "lift", x: 380, y: 440, flip: true }, { type: "turbo", x: 660, y: 520, angle: 30, flip: true }, { type: "pipe", x: 880, y: 400, angle: -15 }]
};
