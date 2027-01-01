export default {
  id: "level-67",
  name: "Bahnhofsglocke",
  room: "bahnhof",
  task: "Läute die Glocke.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Dreh die Feder passend.",
  fixed: [
    { type: "metalball", id: "kugel", x: 300, y: 140 },
    { type: "bucketbelt", x: 520, y: 80 },
    { type: "metalball", id: "kugel2", x: 140, y: 140 },
    { type: "bell", id: "glocke", x: 1180, y: 500 },
    { type: "star", id: "stern", x: 940, y: 380 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "button", x: 120, y: 600 }, { type: "spring", x: 280, y: 180, angle: 45 }, { type: "turbo", x: 380, y: 360, angle: -30 }, { type: "board", x: 800, y: 320 }],
  bonusSolution: [{ type: "button", x: 120, y: 600 }, { type: "spring", x: 280, y: 180, angle: 45 }, { type: "turbo", x: 380, y: 360, angle: -30 }, { type: "board", x: 840, y: 400 }]
};
