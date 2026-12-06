import { CalendarHeart, Gamepad2, HeartPulse, MessageCircleHeart, Sparkles, type LucideIcon } from "lucide-react";

export type FeatureTone = "cherry" | "butter" | "lilac" | "mint" | "ink";

export interface Feature {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tone: FeatureTone;
}

export const features: Feature[] = [
  {
    href: "/mensagem",
    title: "Chatear-me",
    description: "Manda-me uma mensagem só para me irritar.",
    icon: MessageCircleHeart,
    tone: "cherry",
  },
  {
    href: "/estado",
    title: "Como estás agora?",
    description: "Diz-me o que sentes e o que preciso de fazer.",
    icon: HeartPulse,
    tone: "lilac",
  },
  {
    href: "/adivinha",
    title: "Adivinha o que faço",
    description: "Será que acertas o que estou a fazer?",
    icon: Sparkles,
    tone: "butter",
  },
  {
    href: "/eventos",
    title: "Vamos marcar?",
    description: "Saída, filme, chamada, quiz, trend e mais.",
    icon: CalendarHeart,
    tone: "mint",
  },
  {
    href: "/jogo",
    title: "Salta comigo",
    description: "Bate o teu recorde e ganha presentes.",
    icon: Gamepad2,
    tone: "ink",
  },
];
