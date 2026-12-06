import type { CharacterId } from "../data";

export const SPRITE_W = 16;
export const SPRITE_H = 24;

export type Pose = "idle" | "run0" | "run1" | "jump";
type Rect = [x: number, y: number, w: number, h: number, color: string];

interface LegSpec {
  top: number;
  footTop: number;
  leg: string;
  foot: string;
}

const LEG_POSES: Record<Pose, { lx: number; ll: number; rx: number; rl: number }> = {
  idle: { lx: 5, ll: 0, rx: 8, rl: 0 },
  run0: { lx: 4, ll: 1, rx: 9, rl: 0 },
  run1: { lx: 6, ll: 0, rx: 8, rl: 1 },
  jump: { lx: 5, ll: 2, rx: 8, rl: 3 },
};

const ARM_POSES: Record<Pose, { l: number; r: number }> = {
  idle: { l: 0, r: 0 },
  run0: { l: -1, r: 1 },
  run1: { l: 1, r: -1 },
  jump: { l: -2, r: -2 },
};

function legs(pose: Pose, spec: LegSpec): Rect[] {
  const p = LEG_POSES[pose];
  const out: Rect[] = [];
  const footHeight = SPRITE_H - spec.footTop;

  for (const [x, lift] of [[p.lx, p.ll], [p.rx, p.rl]] as const) {
    const legHeight = spec.footTop - lift - spec.top;
    if (legHeight > 0) out.push([x, spec.top, 3, legHeight, spec.leg]);
    out.push([x, spec.footTop - lift, 3, footHeight, spec.foot]);
    out.push([x + 3, SPRITE_H - 1 - lift, 1, 1, spec.foot]);
  }
  return out;
}

function edson(pose: Pose): Rect[] {
  const skin = "#8a5a3c";
  const skinShade = "#6f452d";
  const hair = "#17141c";
  const polo = "#2d3c78";
  const poloLight = "#4457a0";
  const strap = "#6a431f";
  const bag = "#8a5a2e";
  const arm = ARM_POSES[pose];

  return [
    // cabelo e rosto
    [5, 0, 6, 1, hair], [4, 1, 8, 2, hair],
    [4, 3, 8, 5, skin], [4, 3, 1, 2, hair], [11, 3, 1, 2, hair],
    // óculos
    [4, 4, 3, 3, "#0f0f14"], [5, 5, 1, 1, "#cfe8f2"],
    [8, 4, 3, 3, "#0f0f14"], [9, 5, 1, 1, "#cfe8f2"], [7, 5, 1, 1, "#0f0f14"],
    // barba
    [5, 6, 1, 1, hair], [10, 6, 1, 1, hair], [5, 7, 6, 1, hair],
    [6, 8, 4, 1, skinShade],
    // polo
    [4, 9, 8, 7, polo], [6, 9, 4, 1, poloLight], [4, 11, 8, 1, poloLight], [4, 13, 8, 1, poloLight],
    // alça e bolsa
    [5, 9, 1, 1, strap], [6, 10, 1, 1, strap], [7, 11, 1, 1, strap], [8, 12, 1, 1, strap],
    [9, 13, 1, 1, strap], [10, 14, 1, 1, strap],
    [10, 14, 3, 3, bag], [10, 14, 3, 1, strap],
    // braços
    [2, 10 + arm.l, 2, 4, polo], [2, 14 + arm.l, 2, 3, skin],
    [12, 10 + arm.r, 2, 4, polo], [12, 14 + arm.r, 2, 3, skin],
    // pernas
    ...legs(pose, { top: 16, footTop: 22, leg: "#2c4a80", foot: "#6a4a30" }),
  ];
}

function joice(pose: Pose): Rect[] {
  const gold = "#d9a93f";
  const goldDark = "#b07f22";
  const skin = "#a8694a";
  const jacket = "#b9b09b";
  const check = "#928870";
  const arm = ARM_POSES[pose];

  const rects: Rect[] = [
    // arco nas costas
    [1, 9, 1, 9, "#8a5a2e"], [2, 8, 1, 1, "#8a5a2e"], [2, 18, 1, 1, "#8a5a2e"],
    // coque
    [5, 0, 6, 3, gold], [6, 1, 1, 1, goldDark], [9, 1, 1, 1, goldDark], [7, 0, 2, 1, "#f2cf72"],
    // cabelo e rosto
    [4, 3, 8, 2, gold], [5, 5, 6, 4, skin],
    [6, 6, 1, 1, "#2a1a14"], [9, 6, 1, 1, "#2a1a14"], [7, 8, 2, 1, "#7a3b32"],
    // tranças
    [3, 4, 2, 11, gold], [11, 4, 2, 11, gold],
    ...[5, 7, 9, 11, 13].flatMap((y): Rect[] => [[3, y, 2, 1, goldDark], [11, y, 2, 1, goldDark]]),
    [6, 9, 4, 1, skin],
  ];

  // casaco xadrez
  rects.push([4, 10, 8, 6, jacket]);
  for (let y = 10; y < 16; y++) {
    for (let x = 4; x < 12; x++) {
      if ((x + y) % 2 === 0) rects.push([x, y, 1, 1, check]);
    }
  }
  rects.push([6, 10, 4, 4, "#f3f0e8"]);
  rects.push([4, 16, 8, 1, "#6a431f"]);

  // braços e livro
  rects.push(
    [2, 10 + arm.l, 2, 4, jacket], [2, 14 + arm.l, 2, 2, skin],
    [12, 10 + arm.r, 2, 4, jacket], [12, 14 + arm.r, 2, 2, skin],
    [13, 12 + arm.r, 3, 3, "#8b4a26"], [13, 11 + arm.r, 3, 1, "#ffd966"], [15, 10 + arm.r, 1, 1, "#fff2b0"],
  );

  rects.push(...legs(pose, { top: 17, footTop: 20, leg: "#33533f", foot: "#7a4a28" }));
  return rects;
}

export function drawCharacter(
  ctx: CanvasRenderingContext2D,
  id: CharacterId,
  x: number,
  y: number,
  pose: Pose,
  scale: number,
) {
  const rects = id === "edson" ? edson(pose) : joice(pose);
  for (const [rx, ry, rw, rh, color] of rects) {
    ctx.fillStyle = color;
    ctx.fillRect(x + rx * scale, y + ry * scale, rw * scale, rh * scale);
  }
}
