import React, { useState } from 'react';
import { Layers, Volume2, Trash2, RotateCw, CheckCircle2 } from 'lucide-react';
import { FlashcardItem } from '../types';

interface FlashcardsPageProps {
  allCards: FlashcardItem[];
  dueCards: FlashcardItem[];
  onSpeak: (text: string) => void;
  onGrade: (id: string, quality: number) => void;
  onRemove: (id: string) => void;
}

export const FlashcardsPage: React.FC<FlashcardsPageProps> = ({
  allCards,
  dueCards,
  onSpeak,
  onGrade,
  onRemove,
}) => {
  const [flipped, setFlipped] = useState(false);
  const [viewAll, setViewAll] = useState(false);

  const currentCard = dueCards[0];

  const handleGrade = (q: number) => {
    if (!currentCard) return;
    onGrade(currentCard.id, q);
    setFlipped(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Flashcards Lặp Lại Ngắt Quãng (SRS — SM-2)
            </h1>
            <p className="text-xs text-slate-500">
              Cần ôn hôm nay: <strong>{dueCards.length}</strong> thẻ • Tổng kho của bạn: <strong>{allCards.length}</strong> thẻ
            </p>
          </div>
        </div>
        <button
          onClick={() => setViewAll((v) => !v)}
          className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold hover:bg-slate-50 dark:border-slate-700"
        >
          {viewAll ? '← Quay lại chế độ Ôn thẻ' : `Quản lý tất cả (${allCards.length})`}
        </button>
      </div>

      {!viewAll ? (
        currentCard ? (
          <div className="mx-auto max-w-xl space-y-4">
            <div
              onClick={() => setFlipped((f) => !f)}
              className="flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-brand-200 bg-white p-8 text-center shadow-md transition hover:border-brand-400 dark:border-brand-800 dark:bg-slate-900"
            >
              <span className="mb-3 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-500 dark:bg-slate-800">
                {currentCard.source}
              </span>

              {!flipped ? (
                <>
                  <div className="text-2xl font-extrabold text-brand-700 dark:text-brand-300">
                    {currentCard.term}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeak(currentCard.term);
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-700 hover:bg-brand-100 dark:bg-brand-900/40 dark:text-brand-200"
                  >
                    <Volume2 className="h-4 w-4" /> Nghe phát âm
                  </button>
                  <div className="mt-6 flex items-center gap-1 text-xs text-slate-400">
                    <RotateCw className="h-3.5 w-3.5" /> Bấm vào thẻ để lật xem nghĩa & ví dụ
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {currentCard.meaningVi}
                  </div>
                  {currentCard.meaningEn && (
                    <div className="text-xs text-slate-500">({currentCard.meaningEn})</div>
                  )}
                  <div className="rounded-xl bg-slate-50 p-3 text-xs italic text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    E.g. {currentCard.example}
                  </div>
                </div>
              )}
            </div>

            {flipped && (
              <div className="grid grid-cols-4 gap-2">
                <button
                  onClick={() => handleGrade(1)}
                  className="rounded-xl bg-rose-100 py-3 text-xs font-bold text-rose-800 hover:bg-rose-200 dark:bg-rose-950/60 dark:text-rose-200"
                >
                  Quên (Ôn lại ngay)
                </button>
                <button
                  onClick={() => handleGrade(3)}
                  className="rounded-xl bg-amber-100 py-3 text-xs font-bold text-amber-800 hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-200"
                >
                  Khó (1 ngày)
                </button>
                <button
                  onClick={() => handleGrade(4)}
                  className="rounded-xl bg-emerald-100 py-3 text-xs font-bold text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200"
                >
                  Tốt ({Math.max(3, currentCard.interval * 2)} ngày)
                </button>
                <button
                  onClick={() => handleGrade(5)}
                  className="rounded-xl bg-sky-100 py-3 text-xs font-bold text-sky-800 hover:bg-sky-200 dark:bg-sky-950/60 dark:text-sky-200"
                >
                  Rất dễ
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="mx-auto max-w-lg rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center dark:border-emerald-900 dark:bg-emerald-950/20">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h2 className="mt-3 text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
              Bạn đã hoàn thành toàn bộ thẻ đến hạn hôm nay!
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Hãy vào mục 1000 Collocations hoặc 80 Writing Collocations bấm nút "Lưu thẻ" để nạp thêm cụm từ mới nhé.
            </p>
          </div>
        )
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {allCards.map((c) => (
            <div
              key={c.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="text-sm font-bold text-brand-700 dark:text-brand-300">{c.term}</div>
                <div className="text-xs font-medium text-slate-800 dark:text-slate-200">{c.meaningVi}</div>
                <div className="mt-1 text-[11px] text-slate-400">{c.source}</div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => onSpeak(c.term)} className="p-1.5 text-slate-400 hover:text-brand-600">
                  <Volume2 className="h-4 w-4" />
                </button>
                <button onClick={() => onRemove(c.id)} className="p-1.5 text-slate-400 hover:text-rose-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
