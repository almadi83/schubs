export default {
  id: "level-163",
  name: "Überstunden",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Lass die Kugel in den Aufzug rollen. In der Reihe fehlt ein Stein.",
  fixed: [
    { type: "rubber", id: "kugel", x: 160, y: 120 },
    { type: "domino", x: 920, y: 600, count: 2 },
    { type: "domino", x: 1040, y: 600, count: 2 },
    { type: "button", x: 1160, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 740, y: 160 },
    { type: "ball", id: "kugel2", x: 740, y: 140 },
    { type: "bumper", x: 540, y: 380 },
    { type: "bell", id: "glocke", x: 620, y: 460 },
    { type: "star", id: "stern", x: 60, y: 340 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "domino", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 340, y: 600 }, { type: "ramp", x: 700, y: 320, angle: -30 }, { type: "domino", x: 1000, y: 600 }, { type: "ramp", x: 500, y: 560, angle: 15 }, { type: "turbo", x: 200, y: 480, angle: 15, flip: true }],
  bonusSolution: [{ type: "lift", x: 340, y: 600 }, { type: "ramp", x: 700, y: 320, angle: -30 }, { type: "domino", x: 1000, y: 600 }, { type: "ramp", x: 500, y: 560, angle: 15 }, { type: "turbo", x: 160, y: 440, angle: 30, flip: true }]
};
