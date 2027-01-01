export default {
  id: "level-200",
  name: "Das allergrößte Finale",
  room: "weltraum",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Aufzug bringt die Kugel nach oben. Was in die eine Tür rollt, kommt aus der anderen.",
  fixed: [
    { type: "rubber", id: "kugel", x: 280, y: 120 },
    { type: "ramp", x: 1080, y: 340, angle: -30 },
    { type: "horn", id: "troete", x: 60, y: 540 },
    { type: "star", id: "stern", x: 60, y: 340 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 3 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "lift", x: 1220, y: 400 }, { type: "spring", x: 800, y: 560, angle: 15 }, { type: "portal", x: 940, y: 540 }, { type: "portal", x: 400, y: 260 }, { type: "spring", x: 640, y: 560 }, { type: "spring", x: 300, y: 240, angle: -30 }],
  bonusSolution: [{ type: "lift", x: 1220, y: 400 }, { type: "spring", x: 800, y: 560, angle: 15 }, { type: "portal", x: 940, y: 540 }, { type: "portal", x: 400, y: 260 }, { type: "spring", x: 640, y: 560 }, { type: "spring", x: 240, y: 240, angle: -15 }]
};
