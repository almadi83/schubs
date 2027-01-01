export default {
  id: "level-146",
  name: "Spätschicht",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 780, y: 140 },
    { type: "bucketbelt", x: 740, y: 200, flip: true },
    { type: "ball", id: "kugel2", x: 260, y: 100 },
    { type: "button", x: 1240, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 340, y: 240 },
    { type: "metalball", id: "kugel3", x: 340, y: 220 },
    { type: "bell", id: "glocke", x: 640, y: 460 },
    { type: "star", id: "stern", x: 1000, y: 440 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "button", x: 260, y: 600 }, { type: "conveyor", x: 580, y: 380 }, { type: "turbo", x: 800, y: 520, angle: 30, flip: true }, { type: "conveyor", x: 900, y: 360 }, { type: "ramp", x: 380, y: 340, angle: 15 }],
  bonusSolution: [{ type: "button", x: 260, y: 600 }, { type: "conveyor", x: 580, y: 380 }, { type: "turbo", x: 800, y: 520, angle: 30, flip: true }, { type: "conveyor", x: 860, y: 420 }, { type: "ramp", x: 380, y: 340, angle: 15 }]
};
