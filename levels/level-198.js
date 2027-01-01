export default {
  id: "level-198",
  name: "Mission Korb",
  room: "weltraum",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Der Prellpilz stößt immer von seiner Mitte weg. Die Kanone schießt in Rohrrichtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 700, y: 120 },
    { type: "button", x: 60, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1040, y: 300 },
    { type: "ball", id: "kugel2", x: 1040, y: 280 },
    { type: "basket", id: "korb", x: 800, y: 600 },
    { type: "star", id: "stern", x: 460, y: 340 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 780, y: 200, angle: -135 }, { type: "ramp", x: 680, y: 280, angle: 30 }, { type: "spring", x: 800, y: 360 }, { type: "ramp", x: 900, y: 140, angle: 30 }, { type: "bumper", x: 1080, y: 560 }],
  bonusSolution: [{ type: "cannon", x: 820, y: 240, angle: -120 }, { type: "ramp", x: 680, y: 280, angle: 30 }, { type: "spring", x: 800, y: 360 }, { type: "ramp", x: 900, y: 140, angle: 30 }, { type: "bumper", x: 1080, y: 560 }]
};
