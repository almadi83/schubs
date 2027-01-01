export default {
  id: "level-145",
  name: "Zahnräder",
  room: "fabrik",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Setz die Rutsche unter die fallende Kugel. Dreh die Kanone zum Ziel.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1020, y: 120 },
    { type: "conveyor", x: 1140, y: 520, flip: true },
    { type: "domino", x: 780, y: 600, flip: true },
    { type: "domino", x: 700, y: 600, count: 2, flip: true },
    { type: "button", x: 580, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 840, y: 260 },
    { type: "rubber", id: "kugel2", x: 840, y: 240 },
    { type: "shelf", x: 200, y: 460, w: 160 },
    { type: "basket", id: "korb", x: 200, y: 460 },
    { type: "star", id: "stern", x: 1060, y: 380 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "cannon", count: 1 }, { type: "domino", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "domino", x: 740, y: 600 }, { type: "slide", x: 1060, y: 260 }, { type: "turbo", x: 720, y: 420, angle: 30, flip: true }, { type: "cannon", x: 840, y: 400, angle: -135 }, { type: "ramp", x: 680, y: 300, angle: 15 }],
  bonusSolution: [{ type: "domino", x: 740, y: 600 }, { type: "slide", x: 980, y: 300 }, { type: "turbo", x: 720, y: 420, angle: 30, flip: true }, { type: "cannon", x: 840, y: 400, angle: -135 }, { type: "ramp", x: 680, y: 300, angle: 15 }]
};
