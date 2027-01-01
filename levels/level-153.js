export default {
  id: "level-153",
  name: "Lieferkette",
  room: "fabrik",
  task: "Puste die Kerze aus.",
  hint: "Fang die Kugel mit dem Eimerband. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 500, y: 140 },
    { type: "rubber", id: "kugel2", x: 860, y: 200 },
    { type: "button", x: 740, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 1040, y: 160 },
    { type: "metalball", id: "kugel3", x: 1040, y: 140 },
    { type: "horn", id: "troete", x: 320, y: 480, flip: true },
    { type: "shelf", x: 200, y: 540, w: 100 },
    { type: "candle", id: "kerze", x: 200, y: 540, lit: true },
    { type: "star", id: "stern", x: 280, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "bumper", count: 1 }, { type: "turbo", count: 3 }, { type: "trampoline", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "button", x: 880, y: 480 }, { type: "bucketbelt", x: 480, y: 260 }, { type: "turbo", x: 580, y: 540, angle: 15, flip: true }, { type: "bumper", x: 1220, y: 340 }, { type: "turbo", x: 1080, y: 380, angle: -15 }, { type: "turbo", x: 300, y: 400, angle: -15 }],
  bonusSolution: [{ type: "button", x: 880, y: 480 }, { type: "bucketbelt", x: 480, y: 260 }, { type: "turbo", x: 620, y: 500, angle: 15, flip: true }, { type: "bumper", x: 1220, y: 340 }, { type: "turbo", x: 1080, y: 380, angle: -15 }, { type: "turbo", x: 300, y: 400, angle: -15 }]
};
