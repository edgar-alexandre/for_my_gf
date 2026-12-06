import { Heart } from "lucide-react";

const colors = ["text-cherry/25", "text-lilac", "text-cherry/15"];

const hearts = Array.from({ length: 12 }, (_, i) => ({
  left: (i * 83 + 7) % 100,
  size: 14 + ((i * 7) % 22),
  duration: 16 + ((i * 5) % 12),
  delay: -((i * 3.7) % 16),
  drift: (i % 2 === 0 ? 1 : -1) * (12 + ((i * 11) % 30)),
  color: colors[i % colors.length],
}));

export function FloatingHearts() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((h, i) => (
        <Heart
          key={i}
          size={h.size}
          fill="currentColor"
          strokeWidth={0}
          className={`float-heart ${h.color}`}
          style={
            {
              left: `${h.left}%`,
              "--duration": `${h.duration}s`,
              "--delay": `${h.delay}s`,
              "--drift": `${h.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
