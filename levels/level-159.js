export default {
  id: "level-159",
  name: "Kurzschluss",
  room: "fabrik",
  task: "Bring die Metallkugel aus der Kiste in den Korb.",
  hint: "Der Turbostreifen macht schnell. Such zuerst die Stelle für die Rampe.",
  fixed: [
    { type: "metalball", id: "kugel", x: 220, y: 140 },
    { type: "button", x: 960, y: 460, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 700, y: 240 },
    { type: "metalball", id: "kugel2", x: 700, y: 220 },
    { type: "basket", id: "korb", x: 480, y: 600 },
    { type: "star", id: "stern", x: 520, y: 320 }
  ],
  inventory: [{ type: "turbo", count: 2 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "turbo", x: 720, y: 500, flip: true }, { type: "ramp", x: 800, y: 460, angle: -15 }, { type: "turbo", x: 420, y: 260, angle: 15 }, { type: "ramp", x: 260, y: 180, angle: 15 }],
  bonusSolution: [{ type: "turbo", x: 720, y: 500, flip: true }, { type: "ramp", x: 800, y: 460, angle: -15 }, { type: "turbo", x: 440, y: 320, angle: 15 }, { type: "ramp", x: 260, y: 180, angle: 15 }]
};
