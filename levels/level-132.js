export default {
  id: "level-132",
  name: "Schatzinsel",
  room: "strand",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Die Rutsche macht aus Fallen Rollen. Der Trichter sammelt die Kugel ein.",
  fixed: [
    { type: "ball", id: "kugel", x: 460, y: 100 },
    { type: "bell", x: 1060, y: 520 },
    { type: "bird", x: 600, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 720, y: 180 },
    { type: "ball", id: "kugel2", x: 720, y: 160 },
    { type: "shelf", x: 720, y: 340, w: 160 },
    { type: "basket", id: "korb", x: 720, y: 340 },
    { type: "star", id: "stern", x: 600, y: 520 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "funnel", x: 480, y: 180 }, { type: "slide", x: 520, y: 360 }, { type: "ramp", x: 660, y: 460, angle: 15 }, { type: "ramp", x: 860, y: 540, angle: -15 }],
  bonusSolution: [{ type: "funnel", x: 480, y: 180 }, { type: "slide", x: 520, y: 360 }, { type: "ramp", x: 740, y: 420, angle: 15 }, { type: "ramp", x: 860, y: 540, angle: -15 }]
};
