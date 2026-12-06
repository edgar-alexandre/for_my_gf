import {
  Brain,
  Clapperboard,
  Gamepad2,
  House,
  MapPin,
  Music,
  PhoneCall,
  Sparkles,
  Tv,
  Utensils,
} from "lucide-react";
import type { ChipOption } from "@/core/components/ui/ChipGroup";

export const eventTypes: ChipOption[] = [
  { value: "Saída", label: "Saída", icon: MapPin },
  { value: "Jantar", label: "Jantar", icon: Utensils },
  { value: "Filme", label: "Ver um filme", icon: Clapperboard },
  { value: "Série", label: "Ver uma série", icon: Tv },
  { value: "Visita", label: "Visita", icon: House },
  { value: "Jogar", label: "Jogar juntos", icon: Gamepad2 },
  { value: "Chamada de 1h", label: "Chamada de 1h", icon: PhoneCall },
  { value: "Trend", label: "Fazer uma trend", icon: Music },
  { value: "Quiz", label: "Quiz de casal", icon: Brain },
  { value: "Outro", label: "Outra ideia", icon: Sparkles },
];
