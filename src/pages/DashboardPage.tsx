import React from 'react';
import {
  Flame,
  BookOpen,
  Mic,
  PenTool,
  Headphones,
  FileText,
  Sparkles,
  MessageCircle,
  Layers,
  ArrowRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { AppProgress, NavSection, UserSettings } from '../types';
import { LEARNING_ROADMAP } from '../data/roadmap';

interface DashboardPageProps {
  progress: AppProgress;
  settings: UserSettings;
  dueFlashcardsCount: number;
  onNavigate: (section: NavSection, itemId?: number | string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  settings,
  dueFlashcardsCount,
  onNavigate,
}) => {
  const totalLessons = 50 + 7 + 7 + 6 + 7 + 8; // 1000col + Sp + Wr + Li + Re + Scenarios
  const completedCount = progress.completedIds.length;
  const percent = Math.min(100, Math.round((completedCount / totalLessons) * 100));

  // Find next uncompleted roadmap task
  const nextTasks = LEARNING_ROADMAP.flatMap((w) => w.tasks)
    .filter((t) => !progress.completedIds.includes(t.id))
    .slice(0, 3);

  const books = [
    {
      title: 'Toddler Speaking (7 Units)',
      desc: 'Cấu trúc Part 1–3, từ vựng, bài mẫu & thu âm 2 phút',
      section: 'speaking' as NavSection,
      icon: Mic,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
    },
    {
      title: 'Toddler Writing (7 Units)',
      desc: 'Paraphrase, Task 2 Essays, Biểu đồ, Maps & Process',
      section: 'writing' as NavSection,
      icon: PenTool,
      color: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800',
    },
    {
      title: 'Toddler Listening (6 Lessons)',
      desc: 'Nghe chữ cái/số, Form/Table, Bản đồ & Note Completion',
      section: 'listening' as NavSection,
      icon: Headphones,
      color: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-800',
    },
    {
      title: 'Toddler Reading (7 Lessons)',
      desc: 'Đọc chia đôi màn hình, highlight & chỉ dẫn chứng',
      section: 'reading' as NavSection,
      icon: FileText,
      color: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
    },
    {
      title: '1000 English Collocations (50 bài)',
      desc: 'Học 10 phút/ngày qua ngữ cảnh + 50 bài Quiz có đáp án',
      section: 'collocations1000' as NavSection,
      icon: BookOpen,
      color: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800',
    },
    {
      title: '80 Useful Writing Collocations',
      desc: '79 cụm học thuật cốt lõi + mở rộng Tham khảo & ráp câu',
      section: 'collocations80' as NavSection,
      icon: Sparkles,
      color: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-teal-700 p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Hệ thống học 4 tài liệu IELTS Toddler & Giao tiếp thực tế</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Chào mừng bạn đến với Datio Fluency Lab!
            </h1>
            <p className="text-sm text-brand-50/90 sm:text-base">
              {settings.showVietnamese
                ? 'Học chắc từng bước từ người mới bắt đầu: 25 phút mỗi ngày kết hợp Từ vựng cụm (Collocations), 4 kỹ năng cốt lõi và Nhập vai giao tiếp thực tế.'
                : 'Master all 4 IELTS Toddler & Collocations books step by step with daily micro-sessions and real-life speaking roleplays.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('roadmap')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-brand-800 shadow-sm transition hover:bg-brand-50"
              >
                <span>Xem Lộ trình 8 tuần</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('fluency')}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-900/40 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-brand-900/60"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Luyện Giao tiếp Thực tế ngay</span>
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 lg:w-80">
            <div className="rounded-xl bg-white/15 p-3.5 text-center backdrop-blur-sm">
              <Flame className="mx-auto mb-1 h-5 w-5 text-amber-300" />
              <div className="text-2xl font-extrabold">{progress.streakDays}</div>
              <div className="text-[11px] text-brand-100">Ngày liên tiếp</div>
            </div>
            <div className="rounded-xl bg-white/15 p-3.5 text-center backdrop-blur-sm">
              <CheckCircle2 className="mx-auto mb-1 h-5 w-5 text-emerald-200" />
              <div className="text-2xl font-extrabold">{percent}%</div>
              <div className="text-[11px] text-brand-100">Tiến độ tổng</div>
            </div>
            <div className="rounded-xl bg-white/15 p-3.5 text-center backdrop-blur-sm">
              <Layers className="mx-auto mb-1 h-5 w-5 text-sky-200" />
              <div className="text-2xl font-extrabold">{dueFlashcardsCount}</div>
              <div className="text-[11px] text-brand-100">Thẻ cần ôn</div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Recommended Plan */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Nhiệm vụ đề xuất hôm nay (~25–30 phút)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Đi theo thứ tự này để không bị ngợp và nắm chắc toàn bộ 4 tài liệu
              </p>
            </div>
            <button
              onClick={() => onNavigate('roadmap')}
              className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
            >
              Xem tất cả →
            </button>
          </div>
          <div className="space-y-3">
            {nextTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => onNavigate(task.section, task.itemId)}
                className="group flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 transition hover:border-brand-400 hover:bg-brand-50/40 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-brand-600"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-brand-100 px-2.5 py-1 text-xs font-bold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">
                    {task.tag}
                  </span>
                  <div>
                    <div className="font-semibold text-slate-800 group-hover:text-brand-700 dark:text-slate-100 dark:group-hover:text-brand-300">
                      {task.label}
                    </div>
                    {settings.showVietnamese && (
                      <div className="text-xs text-slate-500 dark:text-slate-400">{task.labelVi}</div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{task.durationMin}p</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Flashcard & Fluency Shortcut */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Ôn tập & Phản xạ nhanh
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Duy trì trí nhớ dài hạn bằng Flashcard SRS và luyện nói phản xạ 5 giây.
            </p>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('flashcards')}
              className="flex w-full items-center justify-between rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-left transition hover:bg-amber-100/80 dark:border-amber-900/60 dark:bg-amber-950/30"
            >
              <div>
                <div className="text-sm font-bold text-amber-900 dark:text-amber-200">
                  Flashcard SRS ({dueFlashcardsCount} thẻ đến hạn)
                </div>
                <div className="text-xs text-amber-700/90 dark:text-amber-300/80">
                  Tổng kho của bạn: {progress.flashcards.length} cụm từ
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-amber-700 dark:text-amber-300" />
            </button>
            <button
              onClick={() => onNavigate('fluency')}
              className="flex w-full items-center justify-between rounded-xl border border-brand-200 bg-brand-50/80 p-4 text-left transition hover:bg-brand-100/80 dark:border-brand-900/60 dark:bg-brand-950/30"
            >
              <div>
                <div className="text-sm font-bold text-brand-900 dark:text-brand-200">
                  Phòng Giao tiếp Thực tế
                </div>
                <div className="text-xs text-brand-700/90 dark:text-brand-300/80">
                  8 kịch bản Roleplay + Shadowing + Phản xạ 5s
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-brand-700 dark:text-brand-300" />
            </button>
          </div>
        </div>
      </div>

      {/* All 4 Books Grid */}
      <div>
        <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
          Trọn bộ 4 tài liệu trong thư mục học tập
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((b) => {
            const Icon = b.icon;
            return (
              <button
                key={b.title}
                onClick={() => onNavigate(b.section)}
                className={`flex flex-col items-start gap-2 rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md ${b.color}`}
              >
                <Icon className="h-6 w-6" />
                <div className="text-base font-bold">{b.title}</div>
                <div className="text-xs opacity-85">{b.desc}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
