import React, { useState } from 'react';
import {
  Mic,
  Square,
  Volume2,
  CheckCircle2,
  BookmarkPlus,
  BookOpen,
  RotateCcw,
  Sparkles,
  Play,
} from 'lucide-react';
import { TODDLER_SPEAKING_UNITS } from '../data/toddlerSpeaking';
import { RichText } from '../components/RichText';
import { useAudioRecorder } from '../hooks/useSpeech';
import { NavSection, UserSettings } from '../types';

interface SpeakingStudioPageProps {
  initialUnit?: number;
  settings: UserSettings;
  completedIds: string[];
  onSpeak: (text: string) => void;
  onMarkCompleted: (id: string) => void;
  onAddFlashcard: (item: { id: string; term: string; meaningVi: string; example: string; source: string }) => void;
  onNavigate: (section: NavSection, itemId?: number | string) => void;
}

export const SpeakingStudioPage: React.FC<SpeakingStudioPageProps> = ({
  initialUnit,
  settings,
  completedIds,
  onSpeak,
  onMarkCompleted,
  onAddFlashcard,
  onNavigate,
}) => {
  const [unitNum, setUnitNum] = useState(initialUnit || 1);
  const [tab, setTab] = useState<'part1' | 'part2' | 'recorder' | 'part3'>('part1');
  const [grammarAnswers, setGrammarAnswers] = useState<Record<number, string>>({});
  const [showGrammarKey, setShowGrammarKey] = useState(false);
  const [prepNotes, setPrepNotes] = useState('');
  const recorder = useAudioRecorder();

  const unit = TODDLER_SPEAKING_UNITS.find((u) => u.unit === unitNum) || TODDLER_SPEAKING_UNITS[0];

  const handleSelectUnit = (num: number) => {
    setUnitNum(num);
    setTab('part1');
    setGrammarAnswers({});
    setShowGrammarKey(false);
    recorder.clearRecording();
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-6">
      {/* Unit Selector Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-emerald-100 p-2 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
              <Mic className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Toddler Speaking Studio (7 Units)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Công thức Part 1–3, từ vựng chủ điểm, bài mẫu & phòng thu âm 2 phút
              </p>
            </div>
          </div>
          <button
            onClick={() => onMarkCompleted(`sp-u${unit.unit}`)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              completedIds.includes(`sp-u${unit.unit}`)
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                : 'bg-brand-600 text-white hover:bg-brand-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{completedIds.includes(`sp-u${unit.unit}`) ? 'Đã hoàn thành Unit này' : 'Đánh dấu hoàn thành'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {TODDLER_SPEAKING_UNITS.map((u) => (
            <button
              key={u.unit}
              onClick={() => handleSelectUnit(u.unit)}
              className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                u.unit === unit.unit
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              U{u.unit}: {u.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          <div>
            <span className="text-xs font-bold uppercase text-brand-600">
              Unit {unit.unit} • {unit.parts}
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {unit.title} {settings.showVietnamese && <span className="text-lg font-semibold text-slate-500">— {unit.titleVi}</span>}
            </h2>
          </div>

          {/* Sub-tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <button
              onClick={() => setTab('part1')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                tab === 'part1' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              1. Part 1 & Từ vựng
            </button>
            <button
              onClick={() => setTab('part2')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                tab === 'part2' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              2. Part 2 & Bài mẫu
            </button>
            <button
              onClick={() => setTab('recorder')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                tab === 'recorder' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              3. Thu âm 2 phút
            </button>
            {unit.part3Section && (
              <button
                onClick={() => setTab('part3')}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                  tab === 'part3' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                4. Part 3 (Nêu quan điểm)
              </button>
            )}
          </div>

          {/* Tab 1: Part 1 + Vocab + Grammar */}
          {tab === 'part1' && (
            <div className="space-y-5">
              <div>
                <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-white">{unit.part1Title}</h3>
                <div className="space-y-2.5">
                  {unit.part1Formulas.map((f, idx) => (
                    <div key={idx} className="rounded-xl border border-brand-100 bg-brand-50/40 p-3.5 dark:border-brand-900/50 dark:bg-brand-950/20">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-bold text-brand-900 dark:text-brand-200">{f.pattern}</div>
                        <button onClick={() => onSpeak(f.example || f.pattern)} className="text-brand-600 hover:text-brand-800">
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                      {settings.showVietnamese && f.meaningVi && (
                        <div className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">→ {f.meaningVi}</div>
                      )}
                      {f.example && (
                        <div className="mt-1.5 text-xs italic text-slate-700 dark:text-slate-300">E.g. {f.example}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-white">Câu hỏi luyện nói Part 1</h3>
                <div className="space-y-2">
                  {unit.part1Questions.map((q, i) => (
                    <div key={i} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 text-sm dark:border-slate-800">
                      <span>{i + 1}. {q}</span>
                      <button
                        onClick={() => onSpeak(q)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-brand-100 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Nghe câu hỏi
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-white">{unit.vocabFocus.title}</h3>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {unit.vocabFocus.items.map((v, i) => (
                    <div key={i} className="flex items-start justify-between gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                      <div>
                        {v.category && (
                          <span className="mb-1 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-slate-500 dark:bg-slate-800">
                            {v.category}
                          </span>
                        )}
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{v.term}</div>
                        {settings.showVietnamese && <div className="text-xs text-slate-500">{v.meaningVi}</div>}
                      </div>
                      <div className="flex shrink-0 gap-1">
                        <button onClick={() => onSpeak(v.term)} className="p-1 text-slate-400 hover:text-brand-600">
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            onAddFlashcard({
                              id: `sp-u${unit.unit}-v${i}`,
                              term: v.term,
                              meaningVi: v.meaningVi,
                              example: unit.part1Questions[0],
                              source: `Speaking Unit ${unit.unit}: ${unit.title}`,
                            })
                          }
                          className="p-1 text-slate-400 hover:text-brand-600"
                          title="Lưu vào Flashcards"
                        >
                          <BookmarkPlus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {unit.grammarRevision && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
                  <h3 className="text-sm font-extrabold text-amber-900 dark:text-amber-200">
                    {unit.grammarRevision.title}
                  </h3>
                  <p className="mt-1 text-xs text-amber-800/90 dark:text-amber-300/80">
                    {unit.grammarRevision.explanationVi}
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {unit.grammarRevision.exercises.map((ex, idx) => (
                      <div key={idx} className="rounded-lg bg-white p-3 text-xs dark:bg-slate-900">
                        <div className="font-semibold text-slate-800 dark:text-slate-100">{idx + 1}. {ex.prompt}</div>
                        <input
                          value={grammarAnswers[idx] || ''}
                          onChange={(e) => setGrammarAnswers((p) => ({ ...p, [idx]: e.target.value }))}
                          placeholder={ex.hint ? `Gợi ý: ${ex.hint}` : 'Nhập câu trả lời...'}
                          className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                        />
                        {showGrammarKey && (
                          <div className="mt-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                            Đáp án: {ex.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowGrammarKey((s) => !s)}
                    className="mt-3 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-700"
                  >
                    {showGrammarKey ? 'Ẩn đáp án' : 'Kiểm tra đáp án ngữ pháp'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Part 2 Structure & Sample */}
          {tab === 'part2' && (
            <div className="space-y-5">
              {/* Cue Card */}
              <div className="rounded-xl border-2 border-slate-800 bg-warm-50 p-5 dark:border-brand-500 dark:bg-slate-800/60">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                  IELTS Speaking Part 2 Cue Card
                </div>
                <div className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
                  {unit.part2CueCard.topic}
                </div>
                <div className="mt-2 text-xs font-semibold text-slate-600 dark:text-slate-300">You should say:</div>
                <ul className="mt-1 list-disc pl-5 text-sm text-slate-800 dark:text-slate-200">
                  {unit.part2CueCard.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {unit.part2CueCard.closing}
                </div>
              </div>

              {/* 3-Step Framework */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Khung dàn ý 3 bước (IELTS With Datio Formula)
                </h3>
                {unit.part2Structure.map((st, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <div className="inline-block rounded bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white dark:bg-brand-600">
                      {st.stepTitle}
                    </div>
                    <div className="mt-2.5 space-y-2">
                      {st.subSections.map((sub, sIdx) => (
                        <div key={sIdx}>
                          <div className="text-xs font-bold text-brand-700 dark:text-brand-300">{sub.heading}</div>
                          <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
                            {sub.formulas.map((fm, fIdx) => (
                              <li key={fIdx}>{fm}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Model Sample Answer */}
              <div className="rounded-xl border border-brand-200 bg-brand-50/30 p-5 dark:border-brand-900 dark:bg-brand-950/20">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-brand-900 dark:text-brand-200">
                    Bài mẫu hoàn chỉnh (Bấm cụm in đậm để nghe phát âm)
                  </h3>
                  <button
                    onClick={() => onSpeak(unit.part2Sample.fullText)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-700"
                  >
                    <Play className="h-3.5 w-3.5" /> Nghe bài mẫu
                  </button>
                </div>
                <div className="space-y-3 whitespace-pre-line text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  <RichText text={unit.part2Sample.fullText} onSpeak={onSpeak} />
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: 2-Minute Recorder */}
          {tab === 'recorder' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="text-xs font-bold uppercase text-brand-600">Đề bài thực hành 2 phút</div>
                <div className="mt-1 text-base font-bold text-slate-900 dark:text-white">{unit.part2CueCard.topic}</div>
                <textarea
                  value={prepNotes}
                  onChange={(e) => setPrepNotes(e.target.value)}
                  rows={4}
                  placeholder="Ghi chú nhanh dàn ý 1 phút trước khi nói (Step 1 Intro → Step 2 Body → Step 3 Ending)..."
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900"
                />
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-300 bg-brand-50/40 p-8 text-center dark:border-brand-800 dark:bg-brand-950/20">
                <div className="text-4xl font-extrabold tabular-nums text-brand-700 dark:text-brand-300">
                  {formatTimer(recorder.seconds)} <span className="text-base font-medium text-slate-400">/ 2:00</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Mục tiêu IELTS Speaking Part 2: nói liên tục từ 1 phút 30 giây đến 2 phút
                </p>

                <div className="mt-5 flex gap-3">
                  {!recorder.isRecording ? (
                    <button
                      onClick={recorder.startRecording}
                      className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-rose-700"
                    >
                      <Mic className="h-4 w-4" /> Bắt đầu ghi âm
                    </button>
                  ) : (
                    <button
                      onClick={recorder.stopRecording}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-slate-800"
                    >
                      <Square className="h-4 w-4" /> Dừng ghi âm
                    </button>
                  )}
                  {recorder.audioUrl && (
                    <button
                      onClick={recorder.clearRecording}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-4 py-3 text-xs font-bold hover:bg-white dark:border-slate-700"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Thu lại
                    </button>
                  )}
                </div>

                {recorder.error && <p className="mt-3 text-xs font-semibold text-rose-600">{recorder.error}</p>}

                {recorder.audioUrl && (
                  <div className="mt-5 w-full max-w-md rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900">
                    <div className="mb-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      Bản ghi âm của bạn (Nghe lại & tự kiểm tra phát âm, ngữ điệu):
                    </div>
                    <audio controls src={recorder.audioUrl} className="w-full" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 4: Part 3 (Unit 7) */}
          {tab === 'part3' && unit.part3Section && (
            <div className="space-y-5">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {unit.part3Section.title}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {unit.part3Section.steps.map((s, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <div className="text-xs font-bold text-brand-700 dark:text-brand-300">{s.step}</div>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300">
                      {s.phrases.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-brand-50/50 p-4 dark:bg-brand-950/20">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-brand-700">Sample Answer (4 Steps)</span>
                  <button onClick={() => onSpeak(unit.part3Section!.sampleAnswer)} className="text-brand-600">
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {unit.part3Section.sampleAnswer}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Thực hành câu hỏi Part 3 (Ý tưởng 2 chiều)</h4>
                {unit.part3Section.questions.map((q, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <div className="mb-2 flex items-center justify-between font-bold text-slate-900 dark:text-white">
                      <span>{idx + 1}. {q.question}</span>
                      <button onClick={() => onSpeak(q.question)} className="text-brand-600">
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid gap-3 text-xs sm:grid-cols-2">
                      <div className="rounded-lg bg-emerald-50/70 p-3 dark:bg-emerald-950/30">
                        <div className="font-bold text-emerald-800 dark:text-emerald-300">👍 Ủng hộ (Pros)</div>
                        <ul className="mt-1 list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                          {q.pros.map((p, i) => <li key={i}>{p}</li>)}
                        </ul>
                      </div>
                      <div className="rounded-lg bg-rose-50/70 p-3 dark:bg-rose-950/30">
                        <div className="font-bold text-rose-800 dark:text-rose-300">👎 Phản đối (Cons)</div>
                        <ul className="mt-1 list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                          {q.cons.map((c, i) => <li key={i}>{c}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Cross-Linked Collocations Sidebar */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>Collocations bổ trợ cho Unit {unit.unit}</span>
            </div>
            <p className="mb-3 text-xs text-slate-500">
              Kết hợp trực tiếp từ 2 cuốn Collocations để câu nói tự nhiên và ăn điểm Lexical Resource:
            </p>
            <div className="space-y-2">
              {unit.linkedCollocations1000.map((lNum) => (
                <button
                  key={lNum}
                  onClick={() => onNavigate('collocations1000', lNum)}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-3 text-left text-xs font-semibold transition hover:border-brand-400 hover:bg-brand-50/40 dark:border-slate-800"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="h-3.5 w-3.5 text-rose-500" />
                    1000 Collocations — Lesson {lNum}
                  </span>
                  <span className="text-brand-600">Mở →</span>
                </button>
              ))}
              {unit.linkedCollocations80.length > 0 && (
                <button
                  onClick={() => onNavigate('collocations80')}
                  className="flex w-full items-center justify-between rounded-xl border border-teal-200 bg-teal-50/50 p-3 text-left text-xs font-semibold text-teal-800 hover:bg-teal-100/60 dark:border-teal-900 dark:bg-teal-950/30 dark:text-teal-200"
                >
                  <span>80 Writing Collocations (#{unit.linkedCollocations80.join(', #')})</span>
                  <span>Xem →</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
