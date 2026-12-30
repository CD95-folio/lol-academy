import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import type { ProjectData } from '../data/projectData';
import { downloadFile } from '../utils/exports';

interface OpenQuestionsViewProps {
  project: ProjectData;
}

function isOpenStatus(status: string): boolean {
  return status.toLowerCase().startsWith('aperta');
}

function statusBadgeClass(status: string): string {
  const s = status.toLowerCase();
  if (s.startsWith('aperta')) {
    return 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800';
  }
  if (s.includes('policy')) {
    return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
  }
  return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
}

export function OpenQuestionsView({ project }: OpenQuestionsViewProps) {
  const [filter, setFilter] = useState<'all' | 'open' | 'closed'>('all');

  const counts = useMemo(() => {
    let open = 0;
    let policy = 0;
    let resolved = 0;
    for (const q of project.openQuestions) {
      if (isOpenStatus(q.Resolution_Status)) open += 1;
      else if (q.Resolution_Status.toLowerCase().includes('policy')) policy += 1;
      else resolved += 1;
    }
    return { open, policy, resolved, total: project.openQuestions.length };
  }, [project.openQuestions]);

  const rows = useMemo(() => {
    if (filter === 'open') return project.openQuestions.filter((q) => isOpenStatus(q.Resolution_Status));
    if (filter === 'closed') return project.openQuestions.filter((q) => !isOpenStatus(q.Resolution_Status));
    return project.openQuestions;
  }, [project.openQuestions, filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Divergenze, chiusure e questioni ancora aperte
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Per ogni voce viene indicato chiaramente <strong>se è risolta o chiusa per policy</strong>{' '}
            (es. esclusione di corsi esterni a pagamento o con login), <strong>quando</strong> è stata
            chiusa e <strong>come</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            downloadFile(
              'CONFLICTS_AND_OPEN_QUESTIONS.csv',
              project.conflictsCsv,
              'text/csv;charset=utf-8'
            )
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Scarica CSV
        </button>
      </div>

      {/* Honest resolution counters */}
      <section className="grid grid-cols-3 border-y border-slate-200 dark:border-slate-800 divide-x divide-slate-200 dark:divide-slate-800">
        <div className="py-4 pr-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Risolte / documentate</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
            {counts.resolved}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Corrette o isolate
          </div>
        </div>
        <div className="py-4 px-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Chiuse per policy</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-800 dark:text-slate-200">
            {counts.policy}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            No paywall / no login
          </div>
        </div>
        <div className="py-4 pl-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Ancora da completare</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-amber-700 dark:text-amber-400">
            {counts.open}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Su {counts.total} voci totali
          </div>
        </div>
      </section>

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
            filter === 'all'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Tutte ({counts.total})
        </button>
        <button
          type="button"
          onClick={() => setFilter('open')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
            filter === 'open'
              ? 'bg-white dark:bg-slate-800 text-amber-800 dark:text-amber-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Ancora aperte ({counts.open})
        </button>
        <button
          type="button"
          onClick={() => setFilter('closed')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
            filter === 'closed'
              ? 'bg-white dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Risolte / Chiuse ({counts.resolved + counts.policy})
        </button>
      </div>

      <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
            <tr>
              <th className="py-2.5 px-3.5 font-medium whitespace-nowrap">ID & Stato</th>
              <th className="py-2.5 px-3.5 font-medium">Questione e riscontro verificato</th>
              <th className="py-2.5 px-3.5 font-medium hidden lg:table-cell whitespace-nowrap">Data</th>
              <th className="py-2.5 px-3.5 font-medium hidden lg:table-cell">Come è stata chiusa / Prossimo passo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {rows.map((q) => (
              <tr
                key={q.Issue_ID}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="py-3 px-3.5 align-top whitespace-nowrap space-y-1.5">
                  <div className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {q.Issue_ID}
                  </div>
                  <div
                    className={`inline-block px-2 py-0.5 text-[11px] font-medium border rounded-sm ${statusBadgeClass(
                      q.Resolution_Status
                    )}`}
                  >
                    {q.Resolution_Status}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Priorità: {q.Severity}
                  </div>
                </td>
                <td className="py-3 px-3.5 align-top space-y-1">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    {q.Category}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="font-medium">Tema:</span> {q.Statement_A}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="font-medium">Riscontro:</span> {q.Statement_B_Or_Finding}
                  </div>
                  <div className="lg:hidden pt-1.5 mt-1.5 border-t border-slate-200 dark:border-slate-800 text-xs space-y-1">
                    {q.Resolved_Date && q.Resolved_Date !== '—' && (
                      <div className="text-slate-500 dark:text-slate-400">
                        <span className="font-medium">Data chiusura:</span> {q.Resolved_Date}
                      </div>
                    )}
                    <div className="text-slate-700 dark:text-slate-200">
                      <span className="font-medium">Esito:</span> {q.Resolution_How}
                    </div>
                    {isOpenStatus(q.Resolution_Status) && (
                      <div className="text-amber-800 dark:text-amber-300">
                        <span className="font-medium">Prossimo passo:</span> {q.Next_Action}
                      </div>
                    )}
                  </div>
                </td>
                <td className="py-3 px-3.5 font-mono text-xs text-slate-600 dark:text-slate-400 hidden lg:table-cell align-top whitespace-nowrap">
                  {q.Resolved_Date || '—'}
                </td>
                <td className="py-3 px-3.5 text-xs text-slate-600 dark:text-slate-300 hidden lg:table-cell align-top max-w-sm leading-relaxed space-y-1.5">
                  <div>{q.Resolution_How}</div>
                  {isOpenStatus(q.Resolution_Status) && (
                    <div className="text-amber-800 dark:text-amber-300 font-medium">
                      Prossimo passo: {q.Next_Action}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
