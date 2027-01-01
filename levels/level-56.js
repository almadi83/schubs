export default {
  id: "level-56",
  name: "Gleis mit Glocke",
  room: "bahnhof",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Das Förderband bestimmt die Richtung. Ein Brett hilft über die Lücke.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1080, y: 120 },
    { type: "ramp", x: 1100, y: 300, angle: -15 },
    { type: "bell", x: 740, y: 520 },
    { type: "bird", x: 1100, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 560, y: 220 },
    { type: "rubber", id: "kugel2", x: 560, y: 200 },
    { type: "shelf", x: 260, y: 440, w: 160 },
    { type: "basket", id: "korb", x: 260, y: 440 },
    { type: "star", id: "stern", x: 640, y: 540 }
  ],
  inventory: [{ type: "conveyor", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "ramp", x: 560, y: 280, angle: -15 }, { type: "conveyor", x: 960, y: 380, flip: true }, { type: "board", x: 440, y: 340 }],
  bonusSolution: [{ type: "ramp", x: 560, y: 280, angle: -15 }, { type: "conveyor", x: 940, y: 360, flip: true }, { type: "board", x: 440, y: 340 }]
};
