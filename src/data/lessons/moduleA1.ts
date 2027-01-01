import a101Raw from '../../../LESSONS/A1/A1_01_PANORAMICA_LANDA_DEGLI_EVOCATORI.md?raw';
import a102Raw from '../../../LESSONS/A1/A1_02_CORSIE_GIUNGLA_FIUME_E_COLLEGAMENTI.md?raw';
import { parseLessonMarkdown } from '../../utils/lessonMarkdownParser';
import type { LessonModuleGroup } from './types';

const MODULE_ID = 'A1';
const MODULE_TITLE = 'Regole, mappa, obiettivi e risorse';

export const MODULE_A1: LessonModuleGroup = {
  moduleId: MODULE_ID,
  title: MODULE_TITLE,
  status: 'in_progress',
  totalPlanned: 14,
  lessons: [
    parseLessonMarkdown(a101Raw, {
      id: 'A1.01',
      moduleId: MODULE_ID,
      moduleTitle: MODULE_TITLE,
      shortTitle: 'Panoramica della Landa degli evocatori',
      canonicalPath: '?section=lessons#lezione-A1.01',
      markdownFilename: 'A1_01_PANORAMICA_LANDA_DEGLI_EVOCATORI.md',
      shortPatch: 'Patch 26.1 · S2026',
      updatedAt: '1 gen 2027',
    }),
    parseLessonMarkdown(a102Raw, {
      id: 'A1.02',
      moduleId: MODULE_ID,
      moduleTitle: MODULE_TITLE,
      shortTitle: 'Top, mid, bot, giungla, fiume e collegamenti',
      canonicalPath: '?section=lessons#lezione-A1.02',
      markdownFilename: 'A1_02_CORSIE_GIUNGLA_FIUME_E_COLLEGAMENTI.md',
      shortPatch: 'Patch 26.1 · S2026',
      updatedAt: '1 gen 2027',
    }),
  ],
};
