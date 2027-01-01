export default {
  id: "level-149",
  name: "Qualitätsprüfung",
  room: "fabrik",
  task: "Wecke den Hamster.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "rubber", id: "kugel", x: 240, y: 140 },
    { type: "domino", x: 920, y: 600 },
    { type: "domino", x: 960, y: 600, count: 2 },
    { type: "button", x: 1080, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 880, y: 160 },
    { type: "metalball", id: "kugel2", x: 880, y: 140 },
    { type: "ramp", x: 860, y: 200, angle: 15 },
    { type: "shelf", x: 1100, y: 480, w: 140 },
    { type: "hamster", id: "hamster", x: 1100, y: 480, flip: true },
    { type: "star", id: "stern", x: 340, y: 480 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "domino", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 60, y: 540 }, { type: "domino", x: 880, y: 600 }, { type: "turbo", x: 180, y: 480, angle: -30 }, { type: "slide", x: 220, y: 300, flip: true }],
  bonusSolution: [{ type: "lift", x: 60, y: 540 }, { type: "domino", x: 880, y: 600 }, { type: "turbo", x: 180, y: 480, angle: -30 }, { type: "slide", x: 160, y: 380, flip: true }]
};
