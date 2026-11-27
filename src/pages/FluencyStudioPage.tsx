import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Mic,
  Square,
  Volume2,
  Zap,
  Repeat,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { REAL_LIFE_SCENARIOS, REFLEX_PROMPTS } from '../data/realLifeScenarios';
import { IPA_GROUPS, IPA_SOUNDS, IPASound } from '../data/ipaGuide';
import { GRAMMAR_CATEGORIES, GRAMMAR_TOPICS, GrammarTopic } from '../data/grammarStarter';
import { useSpeechRecognition } from '../hooks/useSpeech';
import { UserSettings } from '../types';

interface FluencyStudioPageProps {
  initialScenarioId?: string;
  settings: UserSettings;
  completedIds: string[];
  onSpeak: (text: string) => void;
  onMarkCompleted: (id: string) => void;
}

export const FluencyStudioPage: React.FC<FluencyStudioPageProps> = ({
  initialScenarioId,
  settings,
  completedIds,
  onSpeak,
  onMarkCompleted,
}) => {
  const [mode, setMode] = useState<'roleplay' | 'shadowing' | 'reflex' | 'ipa' | 'grammar'>('roleplay');
  const [scenarioId, setScenarioId] = useState(initialScenarioId || REAL_LIFE_SCENARIOS[0].id);
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const [selectedIpa, setSelectedIpa] = useState<IPASound>(IPA_SOUNDS[0]);
  const [grammarCat, setGrammarCat] = useState<GrammarTopic['category']>('tenses-core');
  const [grammarQuizAns, setGrammarQuizAns] = useState<Record<string, string>>({});
  const [supportTier, setSupportTier] = useState<1 | 2 | 3>(1);
  const [turnIdx, setTurnIdx] = useState(0);
  const [userResponse, setUserResponse] = useState('');

  // Reflex drill state
  const [reflexIdx, setReflexIdx] = useState(0);
  const [countdown, setCountdown] = useState(5);
  const [reflexRunning, setReflexRunning] = useState(false);
  const [showReflexAns, setShowReflexAns] = useState(false);

  const stt = useSpeechRecognition();

  useEffect(() => {
    if (stt.transcript) {
      setUserResponse(stt.transcript);
    }
  }, [stt.transcript]);

  useEffect(() => {
    if (!reflexRunning) return;
    if (countdown <= 0) {
      setReflexRunning(false);
      setShowReflexAns(true);
      return;
    }
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [reflexRunning, countdown]);

  const scenario = REAL_LIFE_SCENARIOS.find((s) => s.id === scenarioId) || REAL_LIFE_SCENARIOS[0];
  const turn = scenario.turns[turnIdx] || scenario.turns[0];

  const matchedCollocations = turn.targetCollocations.filter((col) =>
    userResponse.toLowerCase().includes(col.toLowerCase())
  );

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setTurnIdx(0);
    setUserResponse('');
    stt.resetTranscript();
  };

  const handleNextTurn = () => {
    stt.stopListening();
    stt.resetTranscript();
    setUserResponse('');
    if (turnIdx + 1 < scenario.turns.length) {
      setTurnIdx(turnIdx + 1);
    } else {
      onMarkCompleted(scenario.id);
      setTurnIdx(0);
    }
  };

  const currentReflex = REFLEX_PROMPTS[reflexIdx % REFLEX_PROMPTS.length];

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-brand-100 p-2.5 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Real-Life Fluency Studio — Luyện Giao Tiếp Thực Tế
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Áp dụng ngay kiến thức 4 tài liệu vào hội thoại thật qua Nhập vai (Roleplay), Nhại giọng (Shadowing) & Phản xạ 5 giây
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setMode('roleplay')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                mode === 'roleplay' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" /> 1. Nhập vai ({REAL_LIFE_SCENARIOS.length} tình huống)
            </button>
            <button
              onClick={() => setMode('shadowing')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                mode === 'shadowing' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Repeat className="h-3.5 w-3.5" /> 2. Shadowing (Nghe & Nhại)
            </button>
            <button
              onClick={() => setMode('reflex')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                mode === 'reflex' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Zap className="h-3.5 w-3.5" /> 3. Phản xạ 5 giây ({REFLEX_PROMPTS.length} câu)
            </button>
            <button
              onClick={() => setMode('ipa')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                mode === 'ipa' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" /> 4. Phát âm IPA (44 âm)
            </button>
            <button
              onClick={() => setMode('grammar')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                mode === 'grammar' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> 5. Ngữ pháp Nền tảng (18 bài)
            </button>
          </div>
        </div>
      </div>

      {/* MODE 1: ROLEPLAY */}
      {mode === 'roleplay' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Scenario List */}
          <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase text-slate-500">
                Chọn tình huống ({REAL_LIFE_SCENARIOS.length})
              </span>
              <div className="flex gap-1">
                {([0, 1, 2, 3] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setLevelFilter(lvl)}
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      levelFilter === lvl
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {lvl === 0 ? 'Tất cả' : `C${lvl}`}
                  </button>
                ))}
              </div>
            </div>
            <div className="max-h-[580px] space-y-2 overflow-y-auto pr-1">
            {REAL_LIFE_SCENARIOS.filter((s) => levelFilter === 0 || s.level === levelFilter).map((sc) => {
              const isSelected = sc.id === scenario.id;
              const isDone = completedIds.includes(sc.id);
              return (
                <button
                  key={sc.id}
                  onClick={() => handleSelectScenario(sc.id)}
                  className={`flex w-full items-start justify-between gap-2 rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                      : 'border-slate-200 hover:border-brand-300 dark:border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : sc.level === 1
                            ? 'bg-emerald-100 text-emerald-800'
                            : sc.level === 2
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        Cấp {sc.level}
                      </span>
                      <span className="text-xs font-bold">{sc.title}</span>
                    </div>
                    <div className={`mt-0.5 text-[11px] ${isSelected ? 'text-brand-100' : 'text-slate-500'}`}>
                      {sc.titleVi}
                    </div>
                  </div>
                  {isDone && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />}
                </button>
              );
            })}
            </div>
          </div>

          {/* Active Roleplay Stage */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <div className="text-xs font-bold text-brand-600">{scenario.linkedDocs}</div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {scenario.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">{scenario.settingVi}</p>
              </div>
              <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 text-xs dark:bg-slate-800">
                {([1, 2, 3] as const).map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setSupportTier(tier)}
                    className={`rounded-lg px-2.5 py-1 font-bold transition ${
                      supportTier === tier ? 'bg-brand-600 text-white' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {tier === 1 ? 'Tầng 1: Có mẫu' : tier === 2 ? 'Tầng 2: Từ khóa' : 'Tầng 3: Tự do'}
                  </button>
                ))}
              </div>
            </div>

            {/* Turn Progress */}
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Lượt thoại {turnIdx + 1} / {scenario.turns.length}</span>
              <span>Đối tác: {scenario.partnerRole}</span>
            </div>

            {/* Partner Bubble */}
            <div className="rounded-2xl rounded-tl-none border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-extrabold text-brand-700 dark:text-brand-300">
                  {scenario.partnerRole} nói:
                </span>
                <button
                  onClick={() => onSpeak(turn.partnerLine)}
                  className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-3 py-1 text-xs font-bold text-white hover:bg-brand-700"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Nghe câu này
                </button>
              </div>
              <p className="text-base font-semibold text-slate-900 dark:text-white">{turn.partnerLine}</p>
              {settings.showVietnamese && (
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">({turn.partnerLineVi})</p>
              )}
            </div>

            {/* User Prompt & Scaffolding */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900 dark:bg-amber-950/20">
              <div className="text-xs font-extrabold uppercase text-amber-800 dark:text-amber-300">
                Nhiệm vụ của bạn:
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                {turn.userPromptVi}
              </p>

              {supportTier <= 2 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                    Collocations mục tiêu:
                  </span>
                  {turn.targetCollocations.map((col) => {
                    const hit = matchedCollocations.includes(col);
                    return (
                      <span
                        key={col}
                        className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                          hit
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white text-brand-800 ring-1 ring-brand-200 dark:bg-slate-800 dark:text-brand-200'
                        }`}
                      >
                        {hit ? '✓ ' : ''}
                        {col}
                      </span>
                    );
                  })}
                </div>
              )}

              {supportTier === 1 && (
                <div className="mt-3 rounded-lg bg-white p-3 text-xs dark:bg-slate-900">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-brand-700 dark:text-brand-300">Câu trả lời gợi ý:</span>
                    <button onClick={() => onSpeak(turn.suggestedResponse)} className="text-brand-600">
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
                    "{turn.suggestedResponse}"
                  </div>
                  {settings.showVietnamese && (
                    <div className="mt-0.5 text-slate-500">({turn.suggestedResponseVi})</div>
                  )}
                </div>
              )}
            </div>

            {/* Speech-to-Text & Typing Response */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {!stt.isListening ? (
                  <button
                    onClick={() => stt.startListening(settings.speechAccent)}
                    className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700"
                  >
                    <Mic className="h-4 w-4" /> Bấm để Nói qua Micro
                  </button>
                ) : (
                  <button
                    onClick={stt.stopListening}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white"
                  >
                    <Square className="h-4 w-4" /> Dừng nghe (Đang thu...)
                  </button>
                )}
                <span className="text-xs text-slate-500">
                  Đã dùng: <strong>{matchedCollocations.length}/{turn.targetCollocations.length}</strong> collocations mục tiêu
                </span>
              </div>
              {stt.error && <div className="text-xs text-rose-600">{stt.error}</div>}
              <textarea
                rows={3}
                value={userResponse}
                onChange={(e) => setUserResponse(e.target.value)}
                placeholder="Lời nói của bạn sẽ hiện ở đây (hoặc bạn có thể tự gõ câu trả lời tiếng Anh)..."
                className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
              />
              <div className="flex justify-end">
                <button
                  onClick={handleNextTurn}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-700"
                >
                  <span>
                    {turnIdx + 1 < scenario.turns.length
                      ? 'Lượt thoại tiếp theo'
                      : 'Hoàn thành kịch bản này ✓'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: SHADOWING */}
      {mode === 'shadowing' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Chế độ Shadowing — Nghe từng câu & Nhại lại đúng ngữ điệu
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Bấm Nghe từng câu (tốc độ {settings.speechRate}x), sau đó nhại lại thật to và rõ. Lặp lại 3 lần mỗi câu để cơ miệng quen phản xạ!
          </p>

          <div className="mt-4 space-y-3">
            {scenario.turns.map((t, i) => (
              <div key={t.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-brand-600">Câu {i + 1}</span>
                    <div className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                      {t.suggestedResponse}
                    </div>
                    {settings.showVietnamese && (
                      <div className="mt-1 text-xs text-slate-500">{t.suggestedResponseVi}</div>
                    )}
                  </div>
                  <button
                    onClick={() => onSpeak(t.suggestedResponse)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-700"
                  >
                    <Volume2 className="h-4 w-4" /> Nghe mẫu
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODE 3: 5-SECOND REFLEX */}
      {mode === 'reflex' && (
        <div className="mx-auto max-w-2xl rounded-2xl border border-brand-200 bg-white p-6 text-center shadow-md dark:border-brand-800 dark:bg-slate-900">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
            <Zap className="h-3.5 w-3.5" /> Thử thách Phản xạ 5 Giây ({reflexIdx + 1}/{REFLEX_PROMPTS.length})
          </div>
          <div className="mt-2 text-xs text-slate-500">Nguồn: {currentReflex.category}</div>

          <div className="mt-4 rounded-2xl bg-warm-50 p-6 text-xl font-extrabold text-slate-900 dark:bg-slate-800 dark:text-white">
            "{currentReflex.situationVi}"
          </div>

          <div className="my-5 text-5xl font-black tabular-nums text-brand-600 dark:text-brand-400">
            {countdown}s
          </div>

          {!showReflexAns ? (
            <div className="flex justify-center gap-3">
              <button
                onClick={() => {
                  setCountdown(5);
                  setReflexRunning(true);
                }}
                className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white hover:bg-brand-700"
              >
                {reflexRunning ? 'Đang đếm ngược...' : 'Bắt đầu đếm 5 giây'}
              </button>
              <button
                onClick={() => {
                  setReflexRunning(false);
                  setShowReflexAns(true);
                }}
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold hover:bg-slate-50 dark:border-slate-700"
              >
                Xem đáp án ngay
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
                <div className="text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
                  {currentReflex.targetEnglish}
                </div>
                <div className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Collocation: {currentReflex.collocation}
                </div>
                <button
                  onClick={() => onSpeak(currentReflex.targetEnglish)}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Nghe & Nhắc lại
                </button>
              </div>
              <button
                onClick={() => {
                  setReflexIdx((i) => (i + 1) % REFLEX_PROMPTS.length);
                  setCountdown(5);
                  setShowReflexAns(false);
                  setReflexRunning(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
              >
                <RotateCcw className="h-4 w-4" /> Câu phản xạ tiếp theo →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 4: 44-SOUND IPA PRONUNCIATION GUIDE */}
      {mode === 'ipa' && (
        <div className="space-y-5">
          {/* Active IPA Detail Card */}
          <div className="rounded-2xl border-2 border-brand-200 bg-brand-50/50 p-5 shadow-sm dark:border-brand-800 dark:bg-brand-950/30">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 text-2xl font-black text-white shadow">
                  /{selectedIpa.symbol}/
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-brand-700 dark:text-brand-300">
                    Cách đặt khẩu hình miệng
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                    {selectedIpa.tipVi}
                  </div>
                  {selectedIpa.commonMistakeVi && (
                    <div className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                      ⚠️ Lỗi hay gặp: {selectedIpa.commonMistakeVi}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedIpa.examples.map((ex) => (
                  <button
                    key={ex}
                    onClick={() => onSpeak(ex)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-slate-800 shadow-sm ring-1 ring-slate-200 hover:bg-brand-600 hover:text-white dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> {ex}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* IPA Chart by Groups */}
          <div className="grid gap-4 md:grid-cols-2">
            {IPA_GROUPS.map((g) => (
              <div
                key={g.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">{g.label}</div>
                <div className="mb-3 text-xs text-slate-500">{g.descVi}</div>
                <div className="flex flex-wrap gap-2">
                  {IPA_SOUNDS.filter((s) => s.group === g.id).map((s) => {
                    const active = selectedIpa.symbol === s.symbol;
                    return (
                      <button
                        key={s.symbol}
                        onClick={() => {
                          setSelectedIpa(s);
                          onSpeak(s.examples.join(', '));
                        }}
                        className={`flex min-w-[68px] flex-col items-center rounded-xl border px-2.5 py-2 transition ${
                          active
                            ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-brand-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                      >
                        <span className="text-base font-extrabold">/{s.symbol}/</span>
                        <span className={`text-[10px] ${active ? 'text-brand-100' : 'text-slate-500'}`}>
                          {s.examples[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODE 5: BEGINNER GRAMMAR STARTER (12 TENSES + 6 CORE RULES) */}
      {mode === 'grammar' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {GRAMMAR_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setGrammarCat(cat.id)}
                className={`rounded-xl px-4 py-2.5 text-left text-xs font-bold transition ${
                  grammarCat === cat.id
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-3.5 text-xs text-brand-900 dark:border-brand-900 dark:bg-brand-950/20 dark:text-brand-200">
            💡 {GRAMMAR_CATEGORIES.find((c) => c.id === grammarCat)?.descVi}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {GRAMMAR_TOPICS.filter((t) => t.category === grammarCat).map((topic) => (
              <div
                key={topic.id}
                className="flex flex-col justify-between space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-3">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {topic.title}{' '}
                      <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">
                        — {topic.titleVi}
                      </span>
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{topic.whenToUseVi}</p>
                  </div>

                  <div className="rounded-xl bg-slate-900 px-3.5 py-2.5 font-mono text-xs font-bold text-emerald-300 dark:bg-slate-950">
                    {topic.formula}
                  </div>

                  {topic.signalWords && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="font-bold text-slate-500">Dấu hiệu:</span>
                      {topic.signalWords.map((sw) => (
                        <span
                          key={sw}
                          className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {sw}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    {topic.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="flex items-start justify-between gap-2 rounded-lg bg-warm-50/80 p-2.5 text-xs dark:bg-slate-800/50"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{ex.en}</div>
                          {settings.showVietnamese && (
                            <div className="mt-0.5 text-slate-500 dark:text-slate-400">{ex.vi}</div>
                          )}
                        </div>
                        <button
                          onClick={() => onSpeak(ex.en)}
                          className="shrink-0 rounded-md p-1 text-brand-600 hover:bg-brand-100"
                          title="Nghe câu ví dụ"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-2.5 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/20 dark:text-rose-200">
                    ⚠️ <strong>Lỗi hay gặp:</strong> {topic.commonMistakeVi}
                  </div>
                </div>

                {/* Quick Check Quiz */}
                <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="mb-2 text-[11px] font-extrabold uppercase text-brand-700 dark:text-brand-300">
                    Kiểm tra nhanh
                  </div>
                  {topic.quickQuiz.map((q, qIdx) => {
                    const qKey = `${topic.id}-${qIdx}`;
                    const picked = grammarQuizAns[qKey];
                    const isRight = picked === q.answer;
                    return (
                      <div key={qKey} className="space-y-1.5 text-xs">
                        <div className="font-semibold text-slate-800 dark:text-slate-100">{q.prompt}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {q.options.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => setGrammarQuizAns((p) => ({ ...p, [qKey]: opt }))}
                              className={`rounded-lg border px-2.5 py-1 font-bold transition ${
                                picked === opt
                                  ? opt === q.answer
                                    ? 'border-emerald-600 bg-emerald-600 text-white'
                                    : 'border-rose-600 bg-rose-600 text-white'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-brand-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        {picked && (
                          <div
                            className={`text-[11px] font-semibold ${
                              isRight ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {isRight ? '✓ Chính xác! ' : `✗ Đáp án đúng: ${q.answer}. `}
                            {q.explanationVi}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
