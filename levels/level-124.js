export default {
  id: "level-124",
  name: "Sandburg mit Korb",
  room: "strand",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Das Trampolin wirft zurück, was darauffällt. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 440, y: 120 },
    { type: "slide", x: 420, y: 240, flip: true },
    { type: "bell", x: 1080, y: 520 },
    { type: "bird", x: 700, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 900, y: 160 },
    { type: "ball", id: "kugel2", x: 900, y: 140 },
    { type: "shelf", x: 1080, y: 380, w: 160 },
    { type: "basket", id: "korb", x: 1080, y: 380 },
    { type: "star", id: "stern", x: 660, y: 420 }
  ],
  inventory: [{ type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "trampoline", x: 1000, y: 600 }, { type: "ramp", x: 920, y: 260, angle: 15 }, { type: "turbo", x: 340, y: 420, angle: -30 }, { type: "ramp", x: 1080, y: 440, angle: 15 }, { type: "spring", x: 220, y: 400, angle: 15 }],
  bonusSolution: [{ type: "trampoline", x: 1000, y: 600 }, { type: "ramp", x: 920, y: 260, angle: 15 }, { type: "turbo", x: 360, y: 460, angle: -15 }, { type: "ramp", x: 1080, y: 440, angle: 15 }, { type: "spring", x: 220, y: 400, angle: 15 }]
};
