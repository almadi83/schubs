export default {
  id: "level-215",
  name: "Strahlender Sieger",
  room: "labor",
  task: "Wecke den Hamster.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "metalball", id: "kugel", x: 120, y: 140 },
    { type: "button", x: 1040, y: 600, opens: "lampe2" },
    { type: "shelf", x: 1080, y: 340, w: 100 },
    { type: "shelf", x: 1080, y: 192, w: 90 },
    { type: "candle", x: 1080, y: 340, lit: false },
    { type: "balloon", x: 1080, y: 236 },
    { type: "sunlamp", id: "lampe2", x: 580, y: 160, angle: -30, off: true },
    { type: "bird", x: 1160, y: 600, pulls: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 1160, y: 220 },
    { type: "rubber", id: "kugel3", x: 1160, y: 200 },
    { type: "portal", x: 1240, y: 560 },
    { type: "shelf", x: 360, y: 580, w: 140 },
    { type: "hamster", id: "hamster", x: 360, y: 580 },
    { type: "star", id: "stern", x: 180, y: 400 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 1 }, { type: "lift", count: 1 }, { type: "portal", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 3 }, { type: "board", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 960, y: 220, angle: 30 }, { type: "portal", x: 720, y: 300 }, { type: "turbo", x: 100, y: 180 }, { type: "mirror", x: 720, y: 80 }, { type: "lift", x: 740, y: 580 }, { type: "turbo", x: 1120, y: 400 }, { type: "spring", x: 1020, y: 520, angle: -30 }],
  bonusSolution: [{ type: "lens", x: 960, y: 220, angle: 30 }, { type: "portal", x: 720, y: 300 }, { type: "turbo", x: 100, y: 180 }, { type: "mirror", x: 720, y: 80 }, { type: "lift", x: 740, y: 580 }, { type: "turbo", x: 1140, y: 440, angle: -15 }, { type: "spring", x: 1020, y: 520, angle: -30 }]
};
