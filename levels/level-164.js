export default {
  id: "level-164",
  name: "Feinjustierung",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Was vom Band fällt, landet im Eimer. Die Rutsche macht aus Fallen Rollen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1000, y: 100 },
    { type: "button", x: 1240, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 300, y: 180 },
    { type: "rubber", id: "kugel2", x: 300, y: 160 },
    { type: "tipper", x: 460, y: 420 },
    { type: "bell", id: "glocke", x: 880, y: 500 },
    { type: "star", id: "stern", x: 1140, y: 400 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "slide", count: 2 }, { type: "bumper", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "turbo", x: 780, y: 340, angle: 30 }, { type: "bucketbelt", x: 360, y: 280, flip: true }, { type: "conveyor", x: 620, y: 520, flip: true }, { type: "slide", x: 980, y: 220, flip: true }, { type: "slide", x: 600, y: 300, flip: true }, { type: "bumper", x: 600, y: 460 }],
  bonusSolution: [{ type: "turbo", x: 860, y: 320, angle: 15 }, { type: "bucketbelt", x: 360, y: 280, flip: true }, { type: "conveyor", x: 620, y: 520, flip: true }, { type: "slide", x: 980, y: 220, flip: true }, { type: "slide", x: 600, y: 300, flip: true }, { type: "bumper", x: 600, y: 460 }]
};
