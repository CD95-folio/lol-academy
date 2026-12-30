export type TrackGroup =
  | 'Comune'
  | 'Top'
  | 'Jungle'
  | 'Mid'
  | 'ADC'
  | 'Support'
  | 'Champion'
  | 'Mentalità'
  | 'Scenari';

export type NodeStatus =
  | 'Da verificare'
  | 'In ricerca'
  | 'Verificato'
  | 'Redatto'
  | 'Lacuna';

export type EvidenceType =
  | 'Non classificato'
  | 'Esplicito'
  | 'Sintesi'
  | 'Contesto'
  | 'Lacuna';

export type PatchDependency = 'Non valutato' | 'No' | 'Parzialmente' | 'Sì';

export type SourceVerificationStatus =
  | 'Da riverificare'
  | 'Aperta'
  | 'Indice verificato'
  | 'Parziale'
  | 'Inaccessibile';

export type SourceAuthority = 'A' | 'B' | 'C' | 'D' | 'E' | 'Da valutare';

export type SourceReliability =
  | 'Da valutare'
  | 'Alta'
  | 'Buona'
  | 'Limitata'
  | 'Solo esplorativa';

export interface CurriculumModule {
  id: string;
  title: string;
  sectionLetter: string;
  sectionTitle: string;
  track: TrackGroup;
  nodeCount: number;
}

export interface CurriculumNode {
  id: string;
  title: string;
  moduleId: string;
  moduleTitle: string;
  track: TrackGroup;
  sectionLetter: string;
}

export interface KitSource {
  id: string;
  name: string;
  summary: string;
  url: string;
  isCustom?: boolean;
  isStatistical?: boolean;
}

export interface TemplateField {
  name: string;
  description: string;
}

export interface DeliverableItem {
  number: number;
  filename: string;
  description: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface TocHeading {
  level: number;
  text: string;
  slug: string;
}

export interface ParsedKit {
  rawMarkdown: string;
  title: string;
  version: string;
  referenceDate: string;
  language: string;
  modules: CurriculumModule[];
  nodes: CurriculumNode[];
  sources: KitSource[];
  statSources: KitSource[];
  sourceRegisterFields: TemplateField[];
  lessonMatrixFields: TemplateField[];
  singleLessonSections: string[];
  deliverables: DeliverableItem[];
  checklist: ChecklistItem[];
  toc: TocHeading[];
}

export interface NodeUserRecord {
  status: NodeStatus;
  evidenceType: EvidenceType;
  linkedSourceIds: string[];
  evidenceLocation: string;
  exceptions: string;
  counterplay: string;
  crisisHandling: string;
  patchDependent: PatchDependency;
  notes: string;
}

export interface SourceUserRecord {
  author: string;
  sourceType: string;
  role: string;
  skillLevel: string;
  accessStatus: string;
  verificationStatus: SourceVerificationStatus;
  authority: SourceAuthority;
  reliability: SourceReliability;
  patchContext: string;
  accessDate: string;
  limitations: string;
  notes: string;
}

export type DeliverableStatus = 'Non iniziato' | 'In corso' | 'Completato';

export interface WorkspaceState {
  nodeRecords: Record<string, NodeUserRecord>;
  sourceRecords: Record<string, SourceUserRecord>;
  customSources: KitSource[];
  checklistDone: Record<string, boolean>;
  deliverableStatuses: Record<number, DeliverableStatus>;
  lastUpdated: string;
}

export type WorkspaceView =
  | 'overview'
  | 'curriculum'
  | 'sources'
  | 'deliverables'
  | 'templates'
  | 'document';
