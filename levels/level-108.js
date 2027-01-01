export default {
  id: "level-108",
  name: "Nachtschicht",
  room: "baustelle",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Aufzug bringt die Kugel nach oben. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 940, y: 140 },
    { type: "ramp", x: 1160, y: 140, angle: -15 },
    { type: "horn", id: "troete", x: 80, y: 340 },
    { type: "star", id: "stern", x: 160, y: 400 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 2 }, { type: "conveyor", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 340, y: 600, flip: true }, { type: "conveyor", x: 1120, y: 520, flip: true }, { type: "spring", x: 60, y: 540, angle: -15 }, { type: "turbo", x: 180, y: 500, flip: true }, { type: "turbo", x: 940, y: 200, angle: -30 }],
  bonusSolution: [{ type: "lift", x: 340, y: 600, flip: true }, { type: "conveyor", x: 1120, y: 520, flip: true }, { type: "spring", x: 60, y: 540, angle: -15 }, { type: "turbo", x: 200, y: 440, flip: true, angle: 15 }, { type: "turbo", x: 940, y: 200, angle: -30 }]
};
