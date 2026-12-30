import { useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import type { DeliverableStatus, ParsedKit, WorkspaceState } from '../types/kit';
import { buildProjectStateMarkdown, downloadFile } from '../utils/exports';

interface DeliverablesViewProps {
  kit: ParsedKit;
  state: WorkspaceState;
  onToggleChecklist: (id: string) => void;
  onSetDeliverableStatus: (num: number, status: DeliverableStatus) => void;
  onResetAll: () => void;
}

const DELIVERABLE_STATUSES: DeliverableStatus[] = ['Non iniziato', 'In corso', 'Completato'];

export function DeliverablesView({
  kit,
  state,
  onToggleChecklist,
  onSetDeliverableStatus,
  onResetAll,
}: DeliverablesViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const checklistDoneCount = kit.checklist.filter((c) => state.checklistDone[c.id]).length;
  const deliverablesDoneCount = kit.deliverables.filter(
    (d) => state.deliverableStatuses[d.number] === 'Completato'
  ).length;

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Consegne finali e checklist di completezza
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Monitora i {kit.deliverables.length} file di output previsti dal §17 e le{' '}
            {kit.checklist.length} verifiche finali della Parte VII. Lo stato viene salvato
            localmente nel browser ed è esportabile come <code className="font-mono text-xs">PROJECT_STATE.md</code>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              downloadFile(
                'PROJECT_STATE.md',
                buildProjectStateMarkdown(kit, state),
                'text/markdown;charset=utf-8'
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Esporta PROJECT_STATE.md
          </button>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Azzera progressi
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-3 py-2 text-xs font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-md whitespace-nowrap cursor-pointer"
              >
                Conferma azzeramento
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:underline whitespace-nowrap cursor-pointer"
              >
                Annulla
              </button>
            </div>
          )}
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            01. Output finali richiesti (§17)
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {deliverablesDoneCount} / {kit.deliverables.length} completati
          </span>
        </div>

        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
              <tr>
                <th className="py-2.5 px-3.5 font-medium text-right tabular-nums w-12">#</th>
                <th className="py-2.5 px-3.5 font-medium">File previsto</th>
                <th className="py-2.5 px-3.5 font-medium hidden md:table-cell">Contenuto</th>
                <th className="py-2.5 px-3.5 font-medium text-right">Stato</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {kit.deliverables.map((item) => {
                const status: DeliverableStatus =
                  state.deliverableStatuses[item.number] ?? 'Non iniziato';
                return (
                  <tr
                    key={item.number}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-3.5 text-right tabular-nums font-mono text-xs text-slate-500 dark:text-slate-400 align-top">
                      {String(item.number).padStart(2, '0')}
                    </td>
                    <td className="py-3 px-3.5 align-top">
                      <div className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100 break-all">
                        {item.filename}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 md:hidden">
                        {item.description}
                      </div>
                    </td>
                    <td className="py-3 px-3.5 text-sm text-slate-600 dark:text-slate-300 hidden md:table-cell align-top">
                      {item.description}
                    </td>
                    <td className="py-3 px-3.5 text-right align-top">
                      <div className="inline-flex items-center gap-0.5 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700">
                        {DELIVERABLE_STATUSES.map((st) => {
                          const active = status === st;
                          return (
                            <button
                              key={st}
                              type="button"
                              onClick={() => onSetDeliverableStatus(item.number, st)}
                              className={`px-2 py-1 text-xs font-medium rounded-sm whitespace-nowrap transition-colors cursor-pointer ${
                                active
                                  ? st === 'Completato'
                                    ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                                    : st === 'In corso'
                                      ? 'bg-amber-600 text-white'
                                      : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            02. Checklist finale anti-omissioni (Parte VII)
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {checklistDoneCount} / {kit.checklist.length} spuntate
          </span>
        </div>

        <ul className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
          {kit.checklist.map((item) => {
            const done = Boolean(state.checklistDone[item.id]);
            return (
              <li key={item.id}>
                <label className="flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => onToggleChecklist(item.id)}
                    className="mt-1 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                  />
                  <span
                    className={`text-sm leading-relaxed ${
                      done
                        ? 'text-slate-400 dark:text-slate-500 line-through'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className="font-mono text-xs text-slate-400 mr-2">{item.id}</span>
                    {item.text}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
