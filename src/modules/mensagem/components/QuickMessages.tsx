import { Chip } from "@/core/components/ui/Chip";
import { quickMessages } from "../data";

interface QuickMessagesProps {
  onPick: (text: string) => void;
}

export function QuickMessages({ onPick }: QuickMessagesProps) {
  return (
    <div className="space-y-2">
      <p className="font-display text-base font-bold">Sem ideias? Escolhe uma</p>
      <div className="flex flex-wrap gap-2">
        {quickMessages.map((text) => (
          <Chip key={text} label={text} onClick={() => onPick(text)} />
        ))}
      </div>
    </div>
  );
}
