import React, { useState, useMemo } from 'react';
import {
  PenTool,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  Plus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { TODDLER_WRITING_UNITS } from '../data/toddlerWriting';
import { WRITING_COLLOCATIONS_80 } from '../data/writingCollocations';
import { UserSettings } from '../types';

interface WritingStudioPageProps {
  initialUnit?: number;
  settings: UserSettings;
  completedIds: string[];
  savedEssays: Record<string, string>;
  onSaveEssay: (id: string, text: string) => void;
  onMarkCompleted: (id: string) => void;
}

const CHART_COLORS = ['#059675', '#0284c7', '#f59e0b', '#e11d48'];

export const WritingStudioPage: React.FC<WritingStudioPageProps> = ({
  initialUnit,
  settings,
  completedIds,
  savedEssays,
  onSaveEssay,
  onMarkCompleted,
}) => {
  const [unitNum, setUnitNum] = useState(initialUnit || 1);
  const [tab, setTab] = useState<'learn' | 'exercises' | 'workbench'>('learn');
  const [exInputs, setExInputs] = useState<Record<string, string>>({});
  const [showExKey, setShowExKey] = useState<Record<string, boolean>>({});
  const [showModel, setShowModel] = useState(false);

  const unit = TODDLER_WRITING_UNITS.find((u) => u.unit === unitNum) || TODDLER_WRITING_UNITS[0];
  const essayKey = `wr-u${unit.unit}`;
  const essayText = savedEssays[essayKey] || '';

  const wordCount = useMemo(() => {
    const trimmed = essayText.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [essayText]);

  const targetWords = unit.taskType === 'Task 1' ? 150 : 250;

  // Detect collocations used from the 80 Writing Collocations list
  const usedCollocations = useMemo(() => {
    const lower = essayText.toLowerCase();
    if (!lower) return [];
    return WRITING_COLLOCATIONS_80.filter((c) => {
      const coreWords = c.phrase
        .toLowerCase()
        .replace(/\(.*?\)|sth|sb|a and b|v_ing|to do/g, '')
        .split(/[/=→><]/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 6);
      return coreWords.some((cw) => lower.includes(cw));
    });
  }, [essayText]);

  const quickCollocations = useMemo(() => {
    const linked = WRITING_COLLOCATIONS_80.filter((c) => unit.linkedCollocations80.includes(c.id));
    return linked.length >= 5 ? linked : [...linked, ...WRITING_COLLOCATIONS_80.slice(0, 6)];
  }, [unit]);

  const insertPhrase = (phrase: string) => {
    const clean = phrase.split(/[/=]/)[0].trim();
    onSaveEssay(essayKey, essayText ? `${essayText} ${clean}` : clean);
  };

  return (
    <div className="space-y-6">
      {/* Header & Unit Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-sky-100 p-2 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
              <PenTool className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Toddler Writing Studio (7 Units — Task 1 & Task 2)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Công thức chuẩn từng câu, biểu đồ tương tác & khung tập viết tự động đếm Collocations
              </p>
            </div>
          </div>
          <button
            onClick={() => onMarkCompleted(essayKey)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              completedIds.includes(essayKey)
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                : 'bg-brand-600 text-white hover:bg-brand-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{completedIds.includes(essayKey) ? 'Đã hoàn thành Unit này' : 'Đánh dấu hoàn thành'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {TODDLER_WRITING_UNITS.map((u) => (
            <button
              key={u.unit}
              onClick={() => {
                setUnitNum(u.unit);
                setTab('learn');
                setShowModel(false);
              }}
              className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                u.unit === unit.unit
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              U{u.unit} ({u.taskType}): {u.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Box */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 border-b border-slate-100 pb-4 dark:border-slate-800">
          <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-extrabold text-sky-800 dark:bg-sky-900/60 dark:text-sky-200">
            Writing {unit.taskType} • Unit {unit.unit}
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">
            {unit.title}{' '}
            {settings.showVietnamese && (
              <span className="text-base font-semibold text-slate-500">— {unit.titleVi}</span>
            )}
          </h2>
          <div className="mt-3 rounded-xl border border-slate-200 bg-warm-50 p-3.5 text-sm font-semibold italic text-slate-800 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-100">
            Đề bài trọng tâm: "{unit.essayPrompt}"
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="mb-5 flex flex-wrap gap-2">
          <button
            onClick={() => setTab('learn')}
            className={`rounded-xl px-4 py-2 text-xs font-bold ${
              tab === 'learn' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            1. Cấu trúc & Công thức
          </button>
          <button
            onClick={() => setTab('exercises')}
            className={`rounded-xl px-4 py-2 text-xs font-bold ${
              tab === 'exercises' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            2. Bài tập Dịch & Paraphrase
          </button>
          <button
            onClick={() => setTab('workbench')}
            className={`rounded-xl px-4 py-2 text-xs font-bold ${
              tab === 'workbench' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            3. Khung tập viết & Bài mẫu
          </button>
        </div>

        {/* Tab 1: Learn */}
        {tab === 'learn' && (
          <div className="space-y-5">
            <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-4 dark:border-brand-900 dark:bg-brand-950/20">
              <div className="mb-1.5 text-xs font-extrabold uppercase text-brand-800 dark:text-brand-300">
                Tổng quan bố cục bài viết
              </div>
              <ul className="list-disc space-y-1 pl-5 text-sm text-slate-800 dark:text-slate-200">
                {unit.structureOverview.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            {/* Interactive Chart for Task 1 Units 3 & 5 */}
            {unit.chartData && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/30">
                <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
                  📊 {unit.chartData.title}
                </h3>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    {unit.chartData.chartType === 'line' ? (
                      <LineChart data={unit.chartData.data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                        <XAxis dataKey="label" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        {unit.chartData.seriesKeys.map((key, idx) => (
                          <Line
                            key={key}
                            type="monotone"
                            dataKey={key}
                            stroke={CHART_COLORS[idx % CHART_COLORS.length]}
                            strokeWidth={2.5}
                            dot={{ r: 4 }}
                          />
                        ))}
                      </LineChart>
                    ) : (
                      <BarChart data={unit.chartData.data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                        <XAxis dataKey="label" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        {unit.chartData.seriesKeys.map((key, idx) => (
                          <Bar
                            key={key}
                            dataKey={key}
                            fill={CHART_COLORS[idx % CHART_COLORS.length]}
                            radius={[6, 6, 0, 0]}
                          />
                        ))}
                      </BarChart>
                    )}
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Map / Process Visual Cards for Unit 7 */}
            {unit.mapOrProcessSteps && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/30">
                <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
                  🗺️ {unit.mapOrProcessSteps.title}
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900">
                    <div className="mb-2 text-xs font-extrabold uppercase text-amber-600">
                      Quá khứ (1980) & Giai đoạn đầu
                    </div>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs text-slate-700 dark:text-slate-300">
                      {unit.mapOrProcessSteps.beforeOrStages.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  {unit.mapOrProcessSteps.afterOrNotes && (
                    <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900">
                      <div className="mb-2 text-xs font-extrabold uppercase text-emerald-600">
                        Hiện tại & Giai đoạn sau
                      </div>
                      <ul className="list-disc space-y-1.5 pl-4 text-xs text-slate-700 dark:text-slate-300">
                        {unit.mapOrProcessSteps.afterOrNotes.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Techniques */}
            <div className="space-y-4">
              {unit.techniques.map((t, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h3 className="text-base font-bold text-brand-700 dark:text-brand-300">{t.title}</h3>
                  {settings.showVietnamese && (
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.explanationVi}</p>
                  )}
                  <div className="mt-3 space-y-1.5 rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-800 dark:bg-slate-800/60 dark:text-slate-100">
                    {t.formulas.map((f, i) => (
                      <div key={i}>• {f}</div>
                    ))}
                  </div>
                  {t.examples.length > 0 && (
                    <div className="mt-2.5 space-y-1 text-xs italic text-slate-600 dark:text-slate-300">
                      {t.examples.map((ex, i) => (
                        <div key={i}>E.g. {ex}</div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Exercises */}
        {tab === 'exercises' && (
          <div className="space-y-6">
            {unit.exercises.map((exGroup, gIdx) => (
              <div key={gIdx} className="space-y-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{exGroup.title}</h3>
                  <p className="text-xs text-slate-500">{exGroup.instruction}</p>
                </div>
                {exGroup.items.map((item, iIdx) => {
                  const key = `${unit.unit}-${gIdx}-${iIdx}`;
                  return (
                    <div key={key} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {iIdx + 1}. {item.prompt}
                      </div>
                      {item.hint && <div className="mt-0.5 text-xs text-amber-600">Gợi ý: {item.hint}</div>}
                      <textarea
                        rows={2}
                        value={exInputs[key] || ''}
                        onChange={(e) => setExInputs((p) => ({ ...p, [key]: e.target.value }))}
                        placeholder="Viết câu tiếng Anh của bạn tại đây..."
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                      />
                      <div className="mt-2 flex items-center justify-between">
                        <button
                          onClick={() => setShowExKey((p) => ({ ...p, [key]: !p[key] }))}
                          className="text-xs font-bold text-brand-600 hover:underline dark:text-brand-400"
                        >
                          {showExKey[key] ? 'Ẩn câu mẫu' : 'Xem câu mẫu tham khảo'}
                        </button>
                      </div>
                      {showExKey[key] && (
                        <div className="mt-2 rounded-lg bg-emerald-50 p-3 text-xs font-semibold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                          ✓ Tham khảo: {item.sampleAnswer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Workbench */}
        {tab === 'workbench' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900 dark:bg-amber-950/20">
                <div className="text-xs font-bold uppercase text-amber-800 dark:text-amber-300">
                  Homework Practice Prompt
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {unit.homeworkPrompt}
                </div>
                {unit.homeworkHints && (
                  <ul className="mt-2 list-disc pl-5 text-xs text-slate-600 dark:text-slate-300">
                    {unit.homeworkHints.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    Bài viết của bạn (Tự động lưu)
                  </span>
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-bold ${
                        wordCount >= targetWords ? 'text-emerald-600' : 'text-amber-600'
                      }`}
                    >
                      {wordCount} / {targetWords}+ từ
                    </span>
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-bold text-brand-800 dark:bg-brand-900/50 dark:text-brand-200">
                      {usedCollocations.length} Collocations đã dùng
                    </span>
                  </div>
                </div>
                <textarea
                  rows={11}
                  value={essayText}
                  onChange={(e) => onSaveEssay(essayKey, e.target.value)}
                  placeholder={`Bắt đầu viết bài ${unit.taskType} của bạn tại đây... Bấm vào các cụm từ ở cột bên phải để chèn nhanh!`}
                  className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm leading-relaxed focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              {usedCollocations.length > 0 && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-xs dark:border-emerald-900 dark:bg-emerald-950/20">
                  <strong className="text-emerald-800 dark:text-emerald-300">
                    🎉 Tuyệt vời! Bạn đã áp dụng thành công:
                  </strong>{' '}
                  {usedCollocations.map((c) => c.phrase).join(' • ')}
                </div>
              )}

              <div>
                <button
                  onClick={() => setShowModel((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold hover:bg-slate-50 dark:border-slate-700"
                >
                  {showModel ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  <span>{showModel ? 'Ẩn bài mẫu' : 'Đối chiếu với bài mẫu hoàn chỉnh'}</span>
                </button>
                {showModel && (
                  <div className="mt-3 whitespace-pre-line rounded-xl border border-brand-200 bg-brand-50/40 p-4 text-sm leading-relaxed text-slate-800 dark:border-brand-900 dark:bg-brand-950/20 dark:text-slate-200">
                    {unit.modelAnswer}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Insert Collocations Toolkit */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40 lg:col-span-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase text-brand-700 dark:text-brand-300">
                <Sparkles className="h-4 w-4" />
                <span>Chèn nhanh 80 Collocations</span>
              </div>
              <p className="mb-3 text-[11px] text-slate-500">
                Bấm vào cụm từ để chèn trực tiếp vào khung viết bên trái:
              </p>
              <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
                {quickCollocations.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => insertPhrase(c.phrase)}
                    className="flex w-full items-start justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-left text-xs transition hover:border-brand-400 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-100">{c.phrase}</div>
                      <div className="text-[11px] text-slate-500">{c.meaningVi}</div>
                    </div>
                    <Plus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
