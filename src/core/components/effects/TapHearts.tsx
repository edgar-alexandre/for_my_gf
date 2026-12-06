"use client";

import { Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Burst {
  id: number;
  x: number;
  y: number;
  dx: number;
  rot: number;
  size: number;
  delay: number;
}

export function TapHearts() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-no-hearts]")) return;

      const created = Array.from({ length: 3 }, () => ({
        id: nextId.current++,
        x: event.clientX,
        y: event.clientY,
        dx: (Math.random() - 0.5) * 90,
        rot: (Math.random() - 0.5) * 50,
        size: 14 + Math.random() * 14,
        delay: Math.random() * 120,
      }));

      setBursts((current) => [...current, ...created]);
      window.setTimeout(() => {
        setBursts((current) => current.filter((b) => !created.some((c) => c.id === b.id)));
      }, 1500);
    }

    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {bursts.map((b) => (
        <Heart
          key={b.id}
          size={b.size}
          fill="currentColor"
          strokeWidth={0}
          className="tap-heart absolute text-cherry"
          style={
            {
              left: b.x,
              top: b.y,
              animationDelay: `${b.delay}ms`,
              "--dx": `${b.dx}px`,
              "--rot": `${b.rot}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
