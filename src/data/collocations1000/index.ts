import { Collocation1000Lesson, CollocationItem } from '../../types';
import { COLLOCATIONS_PART1 } from './part1';
import { COLLOCATIONS_PART2 } from './part2';
import { COLLOCATIONS_PART3 } from './part3';
import { COLLOCATIONS_PART4 } from './part4';
import { COLLOCATIONS_PART5 } from './part5';
import { COLLOCATIONS_1000_GLOSSARY_VI } from './glossaryAll';

const RAW_LESSONS: Collocation1000Lesson[] = [
  ...COLLOCATIONS_PART1,
  ...COLLOCATIONS_PART2,
  ...COLLOCATIONS_PART3,
  ...COLLOCATIONS_PART4,
  ...COLLOCATIONS_PART5,
];

function enrichLessonCollocations(lesson: Collocation1000Lesson): Collocation1000Lesson {
  const existingMap = new Map<string, CollocationItem>();
  for (const c of lesson.collocations) {
    existingMap.set(c.phrase.toLowerCase().trim(), c);
  }

  const enriched: CollocationItem[] = [...lesson.collocations];
  const seen = new Set<string>(existingMap.keys());

  for (const para of lesson.paragraphs) {
    for (const match of para.matchAll(/\*\*([^*]+)\*\*/g)) {
      const phrase = match[1].trim();
      const norm = phrase.toLowerCase();
      if (seen.has(norm)) continue;
      seen.add(norm);
      const meaningVi = COLLOCATIONS_1000_GLOSSARY_VI[norm];
      if (meaningVi) {
        enriched.push({
          phrase,
          meaningEn: `Collocation in Lesson ${lesson.lesson}: ${lesson.title}`,
          meaningVi,
        });
      }
    }
  }

  return { ...lesson, collocations: enriched };
}

export const COLLOCATIONS_1000_LESSONS: Collocation1000Lesson[] = RAW_LESSONS.map(
  enrichLessonCollocations
);

export const COLLOCATIONS_1000_GROUPS = [
  { id: 'all', label: 'Tất cả 50 bài' },
  { id: 'people-feelings', label: 'Gia đình & Cảm xúc' },
  { id: 'lifestyle-travel', label: 'Đời sống & Du lịch' },
  { id: 'study-work-money', label: 'Học tập & Công việc' },
  { id: 'society-global', label: 'Xã hội & Toàn cầu' },
  { id: 'senses-properties', label: 'Giác quan & Tính chất' },
  { id: 'communication-verbs', label: 'Giao tiếp & Động từ' },
];
