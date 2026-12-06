import { RotateCcw, Users } from "lucide-react";
import { Button } from "@/core/components/ui/Button";
import { FIRST_GIFT_SCORE } from "../rules";

export interface GameResult {
  score: number;
  isRecord: boolean;
  hasGift: boolean;
}

interface ResultPanelProps {
  result: GameResult;
  best: number;
  giftsWon: number;
  onReplay: () => void;
  onChangeCharacter: () => void;
}

function hint({ result, best, giftsWon }: Pick<ResultPanelProps, "result" | "best" | "giftsWon">) {
  if (result.hasGift) return "Ganhaste um presente e já ficou guardado.";
  if (giftsWon === 0) return `O primeiro presente só aparece a partir dos ${FIRST_GIFT_SCORE} pontos.`;
  return `Faltam ${best - result.score + 1} pontos para bater o recorde.`;
}

export function ResultPanel({ result, best, giftsWon, onReplay, onChangeCharacter }: ResultPanelProps) {
  return (
    <section className="animate-pop space-y-4 rounded-3xl border-2 border-ink bg-white p-5">
      <div>
        <h2 className="font-display text-2xl font-extrabold">
          {result.isRecord ? "Novo recorde" : "Fim de jogo"}
        </h2>
        <p className="text-sm text-ink/70">
          {result.score} pontos · recorde {best}
        </p>
      </div>
      <p className="text-sm">{hint({ result, best, giftsWon })}</p>
      <div className="grid grid-cols-2 gap-3">
        <Button icon={RotateCcw} onClick={onReplay} className="px-3 text-base">
          Outra vez
        </Button>
        <Button variant="soft" icon={Users} onClick={onChangeCharacter} className="px-3 text-base">
          Trocar
        </Button>
      </div>
    </section>
  );
}
