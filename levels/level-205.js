export default {
  id: "level-205",
  name: "Brennpunkt",
  room: "labor",
  task: "Wecke den Hamster.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "metalball", id: "kugel", x: 240, y: 120 },
    { type: "button", x: 300, y: 600, opens: "lampe2" },
    { type: "shelf", x: 600, y: 380, w: 100 },
    { type: "shelf", x: 600, y: 232, w: 90 },
    { type: "candle", x: 600, y: 380, lit: false },
    { type: "balloon", x: 600, y: 276 },
    { type: "sunlamp", id: "lampe2", x: 100, y: 420, angle: -60, off: true },
    { type: "bird", x: 1000, y: 600, flip: true, pulls: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 340, y: 220 },
    { type: "metalball", id: "kugel3", x: 340, y: 200 },
    { type: "lift", x: 420, y: 600, flip: true },
    { type: "hamster", id: "hamster", x: 1160, y: 600, flip: true },
    { type: "star", id: "stern", x: 1080, y: 440 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 1 }, { type: "lift", count: 2 }, { type: "portal", count: 2 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }, { type: "slide", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 460, y: 320 }, { type: "conveyor", x: 920, y: 500 }, { type: "ramp", x: 220, y: 220, angle: -30 }, { type: "portal", x: 260, y: 540 }, { type: "portal", x: 800, y: 220 }, { type: "lift", x: 720, y: 520 }, { type: "mirror", x: 160, y: 320, angle: -30 }],
  bonusSolution: [{ type: "lens", x: 460, y: 320 }, { type: "conveyor", x: 960, y: 460 }, { type: "ramp", x: 220, y: 220, angle: -30 }, { type: "portal", x: 260, y: 540 }, { type: "portal", x: 800, y: 220 }, { type: "lift", x: 720, y: 520 }, { type: "mirror", x: 160, y: 320, angle: -30 }]
};
