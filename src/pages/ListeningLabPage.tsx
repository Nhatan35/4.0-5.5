import React, { useState } from 'react';
import {
  Headphones,
  Play,
  Square,
  CheckCircle2,
  XCircle,
  FileText,
  Lightbulb,
  MapPin,
} from 'lucide-react';
import { TODDLER_LISTENING_LESSONS } from '../data/toddlerListening';
import { UserSettings } from '../types';
import { checkAnswerMatch } from '../utils/srs';

interface ListeningLabPageProps {
  initialLesson?: number;
  settings: UserSettings;
  completedIds: string[];
  isSpeaking: boolean;
  onSpeakDialogue: (lines: { speaker: string; text: string }[]) => void;
  onStopAudio: () => void;
  onSaveQuizScore: (id: string, score: number, total: number) => void;
}

export const ListeningLabPage: React.FC<ListeningLabPageProps> = ({
  initialLesson,
  settings,
  completedIds,
  isSpeaking,
  onSpeakDialogue,
  onStopAudio,
  onSaveQuizScore,
}) => {
  const [lessonNum, setLessonNum] = useState(initialLesson || 1);
  const [taskIdx, setTaskIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submittedTasks, setSubmittedTasks] = useState<Record<string, boolean>>({});
  const [showTranscript, setShowTranscript] = useState<Record<string, boolean>>({});

  const lesson =
    TODDLER_LISTENING_LESSONS.find((l) => l.lesson === lessonNum) || TODDLER_LISTENING_LESSONS[0];
  const activeTask = lesson.tasks[taskIdx] || lesson.tasks[0];

  const handleSelectLesson = (num: number) => {
    onStopAudio();
    setLessonNum(num);
    setTaskIdx(0);
  };

  const handleSubmitTask = (taskId: string) => {
    const task = lesson.tasks.find((t) => t.id === taskId);
    if (!task) return;
    let score = 0;
    task.questions.forEach((q) => {
      if (checkAnswerMatch(answers[`${taskId}-${q.id}`] || '', q.answer)) score += 1;
    });
    setSubmittedTasks((p) => ({ ...p, [taskId]: true }));
    onSaveQuizScore(`li-l${lesson.lesson}`, score, task.questions.length);
  };

  return (
    <div className="space-y-6">
      {/* Header & Lesson Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="rounded-xl bg-violet-100 p-2 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
            <Headphones className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Toddler Listening Lab (6 Lessons — Có âm thanh tổng hợp)
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tốc độ hiện tại: <strong>{settings.speechRate}x</strong> ({settings.speechAccent}) — có thể chỉnh chậm 0.75x cho người mới ở thanh trên cùng.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {TODDLER_LISTENING_LESSONS.map((l) => {
            const isDone = completedIds.includes(`li-l${l.lesson}`);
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

      {/* Lesson Info & Tips */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span className="text-xs font-bold uppercase text-violet-600">
          Listening Lesson {lesson.lesson} / 6
        </span>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {lesson.title}{' '}
          {settings.showVietnamese && (
            <span className="text-base font-semibold text-slate-500">— {lesson.titleVi}</span>
          )}
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <div className="mb-1.5 text-xs font-bold uppercase text-slate-700 dark:text-slate-300">
              Mục tiêu bài học
            </div>
            <ul className="list-disc space-y-1 pl-4 text-xs text-slate-600 dark:text-slate-300">
              {lesson.objectives.map((o, i) => <li key={i}>{o}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900 dark:bg-amber-950/20">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase text-amber-800 dark:text-amber-300">
              <Lightbulb className="h-3.5 w-3.5" /> Mẹo làm bài (Exam Tips)
            </div>
            <ul className="list-disc space-y-1 pl-4 text-xs text-amber-950/90 dark:text-amber-200/90">
              {lesson.tipsVi.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Track Switcher */}
      <div className="flex flex-wrap gap-2">
        {lesson.tasks.map((t, idx) => (
          <button
            key={t.id}
            onClick={() => {
              onStopAudio();
              setTaskIdx(idx);
            }}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              idx === taskIdx
                ? 'bg-slate-900 text-white dark:bg-brand-600'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            Track {idx + 1}/{lesson.tasks.length}: {t.title}
          </button>
        ))}
      </div>

      {/* Active Listening Task */}
      {[activeTask].map((task) => {
        const isSub = !!submittedTasks[task.id];
        return (
          <div
            key={task.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{task.title}</h3>
                <p className="text-xs text-slate-500">{task.instruction}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {!isSpeaking ? (
                  <button
                    onClick={() => onSpeakDialogue(task.audioScript)}
                    className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-violet-700"
                  >
                    <Play className="h-3.5 w-3.5" /> Phát Audio bài nghe
                  </button>
                ) : (
                  <button
                    onClick={onStopAudio}
                    className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
                  >
                    <Square className="h-3.5 w-3.5" /> Dừng Audio
                  </button>
                )}
                <button
                  onClick={() => setShowTranscript((p) => ({ ...p, [task.id]: !p[task.id] }))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{showTranscript[task.id] ? 'Ẩn Transcript' : 'Xem Transcript'}</span>
                </button>
              </div>
            </div>

            {showTranscript[task.id] && (
              <div className="mb-5 space-y-2 rounded-xl border border-violet-200 bg-violet-50/40 p-4 text-xs dark:border-violet-900 dark:bg-violet-950/20">
                {task.audioScript.map((line, i) => (
                  <div key={i}>
                    <strong className="text-violet-800 dark:text-violet-300">{line.speaker}:</strong>{' '}
                    <span className="text-slate-700 dark:text-slate-200">{line.text}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Interactive SVG Map for Lesson 5 */}
            {task.mapPins && (
              <div className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <MapPin className="h-4 w-4 text-rose-500" /> Sơ đồ Music Festival (Bắt đầu từ Entrance bên phải)
                </div>
                <svg viewBox="0 0 500 240" className="w-full max-w-xl rounded-xl border border-slate-300 bg-white dark:bg-slate-900">
                  <rect x="20" y="75" width="90" height="40" rx="6" fill="#e2e8f0" stroke="#64748b" />
                  <text x="65" y="100" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">Food Tent</text>

                  <rect x="20" y="165" width="90" height="45" rx="6" fill="#e2e8f0" stroke="#64748b" />
                  <text x="65" y="192" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">Campsite 1</text>

                  <rect x="175" y="20" width="115" height="35" rx="6" fill="#e2e8f0" stroke="#64748b" />
                  <text x="232" y="42" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">Visitors' Toilets</text>

                  <rect x="200" y="105" width="95" height="40" rx="6" fill="#e2e8f0" stroke="#64748b" />
                  <text x="247" y="129" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">Disabled Viewing</text>

                  <rect x="215" y="175" width="80" height="35" rx="6" fill="#d1fae5" stroke="#059669" />
                  <text x="255" y="197" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#065f46">Stage</text>

                  <rect x="330" y="55" width="80" height="40" rx="6" fill="#e2e8f0" stroke="#64748b" />
                  <text x="370" y="80" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">Bar</text>

                  <rect x="430" y="85" width="60" height="30" rx="6" fill="#fef3c7" stroke="#d97706" />
                  <text x="460" y="104" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#92400e">Entrance</text>

                  {/* Numbered Spots 1, 2, 3 */}
                  <circle cx="65" cy="40" r="16" fill="#059675" />
                  <text x="65" y="45" textAnchor="middle" fontSize="13" fontWeight="bold" fill="white">1</text>

                  <circle cx="115" cy="140" r="16" fill="#059675" />
                  <text x="115" y="145" textAnchor="middle" fontSize="13" fontWeight="bold" fill="white">2</text>

                  <circle cx="370" cy="135" r="16" fill="#059675" />
                  <text x="370" y="140" textAnchor="middle" fontSize="13" fontWeight="bold" fill="white">3</text>
                </svg>
              </div>
            )}

            <div className="space-y-3">
              {task.questions.map((q) => {
                const key = `${task.id}-${q.id}`;
                const val = answers[key] || '';
                const ok = isSub && checkAnswerMatch(val, q.answer);
                return (
                  <div
                    key={key}
                    className={`rounded-xl border p-3.5 ${
                      isSub
                        ? ok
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
                            disabled={isSub}
                            onClick={() => setAnswers((p) => ({ ...p, [key]: opt }))}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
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
                        disabled={isSub}
                        value={val}
                        onChange={(e) => setAnswers((p) => ({ ...p, [key]: e.target.value }))}
                        placeholder="Nhập đáp án nghe được..."
                        className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                      />
                    )}
                    {isSub && (
                      <div className="mt-2 text-xs font-semibold">
                        {ok ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-4 w-4" /> Chính xác!
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-300">
                            <XCircle className="h-4 w-4" /> Đáp án đúng: <strong>{q.answer}</strong>
                            {q.hintVi && <span className="text-slate-500"> ({q.hintVi})</span>}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4">
              {!isSub ? (
                <button
                  onClick={() => handleSubmitTask(task.id)}
                  className="rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-700"
                >
                  Kiểm tra đáp án
                </button>
              ) : (
                <button
                  onClick={() => setSubmittedTasks((p) => ({ ...p, [task.id]: false }))}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold hover:bg-slate-50 dark:border-slate-700"
                >
                  Làm lại bài này
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
