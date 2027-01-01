export default {
  id: "level-225",
  name: "Spiegelkabinett",
  room: "labor",
  task: "Wecke den Hamster.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 540, y: 100 },
    { type: "button", x: 1200, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 80, y: 520, angle: -60, off: true },
    { type: "metalball", id: "kugel2", x: 760, y: 320 },
    { type: "rope", a: { x: 760, y: 180 }, b: { id: "kugel2", dy: -20 } },
    { type: "hamster", id: "hamster", x: 300, y: 600 },
    { type: "star", id: "stern", x: 440, y: 440 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 1 }, { type: "portal", count: 2 }, { type: "turbo", count: 2 }, { type: "ramp", count: 2 }, { type: "trampoline", count: 1 }, { type: "bumper", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 620, y: 240 }, { type: "mirror", x: 240, y: 240, angle: -30 }, { type: "turbo", x: 540, y: 480, angle: 15 }, { type: "portal", x: 980, y: 200 }, { type: "ramp", x: 980, y: 320, angle: 30 }, { type: "ramp", x: 720, y: 400, angle: 30 }, { type: "portal", x: 860, y: 460 }, { type: "turbo", x: 1080, y: 420, angle: -30 }],
  bonusSolution: [{ type: "lens", x: 560, y: 240 }, { type: "mirror", x: 240, y: 240, angle: -30 }, { type: "turbo", x: 540, y: 480, angle: 15 }, { type: "portal", x: 980, y: 200 }, { type: "ramp", x: 980, y: 320, angle: 30 }, { type: "ramp", x: 720, y: 400, angle: 30 }, { type: "portal", x: 860, y: 460 }, { type: "turbo", x: 1080, y: 420, angle: -30 }]
};
