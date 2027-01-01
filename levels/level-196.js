export default {
  id: "level-196",
  name: "Sternenkorb",
  room: "weltraum",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Der Prellpilz stößt immer von seiner Mitte weg. Was in die eine Tür rollt, kommt aus der anderen.",
  fixed: [
    { type: "ball", id: "kugel", x: 460, y: 120 },
    { type: "slide", x: 420, y: 300, flip: true },
    { type: "shelf", x: 1020, y: 420, w: 160 },
    { type: "basket", id: "korb", x: 1020, y: 420 },
    { type: "star", id: "stern", x: 900, y: 240 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 860, y: 320 }, { type: "cannon", x: 720, y: 400, angle: -75 }, { type: "spring", x: 340, y: 440 }, { type: "portal", x: 320, y: 180 }, { type: "bumper", x: 220, y: 520 }, { type: "ramp", x: 840, y: 400, angle: -15 }],
  bonusSolution: [{ type: "portal", x: 900, y: 240 }, { type: "cannon", x: 720, y: 400, angle: -75 }, { type: "spring", x: 340, y: 440 }, { type: "portal", x: 320, y: 180 }, { type: "bumper", x: 220, y: 520 }, { type: "ramp", x: 840, y: 400, angle: -15 }]
};
