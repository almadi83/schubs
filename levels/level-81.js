export default {
  id: "level-81",
  name: "Fahrstuhl zur Tröte",
  room: "baustelle",
  task: "Bring die Tröte zum Tröten.",
  hint: "Lass die Kugel in den Aufzug rollen. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 940, y: 140 },
    { type: "horn", id: "troete", x: 1120, y: 240 },
    { type: "star", id: "stern", x: 1160, y: 160 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 1160, y: 600, flip: true }, { type: "spring", x: 1080, y: 460 }, { type: "spring", x: 920, y: 200, angle: 45 }, { type: "ramp", x: 1020, y: 200, angle: -30 }],
  bonusSolution: [{ type: "lift", x: 1160, y: 600, flip: true }, { type: "spring", x: 1080, y: 460 }, { type: "spring", x: 880, y: 260, angle: 45 }, { type: "ramp", x: 1020, y: 200, angle: -30 }]
};
