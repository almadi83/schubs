export default {
  id: "level-101",
  name: "Kellerfahrt",
  room: "baustelle",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "ball", id: "kugel", x: 260, y: 120 },
    { type: "spring", x: 380, y: 480, angle: -15 },
    { type: "basket", id: "korb", x: 700, y: 600 },
    { type: "star", id: "stern", x: 580, y: 380 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 80, y: 600 }, { type: "spring", x: 180, y: 500, angle: 45 }, { type: "slide", x: 920, y: 380, flip: true }, { type: "ramp", x: 300, y: 180, angle: -15 }, { type: "conveyor", x: 780, y: 260 }],
  bonusSolution: [{ type: "lift", x: 80, y: 600 }, { type: "spring", x: 180, y: 500, angle: 30 }, { type: "slide", x: 920, y: 380, flip: true }, { type: "ramp", x: 300, y: 180, angle: -15 }, { type: "conveyor", x: 780, y: 260 }]
};
