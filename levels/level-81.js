export default {
  id: "level-81",
  name: "Fahrstuhl zur Tröte",
  room: "baustelle",
  task: "Bring die Tröte zum Tröten.",
  hint: "Lass die Kugel in den Aufzug rollen. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 1200, y: 120 },
    { type: "horn", id: "troete", x: 280, y: 480 },
    { type: "star", id: "stern", x: 1020, y: 160 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "lift", x: 140, y: 600 }, { type: "conveyor", x: 1160, y: 240, flip: true }],
  bonusSolution: [{ type: "lift", x: 140, y: 600 }, { type: "conveyor", x: 1140, y: 180, flip: true }]
};
