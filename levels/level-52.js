export default {
  id: "level-52",
  name: "Knopf drücken, bitte",
  room: "bahnhof",
  task: "Bring die Tröte zum Tröten.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 100, y: 140 },
    { type: "metalball", id: "kugel2", x: 400, y: 100 },
    { type: "turbo", x: 80, y: 360, angle: -30 },
    { type: "horn", id: "troete", x: 940, y: 440 },
    { type: "star", id: "stern", x: 1140, y: 520 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "bucketbelt", x: 180, y: 180 }, { type: "button", x: 420, y: 480 }, { type: "board", x: 660, y: 400 }],
  bonusSolution: [{ type: "bucketbelt", x: 180, y: 180 }, { type: "button", x: 420, y: 480 }, { type: "board", x: 680, y: 360 }]
};
