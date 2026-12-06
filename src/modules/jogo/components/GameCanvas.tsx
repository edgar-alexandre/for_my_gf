"use client";

import { MousePointerClick, Trophy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CharacterId } from "../data";
import { Game, H, W } from "../engine/game";

interface GameCanvasProps {
  character: CharacterId;
  best: number;
  onGameOver: (score: number) => void;
}

export function GameCanvas({ character, best, onGameOver }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<Game | null>(null);
  const onGameOverRef = useRef(onGameOver);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    onGameOverRef.current = onGameOver;
  });

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const game = new Game(ctx, character, {
      onStart: () => setStarted(true),
      onScore: setScore,
      onGameOver: (finalScore) => onGameOverRef.current(finalScore),
    });
    gameRef.current = game;
    game.start();

    function onKeyDown(event: KeyboardEvent) {
      if (game.state === "dead") return;
      if (event.code === "Space" || event.code === "ArrowUp" || event.code === "KeyW") {
        event.preventDefault();
        if (!event.repeat) game.jump();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      game.destroy();
    };
  }, [character]);

  return (
    <div
      data-no-hearts
      onPointerDown={() => gameRef.current?.jump()}
      className="relative touch-none select-none overflow-hidden rounded-3xl border-2 border-ink shadow-[4px_4px_0_0_var(--color-ink)]"
    >
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="block h-auto w-full [image-rendering:pixelated]"
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3 font-display font-extrabold text-white [text-shadow:0_2px_0_rgba(43,18,54,0.8)]">
        <span className="text-3xl leading-none">{score}</span>
        <span className="flex items-center gap-1.5 text-lg leading-none">
          <Trophy size={18} aria-hidden />
          {Math.max(best, score)}
        </span>
      </div>

      {!started && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[22%] flex justify-center">
          <span className="flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-semibold">
            <MousePointerClick size={16} aria-hidden />
            Toca ou carrega em espaço para começar
          </span>
        </div>
      )}
    </div>
  );
}
