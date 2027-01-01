export default {
  id: "level-190",
  name: "Galaxie",
  room: "weltraum",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Die Rutsche macht aus Fallen Rollen. Was in die eine Tür rollt, kommt aus der anderen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 940, y: 120 },
    { type: "button", x: 920, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 180, y: 240 },
    { type: "rubber", id: "kugel2", x: 180, y: 220 },
    { type: "spring", x: 420, y: 480, angle: 45 },
    { type: "shelf", x: 860, y: 400, w: 160 },
    { type: "basket", id: "korb", x: 860, y: 400 },
    { type: "star", id: "stern", x: 320, y: 440 }
  ],
  inventory: [{ type: "slide", count: 2 }, { type: "portal", count: 2 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "slide", x: 160, y: 400, flip: true }, { type: "ramp", x: 920, y: 280, angle: 30 }, { type: "ramp", x: 1080, y: 440, angle: 15 }, { type: "portal", x: 200, y: 520 }, { type: "slide", x: 520, y: 420, flip: true }, { type: "portal", x: 520, y: 340 }],
  bonusSolution: [{ type: "slide", x: 160, y: 400, flip: true }, { type: "ramp", x: 920, y: 280, angle: 30 }, { type: "ramp", x: 1080, y: 440, angle: 15 }, { type: "portal", x: 180, y: 520 }, { type: "slide", x: 520, y: 420, flip: true }, { type: "portal", x: 520, y: 340 }]
};
