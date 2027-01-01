export interface LessonSourceLink {
  label: string;
  url: string;
}

export interface LessonTableBlock {
  headers: string[];
  rows: string[][];
}

export interface LessonLeadItem {
  lead: string;
  text: string;
}

export interface LessonSubSection {
  heading: string;
  paragraphs?: string[];
  table?: LessonTableBlock;
  bullets?: LessonLeadItem[];
  numbered?: LessonLeadItem[];
  callout?: { title: string; text: string };
  visualSlots?: LessonVisualSlot[];
}

export interface LessonVisualSlot {
  assetId: string;
  title: string;
  caption: string;
}

export interface LessonSection {
  number: string;
  title: string;
  intro?: string;
  paragraphs?: string[];
  table?: LessonTableBlock;
  subHeading?: string;
  bullets?: LessonLeadItem[];
  numbered?: LessonLeadItem[];
  callout?: { title: string; text: string };
  subsections?: LessonSubSection[];
  visualSlots?: LessonVisualSlot[];
}

export interface LessonFaqItem {
  question: string;
  answer: string;
}

export interface LessonGlossaryItem {
  term: string;
  definition: string;
}

export interface LessonCrossLink {
  id: string;
  level: string;
  label: string;
  relation?: 'prerequisito' | 'collegata' | 'successiva';
}

export interface LessonExampleItem {
  kind: 'good' | 'bad';
  title: string;
  text: string;
}

export interface StructuredLesson {
  id: string;
  moduleId: string;
  moduleTitle: string;
  shortTitle: string;
  title: string;
  roles: string;
  levelBadge: string;
  eloNote: string;
  patchStamp: string;
  shortPatch: string;
  updatedAt: string;
  canonicalPath: string;
  markdownFilename: string;
  markdownRaw: string;
  prerequisites: LessonCrossLink[];
  relatedLessons: LessonCrossLink[];
  summary: string;
  primaryPath: {
    purpose: string;
    whenToApply: string;
  };
  alternativePath: {
    whenNotToApply: string;
    whatInstead: string;
  };
  sections: LessonSection[];
  example: {
    good: { title: string; text: string };
    bad: { title: string; text: string };
  };
  examples?: LessonExampleItem[];
  whatIfWrong: {
    intro?: string;
    items: LessonLeadItem[];
    nextSteps: LessonCrossLink[];
  };
  resource: {
    kind: string;
    title: string;
    author: string;
    url: string;
    note: string;
  };
  faqs: LessonFaqItem[];
  exercise: {
    durationLabel: string;
    text: string;
  };
  objectives: string[];
  glossary: LessonGlossaryItem[];
  openQuestions?: string[];
  sources: LessonSourceLink[];
  verificationNote: string;
}

export interface LessonModuleGroup {
  moduleId: string;
  title: string;
  status: 'completed' | 'in_progress' | 'planned';
  totalPlanned: number;
  lessons: StructuredLesson[];
}
