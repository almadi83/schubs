export default {
  id: "level-17",
  name: "Bahn frei",
  room: "werkstatt",
  task: "Schick den Schlitten durchs Tor.",
  hint: "Schneide das Seil durch. Der Schlitten braucht auch eine Brücke.",
  fixed: [
    { type: "shelf", x: 480, y: 330, w: 620, h: 16, angle: 15 },
    { type: "sled", id: "schlitten", x: 330, y: 290, angle: 15 },
    { type: "rope", id: "seil", a: { x: 60, y: 180 }, b: { id: "schlitten", dx: -50, dy: -30 } },
    { type: "rubber", id: "ball", x: 180, y: 90 },
    { type: "shelf", x: 1110, y: 480, w: 320, h: 120 },
    { type: "gate", id: "tor", x: 1140, y: 480 },
    { type: "star", id: "stern", x: 240, y: 200 }
  ],
  inventory: [{ type: "scissors", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "schlitten", target: "tor", hold: 2 },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "scissors", x: 160, y: 180, angle: 90 }, { type: "board", x: 800, y: 460 } ],
  bonusSolution: [ { type: "scissors", x: 160, y: 180, angle: 60 }, { type: "board", x: 800, y: 460 } ]
};
