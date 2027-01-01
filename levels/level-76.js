export default {
  id: "level-76",
  name: "Abfahrtssignal",
  room: "bahnhof",
  task: "Bring die Tröte zum Tröten.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 840, y: 100 },
    { type: "ball", id: "kugel2", x: 400, y: 200 },
    { type: "turbo", x: 700, y: 380, angle: -15, flip: true },
    { type: "horn", id: "troete", x: 60, y: 540, flip: true },
    { type: "star", id: "stern", x: 480, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "bucketbelt", x: 820, y: 120 }, { type: "button", x: 420, y: 400 }, { type: "ramp", x: 620, y: 240, angle: 45 }],
  bonusSolution: [{ type: "bucketbelt", x: 820, y: 120 }, { type: "button", x: 360, y: 460 }, { type: "ramp", x: 620, y: 240, angle: 45 }]
};
