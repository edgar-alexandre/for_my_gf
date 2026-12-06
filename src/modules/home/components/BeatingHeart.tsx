"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

const replies = [
  "Ei, isso fez cócegas.",
  "Mais um? Está bem.",
  "Eu também penso em ti.",
  "Esse foi o meu preferido.",
  "Já perdi a conta de quantas vezes me fazes sorrir.",
  "Continua, eu não me importo nada.",
];

export function BeatingHeart() {
  const [taps, setTaps] = useState(0);

  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={() => setTaps((n) => n + 1)}
        aria-label="Tocar no coração"
        className="shrink-0 rounded-full p-1 transition-transform duration-100 active:scale-75"
      >
        <Heart size={72} fill="currentColor" strokeWidth={1.5} className="animate-heartbeat text-cherry" />
      </button>

      <p
        key={taps}
        aria-live="polite"
        className="animate-pop rounded-2xl border-2 border-ink bg-white px-4 py-3 text-sm font-medium"
      >
        {taps === 0 ? "Toca no coração." : replies[(taps - 1) % replies.length]}
      </p>
    </div>
  );
}
