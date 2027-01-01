import a001Raw from '../../../LESSONS/A0/A0_01_PERCORSO_E_STRUTTURA_CORSO.md?raw';
import a002Raw from '../../../LESSONS/A0/A0_02_OBIETTIVI_APPRENDIMENTO_CONOSCERE_ESEGUIRE.md?raw';
import a003Raw from '../../../LESSONS/A0/A0_03_TERMINOLOGIA_GLOSSARIO_CONTROLLATO.md?raw';
import a004Raw from '../../../LESSONS/A0/A0_04_STRUTTURA_PARTITA_E_FASI_GIOCO.md?raw';
import a005Raw from '../../../LESSONS/A0/A0_05_REGOLA_CONDIZIONE_ECCEZIONE_ESEMPIO.md?raw';
import a006Raw from '../../../LESSONS/A0/A0_06_REGOLE_SITUAZIONALI_VS_DOGMI.md?raw';
import a007Raw from '../../../LESSONS/A0/A0_07_RANK_ELO_MMR_E_LIVELLI_DI_PADRONANZA.md?raw';
import { parseLessonMarkdown } from '../../utils/lessonMarkdownParser';
import type { LessonModuleGroup } from './types';

const MODULE_ID = 'A0';
const MODULE_TITLE = 'Orientamento, metodo e lessico iniziale';

export const MODULE_A0: LessonModuleGroup = {
  moduleId: MODULE_ID,
  title: MODULE_TITLE,
  status: 'completed',
  totalPlanned: 7,
  lessons: [
    parseLessonMarkdown(a001Raw, {
      id: 'A0.01',
      moduleId: MODULE_ID,
      moduleTitle: MODULE_TITLE,
      shortTitle: 'Percorso e struttura del corso',
      canonicalPath: '?section=lessons#lezione-A0.01',
      markdownFilename: 'A0_01_PERCORSO_E_STRUTTURA_CORSO.md',
      shortPatch: 'Patch 26.1 · S2026',
      updatedAt: '31 dic 2026',
    }),
    parseLessonMarkdown(a002Raw, {
      id: 'A0.02',
      moduleId: MODULE_ID,
      moduleTitle: MODULE_TITLE,
      shortTitle: 'Conoscere, riconoscere, decidere ed eseguire',
      canonicalPath: '?section=lessons#lezione-A0.02',
      markdownFilename: 'A0_02_OBIETTIVI_APPRENDIMENTO_CONOSCERE_ESEGUIRE.md',
      shortPatch: 'Patch 26.1 · S2026',
      updatedAt: '1 gen 2027',
    }),
    parseLessonMarkdown(a003Raw, {
      id: 'A0.03',
      moduleId: MODULE_ID,
      moduleTitle: MODULE_TITLE,
      shortTitle: 'Terminologia e glossario controllato',
      canonicalPath: '?section=lessons#lezione-A0.03',
      markdownFilename: 'A0_03_TERMINOLOGIA_GLOSSARIO_CONTROLLATO.md',
      shortPatch: 'Patch 26.1 · S2026',
      updatedAt: '1 gen 2027',
    }),
    parseLessonMarkdown(a004Raw, {
      id: 'A0.04',
      moduleId: MODULE_ID,
      moduleTitle: MODULE_TITLE,
      shortTitle: 'Struttura della partita e fasi di gioco',
      canonicalPath: '?section=lessons#lezione-A0.04',
      markdownFilename: 'A0_04_STRUTTURA_PARTITA_E_FASI_GIOCO.md',
      shortPatch: 'Patch 26.1 · S2026',
      updatedAt: '1 gen 2027',
    }),
    parseLessonMarkdown(a005Raw, {
      id: 'A0.05',
      moduleId: MODULE_ID,
      moduleTitle: MODULE_TITLE,
      shortTitle: 'Regola, condizione, eccezione ed esempio',
      canonicalPath: '?section=lessons#lezione-A0.05',
      markdownFilename: 'A0_05_REGOLA_CONDIZIONE_ECCEZIONE_ESEMPIO.md',
      shortPatch: 'Patch 26.1 · S2026',
      updatedAt: '1 gen 2027',
    }),
    parseLessonMarkdown(a006Raw, {
      id: 'A0.06',
      moduleId: MODULE_ID,
      moduleTitle: MODULE_TITLE,
      shortTitle: 'Quando una buona regola non vale più',
      canonicalPath: '?section=lessons#lezione-A0.06',
      markdownFilename: 'A0_06_REGOLE_SITUAZIONALI_VS_DOGMI.md',
      shortPatch: 'Patch 26.1 · S2026',
      updatedAt: '1 gen 2027',
    }),
    parseLessonMarkdown(a007Raw, {
      id: 'A0.07',
      moduleId: MODULE_ID,
      moduleTitle: MODULE_TITLE,
      shortTitle: 'Rank, elo, MMR e livelli di padronanza',
      canonicalPath: '?section=lessons#lezione-A0.07',
      markdownFilename: 'A0_07_RANK_ELO_MMR_E_LIVELLI_DI_PADRONANZA.md',
      shortPatch: 'Patch 26.1 · S2026',
      updatedAt: '1 gen 2027',
    }),
  ],
};
