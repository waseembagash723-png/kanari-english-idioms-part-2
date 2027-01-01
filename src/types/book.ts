export type CardColorTheme = 'blue' | 'green' | 'purple' | 'rose' | 'amber';

export interface IdiomCard {
  id: string;
  idiom: string;
  meaning: string;
  example: string;
  arabic: string;
  /** Preferred phrasal verb or more natural everyday verbal equivalent */
  phrasalVerbAlt: string;
  /** Optional proofreading note if fixed from the original PDF */
  fixNote?: string;
  /** Path to extracted illustration from the original PDF, e.g. /book-assets/cards/p006_1.jpg */
  image?: string;
  /** Optional inline SVG icon key for the 4 bonus Final Exam items */
  fallbackIcon?: 'zap' | 'scissors' | 'handshake' | 'shield';
  theme: CardColorTheme;
}

export interface BookCardPage {
  title: string;
  originalPdfPage?: number;
  cards: [IdiomCard, IdiomCard, IdiomCard, IdiomCard];
}

export interface FillBlankItem {
  id: number;
  sentence: string; // Uses _____ for the blank
  answer: string;
}

export interface MatchItem {
  id: number;
  idiom: string;
  answerLetter: 'A' | 'B' | 'C' | 'D' | 'E';
}

export interface MatchOption {
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
  meaning: string;
}

export interface PassageQuestion {
  id: number;
  type: 'mcq' | 'error';
  prompt: string;
  options: { label: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correct: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface UnitExercises {
  wordBank: string[];
  fillInBlanks: FillBlankItem[]; // Exactly 5
  matchingItems: MatchItem[]; // Exactly 5
  matchingOptions: MatchOption[]; // Exactly 5
  passageTitle: string;
  /** Full reading paragraph integrating ALL 16 idioms of the unit; wrap target idioms in [[...]] */
  passageText: string;
  passageQuestions: PassageQuestion[]; // Exactly 5
}

export interface BookUnit {
  unitNumber: number; // 1..22
  title: string;
  titleAr: string;
  sectionTitle: string;
  pages: [BookCardPage, BookCardPage, BookCardPage, BookCardPage]; // 4 pages x 4 cards = 16 idioms
  exercises: UnitExercises;
}

export interface AuditFix {
  id: string;
  category: 'duplicate' | 'typo' | 'quiz' | 'structure' | 'phrasal' | 'brand';
  originalLocation: string;
  issue: string;
  issueAr: string;
  fix: string;
  fixAr: string;
}

export type ActiveView = 'book' | 'units' | 'audit' | 'exam';
