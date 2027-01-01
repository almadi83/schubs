export default {
  id: "level-76",
  name: "Abfahrtssignal",
  room: "bahnhof",
  task: "Bring die Tröte zum Tröten.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 640, y: 140 },
    { type: "metalball", id: "kugel2", x: 1160, y: 220 },
    { type: "ramp", x: 280, y: 560, angle: 15 },
    { type: "horn", id: "troete", x: 160, y: 500, flip: true },
    { type: "star", id: "stern", x: 1080, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bucketbelt", x: 600, y: 180, flip: true }, { type: "turbo", x: 840, y: 440, flip: true }, { type: "conveyor", x: 500, y: 520 }, { type: "button", x: 1160, y: 400 }],
  bonusSolution: [{ type: "bucketbelt", x: 600, y: 180, flip: true }, { type: "turbo", x: 840, y: 440, flip: true }, { type: "conveyor", x: 500, y: 520 }, { type: "button", x: 1200, y: 460 }]
};
