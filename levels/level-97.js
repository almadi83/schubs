export default {
  id: "level-97",
  name: "Langer Anlauf",
  room: "baustelle",
  task: "Bring die Tröte zum Tröten.",
  hint: "Setz die Rutsche unter die fallende Kugel. In der Reihe fehlt ein Stein.",
  fixed: [
    { type: "ball", id: "kugel", x: 260, y: 140 },
    { type: "board", x: 520, y: 400 },
    { type: "domino", x: 760, y: 600 },
    { type: "domino", x: 800, y: 600 },
    { type: "button", x: 920, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 860, y: 200 },
    { type: "ball", id: "kugel2", x: 860, y: 180 },
    { type: "horn", id: "troete", x: 1080, y: 420, flip: true },
    { type: "star", id: "stern", x: 960, y: 540 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "domino", count: 1 }, { type: "spring", count: 2 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "domino", x: 840, y: 600 }, { type: "slide", x: 900, y: 300 }, { type: "spring", x: 280, y: 200, angle: -15 }, { type: "spring", x: 140, y: 140, angle: 15 }],
  bonusSolution: [{ type: "domino", x: 840, y: 600 }, { type: "slide", x: 860, y: 240 }, { type: "spring", x: 280, y: 200, angle: -15 }, { type: "spring", x: 140, y: 140, angle: 15 }]
};
