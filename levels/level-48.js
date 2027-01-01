export default {
  id: "level-48",
  name: "Kettenkarussell",
  room: "rummel",
  task: "Schick den Schlitten durchs Tor.",
  hint: "Das Drehkreuz läutet die Glocke. Davon wacht der Vogel auf.",
  fixed: [
    { type: "ball", id: "kugel", x: 80, y: 110 },
    { type: "pinwheel", id: "kreuz", x: 440, y: 440 },
    { type: "shelf", x: 540, y: 290, w: 120, h: 16 },
    { type: "bell", id: "glocke", x: 526, y: 380 },
    { type: "shelf", x: 680, y: 200, w: 120, h: 16 },
    { type: "bird", id: "vogel", x: 680, y: 200, pulls: "schlitten" },
    { type: "shelf", x: 840, y: 320, w: 260, h: 16, angle: 15 },
    { type: "sled", id: "schlitten", x: 780, y: 303, angle: 15, held: true },
    { type: "shelf", x: 1190, y: 440, w: 180, h: 160 },
    { type: "gate", id: "tor", x: 1200, y: 440 },
    { type: "star", id: "stern", x: 340, y: 460 }
  ],
  inventory: [{ type: "ramp", count: 2 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "schlitten", target: "tor", hold: 2 },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 100, y: 180, angle: 30 }, { type: "ramp", x: 260, y: 300, angle: 15 }, { type: "board", x: 1020, y: 400 } ],
  bonusSolution: [ { type: "ramp", x: 100, y: 240, angle: 30 }, { type: "ramp", x: 200, y: 340, angle: 15 }, { type: "board", x: 940, y: 380 } ]
};
