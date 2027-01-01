export default {
  id: "level-192",
  name: "Raumsirene",
  room: "weltraum",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Aufzug bringt die Kugel nach oben. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "rubber", id: "kugel", x: 520, y: 120 },
    { type: "horn", id: "troete", x: 680, y: 520 },
    { type: "star", id: "stern", x: 740, y: 200 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "ramp", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 140, y: 220 }, { type: "portal", x: 1060, y: 560 }, { type: "slide", x: 160, y: 440 }, { type: "ramp", x: 540, y: 520, angle: 15 }, { type: "lift", x: 400, y: 600 }, { type: "bumper", x: 780, y: 520 }],
  bonusSolution: [{ type: "portal", x: 140, y: 220 }, { type: "portal", x: 1060, y: 560 }, { type: "slide", x: 160, y: 440 }, { type: "ramp", x: 540, y: 520, angle: 15 }, { type: "lift", x: 400, y: 600 }, { type: "bumper", x: 760, y: 460 }]
};
