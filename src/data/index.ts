import { UNITS_PART_1 } from './unitsPart1';
import { UNITS_PART_2 } from './unitsPart2';
import { UNITS_PART_3 } from './unitsPart3';
import { UNITS_PART_4 } from './unitsPart4';
import type { BookUnit } from '../types/book';

export const ALL_UNITS: BookUnit[] = [
  ...UNITS_PART_1,
  ...UNITS_PART_2,
  ...UNITS_PART_3,
  ...UNITS_PART_4,
];

// Clean up minor title typo caught during writing ("BonusIdioms" -> "Bonus Idioms")
ALL_UNITS[21].pages[3].title = 'Essential Bonus Idioms from Final Exam';

export const TOTAL_IDIOMS = ALL_UNITS.reduce(
  (sum, u) => sum + u.pages.reduce((pSum, p) => pSum + p.cards.length, 0),
  0,
);

export const TOTAL_EXERCISES = ALL_UNITS.reduce(
  (sum, u) =>
    sum +
    u.exercises.fillInBlanks.length +
    u.exercises.matchingItems.length +
    u.exercises.passageQuestions.length,
  0,
);
