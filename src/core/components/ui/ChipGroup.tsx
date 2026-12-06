import type { LucideIcon } from "lucide-react";
import { Chip } from "./Chip";

export interface ChipOption {
  value: string;
  label: string;
  icon?: LucideIcon;
}

interface ChipGroupProps {
  legend: string;
  options: ChipOption[];
  value: string[];
  onChange: (value: string[]) => void;
  multiple?: boolean;
}

export function ChipGroup({ legend, options, value, onChange, multiple = false }: ChipGroupProps) {
  function toggle(option: string) {
    const isSelected = value.includes(option);
    if (!multiple) {
      onChange(isSelected ? [] : [option]);
      return;
    }
    onChange(isSelected ? value.filter((v) => v !== option) : [...value, option]);
  }

  return (
    <fieldset>
      <legend className="mb-2 font-display text-base font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Chip
            key={option.value}
            label={option.label}
            icon={option.icon}
            selected={value.includes(option.value)}
            onClick={() => toggle(option.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}
