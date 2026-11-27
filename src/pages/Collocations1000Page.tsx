import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Volume2,
  BookmarkPlus,
  Check,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Search,
  Headphones,
} from 'lucide-react';
import { COLLOCATIONS_1000_LESSONS, COLLOCATIONS_1000_GROUPS } from '../data/collocations1000';
import { RichText } from '../components/RichText';
import { UserSettings } from '../types';
import { checkAnswerMatch } from '../utils/srs';

interface Collocations1000PageProps {
  initialLesson?: number;
  settings: UserSettings;
  completedIds: string[];
  savedTerms: string[];
  onSpeak: (text: string) => void;
  onAddFlashcard: (item: {
    id: string;
    term: string;
    meaningVi: string;
    meaningEn?: string;
    example: string;
    source: string;
  }) => void;
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

export const Collocations1000Page: React.FC<Collocations1000PageProps> = ({
  initialLesson,
  settings,
  completedIds,
  savedTerms,
  onSpeak,
  onAddFlashcard,
  onSaveQuizScore,
}) => {
  const [selectedLessonNum, setSelectedLessonNum] = useState<number>(initialLesson || 1);
  const [groupFilter, setGroupFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'story' | 'vocab' | 'quiz'>('story');
  const [selectedPhrase, setSelectedPhrase] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const filteredLessons = useMemo(() => {
    return COLLOCATIONS_1000_LESSONS.filter((l) => {
      const matchGroup = groupFilter === 'all' || l.group === groupFilter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.titleVi.toLowerCase().includes(q) ||
        String(l.lesson) === q;
      return matchGroup && matchSearch;
    });
  }, [groupFilter, search]);

  const lesson =
    COLLOCATIONS_1000_LESSONS.find((l) => l.lesson === selectedLessonNum) ||
    COLLOCATIONS_1000_LESSONS[0];

  const handleSelectLesson = (num: number) => {
    setSelectedLessonNum(num);
    setSelectedPhrase(null);
    setAnswers({});
    setSubmitted(false);
    setActiveTab('story');
  };

  const matchedCollocation = useMemo(() => {
    if (!selectedPhrase) return null;
    const norm = selectedPhrase.toLowerCase().trim();
    const exact = lesson.collocations.find((c) => c.phrase.toLowerCase() === norm);
    if (exact) return exact;
    const words = norm.split(/\s+/).filter((w) => w.length > 3);
    return (
      lesson.collocations.find((c) => {
        const cp = c.phrase.toLowerCase();
        return cp.includes(norm) || norm.includes(cp) || (words.length > 0 && words.every((w) => cp.includes(w.slice(0, 4))));
      }) || null
    );
  }, [selectedPhrase, lesson]);

  const handleSubmitQuiz = () => {
    let score = 0;
    lesson.quiz.forEach((q) => {
      if (checkAnswerMatch(answers[q.id] || '', q.answer)) score += 1;
    });
    setSubmitted(true);
    onSaveQuizScore(`c1000-l${lesson.lesson}`, score, lesson.quiz.length);
  };

  const correctCount = submitted
    ? lesson.quiz.filter((q) => checkAnswerMatch(answers[q.id] || '', q.answer)).length
    : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Lesson Sidebar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
        <div className="mb-3 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-brand-600" />
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            50 Bài 1000 Collocations
          </h2>
        </div>

        <div className="relative mb-3">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm bài (ví dụ: Family, 15...)"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          {COLLOCATIONS_1000_GROUPS.map((g) => (
            <button
              key={g.id}
              onClick={() => setGroupFilter(g.id)}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                groupFilter === g.id
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="max-h-[540px] space-y-1.5 overflow-y-auto pr-1">
          {filteredLessons.map((l) => {
            const isSelected = l.lesson === lesson.lesson;
            const isDone = completedIds.includes(`c1000-l${l.lesson}`);
            return (
              <button
                key={l.lesson}
                onClick={() => handleSelectLesson(l.lesson)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition ${
                  isSelected
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div>
                  <div className="font-bold">
                    Lesson {l.lesson}: {l.title}
                  </div>
                  {settings.showVietnamese && (
                    <div className={`text-[11px] ${isSelected ? 'text-brand-100' : 'text-slate-500'}`}>
                      {l.titleVi}
                    </div>
                  )}
                </div>
                {isDone && (
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${isSelected ? 'text-emerald-200' : 'text-emerald-500'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Lesson Content */}
      <div className="space-y-4 lg:col-span-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                10 Minutes a Day • Lesson {lesson.lesson} / 50
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {lesson.title}
              </h1>
              {settings.showVietnamese && (
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {lesson.titleVi}
                </p>
              )}
              {lesson.linkedUnits && lesson.linkedUnits.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {lesson.linkedUnits.map((u) => (
                    <span
                      key={u}
                      className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
                    >
                      Liên kết: {u}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => onSpeak(lesson.paragraphs.join(' '))}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-100 dark:bg-brand-900/40 dark:text-brand-200 dark:ring-brand-800"
            >
              <Headphones className="h-4 w-4" />
              <span>Nghe cả bài đọc</span>
            </button>
          </div>

          {/* Sub-tabs */}
          <div className="mt-4 flex gap-2">
            {[
              { id: 'story', label: '1. Bài đọc ngữ cảnh' },
              { id: 'vocab', label: `2. Cụm từ trọng tâm (${lesson.collocations.length})` },
              { id: 'quiz', label: `3. Bài tập Quiz (${lesson.quiz.length} câu)` },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  activeTab === t.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Story Reader */}
          {activeTab === 'story' && (
            <div className="mt-5 space-y-4">
              <div className="rounded-xl bg-brand-50/70 p-3 text-xs text-brand-800 dark:bg-brand-950/30 dark:text-brand-200">
                💡 <strong>Mẹo học hiệu quả:</strong> Bấm trực tiếp vào bất kỳ cụm từ{' '}
                <span className="font-bold underline">màu xanh</span> nào để nghe phát âm chuẩn, xem nghĩa tiếng Việt ngay lập tức và lưu Flashcard!
              </div>

              {selectedPhrase && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-brand-300 bg-brand-50/80 p-3.5 shadow-sm dark:border-brand-700 dark:bg-brand-950/40">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-brand-800 dark:text-brand-200">
                        {matchedCollocation?.phrase || selectedPhrase}
                      </span>
                      <button
                        onClick={() => onSpeak(selectedPhrase)}
                        className="rounded-md bg-white p-1 text-brand-600 shadow-sm hover:bg-brand-100 dark:bg-slate-800"
                        title="Nghe lại"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {matchedCollocation ? (
                      <div className="mt-1 text-xs">
                        {settings.showVietnamese && (
                          <span className="font-bold text-slate-900 dark:text-white">
                            → {matchedCollocation.meaningVi}
                          </span>
                        )}
                        <span className="ml-2 text-slate-500 dark:text-slate-400">
                          ({matchedCollocation.meaningEn})
                        </span>
                      </div>
                    ) : (
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        Cụm collocation tự nhiên trong Lesson {lesson.lesson} — bấm Lưu thẻ để ôn tập theo SRS.
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      onAddFlashcard({
                        id: `c1000-${lesson.lesson}-tap-${selectedPhrase.toLowerCase().replace(/\s+/g, '-')}`,
                        term: matchedCollocation?.phrase || selectedPhrase,
                        meaningVi: matchedCollocation?.meaningVi || `Cụm từ bài ${lesson.lesson}: ${lesson.titleVi}`,
                        meaningEn: matchedCollocation?.meaningEn,
                        example: lesson.paragraphs[0].replace(/\*\*/g, ''),
                        source: `1000 Collocations — Lesson ${lesson.lesson}`,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-700"
                  >
                    <BookmarkPlus className="h-3.5 w-3.5" /> Lưu Flashcard
                  </button>
                </div>
              )}

              {lesson.paragraphs.map((p, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-xl border border-slate-100 bg-warm-50/60 p-4 text-[15px] leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-100"
                >
                  <button
                    onClick={() => onSpeak(p)}
                    className="float-right ml-2 rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-brand-600 dark:hover:bg-slate-700"
                    title="Nghe đoạn này"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <RichText text={p} onSpeak={onSpeak} onSelectPhrase={setSelectedPhrase} />
                </div>
              ))}
              <div className="flex justify-end">
                <button
                  onClick={() => setActiveTab('vocab')}
                  className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white hover:bg-brand-700"
                >
                  Tiếp theo: Xem danh sách từ vựng →
                </button>
              </div>
            </div>
          )}

          {/* Tab 2: Key Collocations */}
          {activeTab === 'vocab' && (
            <div className="mt-5 space-y-3">
              {lesson.collocations.map((c, idx) => {
                const isSaved = savedTerms.includes(c.phrase);
                return (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div>
                      <div className="text-base font-bold text-brand-700 dark:text-brand-300">
                        {c.phrase}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{c.meaningEn}</div>
                      {settings.showVietnamese && (
                        <div className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                          → {c.meaningVi}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSpeak(c.phrase)}
                        className="rounded-lg bg-slate-100 p-2 text-slate-700 hover:bg-brand-100 hover:text-brand-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() =>
                          onAddFlashcard({
                            id: `c1000-${lesson.lesson}-${idx}`,
                            term: c.phrase,
                            meaningVi: c.meaningVi,
                            meaningEn: c.meaningEn,
                            example: lesson.paragraphs[0].replace(/\*\*/g, ''),
                            source: `1000 Collocations — Lesson ${lesson.lesson}`,
                          })
                        }
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          isSaved
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200'
                            : 'bg-brand-50 text-brand-700 hover:bg-brand-100 dark:bg-brand-900/40 dark:text-brand-200'
                        }`}
                      >
                        {isSaved ? <Check className="h-3.5 w-3.5" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                        <span>{isSaved ? 'Đã lưu' : 'Lưu thẻ'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setActiveTab('quiz')}
                  className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white hover:bg-brand-700"
                >
                  Làm bài Quiz kiểm tra ngay →
                </button>
              </div>
            </div>
          )}

          {/* Tab 3: Interactive Quiz */}
          {activeTab === 'quiz' && (
            <div className="mt-5 space-y-4">
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {lesson.quizInstruction}
              </div>

              {lesson.wordBank && (
                <div className="flex flex-wrap gap-1.5 rounded-xl border border-brand-200 bg-brand-50/50 p-3 dark:border-brand-900 dark:bg-brand-950/20">
                  <span className="mr-1 text-xs font-bold text-brand-800 dark:text-brand-300">
                    Word Bank:
                  </span>
                  {lesson.wordBank.map((w) => (
                    <span
                      key={w}
                      className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              )}

              <div className="space-y-3">
                {lesson.quiz.map((q) => {
                  const userVal = answers[q.id] || '';
                  const isCorrect = submitted && checkAnswerMatch(userVal, q.answer);
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-4 transition ${
                        submitted
                          ? isCorrect
                            ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20'
                            : 'border-rose-300 bg-rose-50/50 dark:border-rose-800 dark:bg-rose-950/20'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {q.id}. {q.prompt}
                      </div>

                      {q.type === 'choice' && q.options ? (
                        <div className="flex flex-wrap gap-2">
                          {q.options.map((opt) => (
                            <button
                              key={opt}
                              disabled={submitted}
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                                userVal === opt
                                  ? 'border-brand-600 bg-brand-600 text-white'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-brand-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <input
                          disabled={submitted}
                          value={userVal}
                          onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                          placeholder="Gõ từ cần điền..."
                          className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                        />
                      )}

                      {submitted && (
                        <div className="mt-2 flex items-center gap-2 text-xs font-semibold">
                          {isCorrect ? (
                            <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                              <CheckCircle2 className="h-4 w-4" /> Chính xác!
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-rose-700 dark:text-rose-300">
                              <XCircle className="h-4 w-4" /> Đáp án đúng: <strong>{q.answer}</strong>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {submitted ? (
                  <>
                    <div className="text-sm font-extrabold text-brand-700 dark:text-brand-300">
                      Kết quả: {correctCount}/{lesson.quiz.length} câu đúng (
                      {Math.round((correctCount / lesson.quiz.length) * 100)}%)
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setAnswers({});
                          setSubmitted(false);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold hover:bg-slate-50 dark:border-slate-700"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> Làm lại
                      </button>
                      {lesson.lesson < 50 && (
                        <button
                          onClick={() => handleSelectLesson(lesson.lesson + 1)}
                          className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white hover:bg-brand-700"
                        >
                          Bài tiếp theo (Lesson {lesson.lesson + 1}) →
                        </button>
                      )}
                    </div>
                  </>
                ) : (
                  <button
                    onClick={handleSubmitQuiz}
                    className="rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-700"
                  >
                    Nộp bài & Chấm điểm
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
