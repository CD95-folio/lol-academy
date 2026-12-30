import { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download, ExternalLink, Search } from 'lucide-react';
import type { ProjectData } from '../data/projectData';
import { downloadFile } from '../utils/exports';

interface CatalogViewProps {
  project: ProjectData;
}

export function CatalogView({ project }: CatalogViewProps) {
  const [viewMode, setViewMode] = useState<'table' | 'extracts'>('table');
  const [sourceFilter, setSourceFilter] = useState('Tutte');
  const [query, setQuery] = useState('');

  const sourceOptions = useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    for (const r of project.catalog) {
      const existing = map.get(r.Source_ID);
      if (existing) existing.count += 1;
      else map.set(r.Source_ID, { label: `${r.Source_ID} — ${r.Course_Name}`, count: 1 });
    }
    return [...map.entries()];
  }, [project.catalog]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return project.catalog.filter((r) => {
      if (sourceFilter !== 'Tutte' && r.Source_ID !== sourceFilter) return false;
      if (q) {
        const hay = `${r.Catalog_ID} ${r.Source_ID} ${r.Section_Module} ${r.Original_Title} ${r.Description_Verified}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [project.catalog, sourceFilter, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Catalogo singole lezioni e volumi verificati
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
            Tutte le <strong>{project.catalog.length}</strong> voci in{' '}
            <code className="font-mono text-xs">SOURCE_CURRICULUM_CATALOG.csv</code> sono estratte
            verbatim dalle pagine ufficiali HTTP 200 (Coach Kirei: indici pubblici di corsi a
            pagamento; The Disciplined Jungler: 19 PDF, 9 guide web, 12 answers e metodologia).
            Nessuna lezione non verificata è inclusa.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            viewMode === 'table'
              ? downloadFile(
                  'SOURCE_CURRICULUM_CATALOG.csv',
                  project.catalogCsv,
                  'text/csv;charset=utf-8'
                )
              : downloadFile(
                  'VERIFIED_EXTRACTS_TDJ.md',
                  project.verifiedExtractsMd,
                  'text/markdown;charset=utf-8'
                )
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          {viewMode === 'table' ? 'Scarica CSV catalogo' : 'Scarica estratti .md'}
        </button>
      </div>

      <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
        <button
          type="button"
          onClick={() => setViewMode('table')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            viewMode === 'table'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Catalogo ({project.catalog.length})
        </button>
        <button
          type="button"
          onClick={() => setViewMode('extracts')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            viewMode === 'extracts'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Estratti verificati
        </button>
      </div>

      {viewMode === 'extracts' ? (
        <article className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-6 sm:p-8 kit-prose text-sm sm:text-[15px] text-slate-800 dark:text-slate-200">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{project.verifiedExtractsMd}</ReactMarkdown>
        </article>
      ) : (
        <>

      <div className="flex flex-col md:flex-row gap-3">
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          aria-label="Filtra per corso o biblioteca"
          className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 md:max-w-md"
        >
          <option value="Tutte">Tutti i corsi censiti ({project.catalog.length} unità)</option>
          {sourceOptions.map(([id, meta]) => (
            <option key={id} value={id}>
              {meta.label} ({meta.count})
            </option>
          ))}
        </select>

        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca titolo lezione, sezione o modulo..."
            aria-label="Cerca nel catalogo lezioni"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        {filtered.length} voci visualizzate su {project.catalog.length}
      </div>

      <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
            <tr>
              <th className="py-2.5 px-3 font-medium whitespace-nowrap">ID</th>
              <th className="py-2.5 px-3 font-medium whitespace-nowrap hidden md:table-cell">
                Fonte / Sezione
              </th>
              <th className="py-2.5 px-3 font-medium">Titolo originale verificato</th>
              <th className="py-2.5 px-3 font-medium text-right whitespace-nowrap tabular-nums">
                Durata
              </th>
              <th className="py-2.5 px-3 font-medium whitespace-nowrap hidden lg:table-cell">
                Accesso
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.map((row) => (
              <tr
                key={row.Catalog_ID}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="py-2.5 px-3 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap align-top">
                  {row.Catalog_ID}
                </td>
                <td className="py-2.5 px-3 text-xs hidden md:table-cell align-top">
                  <div className="font-mono text-slate-700 dark:text-slate-300">{row.Source_ID}</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5 max-w-[220px]">
                    {row.Section_Module}
                  </div>
                </td>
                <td className="py-2.5 px-3 align-top">
                  <div className="flex items-start gap-2">
                    <span className="font-medium text-slate-900 dark:text-slate-100 leading-snug">
                      {row.Order}. {row.Original_Title}
                    </span>
                    <a
                      href={row.Source_URL}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Apri fonte ${row.Original_Title}`}
                      className="text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 shrink-0 mt-0.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
                    {row.Description_Verified}
                  </div>
                </td>
                <td className="py-2.5 px-3 text-xs font-mono text-right tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap align-top">
                  {row.Duration}
                </td>
                <td className="py-2.5 px-3 text-xs text-slate-600 dark:text-slate-400 hidden lg:table-cell align-top max-w-[210px]">
                  {row.Access_Status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
        </>
      )}
    </div>
  );
}
