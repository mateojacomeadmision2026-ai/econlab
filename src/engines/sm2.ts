import type { SM2CardState } from '../types';

export type SM2Quality = 1 | 3 | 4 | 5; // 1=Otra vez, 3=Difícil, 4=Bien, 5=Fácil

export function formatISODate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysISO(baseIso: string, days: number): string {
  const [y, m, d] = baseIso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + Math.max(0, Math.round(days)));
  return formatISODate(dt);
}

export function createInitialCardState(
  cardId: string,
  moduleId: string,
  front: string,
  back: string,
  tag: string,
  todayIso: string = formatISODate(),
  isCustom = false
): SM2CardState {
  return {
    cardId,
    moduleId,
    front,
    back,
    tag,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    nextReviewDate: todayIso,
    isCustom,
  };
}

/**
 * SuperMemo SM-2 spaced repetition algorithm.
 * Reference: Wozniak (1990), SM-2 algorithm specification.
 */
export function reviewCardSM2(
  card: SM2CardState,
  quality: SM2Quality,
  todayIso: string = formatISODate()
): SM2CardState {
  let { repetitions, intervalDays, easeFactor } = card;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
    repetitions += 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;
  easeFactor = Math.round(easeFactor * 100) / 100;

  // Slightly shorten interval on "Difícil" (quality === 3) after initial steps
  if (quality === 3 && repetitions > 2) {
    intervalDays = Math.max(2, Math.round(intervalDays * 0.85));
  }

  return {
    ...card,
    repetitions,
    intervalDays,
    easeFactor,
    nextReviewDate: addDaysISO(todayIso, intervalDays),
    lastReviewedAt: new Date().toISOString(),
  };
}

export function isCardDue(card: SM2CardState, todayIso: string = formatISODate()): boolean {
  return card.nextReviewDate <= todayIso;
}
