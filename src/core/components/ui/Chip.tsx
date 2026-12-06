import type { LucideIcon } from "lucide-react";

interface ChipProps {
  label: string;
  icon?: LucideIcon;
  selected?: boolean;
  onClick: () => void;
}

export function Chip({ label, icon: Icon, selected = false, onClick }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3.5 py-2 text-sm font-semibold transition-all duration-150 active:scale-95 ${
        selected ? "bg-ink text-white" : "bg-white text-ink hover:bg-lilac"
      }`}
    >
      {Icon && <Icon size={16} aria-hidden />}
      {label}
    </button>
  );
}
