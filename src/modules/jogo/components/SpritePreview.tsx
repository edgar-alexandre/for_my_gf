"use client";

import { useEffect, useRef } from "react";
import type { CharacterId } from "../data";
import { SPRITE_H, SPRITE_W, drawCharacter, type Pose } from "../engine/sprites";

const SCALE = 5;
const FRAMES: Pose[] = ["run0", "idle", "run1", "idle"];

export function SpritePreview({ character }: { character: CharacterId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    let frame = 0;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, SPRITE_W * SCALE, SPRITE_H * SCALE);
      drawCharacter(ctx, character, 0, 0, FRAMES[frame % FRAMES.length], SCALE);
      frame++;
    }

    draw();
    const id = window.setInterval(draw, 220);
    return () => window.clearInterval(id);
  }, [character]);

  return (
    <canvas
      ref={canvasRef}
      width={SPRITE_W * SCALE}
      height={SPRITE_H * SCALE}
      aria-hidden
      className="[image-rendering:pixelated]"
    />
  );
}
