export default {
  id: "level-203",
  name: "Lichtblick",
  room: "labor",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 880, y: 120 },
    { type: "button", x: 900, y: 600, opens: "lampe2" },
    { type: "shelf", x: 300, y: 420, w: 100 },
    { type: "shelf", x: 300, y: 272, w: 90 },
    { type: "candle", x: 300, y: 420, lit: false },
    { type: "balloon", x: 300, y: 316 },
    { type: "sunlamp", id: "lampe2", x: 300, y: 160, angle: 120, off: true },
    { type: "bird", x: 200, y: 600, pulls: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 1100, y: 320 },
    { type: "metalball", id: "kugel3", x: 1100, y: 300 },
    { type: "turbo", x: 1160, y: 500, angle: -30, flip: true },
    { type: "horn", id: "troete", x: 360, y: 240 },
    { type: "star", id: "stern", x: 500, y: 280 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "lift", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 160, y: 360 }, { type: "mirror", x: 100, y: 480 }, { type: "spring", x: 440, y: 500 }, { type: "conveyor", x: 580, y: 460, flip: true }, { type: "ramp", x: 1040, y: 400, angle: 45 }, { type: "mirror", x: 40, y: 360, angle: -60 }, { type: "lift", x: 760, y: 600, flip: true }],
  bonusSolution: [{ type: "lens", x: 160, y: 360 }, { type: "mirror", x: 100, y: 480 }, { type: "spring", x: 420, y: 520 }, { type: "conveyor", x: 580, y: 460, flip: true }, { type: "ramp", x: 1040, y: 400, angle: 45 }, { type: "mirror", x: 40, y: 360, angle: -60 }, { type: "lift", x: 760, y: 600, flip: true }]
};
