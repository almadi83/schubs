export default {
  id: "level-124",
  name: "Sandburg mit Korb",
  room: "strand",
  task: "Bring die Metallkugel aus der Kiste in den Korb.",
  hint: "Die Rutsche macht aus Fallen Rollen. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "ball", id: "kugel", x: 360, y: 140 },
    { type: "turbo", x: 220, y: 500 },
    { type: "bell", x: 820, y: 460 },
    { type: "bird", x: 480, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1080, y: 240 },
    { type: "metalball", id: "kugel2", x: 1080, y: 220 },
    { type: "basket", id: "korb", x: 900, y: 600 },
    { type: "star", id: "stern", x: 420, y: 360 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "trampoline", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "trampoline", x: 620, y: 600 }, { type: "funnel", x: 200, y: 380 }, { type: "ramp", x: 360, y: 260, angle: -30 }, { type: "slide", x: 1060, y: 300, flip: true }],
  bonusSolution: [{ type: "trampoline", x: 620, y: 600 }, { type: "funnel", x: 200, y: 380 }, { type: "ramp", x: 280, y: 220, angle: -30 }, { type: "slide", x: 1060, y: 300, flip: true }]
};
