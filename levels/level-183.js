export default {
  id: "level-183",
  name: "Mondglocke",
  room: "weltraum",
  task: "Läute die Glocke.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 940, y: 140 },
    { type: "button", x: 960, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 420, y: 200 },
    { type: "metalball", id: "kugel2", x: 420, y: 180 },
    { type: "bell", id: "glocke", x: 320, y: 520 },
    { type: "star", id: "stern", x: 220, y: 480 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "turbo", x: 380, y: 340, angle: 30, flip: true }, { type: "portal", x: 820, y: 280 }, { type: "turbo", x: 580, y: 520, flip: true }, { type: "bumper", x: 860, y: 560 }, { type: "spring", x: 60, y: 520 }, { type: "portal", x: 120, y: 360 }],
  bonusSolution: [{ type: "turbo", x: 380, y: 340, angle: 30, flip: true }, { type: "portal", x: 820, y: 280 }, { type: "turbo", x: 640, y: 480, flip: true, angle: 15 }, { type: "bumper", x: 860, y: 560 }, { type: "spring", x: 60, y: 520 }, { type: "portal", x: 120, y: 360 }]
};
