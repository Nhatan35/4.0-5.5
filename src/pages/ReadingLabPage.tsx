import React, { useState } from 'react';
import {
  FileText,
  CheckCircle2,
  XCircle,
  Search,
  Lightbulb,
  Volume2,
  BookmarkPlus,
} from 'lucide-react';
import { TODDLER_READING_LESSONS } from '../data/toddlerReading';
import { RichText } from '../components/RichText';
import { UserSettings } from '../types';
import { checkAnswerMatch } from '../utils/srs';

interface ReadingLabPageProps {
  initialLesson?: number;
  settings: UserSettings;
  completedIds: string[];
  onSpeak: (text: string) => void;
  onAddFlashcard: (item: { id: string; term: string; meaningVi: string; example: string; source: string }) => void;
  onSaveQuizScore: (id: string, score: number, total: number) => void;
}

export const ReadingLabPage: React.FC<ReadingLabPageProps> = ({
  initialLesson,
  settings,
  completedIds,
  onSpeak,
  onAddFlashcard,
  onSaveQuizScore,
}) => {
  const [lessonNum, setLessonNum] = useState(initialLesson || 1);
  const [passageIdx, setPassageIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [activeEvidence, setActiveEvidence] = useState<string>('');

  const lesson =
    TODDLER_READING_LESSONS.find((l) => l.lesson === lessonNum) || TODDLER_READING_LESSONS[0];
  const passage = lesson.passages[passageIdx] || lesson.passages[0];

  const handleSelectLesson = (num: number) => {
    setLessonNum(num);
    setPassageIdx(0);
    setAnswers({});
    setSubmitted(false);
    setActiveEvidence('');
  };

  const handleSubmit = () => {
    let score = 0;
    passage.questions.forEach((q) => {
      if (checkAnswerMatch(answers[`${passage.id}-${q.id}`] || '', q.answer)) score += 1;
    });
    setSubmitted(true);
    onSaveQuizScore(`re-l${lesson.lesson}`, score, passage.questions.length);
  };

  return (
    <div className="space-y-6">
      {/* Header & Lesson Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="rounded-xl bg-amber-100 p-2 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Toddler Reading Lab (7 Lessons — Giao diện chia đôi chuẩn IELTS)
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Luyện trọn bộ 7 dạng bài IELTS Reading kèm nút tô vàng chính xác vị trí dẫn chứng trong bài đọc
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {TODDLER_READING_LESSONS.map((l) => {
            const isDone = completedIds.includes(`re-l${l.lesson}`);
            return (
              <button
                key={l.lesson}
                onClick={() => handleSelectLesson(l.lesson)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                  l.lesson === lesson.lesson
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <span>L{l.lesson}: {l.title}</span>
                {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Strategies Banner */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900 dark:bg-amber-950/20">
        <div className="mb-1 flex items-center gap-1.5 text-xs font-extrabold uppercase text-amber-800 dark:text-amber-300">
          <Lightbulb className="h-4 w-4" /> Chiến thuật làm dạng {lesson.title} ({lesson.titleVi})
        </div>
        <ul className="list-disc space-y-1 pl-5 text-xs text-amber-950/90 dark:text-amber-200/90">
          {lesson.strategiesVi.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </div>

      {/* Passage Switcher if multiple passages */}
      {lesson.passages.length > 1 && (
        <div className="flex gap-2">
          {lesson.passages.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => {
                setPassageIdx(idx);
                setSubmitted(false);
                setActiveEvidence('');
              }}
              className={`rounded-xl px-4 py-2 text-xs font-bold ${
                idx === passageIdx ? 'bg-slate-900 text-white dark:bg-brand-600' : 'bg-white border border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200'
              }`}
            >
              Bài đọc {idx + 1}: {p.passageTitle}
            </button>
          ))}
        </div>
      )}

      {/* Split-Screen Reading View */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Passage */}
        <div className="max-h-[680px] space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {passage.passageTitle}
            </h2>
            <button
              onClick={() => onSpeak(passage.paragraphs.map((p) => p.text).join(' '))}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-brand-100 dark:bg-slate-800 dark:text-slate-200"
            >
              <Volume2 className="h-3.5 w-3.5" /> Nghe bài đọc
            </button>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {passage.paragraphs.map((para, idx) => (
              <p key={idx}>
                {para.label && (
                  <span className="mr-2 inline-block rounded bg-brand-100 px-1.5 py-0.5 text-xs font-extrabold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">
                    {para.label}
                  </span>
                )}
                <RichText text={para.text} highlightTerm={activeEvidence} />
              </p>
            ))}
          </div>

          {passage.vocabList && passage.vocabList.length > 0 && (
            <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="mb-2 text-xs font-extrabold uppercase text-brand-700 dark:text-brand-300">
                Từ vựng quan trọng trong bài đọc
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {passage.vocabList.map((v, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-slate-50 p-2.5 text-xs dark:bg-slate-800/60">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white">{v.word}</span>
                      {settings.showVietnamese && <span className="text-slate-500"> — {v.meaningVi}</span>}
                    </div>
                    <button
                      onClick={() =>
                        onAddFlashcard({
                          id: `re-${passage.id}-v${i}`,
                          term: v.word,
                          meaningVi: v.meaningVi,
                          example: passage.passageTitle,
                          source: `Reading L${lesson.lesson}: ${passage.passageTitle}`,
                        })
                      }
                      className="text-brand-600 hover:text-brand-800"
                      title="Lưu Flashcard"
                    >
                      <BookmarkPlus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Questions */}
        <div className="max-h-[680px] space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div>
            <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
              {passage.questionType}
            </span>
            <p className="mt-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              {passage.instruction}
            </p>
          </div>

          {passage.wordList && (
            <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-50 p-2.5 text-xs dark:bg-slate-800">
              {passage.wordList.map((w) => (
                <span key={w} className="rounded bg-white px-2 py-0.5 font-semibold shadow-sm dark:bg-slate-700">
                  {w}
                </span>
              ))}
            </div>
          )}

          <div className="space-y-3">
            {passage.questions.map((q) => {
              const key = `${passage.id}-${q.id}`;
              const val = answers[key] || '';
              const ok = submitted && checkAnswerMatch(val, q.answer);
              return (
                <div
                  key={key}
                  className={`rounded-xl border p-3.5 ${
                    submitted
                      ? ok
                        ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20'
                        : 'border-rose-300 bg-rose-50/50 dark:border-rose-800 dark:bg-rose-950/20'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="mb-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                    {q.id}. {q.prompt}
                  </div>

                  {q.options ? (
                    <div className="flex flex-wrap gap-1.5">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          disabled={submitted}
                          onClick={() => setAnswers((p) => ({ ...p, [key]: opt }))}
                          className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold ${
                            val === opt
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
                      value={val}
                      onChange={(e) => setAnswers((p) => ({ ...p, [key]: e.target.value }))}
                      placeholder="Điền từ từ bài đọc..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                    />
                  )}

                  {submitted && (
                    <div className="mt-2.5 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        {ok ? (
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Chính xác!
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-300">
                            <XCircle className="h-3.5 w-3.5" /> Đáp án: {q.answer}
                          </span>
                        )}
                        <button
                          onClick={() => setActiveEvidence(q.evidenceQuote)}
                          className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-200 dark:bg-amber-900/50 dark:text-amber-200"
                        >
                          <Search className="h-3 w-3" /> Chỉ dẫn chứng
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">{q.explanationVi}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            {!submitted ? (
              <button
                onClick={handleSubmit}
                className="w-full rounded-xl bg-brand-600 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-brand-700"
              >
                Nộp bài & Xem giải thích dẫn chứng
              </button>
            ) : (
              <button
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                  setActiveEvidence('');
                }}
                className="w-full rounded-xl border border-slate-300 py-2 text-xs font-bold hover:bg-slate-50 dark:border-slate-700"
              >
                Làm lại bài đọc này
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
