export default {
  id: "level-101",
  name: "Kellerfahrt",
  room: "baustelle",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "ball", id: "kugel", x: 560, y: 120 },
    { type: "turbo", x: 600, y: 160, angle: -15 },
    { type: "basket", id: "korb", x: 320, y: 600 },
    { type: "star", id: "stern", x: 900, y: 540 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 620, y: 520, flip: true }, { type: "turbo", x: 900, y: 480, flip: true }, { type: "slide", x: 480, y: 440, flip: true }, { type: "ramp", x: 1160, y: 200, angle: -30 }],
  bonusSolution: [{ type: "lift", x: 620, y: 520, flip: true }, { type: "turbo", x: 820, y: 540, flip: true, angle: 15 }, { type: "slide", x: 480, y: 440, flip: true }, { type: "ramp", x: 1160, y: 200, angle: -30 }]
};
