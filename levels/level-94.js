export default {
  id: "level-94",
  name: "Dominomauer",
  room: "baustelle",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Die Rutsche macht aus Fallen Rollen. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 300, y: 140 },
    { type: "domino", x: 240, y: 600, count: 2, flip: true },
    { type: "domino", x: 160, y: 600, flip: true },
    { type: "domino", x: 120, y: 600, flip: true },
    { type: "button", x: 40, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 820, y: 320 },
    { type: "ball", id: "kugel2", x: 820, y: 300 },
    { type: "basket", id: "korb", x: 800, y: 600 },
    { type: "star", id: "stern", x: 700, y: 540 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "slide", x: 600, y: 440, flip: true }, { type: "ramp", x: 240, y: 200, angle: 15 }, { type: "conveyor", x: 420, y: 240 }],
  bonusSolution: [{ type: "slide", x: 600, y: 440, flip: true }, { type: "ramp", x: 240, y: 200, angle: 15 }, { type: "conveyor", x: 480, y: 260 }]
};
