export default {
  id: "level-105",
  name: "Treppenhaus",
  room: "baustelle",
  task: "Bring die Tröte zum Tröten.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "ball", id: "kugel", x: 1020, y: 140 },
    { type: "horn", id: "troete", x: 240, y: 420 },
    { type: "star", id: "stern", x: 1100, y: 220 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 640, y: 600, flip: true }, { type: "spring", x: 540, y: 480 }, { type: "ramp", x: 1180, y: 440, angle: -45 }, { type: "ramp", x: 1020, y: 320, angle: 15 }, { type: "slide", x: 380, y: 360, flip: true }],
  bonusSolution: [{ type: "lift", x: 640, y: 600, flip: true }, { type: "spring", x: 540, y: 480 }, { type: "ramp", x: 1180, y: 440, angle: -45 }, { type: "ramp", x: 1020, y: 240, angle: 15 }, { type: "slide", x: 380, y: 360, flip: true }]
};
