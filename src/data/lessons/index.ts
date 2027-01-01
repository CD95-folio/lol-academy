import { MODULE_A0 } from './moduleA0';
import { MODULE_A1 } from './moduleA1';
import type { LessonModuleGroup, StructuredLesson } from './types';

export const WRITTEN_LESSON_MODULES: LessonModuleGroup[] = [MODULE_A0, MODULE_A1];

export const ALL_WRITTEN_LESSONS: StructuredLesson[] = WRITTEN_LESSON_MODULES.flatMap(
  (group) => group.lessons
);

export const TOTAL_CANONICAL_IN_SCOPE = 394; // 405 Kit - 11 metodo live (§8)
export const TOTAL_EXTENSIONS_IN_SCOPE = 15; // EXT-01..EXT-15
export const TOTAL_IN_SCOPE_LESSONS = TOTAL_CANONICAL_IN_SCOPE + TOTAL_EXTENSIONS_IN_SCOPE; // 409

export function getLessonProgressSummary() {
  const moduleLessonCount = ALL_WRITTEN_LESSONS.length;
  const completedModules = WRITTEN_LESSON_MODULES.filter((m) => m.status === 'completed').length;
  return {
    moduleLessonCount,
    totalWritten: moduleLessonCount,
    totalCanonicalPlanned: TOTAL_CANONICAL_IN_SCOPE,
    totalExtensionsPlanned: TOTAL_EXTENSIONS_IN_SCOPE,
    totalPlanned: TOTAL_IN_SCOPE_LESSONS,
    completedModules,
  };
}
