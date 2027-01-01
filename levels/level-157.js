export default {
  id: "level-157",
  name: "Doppelschicht",
  room: "fabrik",
  task: "Bring die Tröte zum Tröten.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Dreh die Kanone zum Ziel.",
  fixed: [
    { type: "rubber", id: "kugel", x: 140, y: 120 },
    { type: "turbo", x: 120, y: 420, angle: -15 },
    { type: "horn", id: "troete", x: 380, y: 560 },
    { type: "star", id: "stern", x: 640, y: 300 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "cannon", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "cannon", x: 960, y: 440, angle: -120 }, { type: "turbo", x: 760, y: 500, angle: -15 }, { type: "conveyor", x: 680, y: 560 }, { type: "bumper", x: 60, y: 560 }],
  bonusSolution: [{ type: "cannon", x: 900, y: 500, angle: -135 }, { type: "turbo", x: 760, y: 500, angle: -15 }, { type: "conveyor", x: 680, y: 560 }, { type: "bumper", x: 60, y: 560 }]
};
