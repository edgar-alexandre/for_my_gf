"use client";

import { Gift as GiftIcon, Heart, Send, Trophy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/core/components/ui/Button";
import { FormError } from "@/core/components/ui/FormError";
import { useWhatsAppSender } from "@/core/hooks/useWhatsAppSender";
import { rarities, type Gift } from "../data";
import { GiftRoulette } from "./GiftRoulette";

type Stage = "closed" | "spinning" | "won";

interface GiftModalProps {
  gift: Gift;
  score: number;
  onClaim: (gift: Gift) => void;
  onClose: () => void;
}

function createBurst() {
  return Array.from({ length: 16 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 90 + Math.random() * 120;
    return {
      bx: Math.cos(angle) * distance,
      by: Math.sin(angle) * distance,
      size: 14 + Math.random() * 14,
      delay: Math.random() * 200,
    };
  });
}

export function GiftModal({ gift, score, onClaim, onClose }: GiftModalProps) {
  const [stage, setStage] = useState<Stage>("closed");
  const [burst] = useState(createBurst);
  const { send, loading, error } = useWhatsAppSender();

  const rarity = rarities[gift.rarity];
  const Icon = gift.icon;

  function handleDone() {
    setStage("won");
    onClaim(gift);
  }

  function handleRequest() {
    send(`*Ganhei um presente no jogo*\n\n${gift.title}: ${gift.description}\n\nFiz ${score} pontos. Quero o meu presente!`);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Presente"
      data-no-hearts
      className="fixed inset-0 z-[60] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md space-y-5 overflow-hidden rounded-3xl border-2 border-ink bg-blush p-6 text-center">
        {stage === "closed" && (
          <>
            <p className="flex items-center justify-center gap-2 font-display text-lg font-bold">
              <Trophy size={20} aria-hidden /> Novo recorde: {score}
            </p>
            <button
              type="button"
              onClick={() => setStage("spinning")}
              aria-label="Abrir o presente"
              className="mx-auto grid size-36 place-items-center rounded-full border-2 border-ink bg-butter shadow-[4px_4px_0_0_var(--color-ink)] transition-transform duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              <GiftIcon size={72} aria-hidden className="animate-wiggle text-cherry" />
            </button>
            <p className="text-sm text-ink/70">Tens um presente à tua espera. Toca nele para abrir.</p>
          </>
        )}

        {stage === "spinning" && (
          <>
            <p className="font-display text-lg font-bold">A abrir...</p>
            <GiftRoulette winner={gift} onDone={handleDone} />
          </>
        )}

        {stage === "won" && (
          <>
            {burst.map((b, i) => (
              <Heart
                key={i}
                size={b.size}
                fill="currentColor"
                strokeWidth={0}
                aria-hidden
                className="burst-heart pointer-events-none absolute left-1/2 top-1/3 text-cherry"
                style={
                  {
                    "--bx": `${b.bx}px`,
                    "--by": `${b.by}px`,
                    animationDelay: `${b.delay}ms`,
                  } as React.CSSProperties
                }
              />
            ))}

            <p className={`font-display text-sm font-bold ${rarity.text}`}>{rarity.label}</p>
            <div
              className={`animate-pop mx-auto grid size-28 place-items-center rounded-3xl border-2 ${rarity.card}`}
            >
              <Icon size={56} aria-hidden className={rarity.text} />
            </div>
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-extrabold">{gift.title}</h2>
              <p className="text-sm text-ink/70">{gift.description}</p>
            </div>

            <FormError message={error} />
            <div className="grid gap-3">
              <Button icon={Send} onClick={handleRequest} loading={loading}>
                Pedir o meu presente
              </Button>
              <Button variant="soft" onClick={onClose}>
                Guardar para depois
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
