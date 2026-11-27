import React from 'react';
import { CheckCircle2, Circle, Clock, ArrowRight, Compass } from 'lucide-react';
import { LEARNING_ROADMAP } from '../data/roadmap';
import { NavSection } from '../types';

interface RoadmapPageProps {
  completedIds: string[];
  onToggleComplete: (id: string) => void;
  onNavigate: (section: NavSection, itemId?: number | string) => void;
}

export const RoadmapPage: React.FC<RoadmapPageProps> = ({
  completedIds,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-brand-100 p-2.5 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
            <Compass className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Lộ Trình 8 Tuần Cho Người Mới Bắt Đầu
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Kết hợp đồng bộ 100% nội dung 4 tài liệu IELTS Toddler + Collocations + 44 âm IPA + 20 tình huống Giao tiếp thực tế theo trình tự dễ → khó.
            </p>
          </div>
        </div>

        {/* Daily 60-Min Study Formula */}
        <div className="mt-5 grid gap-3 rounded-xl border border-brand-200 bg-brand-50/50 p-4 text-xs dark:border-brand-900 dark:bg-brand-950/20 sm:grid-cols-4">
          <div className="rounded-lg bg-white p-3 shadow-sm dark:bg-slate-900">
            <div className="font-extrabold text-brand-700 dark:text-brand-300">1. Khởi động (10 phút)</div>
            <div className="mt-1 text-slate-600 dark:text-slate-300">Ôn Flashcards SRS đến hạn + luyện 3–4 âm IPA hoặc 5 câu Phản xạ 5 giây.</div>
          </div>
          <div className="rounded-lg bg-white p-3 shadow-sm dark:bg-slate-900">
            <div className="font-extrabold text-brand-700 dark:text-brand-300">2. Nạp Collocations (15 phút)</div>
            <div className="mt-1 text-slate-600 dark:text-slate-300">Học 1 bài 1000 Collocations (nghe + bấm cụm từ xem nghĩa + làm Quiz).</div>
          </div>
          <div className="rounded-lg bg-white p-3 shadow-sm dark:bg-slate-900">
            <div className="font-extrabold text-brand-700 dark:text-brand-300">3. Kỹ năng IELTS (25 phút)</div>
            <div className="mt-1 text-slate-600 dark:text-slate-300">Luân phiên mỗi ngày 1 kỹ năng: Listening / Reading / Speaking / Writing.</div>
          </div>
          <div className="rounded-lg bg-white p-3 shadow-sm dark:bg-slate-900">
            <div className="font-extrabold text-brand-700 dark:text-brand-300">4. Nói thành tiếng (10 phút)</div>
            <div className="mt-1 text-slate-600 dark:text-slate-300">Nhập vai 1 tình huống Roleplay (Tầng 1 → Tầng 3) hoặc Shadowing nhại giọng.</div>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {LEARNING_ROADMAP.map((week) => {
          const doneInWeek = week.tasks.filter((t) => completedIds.includes(t.id)).length;
          return (
            <div
              key={week.week}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    Tuần {week.week} • {week.phase}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{week.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{week.goalVi}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {doneInWeek}/{week.tasks.length} hoàn thành
                </span>
              </div>

              <div className="space-y-2.5">
                {week.tasks.map((task) => {
                  const isDone = completedIds.includes(task.id);
                  return (
                    <div
                      key={task.id}
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 transition ${
                        isDone
                          ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                          : 'border-slate-200/80 bg-slate-50/50 hover:border-brand-300 dark:border-slate-800 dark:bg-slate-800/30'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => onToggleComplete(task.id)}
                          className="mt-0.5 text-brand-600 hover:scale-110 transition"
                          title="Đánh dấu hoàn thành"
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          ) : (
                            <Circle className="h-5 w-5 text-slate-400" />
                          )}
                        </button>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-brand-100/80 px-2 py-0.5 text-[11px] font-bold text-brand-800 dark:bg-brand-900/50 dark:text-brand-200">
                              {task.tag}
                            </span>
                            <span
                              className={`text-sm font-semibold ${
                                isDone ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'
                              }`}
                            >
                              {task.label}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {task.labelVi}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-xs text-slate-500">
                          <Clock className="h-3.5 w-3.5" />
                          {task.durationMin}p
                        </span>
                        <button
                          onClick={() => onNavigate(task.section, task.itemId)}
                          className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700"
                        >
                          <span>Vào học</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
