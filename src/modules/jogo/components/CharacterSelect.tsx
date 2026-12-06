import { Gift, Trophy } from "lucide-react";
import { characters, type CharacterId } from "../data";
import type { Progress } from "../storage";
import { SpritePreview } from "./SpritePreview";

interface CharacterSelectProps {
  progress: Progress;
  onPick: (id: CharacterId) => void;
}

export function CharacterSelect({ progress, onPick }: CharacterSelectProps) {
  return (
    <div className="space-y-5">
      <div className="flex gap-4 text-sm font-semibold">
        <span className="flex items-center gap-1.5">
          <Trophy size={18} aria-hidden /> Recorde: {progress.best}
        </span>
        <span className="flex items-center gap-1.5">
          <Gift size={18} aria-hidden /> Presentes: {progress.gifts.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {characters.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onPick(c.id)}
            className={`flex flex-col items-center gap-3 rounded-3xl border-2 border-ink p-4 text-center shadow-[4px_4px_0_0_var(--color-ink)] transition-transform duration-100 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none ${
              progress.character === c.id ? "bg-butter" : "bg-white"
            }`}
          >
            <SpritePreview character={c.id} />
            <span className="font-display text-2xl font-extrabold">{c.name}</span>
            <span className="text-xs text-ink/70">{c.tagline}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
