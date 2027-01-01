export default {
  id: "level-97",
  name: "Langer Anlauf",
  room: "baustelle",
  task: "Bring die Tröte zum Tröten.",
  hint: "In der Reihe fehlt ein Stein. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1140, y: 140 },
    { type: "conveyor", x: 1080, y: 440, flip: true },
    { type: "domino", x: 460, y: 600, count: 2, flip: true },
    { type: "button", x: 340, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 320, y: 240 },
    { type: "metalball", id: "kugel2", x: 320, y: 220 },
    { type: "slide", x: 360, y: 460 },
    { type: "horn", id: "troete", x: 80, y: 280, flip: true },
    { type: "star", id: "stern", x: 80, y: 160 }
  ],
  inventory: [{ type: "domino", count: 2 }, { type: "turbo", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "domino", x: 500, y: 600 }, { type: "domino", x: 540, y: 600 }, { type: "turbo", x: 300, y: 340, angle: 15, flip: true }],
  bonusSolution: [{ type: "domino", x: 500, y: 600 }, { type: "domino", x: 540, y: 600 }, { type: "turbo", x: 240, y: 280, angle: 30, flip: true }]
};
