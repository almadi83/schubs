export default {
  id: "level-93",
  name: "Rauf und runter",
  room: "baustelle",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "ball", id: "kugel", x: 400, y: 140 },
    { type: "basket", id: "korb", x: 920, y: 600 },
    { type: "star", id: "stern", x: 800, y: 420 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "lift", x: 960, y: 400 }, { type: "turbo", x: 420, y: 180 }, { type: "slide", x: 1100, y: 420, flip: true }],
  bonusSolution: [{ type: "lift", x: 960, y: 400 }, { type: "turbo", x: 440, y: 260, angle: 15 }, { type: "slide", x: 1100, y: 420, flip: true }]
};
