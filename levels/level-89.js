export default {
  id: "level-89",
  name: "Großer Umweg",
  room: "baustelle",
  task: "Bring die Tröte zum Tröten.",
  hint: "Lass die Kugel in den Aufzug rollen. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 1100, y: 120 },
    { type: "spring", x: 1120, y: 160, angle: -30 },
    { type: "horn", id: "troete", x: 1140, y: 480, flip: true },
    { type: "star", id: "stern", x: 1220, y: 460 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 460, y: 600, flip: true }, { type: "spring", x: 300, y: 520, angle: 45 }, { type: "turbo", x: 620, y: 440 }, { type: "conveyor", x: 940, y: 480 }],
  bonusSolution: [{ type: "lift", x: 460, y: 600, flip: true }, { type: "spring", x: 300, y: 520, angle: 45 }, { type: "turbo", x: 640, y: 420, angle: -15 }, { type: "conveyor", x: 940, y: 480 }]
};
