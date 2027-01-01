export default {
  id: "level-93",
  name: "Rauf und runter",
  room: "baustelle",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "metalball", id: "kugel", x: 780, y: 120 },
    { type: "basket", id: "korb", x: 200, y: 600 },
    { type: "star", id: "stern", x: 700, y: 220 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 520, y: 460, flip: true }, { type: "spring", x: 1020, y: 440, angle: -45 }, { type: "conveyor", x: 840, y: 400 }, { type: "slide", x: 380, y: 360, flip: true }],
  bonusSolution: [{ type: "lift", x: 520, y: 460, flip: true }, { type: "spring", x: 980, y: 400, angle: -45 }, { type: "conveyor", x: 840, y: 400 }, { type: "slide", x: 380, y: 360, flip: true }]
};
