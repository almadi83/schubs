export default {
  id: "level-105",
  name: "Treppenhaus",
  room: "baustelle",
  task: "Bring die Tröte zum Tröten.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "metalball", id: "kugel", x: 560, y: 140 },
    { type: "horn", id: "troete", x: 1160, y: 540 },
    { type: "star", id: "stern", x: 1020, y: 500 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 660, y: 440 }, { type: "ramp", x: 520, y: 340, angle: 30 }, { type: "slide", x: 820, y: 360 }, { type: "board", x: 940, y: 460 }],
  bonusSolution: [{ type: "lift", x: 660, y: 440 }, { type: "ramp", x: 520, y: 340, angle: 30 }, { type: "slide", x: 820, y: 360 }, { type: "board", x: 980, y: 520 }]
};
