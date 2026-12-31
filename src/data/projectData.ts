import manifestMd from '../../PROJECT_MANIFEST.md?raw';
import stateMd from '../../PROJECT_STATE.md?raw';
import censusMethodMd from '../../CENSUS_METHOD.md?raw';
import changelogMd from '../../CHANGELOG.md?raw';
import sourceRegisterCsv from '../../SOURCE_REGISTER.csv?raw';
import catalogCsv from '../../SOURCE_CURRICULUM_CATALOG.csv?raw';
import conflictsCsv from '../../CONFLICTS_AND_OPEN_QUESTIONS.csv?raw';
import verifiedExtractsMd from '../../VERIFIED_EXTRACTS_TDJ.md?raw';
import masterCurriculumCsv from '../../MASTER_CURRICULUM.csv?raw';
import lessonMatrixCsv from '../../LESSON_SOURCE_MATRIX.csv?raw';
import primaryDossierMd from '../../PRIMARY_RESEARCH_DOSSIER.md?raw';
import pilotLessonMd from '../../LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md?raw';
import correzioneKitMd from '../../CORREZIONE KIT ORIGINALE.md?raw';
import lessonsDeltaMapMd from '../../LESSONS_DELTA_MAP.md?raw';
import pwaGuideMd from '../../PWA_ARCHITECTURE_GUIDE.md?raw';

export interface LiveSourceRow {
  Source_ID: string;
  Author: string;
  Source_Title: string;
  URL: string;
  Source_Type: string;
  Role: string;
  Skill_Level: string;
  Published_Date: string;
  Updated_Date: string;
  Access_Date: string;
  Patch_Context: string;
  Access_Status: string;
  Verification_Status: string;
  HTTP_Status: string;
  Authority: string;
  Reliability: string;
  Content_Notes: string;
  Lesson_IDs: string;
  Conflicts: string;
  Limitations: string;
}

export interface CatalogRow {
  Catalog_ID: string;
  Source_ID: string;
  Course_Name: string;
  Author: string;
  Edition_Date: string;
  Declared_Level: string;
  Target_Roles: string;
  Order: string;
  Section_Module: string;
  Original_Title: string;
  Duration: string;
  Access_Status: string;
  Verification_Status: string;
  Description_Verified: string;
  Non_Visible_Parts: string;
  Source_URL: string;
  Crosswalk_Lesson_IDs: string;
}

export interface OpenQuestionRow {
  Issue_ID: string;
  Category: string;
  Severity: string;
  Related_Source_IDs: string;
  Statement_A: string;
  Statement_B_Or_Finding: string;
  Patch_Or_Context: string;
  Resolution_Status: string;
  Resolved_Date: string;
  Resolution_How: string;
  Next_Action: string;
}

export interface MasterCurriculumRow {
  Lesson_ID: string;
  Origin: string;
  Module: string;
  Module_Title: string;
  Track: string;
  Level: string;
  Lesson_Title: string;
  Coverage_Status: string;
  Primary_Source_ID: string;
  Recommended_Next_Source: string;
}

export interface LessonMatrixRow {
  Lesson_ID: string;
  Lesson_Title: string;
  Module: string;
  Role: string;
  Level: string;
  Lesson_Scope: string;
  Primary_Source_ID: string;
  Supporting_Source_IDs: string;
  Evidence_Type: string;
  Evidence_Location: string;
  Verified_Claims: string;
  Exceptions: string;
  Counterplay: string;
  Crisis_Handling: string;
  Visual_Assets: string;
  Patch_Dependent: string;
  Status: string;
  Coverage_Status: string;
  Cross_Links?: string;
}

function parseCsvObjects<T>(raw: string): T[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    const next = raw[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || (ch === '\r' && next === '\n')) {
      if (ch === '\r') i += 1;
      row.push(field);
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\r') {
      row.push(field);
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((c) => c.trim() !== '')) rows.push(row);
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cells) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = (cells[idx] ?? '').trim();
    });
    return obj as T;
  });
}

export interface ProjectData {
  manifestMd: string;
  stateMd: string;
  censusMethodMd: string;
  changelogMd: string;
  sourceRegisterCsv: string;
  catalogCsv: string;
  conflictsCsv: string;
  verifiedExtractsMd: string;
  masterCurriculumCsv: string;
  lessonMatrixCsv: string;
  primaryDossierMd: string;
  pilotLessonMd: string;
  correzioneKitMd: string;
  lessonsDeltaMapMd: string;
  pwaGuideMd: string;
  sources: LiveSourceRow[];
  catalog: CatalogRow[];
  openQuestions: OpenQuestionRow[];
  masterCurriculum: MasterCurriculumRow[];
  lessonMatrix: LessonMatrixRow[];
}

let cached: ProjectData | null = null;

export function getProjectData(): ProjectData {
  if (cached) return cached;
  cached = {
    manifestMd,
    stateMd,
    censusMethodMd,
    changelogMd,
    sourceRegisterCsv,
    catalogCsv,
    conflictsCsv,
    verifiedExtractsMd,
    masterCurriculumCsv,
    lessonMatrixCsv,
    primaryDossierMd,
    pilotLessonMd,
    correzioneKitMd,
    lessonsDeltaMapMd,
    pwaGuideMd,
    sources: parseCsvObjects<LiveSourceRow>(sourceRegisterCsv),
    catalog: parseCsvObjects<CatalogRow>(catalogCsv),
    openQuestions: parseCsvObjects<OpenQuestionRow>(conflictsCsv),
    masterCurriculum: parseCsvObjects<MasterCurriculumRow>(masterCurriculumCsv),
    lessonMatrix: parseCsvObjects<LessonMatrixRow>(lessonMatrixCsv),
  };
  return cached;
}

export function classifySourceBucket(
  status: string
): 'Verificata' | 'Indice verificato' | 'Parziale' | 'Login / Paywall' | 'Inaccessibile' {
  const s = status.toLowerCase();
  if (s.includes('inaccessibile')) return 'Inaccessibile';
  if (s.includes('login')) return 'Login / Paywall';
  if (s.includes('indice pubblico verificato')) return 'Indice verificato';
  if (s.includes('parzialmente') || s.includes('da riverificare')) return 'Parziale';
  return 'Verificata';
}
