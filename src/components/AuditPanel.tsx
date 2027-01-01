import { useState } from 'react';
import { BookCheck, CopyCheck, FileWarning, Layers, Sparkles, Type } from 'lucide-react';
import { AUDIT_FIXES } from '../data/bookMeta';
import { ALL_UNITS, TOTAL_EXERCISES, TOTAL_IDIOMS } from '../data';
import type { AuditFix } from '../types/book';

const CATEGORY_META: Record<
  AuditFix['category'],
  { label: string; labelAr: string; icon: typeof Layers }
> = {
  structure: { label: '16-Item Structure', labelAr: 'تقسيم ١٦ تعبير', icon: Layers },
  phrasal: { label: 'Phrasal Verbs', labelAr: 'بدائل الأفعال المركبة', icon: Sparkles },
  duplicate: { label: 'Duplicates Removed', labelAr: 'حذف المكرر', icon: CopyCheck },
  quiz: { label: 'Quizzes Rebuilt', labelAr: 'إصلاح الاختبارات', icon: FileWarning },
  typo: { label: 'Typos & Grammar', labelAr: 'تصحيح الأخطاء', icon: Type },
  brand: { label: 'Brand & TOC', labelAr: 'الهوية والفهرس', icon: BookCheck },
};

export function AuditPanel() {
  const [filter, setFilter] = useState<'all' | AuditFix['category']>('all');

  const cardNotes = ALL_UNITS.flatMap((u) =>
    u.pages.flatMap((p) =>
      p.cards
        .filter((c) => c.fixNote)
        .map((c) => ({ unit: u.unitNumber, idiom: c.idiom, note: c.fixNote! })),
    ),
  );

  const visibleFixes =
    filter === 'all' ? AUDIT_FIXES : AUDIT_FIXES.filter((f) => f.category === filter);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Summary Header */}
      <div className="border-b border-[#0A224E]/12 pb-6">
        <p className="text-xs font-semibold text-[#C9972E] tracking-wide mb-1">
          Editorial & Linguistic Audit Report · تقرير المراجعة والتدقيق
        </p>
        <h1 className="font-display font-bold text-3xl text-[#0A224E] text-balance">
          Every defect spotted in the 108-page PDF — repaired & upgraded
        </h1>
        <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed font-arabic text-right ml-auto">
          تم الحفاظ على هوية كتاب <strong>KANARI DESIGN</strong> وترتيب الوحدات والرسوم الأصلية
          بالكامل، مع إعادة تنظيم المحتوى إلى مجموعات من <strong>16 تعبيراً</strong> يتبع كل منها
          صفحة تمارين متوازنة (5+5+5) ونص تطبيقي كامل يضم الـ16 عبارة وإضافة بدائل{' '}
          <strong>phrasal verbs</strong> الطبيعية لكل بطاقة.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-6 pt-5 border-t border-slate-200/80">
          <div>
            <p className="text-2xl font-extrabold text-[#0A224E] tabular-nums">{TOTAL_IDIOMS}</p>
            <p className="text-xs text-slate-600 font-medium">Proofread idioms (22 × 16)</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#0A224E] tabular-nums">{TOTAL_EXERCISES}</p>
            <p className="text-xs text-slate-600 font-medium">Balanced practice questions</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#0A224E] tabular-nums">22</p>
            <p className="text-xs text-slate-600 font-medium">16-idiom applied passages</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#1D7A3F] tabular-nums">3</p>
            <p className="text-xs text-slate-600 font-medium">Duplicate pages removed</p>
          </div>
        </div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#E9E4D8] p-1 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            filter === 'all'
              ? 'bg-white text-[#0A224E] shadow-xs'
              : 'text-slate-600 hover:text-[#0A224E]'
          }`}
        >
          All Fixes ({AUDIT_FIXES.length})
        </button>
        {(Object.keys(CATEGORY_META) as AuditFix['category'][]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              filter === cat
                ? 'bg-white text-[#0A224E] shadow-xs'
                : 'text-slate-600 hover:text-[#0A224E]'
            }`}
          >
            {CATEGORY_META[cat].label}
          </button>
        ))}
      </div>

      {/* Fixes List */}
      <div className="space-y-4">
        {visibleFixes.map((item) => {
          const meta = CATEGORY_META[item.category];
          const Icon = meta.icon;
          return (
            <article
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0A224E]">
                  <Icon className="w-4 h-4 text-[#C9972E] shrink-0" />
                  <span>{meta.label}</span>
                  <span className="text-slate-300">·</span>
                  <span className="text-slate-600 font-medium text-xs">
                    {item.originalLocation}
                  </span>
                </div>
                <span className="font-arabic text-xs font-bold text-[#0A224E]/80 shrink-0">
                  {meta.labelAr}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4 text-[13px] leading-relaxed">
                <div>
                  <p className="text-[11px] font-bold text-rose-700 mb-1">Original Issue</p>
                  <p className="text-slate-700">{item.issue}</p>
                  <p className="font-arabic text-xs text-slate-600 mt-1.5">{item.issueAr}</p>
                </div>
                <div className="md:border-l md:border-slate-100 md:pl-4">
                  <p className="text-[11px] font-bold text-[#1D7A3F] mb-1">Applied Fix</p>
                  <p className="text-slate-800 font-medium">{item.fix}</p>
                  <p className="font-arabic text-xs text-[#0A224E] font-semibold mt-1.5">
                    {item.fixAr}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Card-level Typo & Variant Notes */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 bg-[#FAF7EF]">
          <h2 className="text-sm font-bold text-[#0A224E]">
            Card-Level Corrections & Cross-References ({cardNotes.length})
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {cardNotes.map((note, idx) => (
            <div key={idx} className="px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs">
              <span className="font-bold text-[#0A224E] tabular-nums w-16 shrink-0">
                Unit {String(note.unit).padStart(2, '0')}
              </span>
              <span className="font-bold text-slate-900 w-56 shrink-0">{note.idiom}</span>
              <span className="text-slate-600 flex-1">{note.note}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
