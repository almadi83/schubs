export default {
  id: "level-239",
  name: "Turmzimmer",
  room: "schloss",
  task: "Läute die Glocke.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 780, y: 120 },
    { type: "spring", x: 760, y: 180, angle: 45 },
    { type: "button", x: 40, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 1160, y: 180, angle: 90, off: true },
    { type: "rubber", id: "kugel2", x: 960, y: 340 },
    { type: "rope", a: { x: 960, y: 180 }, b: { id: "kugel2", dy: -20 } },
    { type: "hammer", x: 840, y: 420, flip: true },
    { type: "ramp", x: 960, y: 520, angle: -15 },
    { type: "portal", x: 220, y: 440 },
    { type: "portal", x: 620, y: 220 },
    { type: "bell", id: "glocke", x: 740, y: 380 },
    { type: "star", id: "stern", x: 60, y: 220 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 1 }, { type: "lift", count: 2 }, { type: "portal", count: 2 }, { type: "conveyor", count: 3 }, { type: "trampoline", count: 1 }, { type: "slide", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 9,
  solution: [{ type: "lens", x: 1080, y: 320, angle: 30 }, { type: "mirror", x: 1160, y: 360, angle: -30 }, { type: "portal", x: 480, y: 500 }, { type: "conveyor", x: 1060, y: 80, flip: true }, { type: "conveyor", x: 220, y: 520, flip: true }, { type: "lift", x: 600, y: 460 }, { type: "conveyor", x: 1120, y: 560, flip: true }, { type: "portal", x: 260, y: 180 }, { type: "lift", x: 400, y: 600, flip: true }],
  bonusSolution: [{ type: "lens", x: 1080, y: 320, angle: 30 }, { type: "mirror", x: 1160, y: 360, angle: -30 }, { type: "portal", x: 480, y: 500 }, { type: "conveyor", x: 1060, y: 80, flip: true }, { type: "conveyor", x: 220, y: 520, flip: true }, { type: "lift", x: 600, y: 460 }, { type: "conveyor", x: 1120, y: 560, flip: true }, { type: "portal", x: 220, y: 140 }, { type: "lift", x: 400, y: 600, flip: true }]
};
