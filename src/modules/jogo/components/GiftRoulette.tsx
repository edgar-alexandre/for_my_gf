"use client";

import { useEffect, useRef, useState } from "react";
import { buildRouletteStrip, rarities, type Gift } from "../data";

const ITEM_W = 112;
const GAP = 8;
const STRIP_LENGTH = 42;
const WINNER_INDEX = 36;

interface GiftRouletteProps {
  winner: Gift;
  onDone: () => void;
}

export function GiftRoulette({ winner, onDone }: GiftRouletteProps) {
  const [strip] = useState(() => buildRouletteStrip(winner, STRIP_LENGTH, WINNER_INDEX));
  const viewportRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const width = viewportRef.current?.clientWidth ?? 320;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const center = WINNER_INDEX * (ITEM_W + GAP) + ITEM_W / 2;
    const jitter = (Math.random() - 0.5) * ITEM_W * 0.6;

    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setDuration(reduced ? 600 : 6000);
        setOffset(center - width / 2 + jitter);
      }),
    );
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      ref={viewportRef}
      className="relative overflow-hidden rounded-2xl border-2 border-ink bg-ink py-4"
    >
      <div
        className="flex"
        style={{
          gap: GAP,
          transform: `translateX(${-offset}px)`,
          transition: duration ? `transform ${duration}ms cubic-bezier(0.12, 0.75, 0.08, 1)` : "none",
        }}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && e.propertyName === "transform") onDone();
        }}
      >
        {strip.map((gift, i) => {
          const Icon = gift.icon;
          const rarity = rarities[gift.rarity];
          return (
            <div
              key={i}
              style={{ width: ITEM_W }}
              className={`flex h-28 shrink-0 flex-col items-center justify-center gap-2 rounded-xl border-b-4 px-2 text-center ${rarity.card}`}
            >
              <Icon size={30} aria-hidden className={rarity.text} />
              <span className="text-xs font-semibold leading-tight text-ink">{gift.title}</span>
            </div>
          );
        })}
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-butter" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-0 w-0 -translate-x-1/2 border-x-8 border-t-8 border-x-transparent border-t-butter"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink opacity-60"
      />
    </div>
  );
}
