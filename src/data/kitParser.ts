import rawKit from '../../KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.md?raw';
import type {
  ChecklistItem,
  CurriculumModule,
  CurriculumNode,
  DeliverableItem,
  KitSource,
  ParsedKit,
  TemplateField,
  TocHeading,
  TrackGroup,
} from '../types/kit';

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function resolveTrack(moduleId: string): TrackGroup {
  if (moduleId.startsWith('A')) return 'Comune';
  if (moduleId === 'B1') return 'Top';
  if (moduleId === 'B2') return 'Jungle';
  if (moduleId === 'B3') return 'Mid';
  if (moduleId === 'B4') return 'ADC';
  if (moduleId === 'B5') return 'Support';
  if (moduleId === 'C0') return 'Champion';
  if (moduleId === 'D0') return 'Mentalità';
  return 'Scenari';
}

function extractSection(text: string, startMarker: string, endMarker?: string): string {
  const startIdx = text.indexOf(startMarker);
  if (startIdx === -1) return '';
  const from = startIdx;
  if (!endMarker) return text.slice(from);
  const endIdx = text.indexOf(endMarker, startIdx + startMarker.length);
  return endIdx === -1 ? text.slice(from) : text.slice(from, endIdx);
}

function parseMetadataLine(text: string, label: string): string {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = text.match(new RegExp(`\\*\\*${escaped}\\*\\*\\s*(.+)`));
  return match ? match[1].trim() : '';
}

function parseMarkdownTableRows(sectionText: string): string[][] {
  const lines = sectionText.split(/\r?\n/);
  const rows: string[][] = [];
  let inTable = false;
  let headerSeen = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('|') && line.endsWith('|')) {
      const cells = line
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      if (!inTable) {
        inTable = true;
        headerSeen = true;
        continue;
      }
      if (headerSeen && cells.every((c) => /^:?-{2,}:?$/.test(c))) {
        headerSeen = false;
        continue;
      }
      rows.push(cells);
    } else if (inTable) {
      break;
    }
  }
  return rows;
}

function parseCurriculum(partTwoText: string): {
  modules: CurriculumModule[];
  nodes: CurriculumNode[];
} {
  const lines = partTwoText.split(/\r?\n/);
  const modules: CurriculumModule[] = [];
  const nodes: CurriculumNode[] = [];

  let currentSectionLetter = '';
  let currentSectionTitle = '';
  let currentModule: CurriculumModule | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    const h2Match = line.match(/^##\s+([A-E])\.\s+(.+)$/);
    if (h2Match) {
      currentSectionLetter = h2Match[1];
      currentSectionTitle = h2Match[2].trim();
      if (['C', 'D', 'E'].includes(currentSectionLetter)) {
        const modId = `${currentSectionLetter}0`;
        currentModule = {
          id: modId,
          title: currentSectionTitle,
          sectionLetter: currentSectionLetter,
          sectionTitle: currentSectionTitle,
          track: resolveTrack(modId),
          nodeCount: 0,
        };
        modules.push(currentModule);
      } else {
        currentModule = null;
      }
      continue;
    }

    const h3Match = line.match(/^###\s+([A-B]\d+)\.\s+(.+)$/);
    if (h3Match) {
      const modId = h3Match[1];
      const modTitle = h3Match[2].trim();
      currentModule = {
        id: modId,
        title: modTitle,
        sectionLetter: currentSectionLetter,
        sectionTitle: currentSectionTitle,
        track: resolveTrack(modId),
        nodeCount: 0,
      };
      modules.push(currentModule);
      continue;
    }

    const nodeMatch = line.match(/^-\s+([A-E]\d+\.\d{2})\s+[—–-]\s+(.+)$/);
    if (nodeMatch && currentModule) {
      nodes.push({
        id: nodeMatch[1],
        title: nodeMatch[2].trim(),
        moduleId: currentModule.id,
        moduleTitle: currentModule.title,
        track: currentModule.track,
        sectionLetter: currentModule.sectionLetter,
      });
      currentModule.nodeCount += 1;
    }
  }

  return { modules, nodes };
}

function parseDeliverables(raw: string): DeliverableItem[] {
  const section = extractSection(
    raw,
    '### 17. Output finali richiesti',
    '### 18. Metodo di lavoro'
  );
  const items: DeliverableItem[] = [];
  for (const rawLine of section.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    const match = trimmed.match(
      /^(\d+)\.\s+`([^`]+)`(?:\s+o\s+`([^`]+)`)?(?:\s+[—–-]\s+(.+)|\.)?$/
    );
    if (match) {
      const filename = match[3] ? `${match[2]} / ${match[3]}` : match[2];
      const fallbackDesc = filename.includes('CURRICULUM')
        ? 'Percorso didattico completo specifico per ruolo.'
        : 'Output previsto dalla struttura finale del Kit.';
      items.push({
        number: Number(match[1]),
        filename,
        description: match[4] ? match[4].trim() : fallbackDesc,
      });
    }
  }
  return items;
}

function parseSources(partSixText: string): {
  sources: KitSource[];
  statSources: KitSource[];
} {
  const tableRows = parseMarkdownTableRows(partSixText);
  const sources: KitSource[] = tableRows
    .filter((row) => row.length >= 4 && row[0].startsWith('SRC-'))
    .map((row) => ({
      id: row[0],
      name: row[1],
      summary: row[2],
      url: row[3],
    }));

  const statsSection = extractSection(
    partSixText,
    '## Fonti statistiche da cercare e verificare quando pertinenti'
  );
  const statSources: KitSource[] = [];
  let idx = 1;
  for (const rawLine of statsSection.split(/\r?\n/)) {
    const match = rawLine.trim().match(/^-\s+(https?:\/\/\S+)$/);
    if (match) {
      const url = match[1].trim();
      let hostLabel = url;
      try {
        const parsed = new URL(url);
        hostLabel = parsed.hostname.replace(/^www\./, '') + (parsed.pathname !== '/' ? parsed.pathname : '');
      } catch {
        hostLabel = url;
      }
      statSources.push({
        id: `STAT-${String(idx).padStart(3, '0')}`,
        name: hostLabel,
        summary: 'Piattaforma statistica candidata (da contestualizzare per patch, regione, queue, rank e campione).',
        url,
        isStatistical: true,
      });
      idx += 1;
    }
  }

  return { sources, statSources };
}

function parseTemplateTable(sectionText: string): TemplateField[] {
  return parseMarkdownTableRows(sectionText)
    .filter((row) => row.length >= 2)
    .map((row) => ({
      name: row[0],
      description: row[1],
    }));
}

function parseSingleLessonSections(partFiveText: string): string[] {
  const sections: string[] = [];
  for (const rawLine of partFiveText.split(/\r?\n/)) {
    const match = rawLine.trim().match(/^\*\*([^*]+)\*\*$/);
    if (match) {
      sections.push(match[1].trim());
    }
  }
  return sections;
}

function parseChecklist(partSevenText: string): ChecklistItem[] {
  const items: ChecklistItem[] = [];
  let idx = 1;
  for (const rawLine of partSevenText.split(/\r?\n/)) {
    const match = rawLine.trim().match(/^-\s+\[\s*[xX ]?\s*\]\s+(.+)$/);
    if (match) {
      items.push({
        id: `CHK-${String(idx).padStart(2, '0')}`,
        text: match[1].trim(),
      });
      idx += 1;
    }
  }
  return items;
}

function parseToc(raw: string): TocHeading[] {
  const headings: TocHeading[] = [];
  for (const rawLine of raw.split(/\r?\n/)) {
    const match = rawLine.match(/^(#{1,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      headings.push({
        level,
        text,
        slug: slugifyHeading(text),
      });
    }
  }
  return headings;
}

let cachedKit: ParsedKit | null = null;

export function getParsedKit(): ParsedKit {
  if (cachedKit) return cachedKit;

  const titleMatch = rawKit.match(/^#\s+(.+)$/m);
  const partTwo = extractSection(
    rawKit,
    '# PARTE II — GRIGLIA DI COPERTURA INIZIALE DEL CURRICULUM',
    '# PARTE III — MODELLO DEL REGISTRO DELLE FONTI'
  );
  const partThree = extractSection(
    rawKit,
    '# PARTE III — MODELLO DEL REGISTRO DELLE FONTI',
    '# PARTE IV — MODELLO DELLA MATRICE LEZIONE-FONTE'
  );
  const partFour = extractSection(
    rawKit,
    '# PARTE IV — MODELLO DELLA MATRICE LEZIONE-FONTE',
    '# PARTE V — MODELLO DELLA SINGOLA LEZIONE'
  );
  const partFive = extractSection(
    rawKit,
    '# PARTE V — MODELLO DELLA SINGOLA LEZIONE',
    '# PARTE VI — REGISTRO INIZIALE DELLE FONTI VERIFICATE'
  );
  const partSix = extractSection(
    rawKit,
    '# PARTE VI — REGISTRO INIZIALE DELLE FONTI VERIFICATE',
    '# PARTE VII — DEFINIZIONE DI COMPLETEZZA E CHECKLIST FINALE'
  );
  const partSeven = extractSection(
    rawKit,
    '# PARTE VII — DEFINIZIONE DI COMPLETEZZA E CHECKLIST FINALE',
    '# PARTE VIII — ISTRUZIONE FINALE DA NON PERDERE'
  );

  const { modules, nodes } = parseCurriculum(partTwo);
  const { sources, statSources } = parseSources(partSix);

  cachedKit = {
    rawMarkdown: rawKit,
    title: titleMatch ? titleMatch[1].trim() : 'Kit Master — League of Legends 0 to Challenger',
    version: parseMetadataLine(rawKit, 'Versione del kit:') || '1.0',
    referenceDate:
      parseMetadataLine(rawKit, 'Data di riferimento della ricognizione iniziale:') ||
      '29 dicembre 2026',
    language: parseMetadataLine(rawKit, 'Lingua di lavoro:') || 'italiano',
    modules,
    nodes,
    sources,
    statSources,
    sourceRegisterFields: parseTemplateTable(partThree),
    lessonMatrixFields: parseTemplateTable(partFour),
    singleLessonSections: parseSingleLessonSections(partFive),
    deliverables: parseDeliverables(rawKit),
    checklist: parseChecklist(partSeven),
    toc: parseToc(rawKit),
  };

  return cachedKit;
}

export function inferDefaultSourceMeta(source: KitSource): {
  author: string;
  sourceType: string;
  role: string;
  authority: 'A' | 'B' | 'C' | 'D' | 'E' | 'Da valutare';
} {
  if (source.isStatistical) {
    return {
      author: source.name,
      sourceType: 'Database / statistiche',
      role: 'Comune',
      authority: 'D',
    };
  }
  const id = source.id;
  if (id.startsWith('SRC-KIR-')) {
    return {
      author: 'Coach Kirei (Thomas Yuen)',
      sourceType: 'Corso / catalogo',
      role: id === 'SRC-KIR-002' ? 'Jungle' : 'Comune',
      authority: 'B',
    };
  }
  if (id.startsWith('SRC-WTL-')) {
    const roleMap: Record<string, string> = {
      'SRC-WTL-002': 'Top',
      'SRC-WTL-003': 'Jungle',
      'SRC-WTL-004': 'Mid',
      'SRC-WTL-005': 'ADC',
      'SRC-WTL-006': 'Support',
      'SRC-WTL-007': 'Mentalità',
    };
    return {
      author: id === 'SRC-WTL-007' ? 'Broken by Concept (WTL)' : 'We Teach League',
      sourceType: id === 'SRC-WTL-007' ? 'Podcast' : 'Academy / portale',
      role: roleMap[id] ?? 'Comune',
      authority: id === 'SRC-WTL-007' ? 'C' : 'B',
    };
  }
  if (id.startsWith('SRC-ROG-')) {
    return {
      author: 'Coach Rogue',
      sourceType: id === 'SRC-ROG-004' ? 'Coaching interattivo' : 'Academy / guida',
      role: id === 'SRC-ROG-003' ? 'Mid' : 'Comune',
      authority: 'B',
    };
  }
  if (id.startsWith('SRC-SIN-')) {
    return {
      author: 'Sinerias',
      sourceType: id === 'SRC-SIN-001' ? 'Corso' : 'Coaching',
      role: 'Comune / Mentalità',
      authority: 'B',
    };
  }
  if (id.startsWith('SRC-ALO-')) {
    return {
      author: 'AloisNL / Summoner School',
      sourceType: 'Corso / portale',
      role: 'Comune / Top',
      authority: 'B',
    };
  }
  if (id.startsWith('SRC-TDJ-')) {
    return {
      author: 'The Disciplined Jungler / Vambient',
      sourceType: 'Biblioteca / guida',
      role: 'Jungle / Mentalità',
      authority: 'B',
    };
  }
  if (id.startsWith('SRC-CUP-')) {
    return {
      author: 'Coach Cupcake',
      sourceType: 'Video / YouTube',
      role: 'Support',
      authority: 'C',
    };
  }
  if (id.startsWith('SRC-SC-')) {
    return {
      author: 'Skill Capped',
      sourceType: 'Piattaforma / metodologia',
      role: 'Comune',
      authority: 'B',
    };
  }
  if (id.startsWith('SRC-RIOT-')) {
    return {
      author: 'Riot Games',
      sourceType: 'Documentazione ufficiale',
      role: 'Comune',
      authority: 'A',
    };
  }
  if (id.startsWith('SRC-GAMELEAP-')) {
    return {
      author: 'GameLeap',
      sourceType: 'Archivio storico / guida',
      role: 'Comune',
      authority: 'Da valutare',
    };
  }
  return {
    author: source.name,
    sourceType: 'Altra fonte',
    role: 'Comune',
    authority: 'Da valutare',
  };
}
