export default {
  id: "level-86",
  name: "Rohbau",
  room: "baustelle",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Der Turbostreifen macht schnell. Eine Rampe lenkt die Kugel um.",
  fixed: [
    { type: "metalball", id: "kugel", x: 540, y: 140 },
    { type: "spring", x: 920, y: 580 },
    { type: "button", x: 320, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 320, y: 160 },
    { type: "rubber", id: "kugel2", x: 320, y: 140 },
    { type: "basket", id: "korb", x: 100, y: 600 },
    { type: "star", id: "stern", x: 480, y: 440 }
  ],
  inventory: [{ type: "turbo", count: 1 }, { type: "ramp", count: 3 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "ramp", x: 560, y: 360, angle: 30 }, { type: "turbo", x: 300, y: 460, angle: -15, flip: true }, { type: "ramp", x: 740, y: 500, angle: 15 }, { type: "ramp", x: 1060, y: 380, angle: -45 }],
  bonusSolution: [{ type: "ramp", x: 640, y: 300, angle: 30 }, { type: "turbo", x: 300, y: 460, angle: -15, flip: true }, { type: "ramp", x: 740, y: 500, angle: 15 }, { type: "ramp", x: 1060, y: 380, angle: -45 }]
};
