export default {
  id: "level-163",
  name: "Überstunden",
  room: "fabrik",
  task: "Bring die Tröte zum Tröten.",
  hint: "Lass die Kugel in den Aufzug rollen. Triffst du den Pilz seitlich, geht es zur Seite.",
  fixed: [
    { type: "metalball", id: "kugel", x: 900, y: 120 },
    { type: "domino", x: 480, y: 600, count: 3, flip: true },
    { type: "domino", x: 360, y: 600, flip: true },
    { type: "domino", x: 320, y: 600, count: 2, flip: true },
    { type: "button", x: 200, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 280, y: 180 },
    { type: "ball", id: "kugel2", x: 280, y: 160 },
    { type: "horn", id: "troete", x: 180, y: 520, flip: true },
    { type: "star", id: "stern", x: 140, y: 320 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 3 }, { type: "spring", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "lift", x: 980, y: 420 }, { type: "conveyor", x: 920, y: 420 }, { type: "ramp", x: 1200, y: 340, angle: -45 }, { type: "bumper", x: 60, y: 540 }, { type: "ramp", x: 240, y: 240, angle: -15 }, { type: "ramp", x: 300, y: 460, angle: 30 }],
  bonusSolution: [{ type: "lift", x: 980, y: 420 }, { type: "conveyor", x: 920, y: 420 }, { type: "ramp", x: 1200, y: 340, angle: -45 }, { type: "bumper", x: 60, y: 460 }, { type: "ramp", x: 240, y: 240, angle: -15 }, { type: "ramp", x: 300, y: 460, angle: 30 }]
};
