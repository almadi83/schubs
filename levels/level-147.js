export default {
  id: "level-147",
  name: "Werkssirene",
  room: "fabrik",
  task: "Bring die Tröte zum Tröten.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 380, y: 120 },
    { type: "metalball", id: "kugel2", x: 140, y: 160 },
    { type: "horn", id: "troete", x: 1180, y: 540 },
    { type: "star", id: "stern", x: 140, y: 440 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "cannon", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 380, y: 360, angle: -75 }, { type: "ramp", x: 880, y: 460, angle: 15 }, { type: "button", x: 120, y: 400 }, { type: "ramp", x: 1040, y: 540, angle: 15 }, { type: "bucketbelt", x: 680, y: 120, flip: true }],
  bonusSolution: [{ type: "cannon", x: 380, y: 360, angle: -75 }, { type: "ramp", x: 880, y: 460, angle: 15 }, { type: "button", x: 140, y: 480 }, { type: "ramp", x: 1040, y: 540, angle: 15 }, { type: "bucketbelt", x: 680, y: 120, flip: true }]
};
