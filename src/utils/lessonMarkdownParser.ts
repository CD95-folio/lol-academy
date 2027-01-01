import type {
  LessonCrossLink,
  LessonExampleItem,
  LessonFaqItem,
  LessonGlossaryItem,
  LessonLeadItem,
  LessonSection,
  LessonSourceLink,
  LessonSubSection,
  LessonTableBlock,
  LessonVisualSlot,
  StructuredLesson,
} from '../data/lessons/types';

function stripMd(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\((#lezione-[^)]+)\)/g, '$1')
    .replace(/\*\*\*/g, '')
    .replace(/\*\*/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .trim();
}

function parseTable(lines: string[]): LessonTableBlock | undefined {
  const tableLines = lines.map((l) => l.trim()).filter((l) => l.startsWith('|'));
  if (tableLines.length < 3) return undefined;
  const splitRow = (line: string) =>
    line
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => stripMd(cell.trim()));
  const headers = splitRow(tableLines[0]);
  const rows = tableLines
    .slice(2)
    .filter((l) => !/^\|[\s:-]+\|/.test(l))
    .map(splitRow);
  return { headers, rows };
}

function parseLeadItems(lines: string[], pattern: RegExp): LessonLeadItem[] {
  const items: LessonLeadItem[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    const m = line.match(pattern);
    if (!m) continue;
    const body = m[1].trim();
    const leadMatch = body.match(/^\*\*(.+?)\*\*\s*(?::|\s+)?(.*)$/);
    if (leadMatch) {
      const lead = stripMd(leadMatch[1]).replace(/:$/, '').trim();
      const rest = stripMd(leadMatch[2]).replace(/^:\s*/, '').trim();
      items.push({ lead, text: rest });
    } else {
      items.push({ lead: '', text: stripMd(body).replace(/^:\s*/, '').trim() });
    }
  }
  return items;
}

export function extractCrossLinksFromText(
  rawText: string,
  relation?: LessonCrossLink['relation']
): LessonCrossLink[] {
  const links: LessonCrossLink[] = [];
  const seen = new Set<string>();

  // Pattern 1: [`A0.01`](...) or **`A0.01`** *(Base)* Description
  const richPattern =
    /(?:\*\*`([^`]+)`\*\*|\[`?([A-E]\d+\.\d+|EXT-\d+)`?\]\([^)]*\)|`([A-E]\d+\.\d+|EXT-\d+)`)\s*(?:\*\(([^)]+)\)\*)?\s*([^·\n;]*)/g;

  for (const m of rawText.matchAll(richPattern)) {
    const id = (m[1] ?? m[2] ?? m[3] ?? '').trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const level = stripMd(m[4] ?? '');
    const label = stripMd(m[5] ?? '')
      .replace(/^[-–—:]\s*/, '')
      .replace(/\.$/, '')
      .trim();
    links.push({
      id,
      level: level || 'Collegata',
      label,
      relation,
    });
  }

  return links;
}

function parseSubsectionContent(lines: string[]) {
  const table = parseTable(lines);
  const paragraphs: string[] = [];
  let paraBuffer: string[] = [];
  const bullets: LessonLeadItem[] = [];
  const numbered: LessonLeadItem[] = [];
  const visualSlots: LessonVisualSlot[] = [];
  let callout: { title: string; text: string } | undefined;

  const flushPara = () => {
    if (paraBuffer.length > 0) {
      const joined = stripMd(paraBuffer.join(' '));
      if (joined) paragraphs.push(joined);
      paraBuffer = [];
    }
  };

  for (const rawLine of lines) {
    const l = rawLine.trim();
    if (!l) {
      flushPara();
      continue;
    }
    if (l.startsWith('|')) {
      flushPara();
      continue;
    }
    const figMatch = l.match(/^\*\*Figura\s+\[?([A-Z0-9-]+)\]?\s*(?::|—|-)\s*([^*]+?)\*\*\s*(.*)$/i);
    if (figMatch) {
      flushPara();
      visualSlots.push({
        assetId: figMatch[1].trim(),
        title: stripMd(figMatch[2]),
        caption: stripMd(figMatch[3] ?? ''),
      });
      continue;
    }
    if (l.startsWith('> ')) {
      flushPara();
      const cleaned = l.slice(2).trim();
      const cm = cleaned.match(/^\*\*([^*]+?)(?::)?\*\*\s*(.*)$/);
      callout = cm
        ? { title: stripMd(cm[1]).replace(/:$/, ''), text: stripMd(cm[2]) }
        : { title: 'Nota', text: stripMd(cleaned) };
    } else if (/^-\s+/.test(l)) {
      flushPara();
      bullets.push(...parseLeadItems([l], /^-\s+(.+)$/));
    } else if (/^\d+\.\s+/.test(l)) {
      flushPara();
      numbered.push(...parseLeadItems([l], /^\d+\.\s+(.+)$/));
    } else {
      paraBuffer.push(l);
    }
  }
  flushPara();

  return { paragraphs, table, bullets, numbered, callout, visualSlots };
}

export interface LessonFileMeta {
  id: string;
  moduleId: string;
  moduleTitle: string;
  shortTitle: string;
  canonicalPath: string;
  markdownFilename: string;
  updatedAt?: string;
  shortPatch?: string;
}

export function parseLessonMarkdown(raw: string, meta: LessonFileMeta): StructuredLesson {
  const text = raw.replace(/\r\n/g, '\n');
  const titleMatch = text.match(/^#\s+(.+)$/m);
  const title = stripMd(titleMatch?.[1] ?? meta.shortTitle);

  const rolesMatch = text.match(/\*\*Ruoli:\*\*\s*([^\n]+)$/m);
  const roles = stripMd(rolesMatch?.[1] ?? 'Tutti i ruoli');

  const levelMatch = text.match(/\*\*Livello:\*\*\s*\*\*([^*]+)\*\*\s*(?:\*\(([^)]+)\)\*)?/m);
  const levelBadge = stripMd(levelMatch?.[1] ?? 'Base');
  const eloNote = stripMd(levelMatch?.[2] ?? '');

  const patchMatch = text.match(/\*\*(Scritta e verificata:[^*]+)\*\*/m);
  const patchStamp = stripMd(
    patchMatch?.[1] ?? 'Scritta e verificata: Season 2026 · Patch 26.1 (nota 26.24)'
  );

  // Split by ## headings
  const parts = text.split(/^##\s+/m).slice(1);
  const sectionMap: Array<{ heading: string; body: string }> = parts.map((chunk) => {
    const nl = chunk.indexOf('\n');
    const heading = (nl >= 0 ? chunk.slice(0, nl) : chunk).trim();
    const body = (nl >= 0 ? chunk.slice(nl + 1) : '').replace(/\n---\s*$/m, '').trim();
    return { heading, body };
  });

  // 1. Idea + 2-band applicability
  const ideaSec = sectionMap.find((s) => /^1\s*·/.test(s.heading));
  let summary = '';
  let purpose = '';
  let whenToApply = '';
  let whenNotToApply = '';
  let whatInstead = '';

  if (ideaSec) {
    const beforeBands = ideaSec.body.split('**Via principale')[0] ?? ideaSec.body;
    summary = stripMd(
      beforeBands
        .split('\n\n')
        .map((p) => p.replace(/\n/g, ' ').trim())
        .filter(Boolean)
        .join(' ')
    );

    const primaryChunk = ideaSec.body.split('**OPPURE**')[0] ?? '';
    const altChunk = ideaSec.body.split('**OPPURE**')[1] ?? '';

    const pTable = parseTable(primaryChunk.split('\n'));
    if (pTable) {
      for (const r of pTable.rows) {
        if (/a cosa serve/i.test(r[0])) purpose = r[1];
        if (/quando/i.test(r[0])) whenToApply = r[1];
      }
    }
    const aTable = parseTable(altChunk.split('\n'));
    if (aTable) {
      for (const r of aTable.rows) {
        if (/quando non/i.test(r[0])) whenNotToApply = r[1];
        if (/cosa fai|cosa si fa/i.test(r[0])) whatInstead = r[1];
      }
    }
  }

  const prerequisites: LessonCrossLink[] = [];
  const relatedLessons: LessonCrossLink[] = [];
  const sections: LessonSection[] = [];
  const examples: LessonExampleItem[] = [];
  let example: StructuredLesson['example'] = {
    good: { title: 'Applicazione pulita', text: '' },
    bad: { title: 'Errore tipico', text: '' },
  };
  let whatIfWrong: StructuredLesson['whatIfWrong'] = {
    items: [],
    nextSteps: [],
  };
  let resource: StructuredLesson['resource'] = {
    kind: 'Fonte gratuita verificata',
    title: 'Riot Games — How to Play (IT)',
    author: 'Riot Games',
    url: 'https://www.leagueoflegends.com/it-it/how-to-play/',
    note: '',
  };
  let faqs: LessonFaqItem[] = [];
  let exercise: StructuredLesson['exercise'] = { durationLabel: '3 minuti', text: '' };
  let objectives: string[] = [];
  let glossary: LessonGlossaryItem[] = [];
  const openQuestions: string[] = [];
  let sources: LessonSourceLink[] = [];
  let verificationNote = 'Coerente con Season 2026 · Patch 26.1 (nota 26.24).';

  for (const s of sectionMap) {
    if (/^1\s*·/.test(s.heading)) continue;

    if (/^(?:prerequisiti|collegamenti|lezioni collegate)/i.test(s.heading)) {
      for (const line of s.body.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        if (/^-\s+\*\*Prerequisiti/i.test(trimmed)) {
          prerequisites.push(...extractCrossLinksFromText(trimmed, 'prerequisito'));
        } else if (/^-\s+\*\*(?:Lezioni collegate|Prossimi passi|Sviluppi)/i.test(trimmed)) {
          relatedLessons.push(...extractCrossLinksFromText(trimmed, 'collegata'));
        } else if (/^-\s+/.test(trimmed)) {
          relatedLessons.push(...extractCrossLinksFromText(trimmed, 'collegata'));
        }
      }
      continue;
    }

    if (/esempi[o]?\s+(?:pratic[oi]|e controesempi)/i.test(s.heading)) {
      const bullets = parseLeadItems(s.body.split('\n'), /^-\s+(.+)$/);
      for (const b of bullets) {
        const isBad = /errore|controesempio|sbagliat/i.test(b.lead);
        const item: LessonExampleItem = {
          kind: isBad ? 'bad' : 'good',
          title: b.lead || (isBad ? 'Errore classico' : 'Applicazione pulita'),
          text: b.text,
        };
        examples.push(item);
      }
      const firstGood = examples.find((e) => e.kind === 'good');
      const firstBad = examples.find((e) => e.kind === 'bad');
      if (firstGood) example.good = { title: firstGood.title, text: firstGood.text };
      if (firstBad) example.bad = { title: firstBad.title, text: firstBad.text };
      continue;
    }

    if (/cosa fare se va male|gestione delle crisi/i.test(s.heading)) {
      const bullets = parseLeadItems(s.body.split('\n'), /^-\s+(.+)$/);
      const items: LessonLeadItem[] = [];
      const nextSteps: LessonCrossLink[] = [];
      for (const b of bullets) {
        if (/prossimi passi|lezioni collegate/i.test(b.lead)) {
          const rawLine =
            s.body.split('\n').find((l) => /prossimi passi|lezioni collegate/i.test(l)) ?? '';
          const parsed = extractCrossLinksFromText(rawLine, 'successiva');
          nextSteps.push(...parsed);
        } else {
          items.push(b);
        }
      }
      whatIfWrong = { items, nextSteps };
      continue;
    }

    if (/risorsa gratuita|video gratuito|approfondimento/i.test(s.heading)) {
      const lines = s.body.split('\n').map((l) => l.trim()).filter(Boolean);
      const first = lines[0] ?? '';
      const urlMatch = first.match(/\((https:\/\/[^)]+)\)/);
      const titleM = first.match(/^-\s+\*\*([^*]+)\*\*/);
      const fullTitle = stripMd(titleM?.[1] ?? first).replace(/:$/, '');
      const [authorPart, ...restTitle] = fullTitle.split('—').map((x) => x.trim());
      resource = {
        kind: 'Risorsa gratuita verificata',
        author: authorPart || 'Fonte ufficiale',
        title: restTitle.length > 0 ? restTitle.join(' — ') : fullTitle,
        url: urlMatch?.[1] ?? 'https://www.leagueoflegends.com/it-it/how-to-play/',
        note: stripMd(lines.slice(1).join(' ')),
      };
      continue;
    }

    if (/domande frequenti|domande di verifica/i.test(s.heading)) {
      const blocks = s.body.split(/\n(?=\d+\.\s+)/);
      faqs = blocks
        .map((blk) => {
          const trimmed = blk.trim();
          const qLines = trimmed.split('\n');
          if (qLines.length > 1) {
            const q = stripMd(qLines[0].replace(/^\d+\.\s+/, ''));
            const a = stripMd(qLines.slice(1).join(' '));
            return { question: q, answer: a };
          }
          // Handle single-line FAQ: "1. **Question?** Answer here"
          const singleM = trimmed.match(/^\d+\.\s+\*\*([^*]+)\*\*\s*(.+)$/);
          if (singleM) {
            return {
              question: stripMd(singleM[1]),
              answer: stripMd(singleM[2]),
            };
          }
          return { question: stripMd(trimmed.replace(/^\d+\.\s+/, '')), answer: '' };
        })
        .filter((f) => f.question && f.answer);
      continue;
    }

    if (/^esercizi[o]?\b/i.test(s.heading)) {
      const dMatch = s.heading.match(/\(([^)]+)\)/);
      exercise = {
        durationLabel: dMatch?.[1] ?? 'Pratica',
        text: stripMd(s.body.replace(/\n/g, ' ')),
      };
      continue;
    }

    if (/^obiettivi/i.test(s.heading)) {
      objectives = s.body
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.startsWith('- '))
        .map((l) => stripMd(l.slice(2)));
      continue;
    }

    if (/glossario rapido|terminologia/i.test(s.heading)) {
      glossary = parseLeadItems(s.body.split('\n'), /^-\s+(.+)$/).map((i) => ({
        term: i.lead,
        definition: i.text,
      }));
      continue;
    }

    if (/questioni aperte|divergenze/i.test(s.heading)) {
      for (const l of s.body.split('\n')) {
        const t = l.trim();
        if (t.startsWith('- ')) openQuestions.push(stripMd(t.slice(2)));
        else if (t && !t.startsWith('#')) openQuestions.push(stripMd(t));
      }
      continue;
    }

    if (/fonti verificabili/i.test(s.heading)) {
      const linkLines = s.body.split('\n').map((l) => l.trim());
      sources = linkLines
        .map((l) => {
          const m = l.match(/^-\s+\[([^\]]+)\]\((https:\/\/[^)]+)\)/);
          return m ? { label: stripMd(m[1]), url: m[2] } : null;
        })
        .filter((x): x is LessonSourceLink => x !== null);
      const vLine = linkLines.find((l) => /\*\*(Nota di verifica|Correzioni applicate):/i.test(l));
      if (vLine) verificationNote = stripMd(vLine);
      continue;
    }

    // Core numbered section (supports top-level prose + multiple ### subsections)
    const numMatch = s.heading.match(/^(\d+[a-z]?)\s*·\s*(.+)$/);
    const number = numMatch?.[1] ?? String(sections.length + 2);
    const secTitle = stripMd(numMatch?.[2] ?? s.heading);

    const lines = s.body.split('\n');
    const subChunks: Array<{ heading: string | null; lines: string[] }> = [];
    let currentChunk: { heading: string | null; lines: string[] } = { heading: null, lines: [] };

    for (const rawLine of lines) {
      if (rawLine.trim().startsWith('### ')) {
        if (currentChunk.heading !== null || currentChunk.lines.length > 0) {
          subChunks.push(currentChunk);
        }
        currentChunk = { heading: stripMd(rawLine.trim().slice(4)), lines: [] };
      } else {
        currentChunk.lines.push(rawLine);
      }
    }
    if (currentChunk.heading !== null || currentChunk.lines.length > 0) {
      subChunks.push(currentChunk);
    }

    const topChunk = subChunks.find((c) => c.heading === null);
    const topParsed = topChunk
      ? parseSubsectionContent(topChunk.lines)
      : { paragraphs: [], table: undefined, bullets: [], numbered: [], callout: undefined, visualSlots: [] };

    const subsections: LessonSubSection[] = subChunks
      .filter((c) => c.heading !== null)
      .map((c) => {
        const p = parseSubsectionContent(c.lines);
        return {
          heading: c.heading!,
          paragraphs: p.paragraphs.length > 0 ? p.paragraphs : undefined,
          table: p.table,
          bullets: p.bullets.length > 0 ? p.bullets : undefined,
          numbered: p.numbered.length > 0 ? p.numbered : undefined,
          callout: p.callout,
          visualSlots: p.visualSlots.length > 0 ? p.visualSlots : undefined,
        };
      });

    sections.push({
      number,
      title: secTitle,
      intro: topParsed.paragraphs[0],
      paragraphs: topParsed.paragraphs.length > 1 ? topParsed.paragraphs.slice(1) : undefined,
      table: topParsed.table,
      bullets: topParsed.bullets.length > 0 ? topParsed.bullets : undefined,
      numbered: topParsed.numbered.length > 0 ? topParsed.numbered : undefined,
      callout: topParsed.callout,
      subsections: subsections.length > 0 ? subsections : undefined,
      visualSlots: topParsed.visualSlots.length > 0 ? topParsed.visualSlots : undefined,
    });
  }

  return {
    id: meta.id,
    moduleId: meta.moduleId,
    moduleTitle: meta.moduleTitle,
    shortTitle: meta.shortTitle,
    title,
    roles,
    levelBadge,
    eloNote,
    patchStamp,
    shortPatch: meta.shortPatch ?? 'Patch 26.1 · S2026',
    updatedAt: meta.updatedAt ?? '31 dic 2026',
    canonicalPath: meta.canonicalPath,
    markdownFilename: meta.markdownFilename,
    markdownRaw: text,
    prerequisites,
    relatedLessons,
    summary,
    primaryPath: { purpose, whenToApply },
    alternativePath: { whenNotToApply, whatInstead },
    sections,
    example,
    examples: examples.length > 0 ? examples : undefined,
    whatIfWrong,
    resource,
    faqs,
    exercise,
    objectives,
    glossary,
    openQuestions: openQuestions.length > 0 ? openQuestions : undefined,
    sources,
    verificationNote,
  };
}
