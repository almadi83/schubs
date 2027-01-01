export default {
  id: "level-183",
  name: "Mondglocke",
  room: "weltraum",
  task: "Läute die Glocke.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "ball", id: "kugel", x: 620, y: 120 },
    { type: "button", x: 1240, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 680, y: 220 },
    { type: "metalball", id: "kugel2", x: 680, y: 200 },
    { type: "bell", id: "glocke", x: 500, y: 520 },
    { type: "star", id: "stern", x: 600, y: 460 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "turbo", x: 720, y: 240, angle: -30, flip: true }, { type: "portal", x: 240, y: 380 }, { type: "portal", x: 520, y: 420 }, { type: "spring", x: 640, y: 400, angle: -30 }, { type: "bumper", x: 360, y: 520 }],
  bonusSolution: [{ type: "turbo", x: 720, y: 240, angle: -30, flip: true }, { type: "portal", x: 240, y: 380 }, { type: "portal", x: 520, y: 420 }, { type: "spring", x: 640, y: 400, angle: -30 }, { type: "bumper", x: 420, y: 520 }]
};
