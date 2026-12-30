import { useMemo, useState } from 'react';
import { Download, ExternalLink, Search } from 'lucide-react';
import {
  classifySourceBucket,
  type LiveSourceRow,
  type ProjectData,
} from '../data/projectData';
import { downloadFile } from '../utils/exports';

interface LiveSourceRegisterViewProps {
  project: ProjectData;
}

const BUCKETS = [
  'Tutte',
  'Verificata',
  'Indice verificato',
  'Parziale',
  'Login / Paywall',
  'Inaccessibile',
] as const;

type BucketFilter = (typeof BUCKETS)[number];

function bucketColor(bucket: ReturnType<typeof classifySourceBucket>): string {
  switch (bucket) {
    case 'Verificata':
    case 'Indice verificato':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'Parziale':
    case 'Login / Paywall':
      return 'text-amber-700 dark:text-amber-400';
    case 'Inaccessibile':
      return 'text-rose-700 dark:text-rose-400';
  }
}

export function LiveSourceRegisterView({ project }: LiveSourceRegisterViewProps) {
  const [bucket, setBucket] = useState<BucketFilter>('Tutte');
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<LiveSourceRow | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return project.sources.filter((s) => {
      const b = classifySourceBucket(s.Verification_Status);
      if (bucket !== 'Tutte' && b !== bucket) return false;
      if (q) {
        const hay = `${s.Source_ID} ${s.Author} ${s.Source_Title} ${s.URL} ${s.Content_Notes} ${s.Limitations}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [project.sources, bucket, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Registro fonti verificato (live)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Dati reali estratti da <code className="font-mono text-xs">SOURCE_REGISTER.csv</code>{' '}
            con distinzione trasparente tra fonti verificate, indici pubblici di corsi a pagamento,
            shell SPA parziali, login gate e blocchi HTTP 403.
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadFile('SOURCE_REGISTER.csv', project.sourceRegisterCsv, 'text/csv;charset=utf-8')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Scarica SOURCE_REGISTER.csv
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
          {BUCKETS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBucket(b)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                bucket === b
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca ID, autore, titolo, note o limiti..."
            aria-label="Cerca nel registro fonti verificato"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        {filtered.length} fonti visualizzate su {project.sources.length}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div
          className={`${
            active ? 'xl:col-span-7' : 'xl:col-span-12'
          } overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900`}
        >
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
              <tr>
                <th className="py-2.5 px-3.5 font-medium whitespace-nowrap">ID</th>
                <th className="py-2.5 px-3.5 font-medium">Fonte e stato reale</th>
                <th className="py-2.5 px-3.5 font-medium whitespace-nowrap text-right tabular-nums hidden sm:table-cell">
                  HTTP
                </th>
                <th className="py-2.5 px-3.5 font-medium whitespace-nowrap">Esito verifica</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filtered.map((s) => {
                const b = classifySourceBucket(s.Verification_Status);
                const selected = active?.Source_ID === s.Source_ID;
                return (
                  <tr
                    key={s.Source_ID}
                    onClick={() => setActive(s)}
                    className={`cursor-pointer transition-colors ${
                      selected
                        ? 'bg-blue-50/70 dark:bg-blue-950/40'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <td className="py-2.5 px-3.5 font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap align-top">
                      {s.Source_ID}
                    </td>
                    <td className="py-2.5 px-3.5 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-medium text-slate-900 dark:text-slate-100 leading-snug">
                          {s.Source_Title}
                        </span>
                        <a
                          href={s.URL}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Apri ${s.Source_Title}`}
                          className="text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 shrink-0 mt-0.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {s.Author} · {s.Access_Status}
                      </div>
                    </td>
                    <td className="py-2.5 px-3.5 font-mono text-xs text-right tabular-nums text-slate-600 dark:text-slate-400 hidden sm:table-cell align-top">
                      {s.HTTP_Status}
                    </td>
                    <td className={`py-2.5 px-3.5 text-xs font-medium whitespace-nowrap align-top ${bucketColor(b)}`}>
                      {b}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {active && (
          <aside className="xl:col-span-5 xl:sticky xl:top-20 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-5 space-y-4 text-sm">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {active.Source_ID} · HTTP {active.HTTP_Status}
                </span>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Chiudi
                </button>
              </div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                {active.Source_Title}
              </h2>
              <a
                href={active.URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-800 dark:text-blue-400 hover:underline break-all"
              >
                {active.URL}
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
            <dl className="space-y-2.5 text-xs">
              <div>
                <dt className="font-medium text-slate-500 dark:text-slate-400">Autore / Tipo / Ruolo</dt>
                <dd className="text-slate-900 dark:text-slate-100 mt-0.5">
                  {active.Author} · {active.Source_Type} · {active.Role}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500 dark:text-slate-400">Autorità e affidabilità</dt>
                <dd className="text-slate-900 dark:text-slate-100 mt-0.5">
                  {active.Authority} · {active.Reliability}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500 dark:text-slate-400">Accessibilità e data verifica</dt>
                <dd className="text-slate-900 dark:text-slate-100 mt-0.5">
                  {active.Access_Status} · {active.Access_Date} · Patch: {active.Patch_Context}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500 dark:text-slate-400">Note verificate</dt>
                <dd className="text-slate-800 dark:text-slate-200 mt-0.5 leading-relaxed">
                  {active.Content_Notes}
                </dd>
              </div>
              {active.Limitations && (
                <div>
                  <dt className="font-medium text-slate-500 dark:text-slate-400">Limiti / parti non accessibili</dt>
                  <dd className="text-rose-700 dark:text-rose-400 mt-0.5 leading-relaxed">
                    {active.Limitations}
                  </dd>
                </div>
              )}
              {active.Conflicts && (
                <div>
                  <dt className="font-medium text-slate-500 dark:text-slate-400">Questioni collegate</dt>
                  <dd className="font-mono text-slate-800 dark:text-slate-200 mt-0.5">
                    {active.Conflicts}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        )}
      </div>
    </div>
  );
}
