export default {
  id: "level-237",
  name: "Geheimgang",
  room: "schloss",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "metalball", id: "kugel", x: 960, y: 140 },
    { type: "button", x: 40, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 320, y: 520, angle: -30, off: true },
    { type: "metalball", id: "kugel2", x: 160, y: 220 },
    { type: "rope", a: { x: 160, y: 100 }, b: { id: "kugel2", dy: -20 } },
    { type: "button", x: 40, y: 420, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 540, y: 200 },
    { type: "ball", id: "kugel3", x: 540, y: 180 },
    { type: "basket", id: "korb", x: 640, y: 600 },
    { type: "star", id: "stern", x: 60, y: 320 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 2 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "slide", count: 2 }],
  goal: { type: "inside", object: "kugel3", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 9,
  solution: [{ type: "lens", x: 300, y: 160 }, { type: "bumper", x: 240, y: 560 }, { type: "mirror", x: 580, y: 380, angle: -75 }, { type: "portal", x: 540, y: 260 }, { type: "mirror", x: 440, y: 160, angle: 30 }, { type: "spring", x: 980, y: 480, angle: -30 }, { type: "cannon", x: 100, y: 500, angle: -135 }, { type: "spring", x: 560, y: 500, angle: -15 }, { type: "portal", x: 960, y: 240 }],
  bonusSolution: [{ type: "lens", x: 300, y: 160 }, { type: "bumper", x: 240, y: 560 }, { type: "mirror", x: 580, y: 380, angle: -75 }, { type: "portal", x: 540, y: 260 }, { type: "mirror", x: 440, y: 160, angle: 30 }, { type: "spring", x: 980, y: 480, angle: -30 }, { type: "cannon", x: 140, y: 460, angle: -120 }, { type: "spring", x: 560, y: 500, angle: -15 }, { type: "portal", x: 960, y: 240 }]
};
