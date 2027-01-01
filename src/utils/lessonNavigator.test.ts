import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCurriculumModules,
  filterCurriculumModules,
  getAdjacentCurriculumLessons,
  getTrackGroupMeta,
  searchAllCurriculumLessons,
} from './lessonNavigator';
import type { LessonMatrixRow, MasterCurriculumRow } from '../data/projectData';
import type { StructuredLesson } from '../data/lessons/types';

const sampleMaster: MasterCurriculumRow[] = [
  {
    Lesson_ID: 'B1.01',
    Origin: 'Kit',
    Module: 'B1',
    Module_Title: 'Top Lane',
    Track: 'Top',
    Level: 'Intermediate',
    Lesson_Title: 'Identità e responsabilità Top',
    Coverage_Status: 'Sintesi multi-fonte (Dossier)',
    Primary_Source_ID: 'SRC-NEW-006',
    Recommended_Next_Source: '—',
  },
  {
    Lesson_ID: 'A0.01',
    Origin: 'Kit',
    Module: 'A0',
    Module_Title: 'Orientamento, metodo e lessico iniziale',
    Track: 'Comune',
    Level: 'Beginner',
    Lesson_Title: 'Come è organizzato il percorso',
    Coverage_Status: 'Sintesi multi-fonte (Dossier)',
    Primary_Source_ID: 'SRC-NEW-001',
    Recommended_Next_Source: '—',
  },
  {
    Lesson_ID: 'A4.11',
    Origin: 'Kit',
    Module: 'A4',
    Module_Title: 'Micro e combattimento',
    Track: 'Comune',
    Level: 'Intermediate',
    Lesson_Title: 'Combo specifiche dei campioni',
    Coverage_Status: 'Fuori perimetro (solo metodo live)',
    Primary_Source_ID: 'SRC-NEW-015',
    Recommended_Next_Source: '—',
  },
  {
    Lesson_ID: 'EXT-09',
    Origin: 'Estensione',
    Module: 'B1',
    Module_Title: 'Top Lane',
    Track: 'Top',
    Level: 'Intermediate',
    Lesson_Title: 'Proxy farming Top',
    Coverage_Status: 'Sintesi multi-fonte (Dossier)',
    Primary_Source_ID: 'SRC-NEW-006',
    Recommended_Next_Source: '—',
  },
  {
    Lesson_ID: 'D0.01',
    Origin: 'Kit',
    Module: 'D0',
    Module_Title: 'Mentalità',
    Track: 'Mentalità',
    Level: 'Intermediate',
    Lesson_Title: 'Definizione mentalità competitiva',
    Coverage_Status: 'Sintesi multi-fonte (Dossier)',
    Primary_Source_ID: 'SRC-NEW-001',
    Recommended_Next_Source: '—',
  },
];

const sampleMatrix: LessonMatrixRow[] = sampleMaster.map((m) => ({
  Lesson_ID: m.Lesson_ID,
  Lesson_Title: m.Lesson_Title,
  Module: `${m.Module} — ${m.Module_Title}`,
  Role: m.Track,
  Level: m.Level,
  Lesson_Scope: m.Lesson_Title,
  Primary_Source_ID: m.Primary_Source_ID,
  Supporting_Source_IDs: 'SRC-NEW-004',
  Evidence_Type: 'Sintesi multi-fonte',
  Evidence_Location: 'PRIMARY_RESEARCH_DOSSIER.md',
  Verified_Claims: 'Claim verificato',
  Exceptions: 'Eccezione test',
  Counterplay: 'Counterplay test',
  Crisis_Handling: 'Crisis test',
  Visual_Assets: 'FIG-TEST',
  Patch_Dependent: 'No',
  Status: 'verified',
  Coverage_Status: m.Coverage_Status,
  Cross_Links: 'A0.02',
}));

const sampleWritten = [
  {
    id: 'A0.01',
    moduleId: 'A0',
    moduleTitle: 'Orientamento, metodo e lessico iniziale',
    shortTitle: 'Percorso e struttura',
    title: 'Come è organizzato il percorso',
    roles: 'Comune',
    levelBadge: 'Base',
  } as StructuredLesson,
];

test('buildCurriculumModules sorts A -> B -> C -> D -> E cleanly and separates liveMethod from inScope', () => {
  const mods = buildCurriculumModules(sampleMaster, sampleMatrix, sampleWritten);
  assert.deepEqual(
    mods.map((m) => m.moduleId),
    ['A0', 'A4', 'B1', 'D0']
  );

  const a0 = mods.find((m) => m.moduleId === 'A0')!;
  assert.equal(a0.writtenCount, 1);
  assert.equal(a0.inScopeCount, 1);
  assert.equal(a0.lessons[0].isWritten, true);

  const a4 = mods.find((m) => m.moduleId === 'A4')!;
  assert.equal(a4.inScopeCount, 0);
  assert.equal(a4.liveMethodCount, 1);

  const b1 = mods.find((m) => m.moduleId === 'B1')!;
  assert.equal(b1.inScopeCount, 2);
  assert.equal(b1.lessons.some((l) => l.isExtension && l.id === 'EXT-09'), true);
});

test('filterCurriculumModules and searchAllCurriculumLessons support track and written-only QA filters', () => {
  const mods = buildCurriculumModules(sampleMaster, sampleMatrix, sampleWritten);
  const onlyWrittenMods = filterCurriculumModules(mods, { trackGroup: 'all', writtenOnly: true });
  assert.deepEqual(
    onlyWrittenMods.map((m) => m.moduleId),
    ['A0']
  );

  const roleMods = filterCurriculumModules(mods, { trackGroup: 'roles', writtenOnly: false });
  assert.deepEqual(
    roleMods.map((m) => m.moduleId),
    ['B1']
  );

  const extHits = searchAllCurriculumLessons(mods, 'proxy', false);
  assert.equal(extHits.length, 1);
  assert.equal(extHits[0].id, 'EXT-09');
});

test('getTrackGroupMeta and getAdjacentCurriculumLessons navigate sequentially across modules', () => {
  const mods = buildCurriculumModules(sampleMaster, sampleMatrix, sampleWritten);
  assert.equal(getTrackGroupMeta('roles').code, 'B1–B5');

  const adjFirst = getAdjacentCurriculumLessons(mods, 'A0.01', false);
  assert.equal(adjFirst.prev, null);
  assert.equal(adjFirst.next?.id, 'A4.11');

  const adjMid = getAdjacentCurriculumLessons(mods, 'B1.01', false);
  assert.equal(adjMid.prev?.id, 'A4.11');
  assert.equal(adjMid.next?.id, 'EXT-09');
});
