import { useMemo, useState } from 'react';
import { Check, Copy, Download, Search, X } from 'lucide-react';
import type {
  CurriculumNode,
  EvidenceType,
  KitSource,
  NodeStatus,
  NodeUserRecord,
  ParsedKit,
  PatchDependency,
  TrackGroup,
  WorkspaceState,
} from '../types/kit';
import { createEmptyNodeRecord } from '../hooks/useWorkspaceState';
import {
  buildLessonMatrixCsv,
  buildLessonSkeletonMarkdown,
  downloadFile,
} from '../utils/exports';

interface CurriculumViewProps {
  kit: ParsedKit;
  state: WorkspaceState;
  initialTrack: TrackGroup | 'Tutte';
  onUpdateNode: (nodeId: string, patch: Partial<NodeUserRecord>) => void;
}

const TRACKS: Array<TrackGroup | 'Tutte'> = [
  'Tutte',
  'Comune',
  'Top',
  'Jungle',
  'Mid',
  'ADC',
  'Support',
  'Champion',
  'Mentalità',
  'Scenari',
];

const NODE_STATUSES: NodeStatus[] = [
  'Da verificare',
  'In ricerca',
  'Verificato',
  'Redatto',
  'Lacuna',
];

const EVIDENCE_TYPES: EvidenceType[] = [
  'Non classificato',
  'Esplicito',
  'Sintesi',
  'Contesto',
  'Lacuna',
];

const PATCH_OPTIONS: PatchDependency[] = ['Non valutato', 'No', 'Parzialmente', 'Sì'];

function statusTextClass(status: NodeStatus): string {
  switch (status) {
    case 'Verificato':
    case 'Redatto':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'In ricerca':
      return 'text-amber-700 dark:text-amber-400';
    case 'Lacuna':
      return 'text-rose-700 dark:text-rose-400';
    default:
      return 'text-slate-500 dark:text-slate-400';
  }
}

export function CurriculumView({
  kit,
  state,
  initialTrack,
  onUpdateNode,
}: CurriculumViewProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackGroup | 'Tutte'>(initialTrack);
  const [selectedModule, setSelectedModule] = useState<string>('Tutti');
  const [selectedStatus, setSelectedStatus] = useState<NodeStatus | 'Tutti'>('Tutti');
  const [query, setQuery] = useState('');
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const allSources: KitSource[] = useMemo(
    () => [...kit.sources, ...state.customSources, ...kit.statSources],
    [kit.sources, kit.statSources, state.customSources]
  );

  const availableModules = useMemo(() => {
    if (selectedTrack === 'Tutte') return kit.modules;
    return kit.modules.filter((m) => m.track === selectedTrack);
  }, [kit.modules, selectedTrack]);

  const filteredNodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return kit.nodes.filter((node) => {
      if (selectedTrack !== 'Tutte' && node.track !== selectedTrack) return false;
      if (selectedModule !== 'Tutti' && node.moduleId !== selectedModule) return false;
      const rec = state.nodeRecords[node.id];
      const st: NodeStatus = rec?.status ?? 'Da verificare';
      if (selectedStatus !== 'Tutti' && st !== selectedStatus) return false;
      if (q) {
        const hay = `${node.id} ${node.title} ${node.moduleId} ${node.moduleTitle} ${rec?.notes ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [kit.nodes, selectedTrack, selectedModule, selectedStatus, query, state.nodeRecords]);

  const activeNode: CurriculumNode | null = useMemo(
    () => kit.nodes.find((n) => n.id === activeNodeId) ?? null,
    [kit.nodes, activeNodeId]
  );

  const activeRecord: NodeUserRecord = activeNode
    ? state.nodeRecords[activeNode.id] ?? createEmptyNodeRecord()
    : createEmptyNodeRecord();

  const handleTrackChange = (track: TrackGroup | 'Tutte') => {
    setSelectedTrack(track);
    setSelectedModule('Tutti');
  };

  const toggleSourceLink = (sourceId: string) => {
    if (!activeNode) return;
    const exists = activeRecord.linkedSourceIds.includes(sourceId);
    const next = exists
      ? activeRecord.linkedSourceIds.filter((id) => id !== sourceId)
      : [...activeRecord.linkedSourceIds, sourceId];
    onUpdateNode(activeNode.id, { linkedSourceIds: next });
  };

  const handleCopySkeleton = async (node: CurriculumNode) => {
    const md = buildLessonSkeletonMarkdown(node, kit, state);
    try {
      await navigator.clipboard.writeText(md);
      setCopiedId(node.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      downloadFile(`${node.id}_BOZZA.md`, md, 'text/markdown;charset=utf-8');
    }
  };

  const handleExportMatrix = () => {
    const csv = buildLessonMatrixCsv(kit, state);
    downloadFile('LESSON_SOURCE_MATRIX.csv', csv, 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Griglia candidata del curriculum
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Nodi estratti dalla Parte II del Kit Master. È una griglia di controllo anti-omissioni:
            conferma ogni voce collegando fonti verificabili prima di redigere la lezione.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportMatrix}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Esporta CSV matrice
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto">
        {TRACKS.map((track) => {
          const active = selectedTrack === track;
          return (
            <button
              key={track}
              type="button"
              onClick={() => handleTrackChange(track)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {track}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca per ID (es. A6.06), titolo o note..."
            aria-label="Cerca nodi del curriculum"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <select
          value={selectedModule}
          onChange={(e) => setSelectedModule(e.target.value)}
          aria-label="Filtra per modulo"
          className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 md:max-w-xs"
        >
          <option value="Tutti">Tutti i moduli ({availableModules.length})</option>
          {availableModules.map((m) => (
            <option key={m.id} value={m.id}>
              {m.id} — {m.title} ({m.nodeCount})
            </option>
          ))}
        </select>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value as NodeStatus | 'Tutti')}
          aria-label="Filtra per stato"
          className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="Tutti">Tutti gli stati</option>
          {NODE_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        {filteredNodes.length} nodi visualizzati su {kit.nodes.length}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div
          className={`${
            activeNode ? 'xl:col-span-7' : 'xl:col-span-12'
          } overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900`}
        >
          {filteredNodes.length === 0 ? (
            <div className="p-8 text-center space-y-3">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Nessun nodo corrisponde ai filtri selezionati
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedTrack('Tutte');
                  setSelectedModule('Tutti');
                  setSelectedStatus('Tutti');
                }}
                className="px-3.5 py-2 text-xs font-medium text-blue-800 dark:text-blue-400 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Reimposta filtri
              </button>
            </div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
                <tr>
                  <th className="py-2.5 px-3.5 font-medium whitespace-nowrap">ID</th>
                  <th className="py-2.5 px-3.5 font-medium">Argomento candidato</th>
                  <th className="py-2.5 px-3.5 font-medium whitespace-nowrap hidden md:table-cell">
                    Percorso
                  </th>
                  <th className="py-2.5 px-3.5 font-medium whitespace-nowrap text-right tabular-nums hidden sm:table-cell">
                    Fonti
                  </th>
                  <th className="py-2.5 px-3.5 font-medium whitespace-nowrap">Stato</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredNodes.map((node) => {
                  const rec = state.nodeRecords[node.id];
                  const st: NodeStatus = rec?.status ?? 'Da verificare';
                  const isSelected = activeNodeId === node.id;
                  return (
                    <tr
                      key={node.id}
                      onClick={() => setActiveNodeId(node.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-blue-50/70 dark:bg-blue-950/40'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <td className="py-2.5 px-3.5 font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap align-top">
                        {node.id}
                      </td>
                      <td className="py-2.5 px-3.5 align-top">
                        <div className="font-medium text-slate-900 dark:text-slate-100 leading-snug">
                          {node.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {node.moduleId} · {node.moduleTitle}
                        </div>
                      </td>
                      <td className="py-2.5 px-3.5 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap hidden md:table-cell align-top">
                        {node.track}
                      </td>
                      <td className="py-2.5 px-3.5 text-xs text-right tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap hidden sm:table-cell align-top">
                        {rec?.linkedSourceIds.length ?? 0}
                      </td>
                      <td className={`py-2.5 px-3.5 text-xs font-medium whitespace-nowrap align-top ${statusTextClass(st)}`}>
                        {st}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {activeNode && (
          <aside className="xl:col-span-5 xl:sticky xl:top-20 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-5 space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono">{activeNode.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeNode.track}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeNode.moduleId}</span>
                </div>
                <h2 className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {activeNode.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveNodeId(null)}
                aria-label="Chiudi pannello dettaglio"
                className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Stato lavorazione
                </span>
                <select
                  value={activeRecord.status}
                  onChange={(e) =>
                    onUpdateNode(activeNode.id, { status: e.target.value as NodeStatus })
                  }
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                >
                  {NODE_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Tipo di contenuto (§2.1)
                </span>
                <select
                  value={activeRecord.evidenceType}
                  onChange={(e) =>
                    onUpdateNode(activeNode.id, {
                      evidenceType: e.target.value as EvidenceType,
                    })
                  }
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                >
                  {EVIDENCE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Dipendenza dalla patch
              </span>
              <select
                value={activeRecord.patchDependent}
                onChange={(e) =>
                  onUpdateNode(activeNode.id, {
                    patchDependent: e.target.value as PatchDependency,
                  })
                }
                className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
              >
                {PATCH_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Fonti collegate ({activeRecord.linkedSourceIds.length})
                </span>
              </div>
              <div className="max-h-44 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-md divide-y divide-slate-200 dark:divide-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
                {allSources.map((src) => {
                  const checked = activeRecord.linkedSourceIds.includes(src.id);
                  return (
                    <label
                      key={src.id}
                      className="flex items-start gap-2.5 px-3 py-2 text-xs cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/60"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSourceLink(src.id)}
                        className="mt-0.5 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                      />
                      <span className="min-w-0">
                        <span className="font-mono text-slate-700 dark:text-slate-300">
                          {src.id}
                        </span>{' '}
                        <span className="text-slate-600 dark:text-slate-400">{src.name}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Posizione dell’evidenza (sezione, pagina, timestamp)
                </span>
                <input
                  type="text"
                  value={activeRecord.evidenceLocation}
                  onChange={(e) =>
                    onUpdateNode(activeNode.id, { evidenceLocation: e.target.value })
                  }
                  placeholder="Es. lezione 4, 12:30–16:10"
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Eccezioni e limiti documentati
                </span>
                <textarea
                  rows={2}
                  value={activeRecord.exceptions}
                  onChange={(e) => onUpdateNode(activeNode.id, { exceptions: e.target.value })}
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Risposte avversarie e contromisure
                </span>
                <textarea
                  rows={2}
                  value={activeRecord.counterplay}
                  onChange={(e) => onUpdateNode(activeNode.id, { counterplay: e.target.value })}
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Gestione delle crisi / note di ricerca
                </span>
                <textarea
                  rows={2}
                  value={activeRecord.notes}
                  onChange={(e) => onUpdateNode(activeNode.id, { notes: e.target.value })}
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => handleCopySkeleton(activeNode)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedId === activeNode.id ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Bozza copiata
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copia schema lezione
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadFile(
                    `${activeNode.id}_BOZZA.md`,
                    buildLessonSkeletonMarkdown(activeNode, kit, state),
                    'text/markdown;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Scarica .md
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
