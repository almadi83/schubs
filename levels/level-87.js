export default {
  id: "level-87",
  name: "Hoch hinaus",
  room: "baustelle",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Lass die Kugel in den Aufzug rollen. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 800, y: 140 },
    { type: "basket", id: "korb", x: 80, y: 600 },
    { type: "star", id: "stern", x: 960, y: 280 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "conveyor", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 240, y: 600, flip: true }, { type: "conveyor", x: 820, y: 380 }, { type: "conveyor", x: 1000, y: 440 }, { type: "ramp", x: 1180, y: 540, angle: -30 }],
  bonusSolution: [{ type: "lift", x: 240, y: 600, flip: true }, { type: "conveyor", x: 840, y: 300 }, { type: "conveyor", x: 1000, y: 440 }, { type: "ramp", x: 1180, y: 540, angle: -30 }]
};
