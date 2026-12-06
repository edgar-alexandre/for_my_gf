import {
  Cake,
  Camera,
  Clapperboard,
  Crown,
  Gem,
  Heart,
  Mail,
  MapPin,
  MessageCircleHeart,
  Music,
  PhoneCall,
  Sparkles,
  Sun,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export type CharacterId = "edson" | "joice";

export interface Character {
  id: CharacterId;
  name: string;
  tagline: string;
}

export const characters: Character[] = [
  { id: "edson", name: "Edson", tagline: "Óculos, polo azul e a bolsa sempre a tiracolo." },
  { id: "joice", name: "Joice", tagline: "Tranças douradas, casaco xadrez e um livro que brilha." },
];

export type Rarity = "common" | "rare" | "epic" | "legendary";

export interface Gift {
  id: string;
  title: string;
  description: string;
  rarity: Rarity;
  icon: LucideIcon;
}

export const rarities: Record<Rarity, { label: string; weight: number; card: string; text: string }> = {
  common: { label: "Comum", weight: 60, card: "border-slate-400 bg-slate-100", text: "text-slate-600" },
  rare: { label: "Raro", weight: 25, card: "border-sky-500 bg-sky-100", text: "text-sky-700" },
  epic: { label: "Épico", weight: 11, card: "border-purple-600 bg-purple-100", text: "text-purple-700" },
  legendary: { label: "Lendário", weight: 4, card: "border-amber-500 bg-amber-100", text: "text-amber-700" },
};

export const gifts: Gift[] = [
  { id: "abraco", title: "Abraço demorado", description: "Um abraço de pelo menos 30 segundos, sem pressa.", rarity: "common", icon: Heart },
  { id: "musica", title: "Música dedicada", description: "Eu escolho a música e tu dedicas-ma com uma mensagem.", rarity: "common", icon: Music },
  { id: "bom-dia", title: "Bom dia especial", description: "Amanhã acordas-me com uma mensagem só para mim.", rarity: "common", icon: Sun },
  { id: "foto", title: "Foto à escolha", description: "Mandas-me uma foto tua a fazer o que eu pedir.", rarity: "common", icon: Camera },
  { id: "elogios", title: "Três elogios", description: "Três coisas que adoras em mim, ditas sem rir.", rarity: "common", icon: Sparkles },
  { id: "filme", title: "Eu escolho o filme", description: "Escolho o filme ou a série e tu não reclamas.", rarity: "rare", icon: Clapperboard },
  { id: "chamada", title: "Chamada de 1 hora", description: "Uma hora de chamada só nossa, sem distrações.", rarity: "rare", icon: PhoneCall },
  { id: "mimo", title: "Mimo à escolha", description: "Um mimo à minha escolha, dentro do razoável.", rarity: "rare", icon: Cake },
  { id: "prioridade", title: "Prioridade total", description: "Hoje respondes-me primeiro que tudo o resto.", rarity: "rare", icon: MessageCircleHeart },
  { id: "saida", title: "Saída a dois", description: "Eu escolho o sítio e tu levas-me lá.", rarity: "epic", icon: MapPin },
  { id: "jantar", title: "Jantar por tua conta", description: "Jantar escolhido por mim, pago por ti.", rarity: "epic", icon: Utensils },
  { id: "carta", title: "Carta à mão", description: "Uma carta escrita à mão, só para mim.", rarity: "epic", icon: Mail },
  { id: "dia", title: "Um dia inteiro meu", description: "Um dia em que tudo se resolve à minha maneira.", rarity: "legendary", icon: Crown },
  { id: "desejo", title: "Um desejo", description: "Um pedido qualquer, dentro da lei e do orçamento.", rarity: "legendary", icon: Gem },
];

export function pickGift(): Gift {
  const rarity = pickRarity();
  const pool = gifts.filter((g) => g.rarity === rarity);
  return pool[Math.floor(Math.random() * pool.length)];
}

function pickRarity(): Rarity {
  const entries = Object.entries(rarities) as [Rarity, (typeof rarities)[Rarity]][];
  const total = entries.reduce((sum, [, r]) => sum + r.weight, 0);
  let roll = Math.random() * total;
  for (const [id, r] of entries) {
    roll -= r.weight;
    if (roll <= 0) return id;
  }
  return "common";
}

export function buildRouletteStrip(winner: Gift, length: number, winnerIndex: number): Gift[] {
  return Array.from({ length }, (_, i) => (i === winnerIndex ? winner : pickGift()));
}
