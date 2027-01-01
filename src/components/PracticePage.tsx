import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, RotateCcw, XCircle } from 'lucide-react';
import type { BookUnit } from '../types/book';

interface PracticePageProps {
  unit: BookUnit;
  bookPageNumber: number;
  logoUrl: string;
  forceShowKey?: boolean;
  readOnlyPrint?: boolean;
}

/** Renders reading passage highlighting every [[idiom]] cleanly */
function HighlightedPassage({ text }: { text: string }) {
  const parts = text.split(/(\[\[.*?\]\])/g);
  return (
    <p className="text-[11px] leading-[1.48] text-[#111A2C] font-medium">
      {parts.map((part, idx) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          return (
            <strong
              key={idx}
              className="font-extrabold text-[#0A224E] underline decoration-[#C9972E] decoration-2 underline-offset-2"
            >
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </p>
  );
}

export function PracticePage({
  unit,
  bookPageNumber,
  logoUrl,
  forceShowKey = false,
  readOnlyPrint = false,
}: PracticePageProps) {
  const ex = unit.exercises;
  const [fillAnswers, setFillAnswers] = useState<Record<number, string>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [passageAnswers, setPassageAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [showKeyLocal, setShowKeyLocal] = useState(false);

  const showKey = forceShowKey || showKeyLocal;

  const scoreFill = ex.fillInBlanks.filter(
    (q) => (fillAnswers[q.id] || '').trim().toLowerCase() === q.answer.toLowerCase(),
  ).length;
  const scoreMatch = ex.matchingItems.filter(
    (q) => (matchAnswers[q.id] || '') === q.answerLetter,
  ).length;
  const scorePassage = ex.passageQuestions.filter(
    (q) => (passageAnswers[q.id] || '') === q.correct,
  ).length;
  const totalScore = scoreFill + scoreMatch + scorePassage;

  const resetAll = () => {
    setFillAnswers({});
    setMatchAnswers({});
    setPassageAnswers({});
    setChecked(false);
  };

  return (
    <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden p-[18px] flex flex-col border border-slate-200">
      <div className="flex-1 flex flex-col rounded-[16px] border-[2px] border-[#0A224E] px-4 pt-3 pb-2 bg-white min-h-0">
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b-[2px] border-[#C9972E]">
          <div className="flex items-center gap-2 min-w-0">
            <img src={logoUrl} alt="Brand logo" className="h-7 w-auto object-contain shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display font-bold text-[15px] leading-tight text-[#0A224E] truncate">
                Unit {String(unit.unitNumber).padStart(2, '0')} Practice & Reading
              </h2>
              <p className="text-[10px] font-medium text-slate-600 truncate">
                Covers all 16 idioms · 5 Fill-in + 5 Matching + Applied Text + 5 Comprehension (15 Qs)
              </p>
            </div>
          </div>

          {!readOnlyPrint && (
            <div className="flex items-center gap-1.5 shrink-0 no-print">
              <button
                type="button"
                onClick={() => setChecked(true)}
                className="px-2.5 py-1 rounded text-[11px] font-bold bg-[#0A224E] text-white hover:bg-[#13356E] transition-colors cursor-pointer whitespace-nowrap"
              >
                Check
              </button>
              <button
                type="button"
                onClick={() => setShowKeyLocal((v) => !v)}
                className="p-1.5 rounded border border-slate-200 text-[#0A224E] hover:bg-slate-50 transition-colors cursor-pointer"
                title={showKeyLocal ? 'Hide answer key' : 'Show answer key'}
              >
                {showKeyLocal ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={resetAll}
                className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                title="Reset answers"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Score readout when checked */}
        {!readOnlyPrint && checked && (
          <div className="mt-1.5 flex items-center justify-between bg-[#EEF5FC] rounded-md px-2.5 py-1 text-[11px] font-bold text-[#0A224E] no-print">
            <span>Score: {totalScore} / 15</span>
            <span className="font-medium text-slate-700 tabular-nums">
              Part A: {scoreFill}/5 · Part B: {scoreMatch}/5 · Part C: {scorePassage}/5
            </span>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 flex flex-col gap-2.5 mt-2 min-h-0 overflow-y-auto pr-0.5">
          {/* Exercise 1: Fill in the blanks */}
          <div>
            <div className="flex items-center justify-between bg-[#0A224E] text-white px-2.5 py-1 rounded-t-md">
              <span className="text-[11px] font-extrabold">
                Exercise 1 · Fill in the Blanks (5 Marks)
              </span>
              <span className="text-[9.5px] text-[#F5C85B] font-semibold">
                Use each expression once
              </span>
            </div>
            <div className="border border-t-0 border-slate-300 rounded-b-md px-2.5 py-1.5 space-y-1">
              <p className="text-[10px] font-semibold text-[#1D4E89] bg-[#F1F6FC] rounded px-2 py-0.5">
                <strong>Word Bank: </strong>
                {ex.wordBank.join('  ·  ')}
              </p>
              <div className="space-y-1 text-[10.8px] leading-[1.35]">
                {ex.fillInBlanks.map((q) => {
                  const val = fillAnswers[q.id] || '';
                  const isCorrect = checked && val.trim().toLowerCase() === q.answer.toLowerCase();
                  const isWrong = checked && !isCorrect;
                  return (
                    <div key={q.id} className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-[#0A224E] tabular-nums w-4">{q.id}.</span>
                      <span className="text-slate-800">{q.sentence.split('_____')[0]}</span>
                      {readOnlyPrint ? (
                        <span className="inline-block border-b border-slate-500 min-w-[105px] h-3.5" />
                      ) : (
                        <select
                          value={val}
                          onChange={(e) => setFillAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                          aria-label={`Blank ${q.id}`}
                          className={`border rounded px-1.5 py-0.5 text-[10.5px] font-semibold bg-white ${
                            isCorrect
                              ? 'border-emerald-600 text-emerald-800 bg-emerald-50'
                              : isWrong
                                ? 'border-rose-500 text-rose-800 bg-rose-50'
                                : 'border-slate-300 text-[#0A224E]'
                          }`}
                        >
                          <option value="">Choose...</option>
                          {ex.wordBank.map((w) => (
                            <option key={w} value={w}>
                              {w}
                            </option>
                          ))}
                        </select>
                      )}
                      <span className="text-slate-800">{q.sentence.split('_____')[1]}</span>
                      {showKey && (
                        <span className="text-[9.5px] font-bold text-[#1D7A3F]">[{q.answer}]</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Exercise 2: Matching */}
          <div>
            <div className="flex items-center justify-between bg-[#1D7A3F] text-white px-2.5 py-1 rounded-t-md">
              <span className="text-[11px] font-extrabold">
                Exercise 2 · Match the Idiom with Its Meaning (5 Marks)
              </span>
              <span className="text-[9.5px] text-emerald-100 font-semibold">
                Phrasal verb meanings included
              </span>
            </div>
            <div className="border border-t-0 border-slate-300 rounded-b-md px-2.5 py-1.5 grid grid-cols-12 gap-2.5">
              <div className="col-span-5 space-y-1">
                {ex.matchingItems.map((m) => {
                  const val = matchAnswers[m.id] || '';
                  const ok = checked && val === m.answerLetter;
                  const bad = checked && !ok;
                  return (
                    <div key={m.id} className="flex items-center justify-between gap-1 text-[10.5px]">
                      <span className="font-semibold text-[#0A224E] truncate">
                        {m.id}. {m.idiom}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {readOnlyPrint ? (
                          <span className="inline-block border-b border-slate-500 w-7 text-center text-[10px]">
                            {showKey ? m.answerLetter : ''}
                          </span>
                        ) : (
                          <select
                            value={val}
                            onChange={(e) =>
                              setMatchAnswers((prev) => ({ ...prev, [m.id]: e.target.value }))
                            }
                            aria-label={`Match ${m.id}`}
                            className={`border rounded px-1 py-0.5 text-[10px] font-bold ${
                              ok
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                                : bad
                                  ? 'border-rose-500 bg-rose-50 text-rose-800'
                                  : 'border-slate-300 text-[#0A224E]'
                            }`}
                          >
                            <option value="">—</option>
                            {['A', 'B', 'C', 'D', 'E'].map((l) => (
                              <option key={l} value={l}>
                                {l}
                              </option>
                            ))}
                          </select>
                        )}
                        {showKey && !readOnlyPrint && (
                          <span className="text-[9.5px] font-bold text-[#1D7A3F]">
                            {m.answerLetter}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="col-span-7 border-l border-slate-200 pl-2.5 space-y-1 text-[10.3px] leading-[1.3] text-slate-800">
                {ex.matchingOptions.map((opt) => (
                  <p key={opt.letter}>
                    <strong className="font-extrabold text-[#1D7A3F]">{opt.letter}. </strong>
                    {opt.meaning}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Applied Reading Text (ALL 16 idioms) */}
          <div className="rounded-md border border-[#C9972E]/70 bg-[#FCF9F0] px-3 py-2">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-[11.5px] font-extrabold text-[#0A224E]">
                Applied Reading Text: “{ex.passageTitle}”
              </h3>
              <span className="text-[9.5px] font-semibold text-[#9A6F18]">
                Contains all 16 idioms from Unit {unit.unitNumber}
              </span>
            </div>
            <HighlightedPassage text={ex.passageText} />
          </div>

          {/* Exercise 3: Passage MCQ & Error Correction */}
          <div>
            <div className="flex items-center justify-between bg-[#612E7A] text-white px-2.5 py-1 rounded-t-md">
              <span className="text-[11px] font-extrabold">
                Exercise 3 · Reading Comprehension & Error Correction (5 Marks)
              </span>
            </div>
            <div className="border border-t-0 border-slate-300 rounded-b-md px-2.5 py-1.5 space-y-1.5">
              {ex.passageQuestions.map((q) => {
                const chosen = passageAnswers[q.id] || '';
                const isOk = checked && chosen === q.correct;
                const isBad = checked && chosen !== q.correct;
                return (
                  <div key={q.id} className="text-[10.2px] leading-[1.3] pb-1 border-b border-slate-100 last:border-b-0 last:pb-0">
                    <p className="font-bold text-[#0A224E] flex items-center gap-1">
                      <span>
                        {q.id}. {q.prompt}
                      </span>
                      {!readOnlyPrint && isOk && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                      {!readOnlyPrint && isBad && (
                        <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      )}
                    </p>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 mt-0.5 pl-3">
                      {q.options.map((opt) => {
                        const selected = chosen === opt.label;
                        const highlightCorrect = showKey && opt.label === q.correct;
                        if (readOnlyPrint) {
                          return (
                            <p
                              key={opt.label}
                              className={`text-[9.8px] ${
                                highlightCorrect ? 'font-bold text-[#1D7A3F]' : 'text-slate-700'
                              }`}
                            >
                              <strong>{opt.label}.</strong> {opt.text}
                            </p>
                          );
                        }
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              setPassageAnswers((prev) => ({ ...prev, [q.id]: opt.label }))
                            }
                            className={`text-left text-[9.8px] px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                              highlightCorrect
                                ? 'bg-emerald-50 text-emerald-900 font-bold border border-emerald-500/60'
                                : selected
                                  ? 'bg-[#0A224E] text-white font-semibold'
                                  : 'hover:bg-slate-100 text-slate-700'
                            }`}
                          >
                            <strong>{opt.label}.</strong> {opt.text}
                          </button>
                        );
                      })}
                    </div>
                    {showKey && (
                      <p className="text-[9.5px] text-[#522469] pl-3 mt-0.5 font-medium">
                        Answer: <strong>{q.correct}</strong> — {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-2 pt-1 flex items-center justify-between text-[11px] text-slate-600">
          <span className="font-semibold text-[#0A224E]/60">
            KANARI · Unit {String(unit.unitNumber).padStart(2, '0')} Review
          </span>
          <span className="font-bold text-[#0A224E] tabular-nums">— {bookPageNumber} —</span>
          <span className="text-[#0A224E]/55">15 Questions</span>
        </div>
      </div>
    </section>
  );
}
