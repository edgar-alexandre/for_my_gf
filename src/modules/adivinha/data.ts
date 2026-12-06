import {
  Briefcase,
  BookOpen,
  CircleHelp,
  Clapperboard,
  Code,
  Dumbbell,
  Gamepad2,
  Heart,
  ShowerHead,
  Sofa,
  Moon,
  Users,
  Utensils,
} from "lucide-react";
import type { ChipOption } from "@/core/components/ui/ChipGroup";

export const OTHER_VALUE = "Outra coisa";

export const activities: ChipOption[] = [
  { value: "A trabalhar", label: "A trabalhar", icon: Briefcase },
  { value: "A estudar", label: "A estudar", icon: BookOpen },
  { value: "A comer", label: "A comer", icon: Utensils },
  { value: "A dormir", label: "A dormir", icon: Moon },
  { value: "A descansar", label: "A descansar", icon: Sofa },
  { value: "A jogar", label: "A jogar", icon: Gamepad2 },
  { value: "A programar", label: "A programar", icon: Code },
  { value: "A tomar banho", label: "A tomar banho", icon: ShowerHead },
  { value: "A ver filme ou série", label: "A ver filme ou série", icon: Clapperboard },
  { value: "Com os amigos", label: "Com os amigos", icon: Users },
  { value: "A treinar", label: "A treinar", icon: Dumbbell },
  { value: "A pensar em ti", label: "A pensar em ti", icon: Heart },
  { value: OTHER_VALUE, label: "Outra coisa", icon: CircleHelp },
];
