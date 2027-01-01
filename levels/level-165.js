export default {
  id: "level-165",
  name: "Großauftrag",
  room: "fabrik",
  task: "Bring die Tröte zum Tröten.",
  hint: "Dreh die Kanone zum Ziel. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 840, y: 120 },
    { type: "ramp", x: 640, y: 300, angle: -45 },
    { type: "horn", id: "troete", x: 1220, y: 520, flip: true },
    { type: "star", id: "stern", x: 620, y: 160 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "turbo", count: 3 }, { type: "ramp", count: 2 }, { type: "bumper", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 840, y: 260, angle: -120 }, { type: "ramp", x: 860, y: 500, angle: -30 }, { type: "turbo", x: 1080, y: 500 }, { type: "turbo", x: 540, y: 420, angle: 15 }, { type: "turbo", x: 720, y: 480, angle: 15 }, { type: "ramp", x: 480, y: 180, angle: 45 }],
  bonusSolution: [{ type: "cannon", x: 820, y: 340, angle: -105 }, { type: "ramp", x: 860, y: 500, angle: -30 }, { type: "turbo", x: 1080, y: 500 }, { type: "turbo", x: 540, y: 420, angle: 15 }, { type: "turbo", x: 720, y: 480, angle: 15 }, { type: "ramp", x: 480, y: 180, angle: 45 }]
};
