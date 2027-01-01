export default {
  id: "level-85",
  name: "Steinreihe",
  room: "baustelle",
  task: "Bring die Metallkugel aus der Kiste in den Korb.",
  hint: "In der Reihe fehlt ein Stein. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "rubber", id: "kugel", x: 500, y: 120 },
    { type: "conveyor", x: 560, y: 500, flip: true },
    { type: "turbo", x: 440, y: 560, flip: true },
    { type: "domino", x: 240, y: 600 },
    { type: "button", x: 400, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 960, y: 200 },
    { type: "metalball", id: "kugel2", x: 960, y: 180 },
    { type: "shelf", x: 720, y: 460, w: 160 },
    { type: "basket", id: "korb", x: 720, y: 460 },
    { type: "star", id: "stern", x: 840, y: 340 }
  ],
  inventory: [{ type: "domino", count: 2 }, { type: "conveyor", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "domino", x: 320, y: 600 }, { type: "conveyor", x: 1020, y: 260, flip: true }, { type: "domino", x: 280, y: 600 }, { type: "board", x: 920, y: 300 }],
  bonusSolution: [{ type: "domino", x: 320, y: 600 }, { type: "conveyor", x: 1020, y: 260, flip: true }, { type: "domino", x: 280, y: 600 }, { type: "board", x: 940, y: 360 }]
};
