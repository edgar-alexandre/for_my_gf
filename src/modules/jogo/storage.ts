import { getCookie, setCookie } from "@/core/lib/cookies";
import { characters, type CharacterId } from "./data";

const BEST_KEY = "jmmf_best";
const CHARACTER_KEY = "jmmf_character";
const GIFTS_KEY = "jmmf_gifts";
const MAX_GIFTS_STORED = 60;

export interface Progress {
  best: number;
  character: CharacterId | null;
  gifts: string[];
}

export const emptyProgress: Progress = { best: 0, character: null, gifts: [] };

export function loadProgress(): Progress {
  const best = Math.floor(Number(getCookie(BEST_KEY)));
  const character = getCookie(CHARACTER_KEY);
  const gifts = getCookie(GIFTS_KEY);

  return {
    best: Number.isFinite(best) && best > 0 ? best : 0,
    character: characters.find((c) => c.id === character)?.id ?? null,
    gifts: gifts ? gifts.split(",").filter(Boolean) : [],
  };
}

export function saveBest(score: number) {
  setCookie(BEST_KEY, String(score));
}

export function saveCharacter(id: CharacterId) {
  setCookie(CHARACTER_KEY, id);
}

export function saveGifts(ids: string[]) {
  setCookie(GIFTS_KEY, ids.slice(-MAX_GIFTS_STORED).join(","));
}
