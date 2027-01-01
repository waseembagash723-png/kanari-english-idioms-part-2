import type { AuditFix } from '../types/book';

export const AUDIT_FIXES: AuditFix[] = [
  {
    id: 'fix-structure-16',
    category: 'structure',
    originalLocation: 'Whole Book (108 PDF pages)',
    issue: 'Exercises appeared inconsistently every 32–40+ idioms (Quiz 06–10 only, 10 MCQs each, disconnected from adjacent pages).',
    issueAr: 'التمارين كانت تأتي بشكل متقطع كل 32–40 تعبير وبواقع 10 أسئلة اختيار متعدد فقط وغير مرتبطة بالصفحات السابقة.',
    fix: 'Restructured into exactly 22 units × 16 idioms = 352 idioms. Immediately after every 16 idioms comes a full Exercise & Reading Page: 5 Fill-in-the-blank + 5 Matching + Applied 16-idiom Passage + 5 MCQ/Error-Correction questions (15 Qs per unit = 330 total questions).',
    fixAr: 'إعادة التقسيم إلى 22 وحدة × 16 تعبيراً = 352 تعبيراً، يتبع كل 16 تعبيراً صفحة تمارين كاملة: 5 إكمال فراغات + 5 مطابقة + نص تطبيقي يضم الـ16 عبارة + 5 أسئلة فهم/تصحيح أخطاء (15 سؤالاً لكل وحدة).',
  },
  {
    id: 'fix-phrasal-notes',
    category: 'phrasal',
    originalLocation: 'All 352 Cards',
    issue: 'No phrasal verb equivalents or everyday verbal alternatives were provided alongside formal or dated idioms.',
    issueAr: 'لم تكن البطاقات توضّح بدائل الأفعال المركبة (phrasal verbs) الأقرب للاستخدام اليومي الطبيعي.',
    fix: 'Added a natural Phrasal Verb / Verbal Alternative note to every single card (e.g., weigh up, snap up, turn down, calm down, stick with, carry on with, bounce back, own up, make up for). Toggleable on/off for clean print.',
    fixAr: 'إضافة بديل phrasal verb طبيعي ودقيق لكل بطاقة من الـ352 بطاقة مع خيار إظهاره أو إخفائه عند الطباعة.',
  },
  {
    id: 'fix-dupes-pages',
    category: 'duplicate',
    originalLocation: 'PDF pp. 33, 75, 79',
    issue: 'Three full 4-card pages were printed twice verbatim: "Getting Ready" (p.27 & p.33), "Home-Related Expressions" (p.73 & p.75, with "home home"), and "Effort and Persistence" (p.78 & p.79).',
    issueAr: 'ثلاث صفحات كاملة كانت مكررة حرفياً (Getting Ready و Home-Related و Effort and Persistence).',
    fix: 'Removed all 3 duplicate pages cleanly and renumbered the entire book sequentially without resets (original p.29 jumped back to p.20!).',
    fixAr: 'حذف الصفحات المكررة الثلاث وإعادة ترقيم الكتاب بتسلسل صحيح بدون ارتداد (كان يقفز من ص29 إلى ص20).',
  },
  {
    id: 'fix-draft-header',
    category: 'typo',
    originalLocation: 'PDF p. 85 (Book p. 64)',
    issue: 'Internal editorial draft note printed as the public ribbon header: "Expressions Requiring Regional Verification".',
    issueAr: 'ملاحظة تحريرية داخلية تُركت كعنوان رسمي للصفحة: "Expressions Requiring Regional Verification".',
    fix: 'Replaced banner cleanly with "Common Australian Expressions" matching the preceding British and American pages.',
    fixAr: 'استبدال العنوان بعبارة "Common Australian Expressions" ليتناسق مع صفحتي البريطانية والأمريكية.',
  },
  {
    id: 'fix-quizzes-garbled',
    category: 'quiz',
    originalLocation: 'PDF pp. 15, 37, 58, 81, 92, 103',
    issue: 'Quiz numbering started at 06, dozens of spaces were dropped ("Burn one’sbridges", "Bury thehatchet", "thesaltof"), and Quiz 10 Q1 had completely overlapping unreadable text.',
    issueAr: 'بدء الاختبارات من رقم 06، والتصاق عشرات الكلمات ببعضها، وتداخل نصي كامل في السؤال الأول من Quiz 10.',
    fix: 'Replaced all 6 broken quizzes with 22 cleanly typeset, unit-aligned Exercise & Reading pages.',
    fixAr: 'استبدال الاختبارات الستة المتضررة بـ22 صفحة تمارين وقراءة متكاملة ومضبوطة إملائياً ومربوطة بكل وحدة.',
  },
  {
    id: 'fix-final-exam',
    category: 'quiz',
    originalLocation: 'PDF pp. 104–106 (Final Exam)',
    issue: 'Header read "MODEL A" while footer read "MODEL B"; sentences had missing spaces ("3.Theshopcharges", "27.Hedeliberalelyignored", "29.Theteamwonthematchveryeasily.").',
    issueAr: 'تضارب التسمية (MODEL A أعلى الصفحة و MODEL B أسفلها) مع التصاق كلمات وأخطاء إملائية في الأسئلة.',
    fix: 'Unified as "MODEL A · 30 Marks" across all sections A–F, fixed every spacing/typo error, and added missing Exam idioms to Unit 22.',
    fixAr: 'توحيد النموذج كـ MODEL A بواقع 30 درجة وإصلاح جميع المسافات والأخطاء الإملائية وإدراج التعبيرات الناقصة في الوحدة 22.',
  },
  {
    id: 'fix-card-typos',
    category: 'typo',
    originalLocation: 'PDF pp. 16, 22, 27, 28, 32, 40, 62, 74, 87, 91',
    issue: 'Fixed "COMPETIION", "something, something.", "quickly and rt energy.", truncated "let the cards.", "a overly optimistic", "acquaintancess", "Take the sorre scenic route", "dinosaures", "kept eye on the prize", and lowercase "learning".',
    issueAr: 'إصلاح جميع الأخطاء الإملائية والنحوية والجمل المبتورة داخل البطاقات والفواصل.',
    fix: 'Every single card proofread for natural, idiomatic English and crisp Arabic translation.',
    fixAr: 'مراجعة كل بطاقة للتأكد من طبيعية الصياغة الإنجليزية ودقة الترجمة العربية.',
  },
  {
    id: 'fix-contents-back',
    category: 'brand',
    originalLocation: 'PDF p. 2, p. 3, p. 108',
    issue: 'Contents listed mismatched unit names; Authors page had broken spacing ("TOEFL 2024Work : ExperienceSecondary"); Back cover mistakenly said "phrasal verbs" on an Idioms book.',
    issueAr: 'عدم تطابق الفهرس مع الوحدات الفعلية، وتلاصق نصوص صفحة المؤلفين، وخطأ نص الغلاف الخلفي (ذكر phrasal verbs بدل idioms).',
    fix: 'Rebuilt Contents to mirror all 22 real units, fixed Authors typography, updated Back Cover copy, and kept full KANARI DESIGN branding + custom logo uploader.',
    fixAr: 'إعادة بناء الفهرس ليطابق الوحدات الـ22 الفعلية، وإصلاح صفحة المؤلفين والغلاف الخلفي مع الحفاظ الكامل على هوية KANARI وإمكانية رفع الشعار الجديد.',
  },
];

export interface FinalExamSectionAItem {
  id: number;
  prompt: string;
  options: { label: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correct: 'A' | 'B' | 'C' | 'D';
}

export const FINAL_EXAM_A: FinalExamSectionAItem[] = [
  { id: 1, prompt: 'The children were nervous before the results arrived; they had _____.', options: [{ label: 'A', text: 'butterflies in their stomachs' }, { label: 'B', text: 'two left feet' }, { label: 'C', text: 'all ears' }, { label: 'D', text: 'on the mend' }], correct: 'A' },
  { id: 2, prompt: 'The first plan failed, so we decided to _____ and try a different method.', options: [{ label: 'A', text: 'hold all the cards' }, { label: 'B', text: 'change tack' }, { label: 'C', text: 'win hands down' }, { label: 'D', text: 'call it quits' }], correct: 'B' },
  { id: 3, prompt: 'The boutique charges far too much; spending there feels like throwing money away rather than finding _____.', options: [{ label: 'A', text: 'a hidden gem' }, { label: 'B', text: 'a damp squib' }, { label: 'C', text: 'a white elephant' }, { label: 'D', text: 'a storm in a teacup' }], correct: 'A' },
  { id: 4, prompt: 'Because he stayed up studying all night and woke up at dawn, he was _____.', options: [{ label: 'A', text: 'as right as rain' }, { label: 'B', text: 'a piece of cake' }, { label: 'C', text: 'burning the candle at both ends' }, { label: 'D', text: 'in the nick of time' }], correct: 'C' },
  { id: 5, prompt: 'The two rivals finally agreed to _____ and become friends again.', options: [{ label: 'A', text: 'bury the hatchet' }, { label: 'B', text: 'fan the flames' }, { label: 'C', text: 'pick a fight' }, { label: 'D', text: 'cross swords' }], correct: 'A' },
];

export const FINAL_EXAM_B_BANK = ['think on my feet', 'go the extra mile', 'nip it in the bud', 'given up the ghost', 'make amends'];
export const FINAL_EXAM_B: { id: number; sentence: string; answer: string }[] = [
  { id: 6, sentence: 'He bought a new sketchbook to _____ for tearing mine.', answer: 'make amends' },
  { id: 7, sentence: 'We need to _____ before the small problem becomes serious.', answer: 'nip it in the bud' },
  { id: 8, sentence: 'The unexpected question forced me to _____ and respond right away.', answer: 'think on my feet' },
  { id: 9, sentence: 'The volunteers decided to _____ by doing far more than expected.', answer: 'go the extra mile' },
  { id: 10, sentence: 'The old printer finally stopped working; it had _____.', answer: 'given up the ghost' },
];

export const FINAL_EXAM_C_OPTIONS = [
  { letter: 'A', text: 'Stay calm under pressure' },
  { letter: 'B', text: 'Something with both benefits and drawbacks' },
  { letter: 'C', text: 'Stop working completely (machine)' },
  { letter: 'D', text: 'Grow comfortable in a new situation' },
  { letter: 'E', text: 'Start discussing an unrelated topic' },
];
export const FINAL_EXAM_C: { id: number; idiom: string; answer: string }[] = [
  { id: 11, idiom: 'Give up the ghost', answer: 'C' },
  { id: 12, idiom: 'Go off on a tangent', answer: 'E' },
  { id: 13, idiom: 'Keep a cool head', answer: 'A' },
  { id: 14, idiom: 'Find one’s feet', answer: 'D' },
  { id: 15, idiom: 'A double-edged sword', answer: 'B' },
];

export const FINAL_EXAM_D: { id: number; statement: string; answer: 'T' | 'F' }[] = [
  { id: 16, statement: '“A storm in a teacup” means exaggerating a very small problem.', answer: 'T' },
  { id: 17, statement: '“Get off scot-free” means to receive a very severe punishment.', answer: 'F' },
  { id: 18, statement: '“The luck of the draw” refers to an outcome decided by chance.', answer: 'T' },
  { id: 19, statement: '“Green with envy” means feeling extremely jealous.', answer: 'T' },
  { id: 20, statement: '“A drop in the ocean” means an amount large enough to solve everything.', answer: 'F' },
];

export const FINAL_EXAM_E: { id: number; wrong: string; meaning: string; answer: string }[] = [
  { id: 21, wrong: 'Have a bone to eat with someone', meaning: 'To have a complaint to discuss', answer: 'pick (have a bone to pick with someone)' },
  { id: 22, wrong: 'Take the sorre scenic route', meaning: 'Take the longer, pleasant path', answer: 'Remove "sorre" (take the scenic route)' },
  { id: 23, wrong: 'Open a box of worms', meaning: 'Create complicated new problems', answer: 'can (open a can of worms)' },
  { id: 24, wrong: 'Throw in the blanket', meaning: 'Admit defeat and give up', answer: 'towel (throw in the towel)' },
  { id: 25, wrong: 'Cry over spilled water', meaning: 'Regret what cannot be undone', answer: 'milk (cry over spilled milk)' },
];

export const FINAL_EXAM_F: { id: number; sentence: string; clue: string; answer: string }[] = [
  { id: 26, sentence: 'He suddenly changed his opinion after reading the facts.', clue: 'change one’s tune', answer: 'He suddenly changed his tune after reading the facts.' },
  { id: 27, sentence: 'She deliberately ignored the minor rule-breaking.', clue: 'turn a blind eye', answer: 'She turned a blind eye to the minor rule-breaking.' },
  { id: 28, sentence: 'We searched everywhere for the missing keys.', clue: 'leave no stone unturned', answer: 'We left no stone unturned looking for the missing keys.' },
  { id: 29, sentence: 'The team won the match very easily.', clue: 'win hands down', answer: 'The team won the match hands down.' },
  { id: 30, sentence: 'Learning a skill takes repeated daily effort.', clue: 'practice makes perfect', answer: 'Learning a skill takes daily effort—practice makes perfect.' },
];
