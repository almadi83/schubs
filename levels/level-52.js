export default {
  id: "level-52",
  name: "Knopf drücken, bitte",
  room: "bahnhof",
  task: "Bring die Tröte zum Tröten.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "rubber", id: "kugel", x: 300, y: 100 },
    { type: "metalball", id: "kugel2", x: 720, y: 220 },
    { type: "spring", x: 540, y: 420, angle: -45 },
    { type: "horn", id: "troete", x: 580, y: 560 },
    { type: "star", id: "stern", x: 1040, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "bucketbelt", x: 280, y: 200, flip: true }, { type: "button", x: 740, y: 600 }],
  bonusSolution: [{ type: "bucketbelt", x: 340, y: 140, flip: true }, { type: "button", x: 740, y: 600 }]
};
