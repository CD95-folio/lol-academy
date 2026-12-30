import { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import type { ParsedKit, WorkspaceState } from '../types/kit';
import { buildLessonSkeletonMarkdown, downloadFile } from '../utils/exports';

interface TemplatesViewProps {
  kit: ParsedKit;
  state: WorkspaceState;
}

export function TemplatesView({ kit, state }: TemplatesViewProps) {
  const [selectedNodeId, setSelectedNodeId] = useState(kit.nodes[0]?.id ?? '');
  const [copied, setCopied] = useState(false);

  const selectedNode = useMemo(
    () => kit.nodes.find((n) => n.id === selectedNodeId) ?? kit.nodes[0],
    [kit.nodes, selectedNodeId]
  );

  const skeleton = useMemo(
    () => (selectedNode ? buildLessonSkeletonMarkdown(selectedNode, kit, state) : ''),
    [selectedNode, kit, state]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(skeleton);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      if (selectedNode) {
        downloadFile(`${selectedNode.id}_BOZZA.md`, skeleton, 'text/markdown;charset=utf-8');
      }
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Modelli ufficiali e generatore schema lezione
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Strutture estratte direttamente dalle Parti III, IV e V del Kit Master. Usa il generatore
          per ottenere una bozza vuota conforme alle 22 sezioni obbligatorie, senza contenuti
          inventati.
        </p>
      </div>

      <section className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="space-y-1 flex-1 max-w-xl">
            <label
              htmlFor="lesson-skeleton-select"
              className="block text-sm font-semibold text-slate-900 dark:text-slate-100"
            >
              Generatore schema singola lezione (Parte V)
            </label>
            <select
              id="lesson-skeleton-select"
              value={selectedNode?.id ?? ''}
              onChange={(e) => setSelectedNodeId(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
            >
              {kit.nodes.map((node) => (
                <option key={node.id} value={node.id}>
                  {node.id} — {node.title} ({node.track})
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md whitespace-nowrap cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copiato' : 'Copia Markdown'}
            </button>
            <button
              type="button"
              onClick={() =>
                selectedNode &&
                downloadFile(`${selectedNode.id}_BOZZA.md`, skeleton, 'text/markdown;charset=utf-8')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Scarica .md
            </button>
          </div>
        </div>
        <pre className="text-xs font-mono leading-relaxed p-4 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 overflow-x-auto max-h-96 whitespace-pre-wrap">
          {skeleton}
        </pre>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Parte III · Registro delle fonti ({kit.sourceRegisterFields.length} campi)
          </h2>
          <div className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
                <tr>
                  <th className="py-2 px-3.5 font-medium">Campo</th>
                  <th className="py-2 px-3.5 font-medium">Descrizione</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {kit.sourceRegisterFields.map((field) => (
                  <tr key={field.name}>
                    <td className="py-2 px-3.5 font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-nowrap align-top">
                      {field.name}
                    </td>
                    <td className="py-2 px-3.5 text-xs text-slate-600 dark:text-slate-400 align-top">
                      {field.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Parte IV · Matrice lezione-fonte ({kit.lessonMatrixFields.length} campi)
          </h2>
          <div className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
                <tr>
                  <th className="py-2 px-3.5 font-medium">Campo</th>
                  <th className="py-2 px-3.5 font-medium">Descrizione</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {kit.lessonMatrixFields.map((field) => (
                  <tr key={field.name}>
                    <td className="py-2 px-3.5 font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-nowrap align-top">
                      {field.name}
                    </td>
                    <td className="py-2 px-3.5 text-xs text-slate-600 dark:text-slate-400 align-top">
                      {field.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Parte V · Struttura della singola lezione ({kit.singleLessonSections.length} sezioni)
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-5 text-sm">
          {kit.singleLessonSections.map((sec, idx) => (
            <li key={sec} className="flex items-baseline gap-2.5 text-slate-800 dark:text-slate-200">
              <span className="font-mono text-xs tabular-nums text-slate-400 shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{sec}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
