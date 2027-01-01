export default {
  id: "level-95",
  name: "Oben einsteigen",
  room: "baustelle",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "metalball", id: "kugel", x: 80, y: 140 },
    { type: "turbo", x: 80, y: 340, angle: -15 },
    { type: "shelf", x: 1020, y: 520, w: 160 },
    { type: "basket", id: "korb", x: 1020, y: 520 },
    { type: "star", id: "stern", x: 900, y: 420 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "lift", x: 680, y: 400 }, { type: "slide", x: 840, y: 320 }, { type: "board", x: 480, y: 380 }],
  bonusSolution: [{ type: "lift", x: 680, y: 400 }, { type: "slide", x: 860, y: 380 }, { type: "board", x: 480, y: 380 }]
};
