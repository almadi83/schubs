export default {
  id: "level-198",
  name: "Mission Korb",
  room: "weltraum",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Die Kanone schießt in Rohrrichtung. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 840, y: 120 },
    { type: "button", x: 660, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 700, y: 240 },
    { type: "ball", id: "kugel2", x: 700, y: 220 },
    { type: "basket", id: "korb", x: 840, y: 600 },
    { type: "star", id: "stern", x: 60, y: 420 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 3 }, { type: "ramp", count: 2 }, { type: "slide", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 940, y: 300, angle: -135 }, { type: "spring", x: 240, y: 260, angle: 15 }, { type: "ramp", x: 1020, y: 140, angle: 30 }, { type: "spring", x: 820, y: 320, angle: 15 }, { type: "ramp", x: 680, y: 380, angle: 45 }, { type: "spring", x: 540, y: 160, angle: -45 }],
  bonusSolution: [{ type: "cannon", x: 940, y: 300, angle: -135 }, { type: "spring", x: 240, y: 340, angle: 30 }, { type: "ramp", x: 1020, y: 140, angle: 30 }, { type: "spring", x: 820, y: 320, angle: 15 }, { type: "ramp", x: 680, y: 380, angle: 45 }, { type: "spring", x: 540, y: 160, angle: -45 }]
};
