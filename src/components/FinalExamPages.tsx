import { useState } from 'react';
import {
  FINAL_EXAM_A,
  FINAL_EXAM_B,
  FINAL_EXAM_B_BANK,
  FINAL_EXAM_C,
  FINAL_EXAM_C_OPTIONS,
  FINAL_EXAM_D,
  FINAL_EXAM_E,
  FINAL_EXAM_F,
} from '../data/bookMeta';

interface FinalExamPagesProps {
  logoUrl: string;
  showKey?: boolean;
  readOnlyPrint?: boolean;
}

export function FinalExamPages({
  logoUrl,
  showKey = false,
  readOnlyPrint = false,
}: FinalExamPagesProps) {
  const [revealKey, setRevealKey] = useState(false);
  const keyVisible = showKey || revealKey;

  return (
    <div className="space-y-6">
      {/* Page 1 of Final Exam: Sections A & B */}
      <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden p-[18px] flex flex-col border border-slate-200">
        <div className="flex-1 flex flex-col rounded-[16px] border-[2px] border-[#0A224E] px-6 py-5 bg-white">
          <div className="flex items-center justify-between gap-4 pb-3 border-b-2 border-[#C9972E]">
            <div className="flex items-center gap-3">
              <img src={logoUrl} alt="Brand logo" className="h-10 w-auto object-contain" />
              <div>
                <h2 className="font-display font-extrabold text-[20px] text-[#0A224E] leading-tight">
                  Final Exam · Model A
                </h2>
                <p className="text-[11px] font-semibold text-slate-600">
                  Units 01–22 · 30 Marks · Unified header & footer (fixed Model A/B mismatch)
                </p>
              </div>
            </div>
            {!readOnlyPrint && (
              <button
                type="button"
                onClick={() => setRevealKey((v) => !v)}
                className="no-print px-3 py-1.5 rounded-md text-[11px] font-bold bg-[#0A224E] text-white hover:bg-[#13356E] transition-colors cursor-pointer whitespace-nowrap"
              >
                {keyVisible ? 'Hide Key' : 'Show Key'}
              </button>
            )}
          </div>

          <div className="flex-1 flex flex-col gap-5 mt-5">
            {/* Section A */}
            <div>
              <div className="bg-[#0A224E] text-white px-3.5 py-1.5 rounded-t-md text-[12.5px] font-extrabold">
                A. Multiple Choice · Choose the idiom that best completes each sentence (5 Marks)
              </div>
              <div className="border border-t-0 border-slate-300 rounded-b-md px-4 py-3.5 space-y-3.5 text-[12.5px]">
                {FINAL_EXAM_A.map((q) => (
                  <div key={q.id}>
                    <p className="font-bold text-[#0A224E] mb-1">
                      {q.id}. {q.prompt}
                    </p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 pl-4 text-[12px]">
                      {q.options.map((o) => (
                        <p
                          key={o.label}
                          className={
                            keyVisible && o.label === q.correct
                              ? 'font-bold text-[#1D7A3F]'
                              : 'text-slate-700'
                          }
                        >
                          <strong>{o.label}.</strong> {o.text}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section B */}
            <div>
              <div className="bg-[#0A224E] text-white px-3.5 py-1.5 rounded-t-md text-[12.5px] font-extrabold">
                B. Complete the Sentences · Use each expression from the word bank once (5 Marks)
              </div>
              <div className="border border-t-0 border-slate-300 rounded-b-md px-4 py-3.5 space-y-3.5 text-[12.5px]">
                <p className="text-[11.5px] font-semibold text-[#1D4E89] bg-[#F1F6FC] px-3 py-1.5 rounded">
                  <strong>Word Bank: </strong>
                  {FINAL_EXAM_B_BANK.join('  ·  ')}
                </p>
                {FINAL_EXAM_B.map((q) => (
                  <p key={q.id} className="text-slate-800 leading-relaxed">
                    <strong className="text-[#0A224E] tabular-nums">{q.id}. </strong>
                    {q.sentence.split('_____')[0]}
                    <span className="inline-block border-b border-slate-500 min-w-[130px] text-center font-bold text-[#1D7A3F] text-[11.5px]">
                      {keyVisible ? q.answer : ''}
                    </span>
                    {q.sentence.split('_____')[1]}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-[#0A224E]/75 font-semibold">
            <span>KANARI · ENGLISH IDIOMS · MODEL A</span>
            <span className="tabular-nums">— 111 —</span>
            <span>Page 1 of 3</span>
          </div>
        </div>
      </section>

      {/* Page 2 of Final Exam: Sections C & D */}
      <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden p-[18px] flex flex-col border border-slate-200">
        <div className="flex-1 flex flex-col rounded-[16px] border-[2px] border-[#0A224E] px-6 py-5 bg-white">
          <div className="flex items-center justify-between pb-3 border-b-2 border-[#C9972E]">
            <h2 className="font-display font-extrabold text-[19px] text-[#0A224E]">
              Final Exam · Model A (Continued)
            </h2>
            <span className="text-[11px] font-bold text-[#0A224E]/70">Sections C & D</span>
          </div>

          <div className="flex-1 flex flex-col gap-6 mt-5">
            {/* Section C */}
            <div>
              <div className="bg-[#1D7A3F] text-white px-3.5 py-1.5 rounded-t-md text-[12.5px] font-extrabold">
                C. Match the Meanings · Write the correct letter beside each idiom (5 Marks)
              </div>
              <div className="border border-t-0 border-slate-300 rounded-b-md px-4 py-4 grid grid-cols-12 gap-5 text-[12.5px]">
                <div className="col-span-5 space-y-3.5">
                  {FINAL_EXAM_C.map((q) => (
                    <div key={q.id} className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#0A224E]">
                        {q.id}. {q.idiom}
                      </span>
                      <span className="inline-block border-b border-slate-500 w-10 text-center font-bold text-[#1D7A3F]">
                        {keyVisible ? q.answer : ''}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="col-span-7 border-l border-slate-200 pl-4 space-y-2.5 text-[12px]">
                  {FINAL_EXAM_C_OPTIONS.map((o) => (
                    <p key={o.letter}>
                      <strong className="text-[#1D7A3F]">{o.letter}. </strong>
                      {o.text}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Section D */}
            <div>
              <div className="bg-[#1D7A3F] text-white px-3.5 py-1.5 rounded-t-md text-[12.5px] font-extrabold">
                D. True or False · Write T if correct or F if incorrect (5 Marks)
              </div>
              <div className="border border-t-0 border-slate-300 rounded-b-md px-4 py-4 space-y-4 text-[12.5px]">
                {FINAL_EXAM_D.map((q) => (
                  <div key={q.id} className="flex items-start justify-between gap-4">
                    <p className="text-slate-800 leading-relaxed">
                      <strong className="text-[#0A224E] tabular-nums">{q.id}. </strong>
                      {q.statement}
                    </p>
                    <span className="inline-block border-b border-slate-500 w-12 text-center font-bold text-[#1D7A3F] shrink-0">
                      {keyVisible ? q.answer : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-[#0A224E]/75 font-semibold">
            <span>KANARI · ENGLISH IDIOMS · MODEL A</span>
            <span className="tabular-nums">— 112 —</span>
            <span>Page 2 of 3</span>
          </div>
        </div>
      </section>

      {/* Page 3 of Final Exam: Sections E & F */}
      <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden p-[18px] flex flex-col border border-slate-200">
        <div className="flex-1 flex flex-col rounded-[16px] border-[2px] border-[#0A224E] px-6 py-5 bg-white">
          <div className="flex items-center justify-between pb-3 border-b-2 border-[#C9972E]">
            <h2 className="font-display font-extrabold text-[19px] text-[#0A224E]">
              Final Exam · Model A (Final Page)
            </h2>
            <span className="text-[11px] font-bold text-[#0A224E]/70">Sections E & F</span>
          </div>

          <div className="flex-1 flex flex-col gap-5 mt-5">
            {/* Section E */}
            <div>
              <div className="bg-[#612E7A] text-white px-3.5 py-1.5 rounded-t-md text-[12.5px] font-extrabold">
                E. Correct the Idiom · Fix the incorrect word in each expression (5 Marks)
              </div>
              <div className="border border-t-0 border-slate-300 rounded-b-md px-4 py-3.5 space-y-3 text-[12px]">
                {FINAL_EXAM_E.map((q) => (
                  <div key={q.id}>
                    <p className="text-slate-800">
                      <strong className="text-[#0A224E] tabular-nums">{q.id}. </strong>
                      <span className="font-semibold">{q.wrong}</span>{' '}
                      <span className="text-slate-500">({q.meaning})</span>
                    </p>
                    <p className="pl-5 mt-1 border-b border-slate-300 min-h-[18px] text-[11px] font-bold text-[#1D7A3F]">
                      {keyVisible ? q.answer : ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section F */}
            <div>
              <div className="bg-[#612E7A] text-white px-3.5 py-1.5 rounded-t-md text-[12.5px] font-extrabold">
                F. Rewrite Using the Given Idiom · Adjust verb tense if needed (5 Marks)
              </div>
              <div className="border border-t-0 border-slate-300 rounded-b-md px-4 py-3.5 space-y-3 text-[12px]">
                {FINAL_EXAM_F.map((q) => (
                  <div key={q.id}>
                    <p className="text-slate-800">
                      <strong className="text-[#0A224E] tabular-nums">{q.id}. </strong>
                      {q.sentence}{' '}
                      <strong className="text-[#612E7A]">({q.clue})</strong>
                    </p>
                    <p className="pl-5 mt-1 border-b border-slate-300 min-h-[18px] text-[11px] font-bold text-[#1D7A3F]">
                      {keyVisible ? q.answer : ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-[#0A224E]/75 font-semibold">
            <span>KANARI · ENGLISH IDIOMS · MODEL A</span>
            <span className="tabular-nums">— 113 —</span>
            <span>Page 3 of 3</span>
          </div>
        </div>
      </section>
    </div>
  );
}
