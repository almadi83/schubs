export default {
  id: "level-157",
  name: "Doppelschicht",
  room: "fabrik",
  task: "Bring die Tröte zum Tröten.",
  hint: "Wo der Kipper steht, kippt der Eimer aus. Triffst du den Pilz seitlich, geht es zur Seite.",
  fixed: [
    { type: "metalball", id: "kugel", x: 740, y: 100 },
    { type: "button", x: 40, y: 560, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 540, y: 320 },
    { type: "rubber", id: "kugel2", x: 540, y: 300 },
    { type: "bumper", x: 580, y: 560 },
    { type: "bucketbelt", x: 1000, y: 420 },
    { type: "horn", id: "troete", x: 900, y: 560 },
    { type: "star", id: "stern", x: 660, y: 380 }
  ],
  inventory: [{ type: "tipper", count: 1 }, { type: "bumper", count: 1 }, { type: "turbo", count: 3 }, { type: "ramp", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "tipper", x: 1000, y: 560 }, { type: "turbo", x: 420, y: 420, angle: 30 }, { type: "ramp", x: 400, y: 360, angle: 30 }, { type: "bumper", x: 780, y: 560 }, { type: "turbo", x: 440, y: 560, angle: 15, flip: true }, { type: "turbo", x: 180, y: 540, angle: -15 }],
  bonusSolution: [{ type: "tipper", x: 1000, y: 560 }, { type: "turbo", x: 420, y: 420, angle: 30 }, { type: "ramp", x: 340, y: 300, angle: 30 }, { type: "bumper", x: 780, y: 560 }, { type: "turbo", x: 440, y: 560, angle: 15, flip: true }, { type: "turbo", x: 180, y: 540, angle: -15 }]
};
