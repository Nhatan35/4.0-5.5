import React, { useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  Sparkles,
  BookOpen,
  Mic,
  PenTool,
  Headphones,
  FileText,
  MessageCircle,
  Layers,
  Settings,
  Sun,
  Moon,
  Languages,
  Menu,
  X,
  VolumeX,
} from 'lucide-react';
import { NavSection } from './types';
import { useAppState } from './hooks/useAppState';
import { useSpeechSynthesis } from './hooks/useSpeech';
import { DashboardPage } from './pages/DashboardPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { Collocations80Page } from './pages/Collocations80Page';
import { Collocations1000Page } from './pages/Collocations1000Page';
import { SpeakingStudioPage } from './pages/SpeakingStudioPage';
import { WritingStudioPage } from './pages/WritingStudioPage';
import { ListeningLabPage } from './pages/ListeningLabPage';
import { ReadingLabPage } from './pages/ReadingLabPage';
import { FluencyStudioPage } from './pages/FluencyStudioPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  const {
    settings,
    progress,
    dueFlashcards,
    updateSettings,
    toggleCompleted,
    markCompleted,
    saveQuizScore,
    saveEssay,
    addFlashcard,
    removeFlashcard,
    gradeFlashcard,
    exportProgress,
    importProgress,
    resetProgress,
  } = useAppState();

  const speech = useSpeechSynthesis();
  const [section, setSection] = useState<NavSection>('dashboard');
  const [deepLinkId, setDeepLinkId] = useState<number | string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (sec: NavSection, itemId?: number | string) => {
    speech.stop();
    setSection(sec);
    setDeepLinkId(itemId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const speakWithSettings = (text: string) => {
    speech.speak(text, { rate: settings.speechRate, lang: settings.speechAccent });
  };

  const speakDialogueWithSettings = (lines: { speaker: string; text: string }[]) => {
    speech.speakDialogue(lines, { rate: settings.speechRate, lang: settings.speechAccent });
  };

  const savedTerms = progress.flashcards.map((f) => f.term);

  const navItems: { id: NavSection; label: string; icon: any; badge?: number }[] = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'roadmap', label: 'Lộ trình 8 tuần', icon: Compass },
    { id: 'fluency', label: 'Giao tiếp Thực tế', icon: MessageCircle },
    { id: 'collocations1000', label: '1000 Collocations (50)', icon: BookOpen },
    { id: 'collocations80', label: '80 Writing Collocations', icon: Sparkles },
    { id: 'speaking', label: 'Speaking (7 Units)', icon: Mic },
    { id: 'writing', label: 'Writing (7 Units)', icon: PenTool },
    { id: 'listening', label: 'Listening (6 Lessons)', icon: Headphones },
    { id: 'reading', label: 'Reading (7 Lessons)', icon: FileText },
    { id: 'flashcards', label: 'Flashcards SRS', icon: Layers, badge: dueFlashcards.length },
    { id: 'settings', label: 'Cài đặt & AI Tutor', icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-warm-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:flex">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-black text-white shadow-sm">
            D
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              Datio Fluency Lab
            </div>
            <div className="text-[11px] font-medium text-brand-600 dark:text-brand-400">
              Toddler → Real-Life Fluent
            </div>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-bold transition ${
                  active
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      active ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 bg-white p-4 shadow-xl dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-extrabold text-brand-700 dark:text-brand-300">Datio Fluency Lab</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold ${
                      section === item.id
                        ? 'bg-brand-600 text-white'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
              {navItems.find((n) => n.id === section)?.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {speech.isSpeaking && (
              <button
                onClick={speech.stop}
                className="inline-flex items-center gap-1 rounded-lg bg-rose-100 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-200"
              >
                <VolumeX className="h-3.5 w-3.5" /> Dừng đọc
              </button>
            )}

            <select
              value={settings.speechRate}
              onChange={(e) => updateSettings({ speechRate: Number(e.target.value) })}
              title="Tốc độ giọng đọc"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value={0.75}>0.75x (Chậm)</option>
              <option value={0.9}>0.9x (Vừa)</option>
              <option value={1.0}>1.0x (Chuẩn)</option>
            </select>

            <button
              onClick={() => updateSettings({ showVietnamese: !settings.showVietnamese })}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                settings.showVietnamese
                  ? 'bg-brand-100 text-brand-800 dark:bg-brand-900/60 dark:text-brand-200'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
              title="Bật/tắt gợi ý tiếng Việt"
            >
              <Languages className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{settings.showVietnamese ? 'Song ngữ VN' : 'English Only'}</span>
            </button>

            <button
              onClick={() => updateSettings({ darkMode: !settings.darkMode })}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              title="Đổi giao diện Sáng / Tối"
            >
              {settings.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
          {section === 'dashboard' && (
            <DashboardPage
              progress={progress}
              settings={settings}
              dueFlashcardsCount={dueFlashcards.length}
              onNavigate={handleNavigate}
            />
          )}
          {section === 'roadmap' && (
            <RoadmapPage
              completedIds={progress.completedIds}
              onToggleComplete={toggleCompleted}
              onNavigate={handleNavigate}
            />
          )}
          {section === 'collocations80' && (
            <Collocations80Page
              settings={settings}
              savedTerms={savedTerms}
              onSpeak={speakWithSettings}
              onAddFlashcard={addFlashcard}
            />
          )}
          {section === 'collocations1000' && (
            <Collocations1000Page
              initialLesson={typeof deepLinkId === 'number' ? deepLinkId : undefined}
              settings={settings}
              completedIds={progress.completedIds}
              savedTerms={savedTerms}
              onSpeak={speakWithSettings}
              onAddFlashcard={addFlashcard}
              onSaveQuizScore={saveQuizScore}
            />
          )}
          {section === 'speaking' && (
            <SpeakingStudioPage
              initialUnit={typeof deepLinkId === 'number' ? deepLinkId : undefined}
              settings={settings}
              completedIds={progress.completedIds}
              onSpeak={speakWithSettings}
              onMarkCompleted={markCompleted}
              onAddFlashcard={addFlashcard}
              onNavigate={handleNavigate}
            />
          )}
          {section === 'writing' && (
            <WritingStudioPage
              initialUnit={typeof deepLinkId === 'number' ? deepLinkId : undefined}
              settings={settings}
              completedIds={progress.completedIds}
              savedEssays={progress.savedEssays}
              onSaveEssay={saveEssay}
              onMarkCompleted={markCompleted}
            />
          )}
          {section === 'listening' && (
            <ListeningLabPage
              initialLesson={typeof deepLinkId === 'number' ? deepLinkId : undefined}
              settings={settings}
              completedIds={progress.completedIds}
              isSpeaking={speech.isSpeaking}
              onSpeakDialogue={speakDialogueWithSettings}
              onStopAudio={speech.stop}
              onSaveQuizScore={saveQuizScore}
            />
          )}
          {section === 'reading' && (
            <ReadingLabPage
              initialLesson={typeof deepLinkId === 'number' ? deepLinkId : undefined}
              settings={settings}
              completedIds={progress.completedIds}
              onSpeak={speakWithSettings}
              onAddFlashcard={addFlashcard}
              onSaveQuizScore={saveQuizScore}
            />
          )}
          {section === 'fluency' && (
            <FluencyStudioPage
              initialScenarioId={typeof deepLinkId === 'string' ? deepLinkId : undefined}
              settings={settings}
              completedIds={progress.completedIds}
              onSpeak={speakWithSettings}
              onMarkCompleted={markCompleted}
            />
          )}
          {section === 'flashcards' && (
            <FlashcardsPage
              allCards={progress.flashcards}
              dueCards={dueFlashcards}
              onSpeak={speakWithSettings}
              onGrade={gradeFlashcard}
              onRemove={removeFlashcard}
            />
          )}
          {section === 'settings' && (
            <SettingsPage
              settings={settings}
              onUpdateSettings={updateSettings}
              onExport={exportProgress}
              onImport={importProgress}
              onReset={resetProgress}
            />
          )}
        </main>
      </div>
    </div>
  );
}
