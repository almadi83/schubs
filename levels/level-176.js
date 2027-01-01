export default {
  id: "level-176",
  name: "Funksignal",
  room: "weltraum",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Prellpilz stößt immer von seiner Mitte weg. Was in die eine Tür rollt, kommt aus der anderen.",
  fixed: [
    { type: "ball", id: "kugel", x: 340, y: 100 },
    { type: "ramp", x: 740, y: 300, angle: -45 },
    { type: "button", x: 620, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 140, y: 280 },
    { type: "rubber", id: "kugel2", x: 140, y: 260 },
    { type: "horn", id: "troete", x: 240, y: 300 },
    { type: "star", id: "stern", x: 1020, y: 320 }
  ],
  inventory: [{ type: "bumper", count: 2 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "bumper", x: 40, y: 560 }, { type: "bumper", x: 1180, y: 540 }, { type: "portal", x: 1080, y: 540 }, { type: "ramp", x: 180, y: 480, angle: -30 }, { type: "portal", x: 220, y: 240 }, { type: "spring", x: 320, y: 280, angle: 45 }],
  bonusSolution: [{ type: "bumper", x: 40, y: 560 }, { type: "bumper", x: 1180, y: 540 }, { type: "portal", x: 1020, y: 560 }, { type: "ramp", x: 180, y: 480, angle: -30 }, { type: "portal", x: 220, y: 240 }, { type: "spring", x: 320, y: 280, angle: 45 }]
};
