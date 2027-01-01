export default {
  id: "level-68",
  name: "Vogel auf Gleis 2",
  room: "bahnhof",
  task: "Bring die Tröte zum Tröten.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 180, y: 100 },
    { type: "ramp", x: 340, y: 240, angle: -30 },
    { type: "bell", x: 120, y: 480 },
    { type: "bird", x: 620, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 620, y: 180 },
    { type: "rubber", id: "kugel2", x: 620, y: 160 },
    { type: "ball", id: "kugel3", x: 880, y: 240 },
    { type: "horn", id: "troete", x: 740, y: 540 },
    { type: "star", id: "stern", x: 1100, y: 360 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "conveyor", x: 160, y: 160 }, { type: "bucketbelt", x: 600, y: 300, flip: true }, { type: "button", x: 900, y: 600 }],
  bonusSolution: [{ type: "conveyor", x: 160, y: 160 }, { type: "bucketbelt", x: 540, y: 240, flip: true }, { type: "button", x: 900, y: 600 }]
};
