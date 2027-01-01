import { Check } from 'lucide-react';
import { ALL_UNITS } from '../data';

interface BrandProps {
  logoUrl: string;
}

/** Compute starting book page number for each unit (4 card pages + 1 practice page = 5 pages per unit) */
export function getUnitStartPage(unitNumber: number): number {
  return (unitNumber - 1) * 5 + 1;
}

export function CoverPage({ logoUrl }: BrandProps) {
  const isCustomLogo = logoUrl !== '/book-assets/brand/kanari_logo.png';

  return (
    <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden">
      <img
        src="/book-assets/brand/cover_full.jpg"
        alt="KANARI Design English Idioms Part 2 Cover"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
      {/* If user uploaded a new logo, cleanly replace the top-center logo area */}
      {isCustomLogo && (
        <div className="absolute top-[2.5%] left-1/2 -translate-x-1/2 w-[36%] h-[19%] bg-[#FBF6E8] rounded-xl flex items-center justify-center p-2 shadow-sm border border-[#C9972E]/30">
          <img
            src={logoUrl}
            alt="Custom Brand Logo"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      )}
    </section>
  );
}

export function ContentsPage({
  logoUrl,
  onSelectUnit,
}: BrandProps & { onSelectUnit?: (unitNumber: number) => void }) {
  return (
    <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden bg-[#FCF8EE] p-5 flex flex-col border border-[#C9972E]/40">
      <div className="flex-1 rounded-[18px] border-[2px] border-[#C9972E] px-7 py-5 flex flex-col relative bg-gradient-to-b from-[#FFFDF7] to-[#FAF3E2]">
        {/* Top corner gold accent */}
        <div className="flex flex-col items-center mb-3">
          <img src={logoUrl} alt="Brand logo" className="h-14 w-auto object-contain mb-1.5" />
          <div className="bg-gradient-to-b from-[#13356E] to-[#0A224E] text-[#F5C85B] font-display font-extrabold text-[28px] tracking-tight px-12 py-1 rounded-full border-2 border-[#C9972E] shadow-md">
            Contents
          </div>
          <p className="text-[11.5px] font-medium text-[#0A224E]/70 mt-1.5">
            22 Units · 16 Idioms + Applied Reading & 15-Question Practice per Unit · 352 Total Idioms
          </p>
        </div>

        {/* Accurate 2-Column TOC matching all 22 real units */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-2 flex-1 content-start mt-1">
          {ALL_UNITS.map((unit) => {
            const startPage = getUnitStartPage(unit.unitNumber);
            const practicePage = startPage + 4;
            return (
              <button
                key={unit.unitNumber}
                type="button"
                onClick={() => onSelectUnit?.(unit.unitNumber)}
                className="group flex items-center gap-2 text-left rounded-full border border-[#C9972E]/70 bg-white/90 hover:bg-[#0A224E] hover:text-white px-1.5 py-1 transition-colors cursor-pointer"
              >
                <span className="w-7 h-6 rounded-full bg-[#0A224E] group-hover:bg-[#C9972E] text-[#F5C85B] group-hover:text-[#0A224E] text-[11px] font-extrabold tabular-nums flex items-center justify-center shrink-0">
                  {String(unit.unitNumber).padStart(2, '0')}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[11px] font-bold leading-tight truncate">
                    {unit.title}
                  </span>
                </span>
                <span className="text-[10.5px] font-semibold tabular-nums text-[#0A224E]/70 group-hover:text-[#F5C85B] pr-1.5 shrink-0">
                  p.{startPage}–{practicePage}
                </span>
              </button>
            );
          })}

          {/* Final Exam row */}
          <div className="col-span-2 mt-1 flex items-center justify-between rounded-full border-2 border-[#0A224E] bg-[#0A224E] text-white px-4 py-2">
            <span className="text-[12px] font-bold">
              Final Exam · Model A (30 Marks · Sections A–F)
            </span>
            <span className="text-[11.5px] font-bold text-[#F5C85B] tabular-nums">
              p.111–113
            </span>
          </div>
        </div>

        <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#C9972E]/35 text-[11px] text-[#0A224E]/75">
          <span className="font-semibold">KANARI DESIGN · +967 781990113</span>
          <span className="font-arabic font-bold text-[12px]">
            تمت المراجعة والتدقيق وإعادة الترقيم بالكامل
          </span>
        </div>
      </div>
    </section>
  );
}

export function AuthorsPage({ logoUrl }: BrandProps) {
  return (
    <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden bg-[#FCF8EE] p-6 flex flex-col border border-[#C9972E]/40">
      <div className="flex-1 rounded-[18px] border-[2px] border-[#C9972E] px-10 py-10 flex flex-col justify-between bg-gradient-to-b from-[#FFFDF8] to-[#FAF3E2]">
        <div className="flex items-start justify-between gap-6">
          <img src={logoUrl} alt="Brand logo" className="h-28 w-auto object-contain" />
          <div className="bg-white p-2.5 rounded-xl border border-[#C9972E]/40 shadow-sm">
            <img
              src="/book-assets/brand/qr_code.png"
              alt="QR Code"
              className="w-36 h-36 object-contain"
            />
          </div>
        </div>

        <div className="space-y-7 my-auto">
          <div>
            <h2 className="font-display font-bold text-[26px] text-[#0A224E] mb-1">
              Academic Contributors & References
            </h2>
            <p className="text-[13px] text-slate-600">
              Proofread typography and clean formatting (corrected spacing from original PDF p. 3).
            </p>
          </div>

          <div className="space-y-5 text-[15px] leading-relaxed text-[#111A2C]">
            <div className="pb-4 border-b border-[#C9972E]/30">
              <p>
                <strong className="text-[#0A224E]">Name: </strong>
                Mohammed Salahi
              </p>
              <p>
                <strong className="text-[#0A224E]">Qualification: </strong>
                TOEFL 2024
              </p>
              <p>
                <strong className="text-[#0A224E]">Work Experience: </strong>
                Secondary school teacher at Yemen Al-Majd Modern Schools (Shamlan); Teacher at
                Skills Land Academy for English Language.
              </p>
            </div>

            <div>
              <p>
                <strong className="text-[#0A224E]">Name: </strong>
                Ali Al-Nouira
              </p>
              <p>
                <strong className="text-[#0A224E]">Qualification: </strong>
                TOEFL 2024
              </p>
              <p>
                <strong className="text-[#0A224E]">Work Experience: </strong>
                Teacher at Skills Land Academy for English Language.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-[#C9972E]/35 flex flex-col items-center gap-2.5">
          <span className="text-[11px] font-semibold text-[#0A224E]/65 tracking-wide">
            Linguistic References
          </span>
          <img
            src="/book-assets/brand/dictionaries.png"
            alt="Pearson Longman, Cambridge, Oxford, and Collins Dictionaries"
            className="h-14 w-auto object-contain rounded"
          />
        </div>
      </div>
    </section>
  );
}

export function WelcomePage({ logoUrl }: BrandProps) {
  const isCustomLogo = logoUrl !== '/book-assets/brand/kanari_logo.png';

  return (
    <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden">
      <img
        src="/book-assets/brand/welcome_full.jpg"
        alt="Welcome to the World of English Idioms"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
      {isCustomLogo && (
        <div className="absolute top-[2%] left-1/2 -translate-x-1/2 w-[26%] h-[13%] bg-[#FBF6E8] rounded-xl flex items-center justify-center p-1.5 border border-[#C9972E]/30">
          <img src={logoUrl} alt="Custom Brand Logo" className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </section>
  );
}

export function SectionDividerPage({
  numberLabel,
  title,
  subtitle,
  logoUrl,
}: {
  numberLabel: string;
  title: string;
  subtitle: string;
  logoUrl: string;
}) {
  return (
    <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden bg-[#FCF8EE] p-6 flex flex-col border border-[#C9972E]/40">
      <div className="flex-1 rounded-[18px] border-[2px] border-[#C9972E] flex flex-col items-center justify-center text-center px-12 bg-gradient-to-b from-[#FFFDF7] via-[#FCF6E6] to-[#F5EBD1]">
        <img src={logoUrl} alt="Brand logo" className="h-20 w-auto object-contain mb-8 opacity-95" />
        <p className="text-[14px] font-bold tracking-[0.22em] text-[#C9972E] mb-3">
          {numberLabel}
        </p>
        <h2 className="font-display font-extrabold text-[40px] leading-[1.15] text-[#0A224E] text-balance max-w-lg">
          {title}
        </h2>
        <div className="w-24 h-1 bg-[#C9972E] my-6 rounded-full" />
        <p className="text-[16px] font-medium text-[#0A224E]/80 max-w-md leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function BackCoverPage({ logoUrl }: BrandProps) {
  return (
    <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden bg-[#FCF8EE] p-6 flex flex-col border border-[#C9972E]/40">
      <div className="flex-1 rounded-[18px] border-[2px] border-[#C9972E] px-10 py-10 flex flex-col items-center justify-between text-center bg-gradient-to-b from-[#FFFDF8] to-[#F5ECD4]">
        <div className="flex flex-col items-center">
          <img src={logoUrl} alt="Brand logo" className="h-24 w-auto object-contain mb-3" />
          <h2 className="font-display font-extrabold text-[36px] tracking-tight text-[#0A224E]">
            ENGLISH IDIOMS
          </h2>
          <p className="text-[15px] font-semibold text-[#C9972E] mt-1">
            Part 2 · Revised & Proofread Edition
          </p>
        </div>

        <div className="max-w-lg space-y-5 my-auto">
          <p className="text-[16px] leading-relaxed text-[#11203D] font-medium">
            Discover commonly used <strong>English idioms</strong> and their everyday{' '}
            <strong>phrasal verb alternatives</strong> through clear explanations, practical
            examples, natural Arabic translations, applied reading passages, and balanced
            15-question practice sections after every 16 expressions.
          </p>

          <div className="grid grid-cols-2 gap-3 text-left text-[13.5px] font-semibold text-[#0A224E] pt-2">
            {[
              '352 proofread idioms',
              'Phrasal verb equivalents',
              '22 full 16-idiom passages',
              '330 balanced practice items',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 bg-white/85 rounded-lg px-3.5 py-2.5 border border-[#C9972E]/35">
                <Check className="w-4 h-4 text-[#1D7A3F] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <p className="text-[11.5px] text-slate-600 pt-2">
            Note: Corrected back cover copy from original PDF p. 108 (changed “phrasal verbs” to
            “English idioms and their phrasal verb alternatives”).
          </p>
        </div>

        <div className="w-full pt-5 border-t border-[#C9972E]/40 flex items-center justify-between">
          <div className="text-left text-[12.5px] text-[#0A224E]">
            <p className="font-bold">By Layla Al-Siyaghi</p>
            <p className="text-[#0A224E]/75">+967 781990113</p>
          </div>
          <img
            src="/book-assets/brand/qr_code.png"
            alt="QR Code"
            className="w-20 h-20 object-contain rounded border border-[#C9972E]/30 bg-white p-1"
          />
        </div>
      </div>
    </section>
  );
}
