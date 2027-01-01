export default {
  id: "level-56",
  name: "Gleis mit Glocke",
  room: "bahnhof",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Der Trichter sammelt die Kugel ein. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 120 },
    { type: "ramp", x: 720, y: 240, angle: -30 },
    { type: "bell", x: 600, y: 520 },
    { type: "bird", x: 560, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 880, y: 300 },
    { type: "ball", id: "kugel2", x: 880, y: 280 },
    { type: "shelf", x: 900, y: 400, w: 160 },
    { type: "basket", id: "korb", x: 900, y: 400 },
    { type: "star", id: "stern", x: 540, y: 500 }
  ],
  inventory: [{ type: "funnel", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "conveyor", x: 480, y: 160 }, { type: "funnel", x: 600, y: 380 }],
  bonusSolution: [{ type: "conveyor", x: 480, y: 160 }, { type: "funnel", x: 540, y: 320 }]
};
