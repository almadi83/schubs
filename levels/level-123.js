export default {
  id: "level-123",
  name: "Hüpfburg",
  room: "strand",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "metalball", id: "kugel", x: 700, y: 140 },
    { type: "basket", id: "korb", x: 900, y: 600 },
    { type: "star", id: "stern", x: 740, y: 380 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 540, y: 240 }, { type: "ramp", x: 940, y: 300, angle: 15 }, { type: "turbo", x: 680, y: 200, angle: -15, flip: true }, { type: "trampoline", x: 1080, y: 600 }, { type: "ramp", x: 1160, y: 460, angle: -45 }],
  bonusSolution: [{ type: "bumper", x: 480, y: 200 }, { type: "ramp", x: 940, y: 300, angle: 15 }, { type: "turbo", x: 680, y: 200, angle: -15, flip: true }, { type: "trampoline", x: 1080, y: 600 }, { type: "ramp", x: 1160, y: 460, angle: -45 }]
};
