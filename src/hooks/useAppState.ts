import { useState, useEffect, useCallback } from 'react';
import { AppProgress, FlashcardItem, UserSettings } from '../types';
import { createFlashcard, reviewFlashcard } from '../utils/srs';

const SETTINGS_KEY = 'datio_fluency_settings_v1';
const PROGRESS_KEY = 'datio_fluency_progress_v1';

const defaultSettings: UserSettings = {
  showVietnamese: true,
  darkMode: false,
  speechRate: 0.9,
  speechAccent: 'en-GB',
  geminiApiKey: '',
};

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

const defaultProgress: AppProgress = {
  completedIds: [],
  quizScores: {},
  savedEssays: {},
  flashcards: [
    createFlashcard({
      id: 'wcol-1',
      term: 'solve / address / tackle the problem',
      meaningVi: 'giải quyết vấn đề',
      example: 'The government should take immediate steps to address this problem.',
      source: '80 Writing Collocations #1',
    }),
    createFlashcard({
      id: 'wcol-2',
      term: 'have an adverse / beneficial impact on sth',
      meaningVi: 'có ảnh hưởng xấu / tốt đến điều gì',
      example: 'Social media can have an adverse impact on teenagers’ mental health.',
      source: '80 Writing Collocations #2',
    }),
    createFlashcard({
      id: 'c1000-1-1',
      term: 'close-knit family',
      meaningVi: 'gia đình gắn bó khăng khít',
      meaningEn: 'a family that has good relationships and helps each other',
      example: 'I was lucky to grow up in a close-knit family.',
      source: '1000 Collocations — Lesson 1',
    }),
    createFlashcard({
      id: 'c1000-37-1',
      term: 'strike up a conversation',
      meaningVi: 'bắt chuyện với ai đó',
      meaningEn: 'start a conversation',
      example: 'I struck up a conversation with a friendly traveler at the café.',
      source: '1000 Collocations — Lesson 37',
    }),
    createFlashcard({
      id: 'c1000-42-1',
      term: 'agree up to a point',
      meaningVi: 'đồng ý một phần',
      meaningEn: 'agree with part of an opinion, but not all of it',
      example: 'I agree with you up to a point, but we also need to consider the cost.',
      source: '1000 Collocations — Lesson 42',
    }),
  ],
  streakDays: 1,
  lastActiveDate: todayISO(),
  totalMinutesStudied: 0,
};

export function useAppState() {
  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      return raw ? { ...defaultSettings, ...JSON.parse(raw) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [progress, setProgress] = useState<AppProgress>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return defaultProgress;
      const parsed: AppProgress = { ...defaultProgress, ...JSON.parse(raw) };
      // Update streak
      const today = todayISO();
      if (parsed.lastActiveDate !== today) {
        const prev = new Date(parsed.lastActiveDate);
        const curr = new Date(today);
        const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
        parsed.streakDays = diffDays === 1 ? parsed.streakDays + 1 : 1;
        parsed.lastActiveDate = today;
      }
      return parsed;
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleCompleted = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.completedIds.includes(id);
      const completedIds = exists
        ? prev.completedIds.filter((x) => x !== id)
        : [...prev.completedIds, id];
      return {
        ...prev,
        completedIds,
        totalMinutesStudied: exists ? prev.totalMinutesStudied : prev.totalMinutesStudied + 10,
      };
    });
  }, []);

  const markCompleted = useCallback((id: string) => {
    setProgress((prev) => {
      if (prev.completedIds.includes(id)) return prev;
      return {
        ...prev,
        completedIds: [...prev.completedIds, id],
        totalMinutesStudied: prev.totalMinutesStudied + 10,
      };
    });
  }, []);

  const saveQuizScore = useCallback((quizId: string, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [quizId]: { score, total, date: todayISO() },
      },
      completedIds:
        score / Math.max(total, 1) >= 0.6 && !prev.completedIds.includes(quizId)
          ? [...prev.completedIds, quizId]
          : prev.completedIds,
      totalMinutesStudied: prev.totalMinutesStudied + 5,
    }));
  }, []);

  const saveEssay = useCallback((essayId: string, content: string) => {
    setProgress((prev) => ({
      ...prev,
      savedEssays: { ...prev.savedEssays, [essayId]: content },
    }));
  }, []);

  const addFlashcard = useCallback(
    (item: {
      id: string;
      term: string;
      meaningVi: string;
      meaningEn?: string;
      example: string;
      source: string;
    }) => {
      setProgress((prev) => {
        if (prev.flashcards.some((f) => f.id === item.id || f.term === item.term)) {
          return prev;
        }
        return {
          ...prev,
          flashcards: [createFlashcard(item), ...prev.flashcards],
        };
      });
    },
    []
  );

  const removeFlashcard = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      flashcards: prev.flashcards.filter((f) => f.id !== id),
    }));
  }, []);

  const gradeFlashcard = useCallback((id: string, quality: number) => {
    setProgress((prev) => ({
      ...prev,
      flashcards: prev.flashcards.map((f) => (f.id === id ? reviewFlashcard(f, quality) : f)),
      totalMinutesStudied: prev.totalMinutesStudied + 1,
    }));
  }, []);

  const exportProgress = useCallback(() => {
    const blob = new Blob([JSON.stringify({ settings, progress }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `datio-fluency-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [settings, progress]);

  const importProgress = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      if (parsed.progress) setProgress({ ...defaultProgress, ...parsed.progress });
      if (parsed.settings) setSettings({ ...defaultSettings, ...parsed.settings });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
  }, []);

  const dueFlashcards: FlashcardItem[] = progress.flashcards.filter(
    (f) => f.nextReview <= Date.now()
  );

  return {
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
  };
}
