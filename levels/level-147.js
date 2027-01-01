export default {
  id: "level-147",
  name: "Werkssirene",
  room: "fabrik",
  task: "Bring die Tröte zum Tröten.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 280, y: 120 },
    { type: "rubber", id: "kugel2", x: 200, y: 120 },
    { type: "horn", id: "troete", x: 1120, y: 560 },
    { type: "star", id: "stern", x: 460, y: 160 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "slide", count: 1 }, { type: "cannon", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "cannon", x: 280, y: 480, angle: -45 }, { type: "bucketbelt", x: 760, y: 340, flip: true }, { type: "slide", x: 1000, y: 500 }, { type: "button", x: 200, y: 600 }],
  bonusSolution: [{ type: "cannon", x: 220, y: 460, angle: -60 }, { type: "bucketbelt", x: 760, y: 340, flip: true }, { type: "slide", x: 1000, y: 500 }, { type: "button", x: 200, y: 600 }]
};
