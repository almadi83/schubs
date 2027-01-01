export default {
  id: "level-102",
  name: "Mauerfall",
  room: "baustelle",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Die Rutsche macht aus Fallen Rollen. In der Reihe fehlt ein Stein.",
  fixed: [
    { type: "rubber", id: "kugel", x: 900, y: 140 },
    { type: "domino", x: 760, y: 600, flip: true },
    { type: "domino", x: 720, y: 600, count: 4, flip: true },
    { type: "button", x: 520, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 280, y: 300 },
    { type: "rubber", id: "kugel2", x: 280, y: 280 },
    { type: "basket", id: "korb", x: 120, y: 600 },
    { type: "star", id: "stern", x: 520, y: 540 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "domino", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 940, y: 440 }, { type: "board", x: 1120, y: 580 }, { type: "ramp", x: 320, y: 360, angle: -30 }, { type: "domino", x: 800, y: 600 }],
  bonusSolution: [{ type: "slide", x: 980, y: 440 }, { type: "board", x: 1120, y: 580 }, { type: "ramp", x: 320, y: 360, angle: -30 }, { type: "domino", x: 800, y: 600 }]
};
