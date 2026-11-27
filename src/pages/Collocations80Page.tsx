import React, { useState, useMemo } from 'react';
import { Volume2, BookmarkPlus, Search, Sparkles, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { WRITING_COLLOCATIONS_80, WRITING_COLLOCATION_CATEGORIES } from '../data/writingCollocations';
import { UserSettings } from '../types';

interface Collocations80PageProps {
  settings: UserSettings;
  savedTerms: string[];
  onSpeak: (text: string) => void;
  onAddFlashcard: (item: { id: string; term: string; meaningVi: string; example: string; source: string }) => void;
}

export const Collocations80Page: React.FC<Collocations80PageProps> = ({
  settings,
  savedTerms,
  onSpeak,
  onAddFlashcard,
}) => {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [expandedRefs, setExpandedRefs] = useState<Record<number, boolean>>({ 1: true, 2: true, 3: true });
  const [drillMode, setDrillMode] = useState(false);
  const [drillIdx, setDrillIdx] = useState(0);
  const [showDrillAns, setShowDrillAns] = useState(false);

  const filtered = useMemo(() => {
    return WRITING_COLLOCATIONS_80.filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        item.phrase.toLowerCase().includes(q) ||
        item.meaningVi.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [category, search]);

  const currentDrill = filtered[drillIdx % Math.max(filtered.length, 1)];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-100 p-2.5 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                80 Useful Collocations for Writing
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Toàn bộ 79 mục chính + phần Tham khảo mở rộng từ tài liệu gốc (IELTS Writing Task 2).
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setDrillMode((d) => !d);
              setShowDrillAns(false);
            }}
            className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700"
          >
            {drillMode ? '← Quay lại Danh sách' : 'Luyện Dịch Câu Nhanh'}
          </button>
        </div>

        {/* Filter & Search */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {WRITING_COLLOCATION_CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setCategory(c.id);
                  setDrillIdx(0);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  category === c.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm cụm từ hoặc nghĩa..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>
      </div>

      {drillMode && currentDrill ? (
        <div className="mx-auto max-w-2xl rounded-2xl border border-brand-200 bg-white p-6 shadow-md dark:border-brand-800 dark:bg-slate-900">
          <div className="mb-2 text-xs font-bold uppercase text-brand-600">
            Luyện nhớ cụm từ #{currentDrill.id} ({drillIdx + 1}/{filtered.length})
          </div>
          <div className="rounded-xl bg-amber-50 p-4 text-base font-bold text-amber-950 dark:bg-amber-950/40 dark:text-amber-200">
            Nghĩa tiếng Việt: {currentDrill.meaningVi}
          </div>
          <p className="mt-3 text-sm text-slate-500">
            Thử nói hoặc nghĩ ra cụm Collocation tiếng Anh tương ứng, sau đó bấm xem đáp án:
          </p>
          {showDrillAns ? (
            <div className="mt-4 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
              <div className="flex items-center justify-between">
                <span className="text-lg font-extrabold text-emerald-800 dark:text-emerald-200">
                  {currentDrill.phrase}
                </span>
                <button
                  onClick={() => onSpeak(currentDrill.phrase)}
                  className="rounded-lg bg-white p-2 text-emerald-700 shadow-sm hover:bg-emerald-100 dark:bg-slate-800"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <div className="text-sm italic text-slate-700 dark:text-slate-300">
                e.g. {currentDrill.example}
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowDrillAns(true)}
              className="mt-4 w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white hover:bg-slate-800 dark:bg-brand-600"
            >
              Hiện đáp án & Nghe phát âm
            </button>
          )}
          <div className="mt-4 flex justify-between">
            <button
              onClick={() => {
                setDrillIdx((i) => (i - 1 + filtered.length) % filtered.length);
                setShowDrillAns(false);
              }}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700"
            >
              ← Câu trước
            </button>
            <button
              onClick={() => {
                setDrillIdx((i) => (i + 1) % filtered.length);
                setShowDrillAns(false);
              }}
              className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
            >
              Câu tiếp theo →
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const isSaved = savedTerms.includes(item.phrase);
            const hasRefs = item.references && item.references.length > 0;
            const isOpen = !!expandedRefs[item.id];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="rounded-md bg-brand-100 px-2 py-0.5 text-xs font-extrabold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">
                        #{item.id}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {item.phrase}
                      </h3>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        onClick={() => onSpeak(item.phrase)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-slate-800"
                        title="Nghe phát âm"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() =>
                          onAddFlashcard({
                            id: `wcol-${item.id}`,
                            term: item.phrase,
                            meaningVi: item.meaningVi,
                            example: item.example,
                            source: `80 Writing Collocations #${item.id}`,
                          })
                        }
                        className={`rounded-lg p-1.5 transition ${
                          isSaved
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                            : 'text-slate-500 hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-slate-800'
                        }`}
                        title={isSaved ? 'Đã lưu vào Flashcards' : 'Lưu vào Flashcards SRS'}
                      >
                        {isSaved ? <Check className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {settings.showVietnamese && (
                    <div className="mt-1.5 text-sm font-medium text-brand-700 dark:text-brand-300">
                      → {item.meaningVi}
                    </div>
                  )}

                  <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                    <button
                      onClick={() => onSpeak(item.example)}
                      className="mt-0.5 shrink-0 text-brand-600 hover:text-brand-800"
                      title="Nghe câu ví dụ"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                    <span>{item.example}</span>
                  </div>

                  {hasRefs && (
                    <div className="mt-3">
                      <button
                        onClick={() => setExpandedRefs((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                        className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline dark:text-amber-400"
                      >
                        <span>Tham khảo mở rộng ({item.references!.length} cụm)</span>
                        {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </button>
                      {isOpen && (
                        <ul className="mt-2 space-y-1.5 rounded-xl border border-amber-200/70 bg-amber-50/50 p-3 text-xs dark:border-amber-900/50 dark:bg-amber-950/20">
                          {item.references!.map((r, rIdx) => (
                            <li key={rIdx} className="flex items-start justify-between gap-2">
                              <div>
                                <span className="font-bold text-slate-800 dark:text-slate-100">{r.phrase}</span>
                                {settings.showVietnamese && (
                                  <span className="text-slate-600 dark:text-slate-400">: {r.meaningVi}</span>
                                )}
                              </div>
                              <button
                                onClick={() => onSpeak(r.phrase)}
                                className="shrink-0 text-amber-700 hover:text-amber-900 dark:text-amber-400"
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
