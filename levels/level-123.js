export default {
  id: "level-123",
  name: "Hüpfburg",
  room: "strand",
  task: "Bring den Gummiball in den Korb.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "rubber", id: "kugel", x: 940, y: 140 },
    { type: "basket", id: "korb", x: 1020, y: 600 },
    { type: "star", id: "stern", x: 600, y: 380 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 900, y: 520 }, { type: "turbo", x: 1140, y: 420, angle: -30 }, { type: "spring", x: 340, y: 500, angle: 45 }, { type: "trampoline", x: 440, y: 600 }],
  bonusSolution: [{ type: "bumper", x: 900, y: 520 }, { type: "turbo", x: 1140, y: 420, angle: -30 }, { type: "spring", x: 340, y: 480, angle: 60 }, { type: "trampoline", x: 440, y: 600 }]
};
