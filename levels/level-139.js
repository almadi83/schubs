export default {
  id: "level-139",
  name: "Treibgut",
  room: "strand",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Das Trampolin wirft zurück, was darauffällt. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 100, y: 140 },
    { type: "spring", x: 120, y: 240, angle: -30 },
    { type: "bell", x: 540, y: 380 },
    { type: "bird", x: 160, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 920, y: 160 },
    { type: "rubber", id: "kugel2", x: 920, y: 140 },
    { type: "basket", id: "korb", x: 1060, y: 600 },
    { type: "star", id: "stern", x: 440, y: 540 }
  ],
  inventory: [{ type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "funnel", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "funnel", x: 900, y: 240 }, { type: "funnel", x: 560, y: 280 }, { type: "ramp", x: 780, y: 500, angle: 30 }, { type: "trampoline", x: 860, y: 600 }, { type: "spring", x: 40, y: 220, angle: 45 }],
  bonusSolution: [{ type: "funnel", x: 900, y: 240 }, { type: "funnel", x: 520, y: 280 }, { type: "ramp", x: 780, y: 500, angle: 30 }, { type: "trampoline", x: 860, y: 600 }, { type: "spring", x: 40, y: 220, angle: 45 }]
};
