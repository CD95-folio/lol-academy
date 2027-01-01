import type { StructuredLesson } from '../data/lessons/types';
import type { LessonMatrixRow, MasterCurriculumRow } from '../data/projectData';

export type TrackGroupId = 'all' | 'common' | 'roles' | 'mastery';
export type CurriculumTrackId = Exclude<TrackGroupId, 'all'>;

export interface TrackGroupMeta {
  id: CurriculumTrackId;
  code: string;
  label: string;
  description: string;
}

export const TRACK_GROUPS: readonly TrackGroupMeta[] = [
  {
    id: 'common',
    code: 'A0–A17',
    label: 'Corso Comune',
    description: '18 moduli di fondamenta valide per tutti i ruoli',
  },
  {
    id: 'roles',
    code: 'B1–B5',
    label: 'Percorsi di Ruolo',
    description: 'Top, Jungle, Mid, ADC e Support',
  },
  {
    id: 'mastery',
    code: 'C0 · D0 · E0',
    label: 'Mastery & Scenari',
    description: 'Campioni, mentalità trasversale e scenari integrati',
  },
];

export interface NavigatorLessonEntry {
  id: string;
  moduleId: string;
  title: string;
  shortTitle: string;
  level: string;
  role: string;
  isExtension: boolean;
  isLiveMethod: boolean;
  isWritten: boolean;
  writtenLesson?: StructuredLesson;
  matrixRow?: LessonMatrixRow;
}

export interface NavigatorModuleGroup {
  moduleId: string;
  title: string;
  track: string;
  trackGroup: CurriculumTrackId;
  lessons: NavigatorLessonEntry[];
  writtenCount: number;
  inScopeCount: number;
  liveMethodCount: number;
}

export function classifyTrackGroup(moduleId: string): CurriculumTrackId {
  if (/^A\d+$/i.test(moduleId)) return 'common';
  if (/^B\d+$/i.test(moduleId)) return 'roles';
  return 'mastery';
}

export function getTrackGroupMeta(trackId: CurriculumTrackId): TrackGroupMeta {
  return TRACK_GROUPS.find((t) => t.id === trackId) ?? TRACK_GROUPS[0];
}

function deriveShortTitle(title: string, written?: StructuredLesson): string {
  if (written?.shortTitle) return written.shortTitle;
  const cleaned = title.replace(/\.$/, '').trim();
  if (cleaned.length <= 36) return cleaned;
  const colonIdx = cleaned.indexOf(':');
  if (colonIdx > 8 && colonIdx <= 36) {
    return cleaned.slice(0, colonIdx).trim();
  }
  return `${cleaned.slice(0, 33).trim()}…`;
}

function moduleSortKey(moduleId: string): [number, number, string] {
  const m = moduleId.match(/^([A-E])(\d+)$/i);
  if (!m) return [99, 999, moduleId];
  const letterOrder: Record<string, number> = { A: 0, B: 1, C: 2, D: 3, E: 4 };
  return [letterOrder[m[1].toUpperCase()] ?? 9, Number(m[2]), moduleId];
}

export function buildCurriculumModules(
  masterRows: readonly MasterCurriculumRow[],
  matrixRows: readonly LessonMatrixRow[],
  writtenLessons: readonly StructuredLesson[]
): NavigatorModuleGroup[] {
  const matrixById = new Map<string, LessonMatrixRow>();
  for (const row of matrixRows) {
    matrixById.set(row.Lesson_ID, row);
  }

  const writtenById = new Map<string, StructuredLesson>();
  for (const lesson of writtenLessons) {
    writtenById.set(lesson.id, lesson);
  }

  const groupsMap = new Map<string, NavigatorModuleGroup>();

  for (const row of masterRows) {
    const modId = row.Module.trim();
    if (!groupsMap.has(modId)) {
      groupsMap.set(modId, {
        moduleId: modId,
        title: row.Module_Title.trim(),
        track: row.Track.trim(),
        trackGroup: classifyTrackGroup(modId),
        lessons: [],
        writtenCount: 0,
        inScopeCount: 0,
        liveMethodCount: 0,
      });
    }

    const group = groupsMap.get(modId)!;
    const matrixRow = matrixById.get(row.Lesson_ID);
    const writtenLesson = writtenById.get(row.Lesson_ID);
    const isExtension = row.Lesson_ID.startsWith('EXT-');
    const isLiveMethod = row.Coverage_Status === 'Fuori perimetro (solo metodo live)';
    const isWritten = Boolean(writtenLesson);

    group.lessons.push({
      id: row.Lesson_ID,
      moduleId: modId,
      title: writtenLesson?.title ?? row.Lesson_Title,
      shortTitle: deriveShortTitle(row.Lesson_Title, writtenLesson),
      level: writtenLesson?.levelBadge ?? matrixRow?.Level ?? row.Level,
      role: writtenLesson?.roles ?? matrixRow?.Role ?? row.Track,
      isExtension,
      isLiveMethod,
      isWritten,
      writtenLesson,
      matrixRow,
    });

    if (isLiveMethod) {
      group.liveMethodCount += 1;
    } else {
      group.inScopeCount += 1;
    }
    if (isWritten) {
      group.writtenCount += 1;
    }
  }

  return Array.from(groupsMap.values()).sort((a, b) => {
    const [la, na, sa] = moduleSortKey(a.moduleId);
    const [lb, nb, sb] = moduleSortKey(b.moduleId);
    if (la !== lb) return la - lb;
    if (na !== nb) return na - nb;
    return sa.localeCompare(sb);
  });
}

export function filterCurriculumModules(
  modules: readonly NavigatorModuleGroup[],
  options: {
    trackGroup: TrackGroupId;
    writtenOnly: boolean;
  }
): NavigatorModuleGroup[] {
  return modules.filter((mod) => {
    if (options.trackGroup !== 'all' && mod.trackGroup !== options.trackGroup) return false;
    if (options.writtenOnly && mod.writtenCount === 0) return false;
    return true;
  });
}

export function searchAllCurriculumLessons(
  modules: readonly NavigatorModuleGroup[],
  query: string,
  writtenOnly: boolean
): NavigatorLessonEntry[] {
  const q = query.trim().toLowerCase();
  const pool = modules.flatMap((m) => m.lessons);
  return pool.filter((item) => {
    if (writtenOnly && !item.isWritten) return false;
    if (!q) return true;
    return (
      item.id.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.shortTitle.toLowerCase().includes(q) ||
      item.moduleId.toLowerCase().includes(q)
    );
  });
}

export function getAdjacentCurriculumLessons(
  modules: readonly NavigatorModuleGroup[],
  currentLessonId: string,
  writtenOnly = false
): { prev: NavigatorLessonEntry | null; next: NavigatorLessonEntry | null } {
  const flat = modules.flatMap((m) =>
    writtenOnly ? m.lessons.filter((l) => l.isWritten) : m.lessons
  );
  const idx = flat.findIndex(
    (entry) => entry.id.toUpperCase() === currentLessonId.toUpperCase()
  );
  if (idx < 0) {
    return { prev: null, next: flat[0] ?? null };
  }
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}
