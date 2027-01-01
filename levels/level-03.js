export default {
  id: "level-03",
  name: "Trichterwetter",
  room: "garage",
  task: "Bring beide Kugeln in den Korb.",
  hint: "Der Trichter fängt alles auf, was über dem Korb ankommt.",
  fixed: [
    { type: "ball", id: "kugel", x: 360, y: 110 },
    { type: "rubber", id: "ball", x: 780, y: 110 },
    { type: "basket", id: "korb", x: 700, y: 600 },
    { type: "shelf", x: 610, y: 440, w: 40, h: 160 },
    { type: "shelf", x: 790, y: 440, w: 40, h: 160 },
    { type: "shelf", x: 1020, y: 440, w: 200, h: 160 },
    { type: "star", id: "stern", x: 780, y: 360 }
  ],
  inventory: [{ type: "ramp", count: 2 }, { type: "funnel", count: 1 }],
  goal: { type: "all", goals: [{ type: "inside", object: "kugel", target: "korb" }, { type: "inside", object: "ball", target: "korb" }] },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 380, y: 180, angle: 30 }, { type: "funnel", x: 720, y: 260 } ],
  bonusSolution: [ { type: "ramp", x: 380, y: 180, angle: 30 }, { type: "funnel", x: 740, y: 360 } ]
};
