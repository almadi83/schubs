export default {
  id: "level-146",
  name: "Spätschicht",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Die Rutsche macht aus Fallen Rollen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 780, y: 140 },
    { type: "bucketbelt", x: 1020, y: 440 },
    { type: "ball", id: "kugel2", x: 120, y: 240 },
    { type: "button", x: 1240, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 180, y: 280 },
    { type: "rubber", id: "kugel3", x: 180, y: 260 },
    { type: "bell", id: "glocke", x: 360, y: 560 },
    { type: "star", id: "stern", x: 940, y: 260 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "button", x: 120, y: 400 }, { type: "ramp", x: 780, y: 340, angle: 15 }, { type: "slide", x: 160, y: 460, flip: true }, { type: "bumper", x: 540, y: 540 }],
  bonusSolution: [{ type: "button", x: 120, y: 400 }, { type: "ramp", x: 820, y: 260, angle: 15 }, { type: "slide", x: 160, y: 460, flip: true }, { type: "bumper", x: 540, y: 540 }]
};
