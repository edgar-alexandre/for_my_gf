import {
  Angry,
  BatteryLow,
  CircleHelp,
  Eye,
  Frown,
  Heart,
  HeartHandshake,
  Hourglass,
  Meh,
  ShieldAlert,
  Smile,
  Wind,
  Zap,
} from "lucide-react";
import type { ChipOption } from "@/core/components/ui/ChipGroup";

export const moods: ChipOption[] = [
  { value: "Feliz", label: "Feliz", icon: Smile },
  { value: "Apaixonada", label: "Apaixonada", icon: Heart },
  { value: "Triste", label: "Triste", icon: Frown },
  { value: "Raiva", label: "Raiva", icon: Angry },
  { value: "Insegurança", label: "Insegurança", icon: ShieldAlert },
  { value: "Ciúme", label: "Ciúme", icon: Eye },
  { value: "Saudade", label: "Saudade", icon: Hourglass },
  { value: "Carência", label: "Carência", icon: HeartHandshake },
  { value: "Ansiedade", label: "Ansiedade", icon: Wind },
  { value: "Stress", label: "Stress", icon: Zap },
  { value: "Cansaço", label: "Cansaço", icon: BatteryLow },
  { value: "Tédio", label: "Tédio", icon: Meh },
  { value: "Não sei explicar", label: "Não sei explicar", icon: CircleHelp },
];

export const intensities: ChipOption[] = [
  { value: "1", label: "1 · Levezinho" },
  { value: "2", label: "2 · Dá para aguentar" },
  { value: "3", label: "3 · Médio" },
  { value: "4", label: "4 · Forte" },
  { value: "5", label: "5 · Intenso" },
];
