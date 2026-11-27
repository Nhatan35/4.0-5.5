export type NavSection =
  | 'dashboard'
  | 'roadmap'
  | 'collocations80'
  | 'collocations1000'
  | 'speaking'
  | 'writing'
  | 'listening'
  | 'reading'
  | 'fluency'
  | 'flashcards'
  | 'settings';

export interface FlashcardItem {
  id: string;
  term: string;
  meaningVi: string;
  meaningEn?: string;
  example: string;
  source: string;
  // SM-2 fields
  interval: number;
  repetition: number;
  efactor: number;
  nextReview: number; // timestamp ms
}

export interface UserSettings {
  showVietnamese: boolean;
  darkMode: boolean;
  speechRate: number; // 0.75 | 0.9 | 1.0
  speechAccent: 'en-US' | 'en-GB';
  geminiApiKey: string;
}

export interface AppProgress {
  completedIds: string[];
  quizScores: Record<string, { score: number; total: number; date: string }>;
  savedEssays: Record<string, string>;
  flashcards: FlashcardItem[];
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  totalMinutesStudied: number;
}

// --- Doc 3: 80 Useful Writing Collocations ---
export type WritingCollocationCategory =
  | 'problem-solution'
  | 'cause-effect'
  | 'pros-cons'
  | 'society-economy'
  | 'academic-actions';

export interface WritingCollocation {
  id: number;
  phrase: string;
  meaningVi: string;
  example: string;
  category: WritingCollocationCategory;
  references?: { phrase: string; meaningVi: string }[];
  viPrompt?: string; // for sentence builder drill
}

// --- Doc 4: 1000 English Collocations ---
export type Collocation1000Group =
  | 'people-feelings'
  | 'lifestyle-travel'
  | 'study-work-money'
  | 'society-global'
  | 'senses-properties'
  | 'communication-verbs';

export interface CollocationItem {
  phrase: string;
  meaningEn: string;
  meaningVi: string;
}

export interface QuizQuestion {
  id: number;
  type: 'choice' | 'fill' | 'match';
  prompt: string;
  options?: string[];
  answer: string;
  explanationVi?: string;
}

export interface Collocation1000Lesson {
  lesson: number;
  title: string;
  titleVi: string;
  group: Collocation1000Group;
  paragraphs: string[]; // bold collocations wrapped in **...**
  collocations: CollocationItem[];
  quizInstruction: string;
  wordBank?: string[];
  quiz: QuizQuestion[];
  linkedUnits?: string[]; // cross-links to Speaking/Writing units
}

// --- Doc 1: Toddler Speaking & Writing ---
export interface SpeakingPart1Formula {
  pattern: string;
  meaningVi?: string;
  example?: string;
}

export interface SpeakingPart2Step {
  stepTitle: string;
  subSections: {
    heading: string;
    formulas: string[];
    example?: string;
  }[];
}

export interface SpeakingUnit {
  unit: number;
  title: string;
  titleVi: string;
  parts: string; // e.g., "Part 1 & 2"
  part1Title: string;
  part1Formulas: SpeakingPart1Formula[];
  part1Questions: string[];
  vocabFocus: {
    title: string;
    items: { term: string; meaningVi: string; category?: string }[];
  };
  grammarRevision?: {
    title: string;
    explanationVi: string;
    exercises: { prompt: string; answer: string; hint?: string }[];
  };
  part2CueCard: {
    topic: string;
    bullets: string[];
    closing: string;
  };
  part2Structure: SpeakingPart2Step[];
  part2Sample: {
    instruction?: string;
    fullText: string;
    blanks?: { clue: string; answer: string }[];
  };
  part3Section?: {
    title: string;
    steps: { step: string; phrases: string[] }[];
    sampleAnswer: string;
    questions: { question: string; pros: string[]; cons: string[] }[];
  };
  linkedCollocations1000: number[]; // lesson numbers
  linkedCollocations80: number[]; // ids
}

export interface WritingChartPoint {
  label: string;
  [key: string]: string | number;
}

export interface WritingUnit {
  unit: number;
  taskType: 'Task 1' | 'Task 2';
  title: string;
  titleVi: string;
  essayPrompt: string;
  structureOverview: string[];
  techniques: {
    title: string;
    explanationVi: string;
    formulas: string[];
    examples: string[];
  }[];
  exercises: {
    title: string;
    instruction: string;
    items: { prompt: string; hint?: string; sampleAnswer: string }[];
  }[];
  chartData?: {
    title: string;
    chartType: 'line' | 'bar' | 'pie' | 'table';
    unitLabel?: string;
    seriesKeys: string[];
    data: WritingChartPoint[];
  };
  mapOrProcessSteps?: {
    title: string;
    mode: 'map' | 'process';
    beforeOrStages: string[];
    afterOrNotes?: string[];
  };
  modelAnswer: string;
  homeworkPrompt: string;
  homeworkHints?: string[];
  linkedCollocations80: number[];
  linkedCollocations1000: number[];
}

// --- Doc 2: Toddler Listening & Reading ---
export interface ListeningTask {
  id: string;
  title: string;
  instruction: string;
  audioScript: { speaker: string; text: string }[];
  questions: {
    id: number;
    prompt: string;
    type: 'fill' | 'choice';
    options?: string[];
    answer: string;
    hintVi?: string;
  }[];
  mapPins?: { id: string; label: string; x: number; y: number }[];
}

export interface ListeningLesson {
  lesson: number;
  title: string;
  titleVi: string;
  objectives: string[];
  tipsVi: string[];
  vocabNotes?: { term: string; meaningVi: string }[];
  tasks: ListeningTask[];
}

export interface ReadingPassageTask {
  id: string;
  passageTitle: string;
  paragraphs: { label?: string; text: string }[];
  questionType: string;
  instruction: string;
  wordList?: string[];
  questions: {
    id: number;
    prompt: string;
    type: 'choice' | 'fill' | 'tfng' | 'ynng' | 'match';
    options?: string[];
    answer: string;
    evidenceQuote: string;
    explanationVi: string;
  }[];
  vocabList?: { word: string; meaningVi: string }[];
}

export interface ReadingLesson {
  lesson: number;
  title: string;
  titleVi: string;
  objectives: string[];
  strategiesVi: string[];
  passages: ReadingPassageTask[];
}

// --- Real-Life Fluency Studio ---
export interface RoleplayTurn {
  id: string;
  partnerLine: string;
  partnerLineVi: string;
  userPromptVi: string;
  targetCollocations: string[];
  suggestedResponse: string;
  suggestedResponseVi: string;
  altOptions?: string[];
}

export interface RealLifeScenario {
  id: string;
  title: string;
  titleVi: string;
  level: 1 | 2 | 3;
  category: string;
  settingVi: string;
  partnerRole: string;
  linkedDocs: string;
  turns: RoleplayTurn[];
}

export interface ReflexPrompt {
  id: string;
  situationVi: string;
  targetEnglish: string;
  collocation: string;
  category: string;
}
