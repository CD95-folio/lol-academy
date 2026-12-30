import { inferDefaultSourceMeta } from '../data/kitParser';
import type {
  CurriculumNode,
  KitSource,
  ParsedKit,
  WorkspaceState,
} from '../types/kit';
import { createEmptyNodeRecord, createEmptySourceRecord } from '../hooks/useWorkspaceState';

function escapeCsvCell(value: string): string {
  const normalized = value.replace(/\r?\n/g, ' ').trim();
  if (/[",;]/.test(normalized)) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }
  return normalized;
}

export function downloadFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function buildSourceRegisterCsv(kit: ParsedKit, state: WorkspaceState): string {
  const headers = [
    'Source_ID',
    'Author',
    'Source_Title',
    'URL',
    'Source_Type',
    'Role',
    'Skill_Level',
    'Access_Date',
    'Patch_Context',
    'Access_Status',
    'Verification_Status',
    'Authority',
    'Reliability',
    'Content_Notes',
    'Lesson_IDs',
    'Limitations',
  ];

  const allSources: KitSource[] = [
    ...kit.sources,
    ...kit.statSources,
    ...state.customSources,
  ];

  const lessonMap = new Map<string, string[]>();
  for (const [nodeId, rec] of Object.entries(state.nodeRecords)) {
    for (const srcId of rec.linkedSourceIds) {
      const list = lessonMap.get(srcId) ?? [];
      list.push(nodeId);
      lessonMap.set(srcId, list);
    }
  }

  const rows = allSources.map((src) => {
    const inferred = inferDefaultSourceMeta(src);
    const rec = state.sourceRecords[src.id] ?? createEmptySourceRecord(inferred);
    const linkedLessons = (lessonMap.get(src.id) ?? []).join('; ');
    return [
      src.id,
      rec.author || inferred.author,
      src.name,
      src.url,
      rec.sourceType || inferred.sourceType,
      rec.role || inferred.role,
      rec.skillLevel,
      rec.accessDate,
      rec.patchContext,
      rec.accessStatus,
      rec.verificationStatus,
      rec.authority || inferred.authority,
      rec.reliability,
      rec.notes || src.summary,
      linkedLessons,
      rec.limitations,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

export function buildLessonMatrixCsv(kit: ParsedKit, state: WorkspaceState): string {
  const headers = [
    'Lesson_ID',
    'Lesson_Title',
    'Module',
    'Role',
    'Evidence_Type',
    'Primary_Source_ID',
    'Supporting_Source_IDs',
    'Evidence_Location',
    'Exceptions',
    'Counterplay',
    'Crisis_Handling',
    'Patch_Dependent',
    'Status',
    'Notes',
  ];

  const rows = kit.nodes.map((node) => {
    const rec = state.nodeRecords[node.id] ?? createEmptyNodeRecord();
    const primary = rec.linkedSourceIds[0] ?? '';
    const supporting = rec.linkedSourceIds.slice(1).join('; ');
    return [
      node.id,
      node.title,
      `${node.moduleId} — ${node.moduleTitle}`,
      node.track,
      rec.evidenceType,
      primary,
      supporting,
      rec.evidenceLocation,
      rec.exceptions,
      rec.counterplay,
      rec.crisisHandling,
      rec.patchDependent,
      rec.status,
      rec.notes,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

export function buildLessonSkeletonMarkdown(
  node: CurriculumNode,
  kit: ParsedKit,
  state: WorkspaceState
): string {
  const rec = state.nodeRecords[node.id] ?? createEmptyNodeRecord();
  const sourceList = rec.linkedSourceIds.length
    ? rec.linkedSourceIds.join(', ')
    : '[nessuna fonte ancora collegata — non inventare contenuti prima della verifica]';

  const lines = [
    `# ${node.id} — ${node.title}`,
    '',
    `> Bozza strutturale generata dal Kit Master (versione ${kit.version}). Completare esclusivamente con informazioni sostenute da fonti verificabili.`,
    '',
  ];

  for (const sectionTitle of kit.singleLessonSections) {
    if (sectionTitle === 'ID e titolo') {
      lines.push(`**ID e titolo:** ${node.id} — ${node.title}`);
    } else if (sectionTitle === 'Modulo / ruolo / livello') {
      lines.push(`**Modulo / ruolo / livello:** ${node.moduleId} (${node.moduleTitle}) / ${node.track} / [da confermare sulle fonti]`);
    } else if (sectionTitle === 'Fonti principali e secondarie') {
      lines.push(`**Fonti principali e secondarie:** ${sourceList}`);
    } else if (sectionTitle === 'Eccezioni e limiti' && rec.exceptions) {
      lines.push(`**${sectionTitle}**`, '', rec.exceptions, '');
    } else if (sectionTitle === 'Risposta avversaria e contromisure documentate' && rec.counterplay) {
      lines.push(`**${sectionTitle}**`, '', rec.counterplay, '');
    } else if (sectionTitle === 'Gestione delle crisi' && rec.crisisHandling) {
      lines.push(`**${sectionTitle}**`, '', rec.crisisHandling, '');
    } else {
      lines.push(`**${sectionTitle}**`, '', '[Da compilare esclusivamente con evidenze verificate]', '');
    }
  }

  return lines.join('\n');
}

export function buildProjectStateMarkdown(kit: ParsedKit, state: WorkspaceState): string {
  const now = new Date().toISOString();
  const statusCounts = {
    'Da verificare': 0,
    'In ricerca': 0,
    Verificato: 0,
    Redatto: 0,
    Lacuna: 0,
  };
  let lastTouchedNode = 'nessuno';

  for (const node of kit.nodes) {
    const rec = state.nodeRecords[node.id];
    const st = rec?.status ?? 'Da verificare';
    statusCounts[st] += 1;
    if (rec && (rec.status !== 'Da verificare' || rec.linkedSourceIds.length > 0 || rec.notes)) {
      lastTouchedNode = node.id;
    }
  }

  const verifiedSources = kit.sources.filter(
    (s) => state.sourceRecords[s.id]?.verificationStatus && state.sourceRecords[s.id]?.verificationStatus !== 'Da riverificare'
  ).length;
  const completedChecklist = kit.checklist.filter((c) => state.checklistDone[c.id]).length;
  const completedDeliverables = kit.deliverables.filter(
    (d) => state.deliverableStatuses[d.number] === 'Completato'
  ).length;

  const lines = [
    '# PROJECT_STATE.md — Checkpoint Kit Master LoL 0 to Challenger',
    '',
    `- **Data esportazione:** ${now}`,
    `- **Versione Kit di riferimento:** ${kit.version}`,
    `- **Data ricognizione iniziale nel Kit:** ${kit.referenceDate}`,
    `- **Ultimo ID nodo modificato:** ${lastTouchedNode}`,
    '',
    '## Riepilogo avanzamento Curriculum (Griglia Parte II)',
    '',
    `- Nodi candidati totali: ${kit.nodes.length}`,
    `- Da verificare: ${statusCounts['Da verificare']}`,
    `- In ricerca: ${statusCounts['In ricerca']}`,
    `- Verificato: ${statusCounts.Verificato}`,
    `- Redatto: ${statusCounts.Redatto}`,
    `- Lacuna aperta: ${statusCounts.Lacuna}`,
    '',
    '## Riepilogo Fonti, Consegne e Checklist',
    '',
    `- Fonti iniziali nel registro: ${kit.sources.length} (aggiornate dall'utente: ${verifiedSources})`,
    `- Piattaforme statistiche candidate: ${kit.statSources.length}`,
    `- Fonti personalizzate aggiunte: ${state.customSources.length}`,
    `- Output finali completati: ${completedDeliverables} / ${kit.deliverables.length}`,
    `- Checklist finale completata: ${completedChecklist} / ${kit.checklist.length}`,
    '',
    '## Nodi con fonti collegate o stato aggiornato',
    '',
  ];

  const modifiedNodes = kit.nodes.filter((n) => {
    const r = state.nodeRecords[n.id];
    return r && (r.status !== 'Da verificare' || r.linkedSourceIds.length > 0 || r.notes.trim().length > 0);
  });

  if (modifiedNodes.length === 0) {
    lines.push('_Nessun nodo ancora aggiornato nel workspace._');
  } else {
    for (const n of modifiedNodes) {
      const r = state.nodeRecords[n.id];
      const srcs = r.linkedSourceIds.length ? r.linkedSourceIds.join(', ') : 'nessuna';
      lines.push(`- **${n.id}** (${r.status} · ${r.evidenceType}) — ${n.title} | Fonti: ${srcs}`);
    }
  }

  lines.push('', '## Voci checklist completate', '');
  const doneChecks = kit.checklist.filter((c) => state.checklistDone[c.id]);
  if (doneChecks.length === 0) {
    lines.push('_Nessuna voce ancora spuntata._');
  } else {
    for (const c of doneChecks) {
      lines.push(`- [x] ${c.id}: ${c.text}`);
    }
  }

  return lines.join('\n');
}
