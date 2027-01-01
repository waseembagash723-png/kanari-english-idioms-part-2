import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Printer,
  RotateCcw,
  Search,
} from 'lucide-react';
import { ALL_UNITS, TOTAL_EXERCISES, TOTAL_IDIOMS } from './data';
import type { ActiveView } from './types/book';
import {
  AuthorsPage,
  BackCoverPage,
  ContentsPage,
  CoverPage,
  SectionDividerPage,
  WelcomePage,
  getUnitStartPage,
} from './components/FrontMatterPages';
import { IdiomCardPage } from './components/IdiomCardPage';
import { PracticePage } from './components/PracticePage';
import { FinalExamPages } from './components/FinalExamPages';
import { AuditPanel } from './components/AuditPanel';

const DEFAULT_LOGO = '/book-assets/brand/kanari_logo.png';
const LOGO_STORAGE_KEY = 'kanari_custom_logo_dataurl';

type SpreadEntry =
  | { id: string; label: string; kind: 'cover' }
  | { id: string; label: string; kind: 'contents' }
  | { id: string; label: string; kind: 'authors' }
  | { id: string; label: string; kind: 'welcome' }
  | { id: string; label: string; kind: 'divider'; numberLabel: string; title: string; subtitle: string }
  | { id: string; label: string; kind: 'cards'; unitIndex: number; pageIndex: number; bookPage: number }
  | { id: string; label: string; kind: 'practice'; unitIndex: number; bookPage: number }
  | { id: string; label: string; kind: 'exam' }
  | { id: string; label: string; kind: 'back' };

function buildBookSequence(): SpreadEntry[] {
  const seq: SpreadEntry[] = [
    { id: 'cover', label: 'Cover', kind: 'cover' },
    { id: 'contents', label: 'Contents (22 Units)', kind: 'contents' },
    { id: 'authors', label: 'Authors & References', kind: 'authors' },
    { id: 'welcome', label: 'Welcome', kind: 'welcome' },
  ];

  let lastSection = '';
  ALL_UNITS.forEach((unit, uIdx) => {
    if (unit.sectionTitle !== lastSection) {
      lastSection = unit.sectionTitle;
      const divIndex =
        unit.unitNumber === 1
          ? 'SECTION 01'
          : unit.unitNumber === 3
            ? 'SECTION 02'
            : unit.unitNumber === 8
              ? 'SECTION 03'
              : unit.unitNumber === 13
                ? 'SECTION 04'
                : 'SECTION 05';
      const subtitle =
        unit.unitNumber === 1
          ? 'Considering outcomes, making commitments, changing plans, and handling disagreements.'
          : unit.unitNumber === 3
            ? 'Resolving conflict, competing directly, managing pressure, and staying persistent.'
            : unit.unitNumber === 8
              ? 'Mental focus, physical resilience, animal idioms, rain, wind, and everyday reactions.'
              : unit.unitNumber === 13
                ? 'Fire, water, plants, food, clothing, homes, travel, games, and traditional wisdom.'
                : 'British, American, Australian, literary, modern, and classic English idioms.';
      seq.push({
        id: `divider-${unit.unitNumber}`,
        label: divIndex,
        kind: 'divider',
        numberLabel: divIndex,
        title: unit.sectionTitle,
        subtitle,
      });
    }

    const startPage = getUnitStartPage(unit.unitNumber);
    unit.pages.forEach((p, pIdx) => {
      seq.push({
        id: `u${unit.unitNumber}-p${pIdx + 1}`,
        label: `U${String(unit.unitNumber).padStart(2, '0')} · ${p.title} (p.${startPage + pIdx})`,
        kind: 'cards',
        unitIndex: uIdx,
        pageIndex: pIdx,
        bookPage: startPage + pIdx,
      });
    });

    seq.push({
      id: `u${unit.unitNumber}-practice`,
      label: `U${String(unit.unitNumber).padStart(2, '0')} · Practice & Reading (p.${startPage + 4})`,
      kind: 'practice',
      unitIndex: uIdx,
      bookPage: startPage + 4,
    });
  });

  seq.push({ id: 'final-exam', label: 'Final Exam · Model A (p.111–113)', kind: 'exam' });
  seq.push({ id: 'back-cover', label: 'Back Cover', kind: 'back' });
  return seq;
}

export default function App() {
  const [view, setView] = useState<ActiveView>('book');
  const [pageIdx, setPageIdx] = useState<number>(0);
  const [showPhrasalVerb, setShowPhrasalVerb] = useState<boolean>(true);
  const [showKeys, setShowKeys] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [logoUrl, setLogoUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(LOGO_STORAGE_KEY) || DEFAULT_LOGO;
    } catch {
      return DEFAULT_LOGO;
    }
  });
  const [printMode, setPrintMode] = useState<'none' | 'all' | 'current'>('none');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const bookSequence = useMemo(() => buildBookSequence(), []);
  const currentEntry = bookSequence[pageIdx] || bookSequence[0];

  // Search results across all 352 idioms
  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { unitNumber: number; pageIndex: number; idiom: string; arabic: string; phrasalVerbAlt: string }[] = [];
    for (const u of ALL_UNITS) {
      u.pages.forEach((p, pIdx) => {
        p.cards.forEach((c) => {
          if (
            c.idiom.toLowerCase().includes(q) ||
            c.meaning.toLowerCase().includes(q) ||
            c.phrasalVerbAlt.toLowerCase().includes(q) ||
            c.arabic.includes(q)
          ) {
            results.push({
              unitNumber: u.unitNumber,
              pageIndex: pIdx,
              idiom: c.idiom,
              arabic: c.arabic,
              phrasalVerbAlt: c.phrasalVerbAlt,
            });
          }
        });
      });
    }
    return results.slice(0, 12);
  }, [searchQuery]);

  const jumpToUnit = (unitNumber: number, goPractice = false, cardPageOffset = 0) => {
    const targetId = goPractice
      ? `u${unitNumber}-practice`
      : `u${unitNumber}-p${cardPageOffset + 1}`;
    const idx = bookSequence.findIndex((e) => e.id === targetId);
    if (idx >= 0) {
      setPageIdx(idx);
      setView('book');
      setSearchQuery('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoUrl(reader.result);
        try {
          localStorage.setItem(LOGO_STORAGE_KEY, reader.result);
        } catch {
          // ignore storage quota errors
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const resetLogo = () => {
    setLogoUrl(DEFAULT_LOGO);
    try {
      localStorage.removeItem(LOGO_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const triggerPrint = (mode: 'current' | 'all') => {
    setPrintMode(mode);
  };

  useEffect(() => {
    if (printMode === 'none') return;
    const timer = window.setTimeout(() => {
      window.print();
      setPrintMode('none');
    }, 180);
    return () => window.clearTimeout(timer);
  }, [printMode]);

  // Keyboard navigation in Book view
  useEffect(() => {
    if (view !== 'book') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'ArrowRight') setPageIdx((i) => Math.min(bookSequence.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setPageIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [view, bookSequence.length]);

  const renderEntry = (entry: SpreadEntry, forPrint = false) => {
    switch (entry.kind) {
      case 'cover':
        return <CoverPage key={entry.id} logoUrl={logoUrl} />;
      case 'contents':
        return (
          <ContentsPage
            key={entry.id}
            logoUrl={logoUrl}
            onSelectUnit={(num) => jumpToUnit(num)}
          />
        );
      case 'authors':
        return <AuthorsPage key={entry.id} logoUrl={logoUrl} />;
      case 'welcome':
        return <WelcomePage key={entry.id} logoUrl={logoUrl} />;
      case 'divider':
        return (
          <SectionDividerPage
            key={entry.id}
            numberLabel={entry.numberLabel}
            title={entry.title}
            subtitle={entry.subtitle}
            logoUrl={logoUrl}
          />
        );
      case 'cards': {
        const unit = ALL_UNITS[entry.unitIndex];
        return (
          <IdiomCardPage
            key={entry.id}
            page={unit.pages[entry.pageIndex]}
            unitNumber={unit.unitNumber}
            bookPageNumber={entry.bookPage}
            showPhrasalVerb={showPhrasalVerb}
            logoUrl={logoUrl}
          />
        );
      }
      case 'practice': {
        const unit = ALL_UNITS[entry.unitIndex];
        return (
          <PracticePage
            key={entry.id}
            unit={unit}
            bookPageNumber={entry.bookPage}
            logoUrl={logoUrl}
            forceShowKey={showKeys}
            readOnlyPrint={forPrint}
          />
        );
      }
      case 'exam':
        return (
          <FinalExamPages
            key={entry.id}
            logoUrl={logoUrl}
            showKey={showKeys}
            readOnlyPrint={forPrint}
          />
        );
      case 'back':
        return <BackCoverPage key={entry.id} logoUrl={logoUrl} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F2EFE8] text-[#11203D] flex flex-col">
      {/* Hidden input for uploading replacement logo */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        onChange={handleLogoUpload}
        className="hidden"
      />

      {/* Top Bar — Strict 3-zone contract */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-6 py-3.5">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setView('book');
              setPageIdx(0);
            }}
            className="font-display text-lg font-extrabold tracking-tight text-[#0A224E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            KANARI English Idioms
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {(
              [
                ['book', 'Book'],
                ['units', 'Units'],
                ['exam', 'Final Exam'],
                ['audit', 'Audit'],
              ] as [ActiveView, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setView(key)}
                className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer border-b-2 ${
                  view === key
                    ? 'text-[#0A224E] border-[#C9972E]'
                    : 'border-transparent hover:text-[#0A224E]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => triggerPrint('all')}
              className="px-4 py-2 text-xs font-bold text-white bg-[#0A224E] rounded-lg hover:bg-[#13356E] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print PDF
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Strip */}
      <div className="no-print md:hidden bg-white border-b border-slate-200 px-3 py-2 flex items-center justify-center gap-1.5">
        {(
          [
            ['book', 'Book'],
            ['units', 'Units'],
            ['exam', 'Exam'],
            ['audit', 'Audit'],
          ] as [ActiveView, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setView(key)}
            className={`px-3 py-1.5 text-xs font-bold rounded-md whitespace-nowrap cursor-pointer ${
              view === key ? 'bg-[#0A224E] text-white' : 'text-slate-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Studio Workspace Controls Toolbar */}
      <div className="no-print border-b border-[#0A224E]/10 bg-[#FAF7F0] px-6 py-2.5">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Search idioms */}
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${TOTAL_IDIOMS} idioms or Arabic...`}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9972E]/50"
            />
            {searchMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-40 max-h-72 overflow-y-auto divide-y divide-slate-100">
                {searchMatches.map((m, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => jumpToUnit(m.unitNumber, false, m.pageIndex)}
                    className="w-full text-left px-3 py-2 hover:bg-[#FAF7F0] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0A224E]">{m.idiom}</span>
                      <span className="text-[10px] font-semibold text-slate-500 tabular-nums">
                        U{String(m.unitNumber).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-600">
                      {m.phrasalVerbAlt} · <span className="font-arabic">{m.arabic}</span>
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Toggles + Logo Replacement */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white border border-slate-200 font-semibold text-[#0A224E] cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={showPhrasalVerb}
                onChange={(e) => setShowPhrasalVerb(e.target.checked)}
                className="accent-[#0A224E]"
              />
              Phrasal Verb Notes
            </label>

            <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white border border-slate-200 font-semibold text-[#0A224E] cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={showKeys}
                onChange={(e) => setShowKeys(e.target.checked)}
                className="accent-[#1D7A3F]"
              />
              Answer Keys
            </label>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white border border-[#C9972E]/60 font-semibold text-[#0A224E] hover:bg-[#FCF6E6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#C9972E]" />
              Replace Logo
            </button>

            {logoUrl !== DEFAULT_LOGO && (
              <button
                type="button"
                onClick={resetLogo}
                className="p-1.5 rounded-md bg-white border border-slate-200 text-slate-600 hover:text-[#0A224E] cursor-pointer"
                title="Restore original KANARI logo"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content (hidden during full-book print) */}
      <main className={`flex-1 px-4 sm:px-6 py-6 sm:py-8 ${printMode === 'all' ? 'no-print' : ''}`}>
        {view === 'book' && (
          <div className="max-w-[920px] mx-auto space-y-5">
            {/* Compact Page Stepper */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white rounded-xl border border-slate-200 px-3.5 py-2">
              <button
                type="button"
                disabled={pageIdx === 0}
                onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-md border border-slate-200 text-[#0A224E] hover:bg-slate-50 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>

              <div className="flex items-center gap-2 min-w-0">
                <select
                  value={pageIdx}
                  onChange={(e) => setPageIdx(Number(e.target.value))}
                  aria-label="Jump to page"
                  className="text-xs font-bold text-[#0A224E] bg-[#FAF7F0] border border-slate-200 rounded-md px-2.5 py-1.5 max-w-[290px] sm:max-w-[400px] truncate cursor-pointer"
                >
                  {bookSequence.map((entry, idx) => (
                    <option key={entry.id} value={idx}>
                      {idx + 1}. {entry.label}
                    </option>
                  ))}
                </select>
                <span className="text-[11px] font-semibold text-slate-500 tabular-nums whitespace-nowrap hidden sm:inline">
                  {pageIdx + 1} / {bookSequence.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => triggerPrint('current')}
                  className="px-2.5 py-1.5 text-xs font-semibold rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap hidden sm:inline-flex items-center gap-1"
                  title="Print only this page"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Page
                </button>
                <button
                  type="button"
                  disabled={pageIdx === bookSequence.length - 1}
                  onClick={() => setPageIdx((i) => Math.min(bookSequence.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-md border border-slate-200 text-[#0A224E] hover:bg-slate-50 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Active Book Sheet */}
            {renderEntry(currentEntry, printMode === 'current')}
          </div>
        )}

        {view === 'units' && (
          <div className="max-w-6xl mx-auto space-y-6 pb-10">
            <div className="border-b border-[#0A224E]/12 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h1 className="font-display font-bold text-3xl text-[#0A224E]">
                  All 22 Units · 16 Idioms Each
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  {TOTAL_IDIOMS} proofread idioms · {TOTAL_EXERCISES} exercises · Every unit includes 4 illustrated card pages + 1 full practice & reading page.
                </p>
              </div>
              <p className="font-arabic text-sm font-bold text-[#0A224E]">
                اضغط على أي وحدة لفتح البطاقات أو التمارين مباشرة
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ALL_UNITS.map((u) => {
                const startP = getUnitStartPage(u.unitNumber);
                return (
                  <article
                    key={u.unitNumber}
                    className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3 hover:border-[#C9972E]/80 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1.5">
                        <span className="tabular-nums text-[#0A224E] font-bold">
                          Unit {String(u.unitNumber).padStart(2, '0')}
                        </span>
                        <span className="tabular-nums">p.{startP}–{startP + 4}</span>
                      </div>
                      <h2 className="text-sm font-extrabold text-[#0A224E] leading-snug">
                        {u.title}
                      </h2>
                      <p className="font-arabic text-xs font-semibold text-slate-600 mt-0.5">
                        {u.titleAr}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-2">
                        {u.pages.map((p) => p.title).join(' · ')}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => jumpToUnit(u.unitNumber, false, 0)}
                        className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-md bg-[#0A224E] text-white text-[11px] font-bold hover:bg-[#13356E] transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3 h-3" />
                        16 Cards
                      </button>
                      <button
                        type="button"
                        onClick={() => jumpToUnit(u.unitNumber, true)}
                        className="flex-1 px-2.5 py-1.5 rounded-md border border-[#C9972E] text-[#0A224E] text-[11px] font-bold hover:bg-[#FCF6E6] transition-colors cursor-pointer"
                      >
                        Practice (15 Qs)
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {view === 'exam' && (
          <div className="max-w-[920px] mx-auto space-y-4">
            <div className="no-print flex items-center justify-between gap-4 pb-2">
              <div>
                <h1 className="font-display font-bold text-2xl text-[#0A224E]">
                  Final Exam · Model A (30 Marks)
                </h1>
                <p className="text-xs text-slate-600">
                  Unified Model A header/footer, clean spacing, corrected typos, and full 6-section printable format.
                </p>
              </div>
              <button
                type="button"
                onClick={() => triggerPrint('current')}
                className="px-3.5 py-2 rounded-lg text-xs font-bold bg-[#0A224E] text-white hover:bg-[#13356E] cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Exam
              </button>
            </div>
            <FinalExamPages logoUrl={logoUrl} showKey={showKeys} readOnlyPrint={printMode === 'current'} />
          </div>
        )}

        {view === 'audit' && <AuditPanel />}
      </main>

      {/* Full Book Print Container — only rendered when user triggers full PDF export */}
      {printMode === 'all' && (
        <div className="print-only">
          {bookSequence.map((entry) => renderEntry(entry, true))}
        </div>
      )}

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200/80 bg-white px-6 py-4 text-xs text-slate-500">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>KANARI DESIGN · English Idioms Part 2 (Revised Edition) · By Layla Al-Siyaghi</span>
          <span className="tabular-nums">22 Units · {TOTAL_IDIOMS} Idioms · {TOTAL_EXERCISES} Practice Questions</span>
        </div>
      </footer>
    </div>
  );
}
