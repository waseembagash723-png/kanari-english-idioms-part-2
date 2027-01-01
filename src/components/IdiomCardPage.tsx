import { Handshake, Scissors, Shield, Zap } from 'lucide-react';
import type { BookCardPage, CardColorTheme, IdiomCard } from '../types/book';

const THEME_STYLES: Record<
  CardColorTheme,
  { border: string; headerBg: string; tintBg: string; iconColor: string; textAccent: string }
> = {
  blue: {
    border: 'border-[#1E4F9A]',
    headerBg: 'bg-gradient-to-b from-[#235EB8] to-[#1A468B]',
    tintBg: 'bg-[#EFF5FC]',
    iconColor: 'text-[#1E4F9A]',
    textAccent: 'text-[#1A468B]',
  },
  green: {
    border: 'border-[#1D7A3F]',
    headerBg: 'bg-gradient-to-b from-[#25944D] to-[#186A35]',
    tintBg: 'bg-[#EEF8F2]',
    iconColor: 'text-[#1D7A3F]',
    textAccent: 'text-[#186A35]',
  },
  purple: {
    border: 'border-[#612E7A]',
    headerBg: 'bg-gradient-to-b from-[#753A91] to-[#522469]',
    tintBg: 'bg-[#F6EFFA]',
    iconColor: 'text-[#612E7A]',
    textAccent: 'text-[#522469]',
  },
  rose: {
    border: 'border-[#A52953]',
    headerBg: 'bg-gradient-to-b from-[#C43466] to-[#8F2046]',
    tintBg: 'bg-[#FBEFF4]',
    iconColor: 'text-[#A52953]',
    textAccent: 'text-[#8F2046]',
  },
  amber: {
    border: 'border-[#B96218]',
    headerBg: 'bg-gradient-to-b from-[#DE7B22] to-[#A6530F]',
    tintBg: 'bg-[#FDF4EC]',
    iconColor: 'text-[#B96218]',
    textAccent: 'text-[#A6530F]',
  },
};

function BonusIllustration({ icon, theme }: { icon?: IdiomCard['fallbackIcon']; theme: CardColorTheme }) {
  const style = THEME_STYLES[theme];
  const IconComp =
    icon === 'zap' ? Zap : icon === 'scissors' ? Scissors : icon === 'handshake' ? Handshake : Shield;
  return (
    <div className={`w-full h-full flex flex-col items-center justify-center ${style.tintBg} gap-1.5`}>
      <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-slate-200/70">
        <IconComp className={`w-9 h-9 ${style.iconColor}`} strokeWidth={1.8} />
      </div>
      <span className="text-[11px] font-semibold text-slate-600 tracking-wide">
        Final Exam Companion Card
      </span>
    </div>
  );
}

function SingleIdiomCard({
  card,
  showPhrasalVerb,
}: {
  card: IdiomCard;
  showPhrasalVerb: boolean;
}) {
  const s = THEME_STYLES[card.theme];

  return (
    <article
      className={`flex flex-col rounded-[14px] border-[3px] ${s.border} bg-white overflow-hidden h-full`}
    >
      {/* Card Header */}
      <div
        className={`${s.headerBg} text-white px-2.5 py-1.5 min-h-[46px] flex items-center justify-center text-center`}
      >
        <h3 className="font-sans font-extrabold text-[13.5px] leading-[1.18] tracking-[-0.01em] text-balance">
          <span className="opacity-90 font-bold">Idiom: </span>
          {card.idiom}
        </h3>
      </div>

      {/* Artwork Frame */}
      <div className="px-2 pt-2 bg-white">
        <div className={`w-full aspect-[16/10] rounded-[10px] border-[1.5px] ${s.border} overflow-hidden bg-slate-50`}>
          {card.image ? (
            <img
              src={card.image}
              alt={`Illustration for ${card.idiom}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
          ) : (
            <BonusIllustration icon={card.fallbackIcon} theme={card.theme} />
          )}
        </div>
      </div>

      {/* Text Content */}
      <div className="flex-1 flex flex-col justify-between px-3 pt-2 pb-2.5 text-[#111A2C]">
        <div className="space-y-1 text-[11.2px] leading-[1.34]">
          <p>
            <strong className="font-extrabold text-[#0A224E]">Meaning: </strong>
            <span className="font-medium text-slate-800">{card.meaning}</span>
          </p>
          <p>
            <strong className="font-extrabold text-[#0A224E]">Example: </strong>
            <span className="font-medium text-slate-800">{card.example}</span>
          </p>
          {showPhrasalVerb && (
            <p className={`text-[10.4px] leading-[1.28] pt-0.5 ${s.textAccent}`}>
              <strong className="font-bold">Phrasal verb alt: </strong>
              <span className="font-semibold">{card.phrasalVerbAlt}</span>
            </p>
          )}
        </div>

        {/* Arabic Translation */}
        <div className="pt-1.5 mt-1.5 border-t border-slate-100 text-center">
          <p className="font-arabic font-bold text-[12.5px] leading-[1.4] text-[#0E182A]">
            {card.arabic}
          </p>
        </div>
      </div>
    </article>
  );
}

interface IdiomCardPageProps {
  page: BookCardPage;
  unitNumber: number;
  bookPageNumber: number;
  showPhrasalVerb: boolean;
  logoUrl: string;
}

export function IdiomCardPage({
  page,
  unitNumber,
  bookPageNumber,
  showPhrasalVerb,
  logoUrl,
}: IdiomCardPageProps) {
  return (
    <section className="book-page-sheet relative w-full max-w-[794px] aspect-[210/297] mx-auto rounded-lg overflow-hidden p-[18px] flex flex-col border border-slate-200">
      {/* Outer hairline border mirroring original PDF */}
      <div className="flex-1 flex flex-col rounded-[16px] border-[2px] border-[#1E293B] px-4 pt-3.5 pb-2.5 bg-white relative">
        {/* Top Ribbon Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 shrink-0">
            <img
              src={logoUrl}
              alt="Brand logo"
              className="h-7 w-auto object-contain opacity-90"
            />
          </div>

          <div className="kanari-ribbon text-[15px] md:text-[16px] rounded-[2px] shadow-xs max-w-[72%] text-center leading-tight">
            {page.title}
          </div>

          <span className="text-[11px] font-bold text-[#0A224E]/70 tabular-nums whitespace-nowrap shrink-0">
            Unit {String(unitNumber).padStart(2, '0')}
          </span>
        </div>

        {/* 2x2 Card Grid */}
        <div className="grid grid-cols-2 grid-rows-2 gap-3.5 flex-1 min-h-0">
          {page.cards.map((card) => (
            <SingleIdiomCard
              key={card.id}
              card={card}
              showPhrasalVerb={showPhrasalVerb}
            />
          ))}
        </div>

        {/* Page Footer */}
        <div className="mt-2 pt-1 flex items-center justify-between text-[11px] text-slate-600">
          <span className="font-semibold tracking-wide text-[#0A224E]/60">
            English Idioms · Part 2
          </span>
          <span className="font-bold text-[#0A224E] tabular-nums">
            — {bookPageNumber} —
          </span>
          <span className="text-[#0A224E]/55">Revised Edition</span>
        </div>
      </div>
    </section>
  );
}
