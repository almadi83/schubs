export default {
  id: "level-209",
  name: "Laborbericht",
  room: "labor",
  task: "Puste die Kerze aus.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 880, y: 100 },
    { type: "ramp", x: 840, y: 380, angle: 45 },
    { type: "bell", x: 960, y: 460 },
    { type: "bird", x: 860, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1180, y: 200 },
    { type: "rubber", id: "kugel2", x: 1180, y: 180 },
    { type: "button", x: 1080, y: 580, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 200, y: 520, angle: -180, off: true },
    { type: "ball", id: "kugel3", x: 360, y: 322 },
    { type: "rope", a: { x: 360, y: 180 }, b: { id: "kugel3", dy: -22 } },
    { type: "horn", id: "troete", x: 620, y: 440 },
    { type: "shelf", x: 740, y: 500, w: 100 },
    { type: "candle", id: "kerze", x: 740, y: 500, lit: true },
    { type: "star", id: "stern", x: 280, y: 540 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 2 }, { type: "lift", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "board", count: 2 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 220, y: 240 }, { type: "mirror", x: 80, y: 520, angle: 45 }, { type: "spring", x: 1160, y: 540, angle: 45 }, { type: "ramp", x: 240, y: 400, angle: 45 }, { type: "lift", x: 500, y: 600 }, { type: "mirror", x: 80, y: 240, angle: -45 }, { type: "turbo", x: 400, y: 360, angle: -15, flip: true }],
  bonusSolution: [{ type: "lens", x: 220, y: 240 }, { type: "mirror", x: 80, y: 520, angle: 45 }, { type: "spring", x: 1160, y: 540, angle: 45 }, { type: "ramp", x: 180, y: 400, angle: 60 }, { type: "lift", x: 500, y: 600 }, { type: "mirror", x: 80, y: 240, angle: -45 }, { type: "turbo", x: 400, y: 360, angle: -15, flip: true }]
};
