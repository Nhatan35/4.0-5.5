import { FlashcardItem } from '../types';

/**
 * SM-2 Spaced Repetition Algorithm
 * quality: 0 (Quên) | 2 (Khó) | 4 (Tốt) | 5 (Rất dễ)
 */
export function reviewFlashcard(card: FlashcardItem, quality: number): FlashcardItem {
  let { interval, repetition, efactor } = card;

  if (quality < 3) {
    repetition = 0;
    interval = 1;
  } else {
    if (repetition === 0) {
      interval = 1;
    } else if (repetition === 1) {
      interval = 3;
    } else {
      interval = Math.round(interval * efactor);
    }
    repetition += 1;
  }

  efactor = efactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (efactor < 1.3) efactor = 1.3;

  const nextReview = Date.now() + interval * 24 * 60 * 60 * 1000;

  return {
    ...card,
    interval,
    repetition,
    efactor,
    nextReview,
  };
}

export function createFlashcard(params: {
  id: string;
  term: string;
  meaningVi: string;
  meaningEn?: string;
  example: string;
  source: string;
}): FlashcardItem {
  return {
    ...params,
    interval: 0,
    repetition: 0,
    efactor: 2.5,
    nextReview: Date.now(),
  };
}

export function normalizeAnswer(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"()]/g, '')
    .replace(/\s+/g, ' ');
}

export function checkAnswerMatch(userInput: string, expected: string): boolean {
  const normUser = normalizeAnswer(userInput);
  if (!normUser) return false;
  const variants = expected.split('/').map((v) => normalizeAnswer(v));
  return variants.some((v) => v === normUser);
}
