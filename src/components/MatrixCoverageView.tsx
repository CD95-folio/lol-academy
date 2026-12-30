import { useMemo, useState } from 'react';
import { Download, Search, X } from 'lucide-react';
import type { LessonMatrixRow, ProjectData } from '../data/projectData';
import { downloadFile } from '../utils/exports';

interface MatrixCoverageViewProps {
  project: ProjectData;
}

const COVERAGE_OPTIONS = [
  'Tutte',
  'Sintesi multi-fonte (Dossier)',
  'Fuori perimetro (solo metodo live)',
  'Solo fonte secondaria (TDJ)',
  'Solo indice pubblico',
  'Lacuna aperta',
] as const;

const TRACK_ORDER = [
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

function coverageTextClass(status: string): string {
  if (status === 'Sintesi multi-fonte (Dossier)') return 'text-emerald-700 dark:text-emerald-400';
  if (status === 'Fuori perimetro (solo metodo live)') return 'text-slate-600 dark:text-slate-400';
  if (status === 'Solo fonte secondaria (TDJ)') return 'text-sky-700 dark:text-sky-400';
  if (status === 'Solo indice pubblico') return 'text-amber-700 dark:text-amber-400';
  return 'text-rose-700 dark:text-rose-400';
}

export function MatrixCoverageView({ project }: MatrixCoverageViewProps) {
  const [query, setQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<string>('Tutti');
  const [coverageFilter, setCoverageFilter] = useState<string>('Tutte');
  const [originFilter, setOriginFilter] = useState<'Tutte' | 'Kit' | 'Estensione'>('Tutte');
  const [selected, setSelected] = useState<LessonMatrixRow | null>(null);

  const curriculumById = useMemo(() => {
    const map = new Map<string, (typeof project.masterCurriculum)[number]>();
    for (const row of project.masterCurriculum) {
      map.set(row.Lesson_ID, row);
    }
    return map;
  }, [project.masterCurriculum]);

  const canonicalRows = useMemo(
    () => project.masterCurriculum.filter((r) => !r.Lesson_ID.startsWith('EXT-')),
    [project.masterCurriculum]
  );

  const extensionRows = useMemo(
    () => project.masterCurriculum.filter((r) => r.Lesson_ID.startsWith('EXT-')),
    [project.masterCurriculum]
  );

  const totals = useMemo(() => {
    let primaria = 0;
    let fuoriPerimetro = 0;
    let tdj = 0;
    let indice = 0;
    let lacuna = 0;
    for (const r of canonicalRows) {
      if (r.Coverage_Status === 'Sintesi multi-fonte (Dossier)') primaria += 1;
      else if (r.Coverage_Status === 'Fuori perimetro (solo metodo live)') fuoriPerimetro += 1;
      else if (r.Coverage_Status === 'Solo fonte secondaria (TDJ)') tdj += 1;
      else if (r.Coverage_Status === 'Solo indice pubblico') indice += 1;
      else lacuna += 1;
    }
    return {
      primaria,
      fuoriPerimetro,
      tdj,
      indice,
      lacuna,
      extTotal: extensionRows.length,
    };
  }, [canonicalRows, extensionRows]);

  const trackBreakdown = useMemo(() => {
    const map = new Map<
      string,
      {
        track: string;
        total: number;
        primaria: number;
        fuoriPerimetro: number;
        tdj: number;
        indice: number;
        lacuna: number;
      }
    >();
    for (const t of TRACK_ORDER) {
      map.set(t, { track: t, total: 0, primaria: 0, fuoriPerimetro: 0, tdj: 0, indice: 0, lacuna: 0 });
    }
    for (const r of canonicalRows) {
      const entry = map.get(r.Track) ?? {
        track: r.Track,
        total: 0,
        primaria: 0,
        fuoriPerimetro: 0,
        tdj: 0,
        indice: 0,
        lacuna: 0,
      };
      entry.total += 1;
      if (r.Coverage_Status === 'Sintesi multi-fonte (Dossier)') entry.primaria += 1;
      else if (r.Coverage_Status === 'Fuori perimetro (solo metodo live)') entry.fuoriPerimetro += 1;
      else if (r.Coverage_Status === 'Solo fonte secondaria (TDJ)') entry.tdj += 1;
      else if (r.Coverage_Status === 'Solo indice pubblico') entry.indice += 1;
      else entry.lacuna += 1;
      map.set(r.Track, entry);
    }
    return Array.from(map.values()).filter((e) => e.total > 0);
  }, [canonicalRows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return project.lessonMatrix.filter((row) => {
      if (trackFilter !== 'Tutti' && row.Role !== trackFilter) return false;
      if (coverageFilter !== 'Tutte' && row.Coverage_Status !== coverageFilter) return false;
      const isExt = row.Lesson_ID.startsWith('EXT-');
      if (originFilter === 'Kit' && isExt) return false;
      if (originFilter === 'Estensione' && !isExt) return false;
      if (!q) return true;
      return (
        row.Lesson_ID.toLowerCase().includes(q) ||
        row.Lesson_Title.toLowerCase().includes(q) ||
        row.Module.toLowerCase().includes(q) ||
        row.Primary_Source_ID.toLowerCase().includes(q) ||
        row.Supporting_Source_IDs.toLowerCase().includes(q) ||
        row.Verified_Claims.toLowerCase().includes(q)
      );
    });
  }, [project.lessonMatrix, query, trackFilter, coverageFilter, originFilter]);

  const selectedCurr = selected ? curriculumById.get(selected.Lesson_ID) : undefined;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Matrice e copertura contenuti
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Gerarchia riallineata alle{' '}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              fonti primarie
            </span>{' '}
            (We Teach League, BBC, AloisNL, Chippys, Curtis, Nathan Mott, Cupcake, Saber, Shok,
            Sinerias, Veigarv2/LS, Riot Patch 26.1, LoL Wiki). <em>The Disciplined Jungler</em> è
            isolata come{' '}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              Solo fonte secondaria (TDJ)
            </span>{' '}
            e non sorregge da sola alcun modulo primario.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              downloadFile('MASTER_CURRICULUM.csv', project.masterCurriculumCsv, 'text/csv;charset=utf-8')
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            MASTER_CURRICULUM.csv
          </button>
          <button
            type="button"
            onClick={() =>
              downloadFile('LESSON_SOURCE_MATRIX.csv', project.lessonMatrixCsv, 'text/csv;charset=utf-8')
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            LESSON_SOURCE_MATRIX.csv
          </button>
        </div>
      </div>

      {/* Honest 5-tier summary strip */}
      <section className="grid grid-cols-2 lg:grid-cols-5 border-y border-slate-200 dark:border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        <div className="py-4 pr-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Fonti primarie (Dossier)
          </div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
            {totals.primaria}{' '}
            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
              / {canonicalRows.length - totals.fuoriPerimetro}
            </span>
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {((totals.primaria / Math.max(canonicalRows.length - totals.fuoriPerimetro, 1)) * 100).toFixed(1)}% in perimetro ({canonicalRows.length} totali − {totals.fuoriPerimetro} metodo live)
          </div>
        </div>
        <div className="py-4 pl-4 lg:px-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Metodo live (§8)
          </div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {totals.fuoriPerimetro}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Non è una lacuna
          </div>
        </div>
        <div className="py-4 pr-4 lg:px-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Solo secondaria (TDJ)
          </div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-sky-700 dark:text-sky-400">
            {totals.tdj}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            In attesa conferma primaria
          </div>
        </div>
        <div className="py-4 pl-4 lg:px-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Solo indice pubblico</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-amber-700 dark:text-amber-400">
            {totals.indice}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Titoli Kirei non letti
          </div>
        </div>
        <div className="py-4 pr-4 lg:pl-4 col-span-2 lg:col-span-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Lacune vere</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-rose-700 dark:text-rose-400">
            {totals.lacuna}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {((totals.lacuna / Math.max(canonicalRows.length, 1)) * 100).toFixed(1)}% da coprire
          </div>
        </div>
      </section>

      {/* Track breakdown */}
      <section className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900">
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Copertura per percorso (405 nodi del Kit Master + {totals.extTotal} estensioni in tabella)
          </h2>
          {trackFilter !== 'Tutti' && (
            <button
              type="button"
              onClick={() => setTrackFilter('Tutti')}
              className="text-xs font-medium text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Mostra tutti i percorsi
            </button>
          )}
        </div>
        <table className="w-full text-sm text-left">
          <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
            <tr>
              <th className="py-2.5 px-4 font-medium">Percorso</th>
              <th className="py-2.5 px-4 font-medium text-right">Totale</th>
              <th className="py-2.5 px-4 font-medium text-right">Primaria</th>
              <th className="py-2.5 px-4 font-medium text-right">Metodo live</th>
              <th className="py-2.5 px-4 font-medium text-right">Sec. TDJ</th>
              <th className="py-2.5 px-4 font-medium text-right">Indice</th>
              <th className="py-2.5 px-4 font-medium text-right">Lacune</th>
              <th className="py-2.5 px-4 font-medium w-44 hidden sm:table-cell">Distribuzione</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {trackBreakdown.map((t) => {
              const pPct = (t.primaria / Math.max(t.total, 1)) * 100;
              const oPct = (t.fuoriPerimetro / Math.max(t.total, 1)) * 100;
              const sPct = (t.tdj / Math.max(t.total, 1)) * 100;
              const iPct = (t.indice / Math.max(t.total, 1)) * 100;
              const active = trackFilter === t.track;
              return (
                <tr
                  key={t.track}
                  onClick={() => setTrackFilter(active ? 'Tutti' : t.track)}
                  className={`cursor-pointer transition-colors ${
                    active
                      ? 'bg-blue-50/70 dark:bg-blue-950/30'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-slate-100">
                    {t.track}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-slate-600 dark:text-slate-300">
                    {t.total}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums font-medium text-emerald-700 dark:text-emerald-400">
                    {t.primaria}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-slate-600 dark:text-slate-400">
                    {t.fuoriPerimetro}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-sky-700 dark:text-sky-400">
                    {t.tdj}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-amber-700 dark:text-amber-400">
                    {t.indice}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-rose-700 dark:text-rose-400">
                    {t.lacuna}
                  </td>
                  <td className="py-2.5 px-4 hidden sm:table-cell">
                    <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
                      {pPct > 0 && (
                        <div className="h-full bg-emerald-600 dark:bg-emerald-500" style={{ width: `${pPct}%` }} />
                      )}
                      {oPct > 0 && (
                        <div className="h-full bg-slate-400 dark:bg-slate-500" style={{ width: `${oPct}%` }} />
                      )}
                      {sPct > 0 && (
                        <div className="h-full bg-sky-500 dark:bg-sky-400" style={{ width: `${sPct}%` }} />
                      )}
                      {iPct > 0 && (
                        <div className="h-full bg-amber-500 dark:bg-amber-400" style={{ width: `${iPct}%` }} />
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* Filters */}
      <section className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca ID, titolo, modulo, fonte o concetto..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <select
            value={trackFilter}
            onChange={(e) => setTrackFilter(e.target.value)}
            aria-label="Filtra per percorso"
            className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200"
          >
            <option value="Tutti">Tutti i percorsi</option>
            {TRACK_ORDER.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select
            value={coverageFilter}
            onChange={(e) => setCoverageFilter(e.target.value)}
            aria-label="Filtra per stato copertura"
            className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200"
          >
            {COVERAGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <select
            value={originFilter}
            onChange={(e) => setOriginFilter(e.target.value as 'Tutte' | 'Kit' | 'Estensione')}
            aria-label="Filtra per origine"
            className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200"
          >
            <option value="Tutte">Kit + Estensioni</option>
            <option value="Kit">Solo griglia Kit (405)</option>
            <option value="Estensione">Solo estensioni ({totals.extTotal})</option>
          </select>
        </div>
      </section>

      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        {filtered.length} righe mostrate su {project.lessonMatrix.length} totali · Clicca una riga per vedere fonti, eccezioni, counterplay e crisi.
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div
          className={`${
            selected ? 'xl:col-span-7' : 'xl:col-span-12'
          } overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900`}
        >
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
              <tr>
                <th className="py-2.5 px-3 font-medium whitespace-nowrap">ID</th>
                <th className="py-2.5 px-3 font-medium">Titolo lezione</th>
                <th className="py-2.5 px-3 font-medium whitespace-nowrap hidden md:table-cell">
                  Percorso
                </th>
                <th className="py-2.5 px-3 font-medium whitespace-nowrap hidden sm:table-cell">
                  Fonte primaria
                </th>
                <th className="py-2.5 px-3 font-medium text-right whitespace-nowrap">Stato</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filtered.map((row) => {
                const isSelected = selected?.Lesson_ID === row.Lesson_ID;
                return (
                  <tr
                    key={row.Lesson_ID}
                    onClick={() => setSelected(row)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-blue-50/70 dark:bg-blue-950/30'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <td className="py-2.5 px-3 font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap tabular-nums">
                      {row.Lesson_ID}
                    </td>
                    <td className="py-2.5 px-3 text-slate-900 dark:text-slate-100">
                      <div className="font-medium leading-snug">{row.Lesson_Title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-md">
                        {row.Module}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap hidden md:table-cell">
                      {row.Role}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap hidden sm:table-cell">
                      {row.Primary_Source_ID}
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right text-xs font-medium whitespace-nowrap ${coverageTextClass(
                        row.Coverage_Status
                      )}`}
                    >
                      {row.Coverage_Status}
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 px-4 text-center text-sm text-slate-500 dark:text-slate-400">
                    Nessuna lezione corrisponde ai filtri selezionati.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {selected && (
          <aside className="xl:col-span-5 xl:sticky xl:top-20 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="min-w-0">
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {selected.Lesson_ID} · {selected.Role} · {selected.Level}
                </div>
                <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {selected.Lesson_Title}
                </h3>
                <div className={`mt-1 text-xs font-medium ${coverageTextClass(selected.Coverage_Status)}`}>
                  {selected.Coverage_Status}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Chiudi dettaglio"
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="space-y-3 text-xs leading-relaxed">
              <div>
                <dt className="font-medium text-slate-500 dark:text-slate-400">Fonti e posizione prova</dt>
                <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                  <span className="font-mono">{selected.Primary_Source_ID}</span>
                  {selected.Supporting_Source_IDs && selected.Supporting_Source_IDs !== '—' && (
                    <span className="text-slate-500 dark:text-slate-400">
                      {' '}· Supporto: <span className="font-mono">{selected.Supporting_Source_IDs}</span>
                    </span>
                  )}
                  <div className="mt-0.5 text-slate-600 dark:text-slate-300">{selected.Evidence_Location}</div>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500 dark:text-slate-400">Affermazioni sostenute</dt>
                <dd className="mt-0.5 text-slate-800 dark:text-slate-200">{selected.Verified_Claims}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500 dark:text-slate-400">Eccezioni e limiti</dt>
                <dd className="mt-0.5 text-slate-800 dark:text-slate-200">{selected.Exceptions}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500 dark:text-slate-400">Counterplay</dt>
                <dd className="mt-0.5 text-slate-800 dark:text-slate-200">{selected.Counterplay}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500 dark:text-slate-400">Gestione crisi (&laquo;se va male&raquo;)</dt>
                <dd className="mt-0.5 text-slate-800 dark:text-slate-200">{selected.Crisis_Handling}</dd>
              </div>
              {selected.Cross_Links && (
                <div>
                  <dt className="font-medium text-slate-500 dark:text-slate-400">Collegamenti lezioni (Cross_Links)</dt>
                  <dd className="mt-0.5 font-mono text-slate-800 dark:text-slate-200">{selected.Cross_Links}</dd>
                </div>
              )}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <dt className="font-medium text-slate-500 dark:text-slate-400">Dipendenza patch</dt>
                  <dd className="mt-0.5 text-slate-800 dark:text-slate-200">{selected.Patch_Dependent}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500 dark:text-slate-400">Asset visivo</dt>
                  <dd className="mt-0.5 font-mono text-slate-700 dark:text-slate-300">{selected.Visual_Assets}</dd>
                </div>
              </div>
              {selectedCurr && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                  <dt className="font-medium text-slate-500 dark:text-slate-400">Prossima fonte consigliata</dt>
                  <dd className="mt-0.5 text-slate-800 dark:text-slate-200">{selectedCurr.Recommended_Next_Source}</dd>
                </div>
              )}
            </dl>
          </aside>
        )}
      </div>
    </div>
  );
}
