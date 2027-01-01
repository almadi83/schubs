export default {
  id: "level-227",
  name: "Kettenversuch",
  room: "labor",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 120 },
    { type: "button", x: 240, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 460, y: 320, angle: 90, off: true },
    { type: "ball", id: "kugel2", x: 940, y: 262 },
    { type: "rope", a: { x: 940, y: 100 }, b: { id: "kugel2", dy: -22 } },
    { type: "funnel", x: 980, y: 360 },
    { type: "button", x: 680, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 1140, y: 220, angle: -150, off: true },
    { type: "metalball", id: "kugel3", x: 720, y: 320 },
    { type: "rope", a: { x: 720, y: 160 }, b: { id: "kugel3", dy: -20 } },
    { type: "basket", id: "korb", x: 520, y: 600 },
    { type: "star", id: "stern", x: 300, y: 380 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "slide", count: 2 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }, { type: "spring", count: 1 }, { type: "bumper", count: 1 }],
  goal: { type: "inside", object: "kugel3", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 820, y: 240, angle: -30 }, { type: "conveyor", x: 180, y: 460, flip: true }, { type: "slide", x: 960, y: 520, flip: true }, { type: "ramp", x: 420, y: 200, angle: -30 }, { type: "slide", x: 700, y: 400, flip: true }, { type: "mirror", x: 920, y: 100 }, { type: "lens", x: 840, y: 160, angle: -30 }, { type: "mirror", x: 460, y: 440, angle: 30 }],
  bonusSolution: [{ type: "lens", x: 820, y: 240, angle: -30 }, { type: "conveyor", x: 180, y: 460, flip: true }, { type: "slide", x: 960, y: 520, flip: true }, { type: "ramp", x: 480, y: 160, angle: -30 }, { type: "slide", x: 700, y: 400, flip: true }, { type: "mirror", x: 920, y: 100 }, { type: "lens", x: 840, y: 160, angle: -30 }, { type: "mirror", x: 460, y: 440, angle: 30 }]
};
