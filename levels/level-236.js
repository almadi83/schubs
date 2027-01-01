export default {
  id: "level-236",
  name: "Thronsaal",
  room: "schloss",
  task: "Bring die Tröte zum Tröten.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "metalball", id: "kugel", x: 640, y: 120 },
    { type: "spring", x: 620, y: 160, angle: 45 },
    { type: "conveyor", x: 980, y: 80 },
    { type: "spring", x: 1160, y: 180, angle: 15 },
    { type: "button", x: 1180, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 860, y: 180, angle: 120, off: true },
    { type: "rubber", id: "kugel2", x: 1080, y: 340 },
    { type: "rope", a: { x: 1080, y: 200 }, b: { id: "kugel2", dy: -20 } },
    { type: "button", x: 1080, y: 520, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 300, y: 500, angle: -90, off: true },
    { type: "rubber", id: "kugel3", x: 740, y: 320 },
    { type: "rope", a: { x: 740, y: 160 }, b: { id: "kugel3", dy: -20 } },
    { type: "horn", id: "troete", x: 1160, y: 340, flip: true },
    { type: "star", id: "stern", x: 900, y: 440 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 3 }, { type: "lift", count: 1 }, { type: "cannon", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }, { type: "conveyor", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 9,
  solution: [{ type: "lens", x: 940, y: 260 }, { type: "cannon", x: 940, y: 540, angle: -45 }, { type: "mirror", x: 800, y: 260, angle: 60 }, { type: "lift", x: 500, y: 600, flip: true }, { type: "turbo", x: 380, y: 560, angle: -15 }, { type: "mirror", x: 300, y: 260, angle: -30 }, { type: "ramp", x: 740, y: 400, angle: -30 }, { type: "lens", x: 620, y: 300, angle: -30 }, { type: "mirror", x: 500, y: 360 }],
  bonusSolution: [{ type: "lens", x: 940, y: 260 }, { type: "cannon", x: 900, y: 540, angle: -30 }, { type: "mirror", x: 800, y: 260, angle: 60 }, { type: "lift", x: 500, y: 600, flip: true }, { type: "turbo", x: 380, y: 560, angle: -15 }, { type: "mirror", x: 300, y: 260, angle: -30 }, { type: "ramp", x: 740, y: 400, angle: -30 }, { type: "lens", x: 620, y: 300, angle: -30 }, { type: "mirror", x: 500, y: 360 }]
};
