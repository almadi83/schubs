export default {
  id: "level-68",
  name: "Vogel auf Gleis 2",
  room: "bahnhof",
  task: "Bring die Tröte zum Tröten.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 460, y: 120 },
    { type: "turbo", x: 160, y: 500, angle: 15, flip: true },
    { type: "bell", x: 40, y: 380 },
    { type: "bird", x: 160, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 900, y: 260 },
    { type: "metalball", id: "kugel2", x: 900, y: 240 },
    { type: "rubber", id: "kugel3", x: 1200, y: 160 },
    { type: "horn", id: "troete", x: 660, y: 480 },
    { type: "star", id: "stern", x: 560, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bucketbelt", x: 900, y: 360 }, { type: "button", x: 1220, y: 600 }, { type: "ramp", x: 440, y: 260, angle: -15 }, { type: "spring", x: 40, y: 580 }],
  bonusSolution: [{ type: "bucketbelt", x: 840, y: 320 }, { type: "button", x: 1220, y: 600 }, { type: "ramp", x: 440, y: 260, angle: -15 }, { type: "spring", x: 40, y: 580 }]
};
