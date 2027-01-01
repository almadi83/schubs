export default {
  id: "level-145",
  name: "Zahnräder",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 320, y: 120 },
    { type: "slide", x: 360, y: 200 },
    { type: "ball", id: "kugel2", x: 1000, y: 240 },
    { type: "bumper", x: 60, y: 300 },
    { type: "bell", id: "glocke", x: 280, y: 560 },
    { type: "star", id: "stern", x: 1000, y: 520 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "button", x: 1000, y: 480 }, { type: "turbo", x: 180, y: 360, angle: 30, flip: true }, { type: "bucketbelt", x: 440, y: 280 }],
  bonusSolution: [{ type: "button", x: 980, y: 560 }, { type: "turbo", x: 180, y: 360, angle: 30, flip: true }, { type: "bucketbelt", x: 440, y: 280 }]
};
