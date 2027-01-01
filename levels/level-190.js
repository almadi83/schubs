export default {
  id: "level-190",
  name: "Galaxie",
  room: "weltraum",
  task: "Bring die Metallkugel aus der Kiste in den Korb.",
  hint: "Was in die eine Tür rollt, kommt aus der anderen. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 1060, y: 120 },
    { type: "ramp", x: 900, y: 560, angle: 15 },
    { type: "button", x: 40, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 680, y: 160 },
    { type: "metalball", id: "kugel2", x: 680, y: 140 },
    { type: "shelf", x: 340, y: 360, w: 160 },
    { type: "basket", id: "korb", x: 340, y: 360 },
    { type: "star", id: "stern", x: 60, y: 340 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "turbo", count: 3 }, { type: "ramp", count: 1 }, { type: "slide", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 940, y: 380 }, { type: "portal", x: 200, y: 180 }, { type: "turbo", x: 1140, y: 320, angle: -30, flip: true }, { type: "turbo", x: 460, y: 420, angle: -30 }, { type: "ramp", x: 660, y: 240, angle: -30 }, { type: "turbo", x: 1100, y: 140, angle: -30 }],
  bonusSolution: [{ type: "portal", x: 940, y: 380 }, { type: "portal", x: 200, y: 180 }, { type: "turbo", x: 1160, y: 260, angle: -30, flip: true }, { type: "turbo", x: 460, y: 420, angle: -30 }, { type: "ramp", x: 660, y: 240, angle: -30 }, { type: "turbo", x: 1100, y: 140, angle: -30 }]
};
