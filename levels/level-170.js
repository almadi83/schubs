export default {
  id: "level-170",
  name: "Die große Maschine",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Der Aufzug bringt die Kugel nach oben. Die Rutsche macht aus Fallen Rollen.",
  fixed: [
    { type: "ball", id: "kugel", x: 720, y: 100 },
    { type: "domino", x: 800, y: 600, flip: true },
    { type: "button", x: 640, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1100, y: 240 },
    { type: "rubber", id: "kugel2", x: 1100, y: 220 },
    { type: "bumper", x: 940, y: 560 },
    { type: "turbo", x: 1060, y: 320, angle: 15, flip: true },
    { type: "bell", id: "glocke", x: 520, y: 560 },
    { type: "star", id: "stern", x: 60, y: 440 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "domino", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 1080, y: 600, flip: true }, { type: "bumper", x: 740, y: 460 }, { type: "slide", x: 760, y: 180 }, { type: "domino", x: 720, y: 600 }, { type: "domino", x: 760, y: 600 }],
  bonusSolution: [{ type: "lift", x: 1080, y: 600, flip: true }, { type: "bumper", x: 740, y: 460 }, { type: "slide", x: 720, y: 160 }, { type: "domino", x: 720, y: 600 }, { type: "domino", x: 760, y: 600 }]
};
