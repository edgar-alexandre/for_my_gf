"use client";

import { Gamepad2, MousePointerClick, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { ScreenHeader } from "@/core/components/layout/ScreenHeader";
import { pickGift, type CharacterId, type Gift } from "../data";
import { shouldGiveGift } from "../rules";
import { emptyProgress, loadProgress, saveBest, saveCharacter, saveGifts, type Progress } from "../storage";
import { CharacterSelect } from "./CharacterSelect";
import { GameCanvas } from "./GameCanvas";
import { GiftModal } from "./GiftModal";
import { ResultPanel, type GameResult } from "./ResultPanel";

export default function Jogo() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [character, setCharacter] = useState<CharacterId | null>(null);
  const [run, setRun] = useState(0);
  const [result, setResult] = useState<GameResult | null>(null);
  const [gift, setGift] = useState<Gift | null>(null);
  const [giftOpen, setGiftOpen] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  function pick(id: CharacterId) {
    saveCharacter(id);
    setProgress((p) => ({ ...p, character: id }));
    setCharacter(id);
    setResult(null);
    setRun((n) => n + 1);
  }

  function replay() {
    setResult(null);
    setRun((n) => n + 1);
  }

  function handleGameOver(score: number) {
    const isRecord = score > progress.best;
    const earnsGift = shouldGiveGift(score, progress.best, progress.gifts.length);

    if (isRecord) {
      saveBest(score);
      setProgress((p) => ({ ...p, best: score }));
    }

    setResult({ score, isRecord, hasGift: earnsGift });
    if (earnsGift) {
      setGift(pickGift());
      setGiftOpen(true);
    }
  }

  function claimGift(won: Gift) {
    const gifts = [...progress.gifts, won.id];
    saveGifts(gifts);
    setProgress((p) => ({ ...p, gifts }));
  }

  return (
    <>
      <ScreenHeader
        icon={Gamepad2}
        title="Salta comigo"
        subtitle="Salta as caixas (1 ponto) e os contentores (5 pontos). Bate o teu recorde e ganha presentes."
      />

      {!character ? (
        <CharacterSelect progress={progress} onPick={pick} />
      ) : (
        <div className="relative left-1/2 w-[min(calc(100vw-2.5rem),44rem)] -translate-x-1/2 space-y-4">
          <GameCanvas key={run} character={character} best={progress.best} onGameOver={handleGameOver} />

          {result ? (
            <ResultPanel
              result={result}
              best={progress.best}
              giftsWon={progress.gifts.length}
              onReplay={replay}
              onChangeCharacter={() => setCharacter(null)}
            />
          ) : (
            <div className="flex items-center justify-between gap-3 text-sm text-ink/70">
              <span className="flex items-center gap-2">
                <MousePointerClick size={16} aria-hidden />
                Toca no ecrã ou carrega em espaço para saltar.
              </span>
              <button
                type="button"
                onClick={() => setCharacter(null)}
                className="flex shrink-0 items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
              >
                <Users size={16} aria-hidden />
                Trocar
              </button>
            </div>
          )}
        </div>
      )}

      {giftOpen && gift && (
        <GiftModal
          key={run}
          gift={gift}
          score={result?.score ?? 0}
          onClaim={claimGift}
          onClose={() => setGiftOpen(false)}
        />
      )}
    </>
  );
}
