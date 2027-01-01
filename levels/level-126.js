export default {
  id: "level-126",
  name: "Igel am Strand",
  room: "strand",
  task: "Bring die Tröte zum Tröten.",
  hint: "Die Rutsche macht aus Fallen Rollen. Der Igel rollt in die Richtung, in die er schaut.",
  fixed: [
    { type: "metalball", id: "kugel", x: 340, y: 120 },
    { type: "bell", x: 80, y: 540 },
    { type: "bird", x: 500, y: 600, pulls: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 800, y: 300 },
    { type: "metalball", id: "kugel3", x: 800, y: 280 },
    { type: "horn", id: "troete", x: 1040, y: 540 },
    { type: "star", id: "stern", x: 280, y: 440 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "hedgehog", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "hedgehog", x: 240, y: 600, flip: true }, { type: "spring", x: 640, y: 560, angle: -45 }, { type: "slide", x: 380, y: 340 }, { type: "turbo", x: 760, y: 440, angle: 15 }],
  bonusSolution: [{ type: "hedgehog", x: 240, y: 600, flip: true }, { type: "spring", x: 640, y: 560, angle: -45 }, { type: "slide", x: 360, y: 320 }, { type: "turbo", x: 760, y: 440, angle: 15 }]
};
