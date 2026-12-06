export const FIRST_GIFT_SCORE = 500;
export const BOX_POINTS = 1;
export const CONTAINER_POINTS = 5;

// Presente quando bate o recorde. O primeiro só aparece a partir de FIRST_GIFT_SCORE.
export function shouldGiveGift(score: number, previousBest: number, giftsWon: number): boolean {
  if (score <= previousBest) return false;
  return giftsWon > 0 || score >= FIRST_GIFT_SCORE;
}
