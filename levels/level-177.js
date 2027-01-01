export default {
  id: "level-177",
  name: "Raumvogel",
  room: "weltraum",
  task: "Wecke den Vogel.",
  hint: "Dreh die Kanone zum Ziel. Dreh die Feder passend.",
  fixed: [
    { type: "metalball", id: "kugel", x: 980, y: 120 },
    { type: "button", x: 380, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 340, y: 240 },
    { type: "ball", id: "kugel2", x: 340, y: 220 },
    { type: "bird", id: "vogel", x: 1220, y: 600 },
    { type: "star", id: "stern", x: 1180, y: 380 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "turbo", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 40, y: 240, angle: -75 }, { type: "spring", x: 140, y: 540 }, { type: "spring", x: 1000, y: 360, angle: -30 }, { type: "turbo", x: 580, y: 300 }, { type: "turbo", x: 820, y: 340, angle: 30, flip: true }],
  bonusSolution: [{ type: "cannon", x: 40, y: 240, angle: -75 }, { type: "spring", x: 140, y: 540 }, { type: "spring", x: 1000, y: 360, angle: -30 }, { type: "turbo", x: 620, y: 280, angle: -15 }, { type: "turbo", x: 820, y: 340, angle: 30, flip: true }]
};
