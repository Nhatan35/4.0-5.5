import React, { useState } from 'react';
import { Settings, Download, Upload, Trash2, KeyRound, Sparkles, Send } from 'lucide-react';
import { UserSettings } from '../types';

interface SettingsPageProps {
  settings: UserSettings;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onExport: () => void;
  onImport: (json: string) => boolean;
  onReset: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onUpdateSettings,
  onExport,
  onImport,
  onReset,
}) => {
  const [importMsg, setImportMsg] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiReply, setAiReply] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImport(String(reader.result || ''));
      setImportMsg(ok ? 'Khôi phục dữ liệu thành công!' : 'File JSON không hợp lệ.');
    };
    reader.readAsText(file);
  };

  const handleAskGemini = async () => {
    if (!settings.geminiApiKey.trim() || !aiPrompt.trim()) return;
    setAiLoading(true);
    setAiReply('');
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          settings.geminiApiKey.trim()
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are a friendly IELTS & English speaking/writing tutor for a Vietnamese beginner. Answer clearly in Vietnamese + English examples:\n\n${aiPrompt}`,
                  },
                ],
              },
            ],
          }),
        }
      );
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || data?.error?.message || 'Không có phản hồi.';
      setAiReply(text);
    } catch {
      setAiReply('Lỗi kết nối tới Gemini API. Hãy kiểm tra lại API Key hoặc mạng internet.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center gap-3">
          <Settings className="h-6 w-6 text-brand-600" />
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Cài đặt & Quản lý dữ liệu học
            </h1>
            <p className="text-xs text-slate-500">Tùy chỉnh giọng đọc, chế độ song ngữ và sao lưu tiến độ</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div>
              <div className="text-sm font-bold">Hiển thị gợi ý & nghĩa tiếng Việt</div>
              <div className="text-xs text-slate-500">Tắt đi khi bạn muốn tự thử thách đọc hiểu 100% tiếng Anh</div>
            </div>
            <input
              type="checkbox"
              checked={settings.showVietnamese}
              onChange={(e) => onUpdateSettings({ showVietnamese: e.target.checked })}
              className="h-5 w-5 accent-brand-600"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div>
              <div className="text-sm font-bold">Chế độ nền tối (Dark Mode)</div>
              <div className="text-xs text-slate-500">Dịu mắt hơn khi học buổi tối</div>
            </div>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(e) => onUpdateSettings({ darkMode: e.target.checked })}
              className="h-5 w-5 accent-brand-600"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="mb-2 text-sm font-bold">Tốc độ giọng đọc (TTS)</div>
              <div className="flex gap-2">
                {[0.75, 0.9, 1.0].map((r) => (
                  <button
                    key={r}
                    onClick={() => onUpdateSettings({ speechRate: r })}
                    className={`flex-1 rounded-lg py-2 text-xs font-bold ${
                      settings.speechRate === r ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {r}x {r === 0.75 ? '(Chậm)' : r === 0.9 ? '(Chuẩn)' : '(Nhanh)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="mb-2 text-sm font-bold">Giọng đọc bản xứ</div>
              <div className="flex gap-2">
                {(['en-GB', 'en-US'] as const).map((acc) => (
                  <button
                    key={acc}
                    onClick={() => onUpdateSettings({ speechAccent: acc })}
                    className={`flex-1 rounded-lg py-2 text-xs font-bold ${
                      settings.speechAccent === acc ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {acc === 'en-GB' ? '🇬🇧 Anh - Anh (UK)' : '🇺🇸 Anh - Mỹ (US)'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Gemini AI Tutor (BYOK) */}
      <div className="rounded-2xl border border-brand-200 bg-white p-6 shadow-sm dark:border-brand-900 dark:bg-slate-900">
        <div className="mb-2 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-brand-600" />
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            AI Tutor Nâng Cao (Tùy chọn — BYOK Gemini API Key)
          </h2>
        </div>
        <p className="mb-3 text-xs text-slate-500">
          Không bắt buộc! Nếu bạn nhập Gemini API Key miễn phí từ Google AI Studio (chỉ lưu trong trình duyệt máy bạn), bạn có thể nhờ AI chấm bài Writing hoặc luyện hội thoại tự do ngay tại đây.
        </p>
        <div className="relative">
          <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="password"
            value={settings.geminiApiKey}
            onChange={(e) => onUpdateSettings({ geminiApiKey: e.target.value })}
            placeholder="Nhập Gemini API Key (tùy chọn)..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        {settings.geminiApiKey && (
          <div className="mt-4 space-y-2">
            <textarea
              rows={3}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Dán đoạn Writing cần chấm sửa hoặc đặt câu hỏi tiếng Anh..."
              className="w-full rounded-xl border border-slate-300 p-3 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              onClick={handleAskGemini}
              disabled={aiLoading}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white hover:bg-brand-700 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" /> {aiLoading ? 'Đang hỏi AI Tutor...' : 'Gửi AI Tutor chấm / giải đáp'}
            </button>
            {aiReply && (
              <div className="mt-3 whitespace-pre-line rounded-xl bg-brand-50/60 p-4 text-xs leading-relaxed text-slate-800 dark:bg-brand-950/30 dark:text-slate-200">
                {aiReply}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Backup & Reset */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-base font-extrabold text-slate-900 dark:text-white">
          Sao lưu & Khôi phục tiến độ
        </h2>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onExport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-brand-600"
          >
            <Download className="h-4 w-4" /> Xuất file Backup (.json)
          </button>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold hover:bg-slate-50 dark:border-slate-700">
            <Upload className="h-4 w-4" /> Nhập file Backup
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
          </label>
          <button
            onClick={() => {
              if (window.confirm('Bạn có chắc muốn đặt lại toàn bộ tiến độ học?')) onReset();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300"
          >
            <Trash2 className="h-4 w-4" /> Đặt lại tiến độ
          </button>
        </div>
        {importMsg && <div className="mt-2 text-xs font-bold text-emerald-600">{importMsg}</div>}
      </div>
    </div>
  );
};
