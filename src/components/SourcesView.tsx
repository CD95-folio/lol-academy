import { useMemo, useState } from 'react';
import { Download, ExternalLink, Plus, Search, Trash2, X } from 'lucide-react';
import { inferDefaultSourceMeta } from '../data/kitParser';
import type {
  KitSource,
  ParsedKit,
  SourceAuthority,
  SourceReliability,
  SourceUserRecord,
  SourceVerificationStatus,
  WorkspaceState,
} from '../types/kit';
import { createEmptySourceRecord } from '../hooks/useWorkspaceState';
import { buildSourceRegisterCsv, downloadFile } from '../utils/exports';

interface SourcesViewProps {
  kit: ParsedKit;
  state: WorkspaceState;
  onUpdateSource: (
    sourceId: string,
    patch: Partial<SourceUserRecord>,
    defaults?: Partial<SourceUserRecord>
  ) => void;
  onAddCustomSource: (source: KitSource, record: SourceUserRecord) => void;
  onDeleteCustomSource: (sourceId: string) => void;
}

const VERIFICATION_OPTIONS: SourceVerificationStatus[] = [
  'Da riverificare',
  'Aperta',
  'Indice verificato',
  'Parziale',
  'Inaccessibile',
];

const AUTHORITY_OPTIONS: SourceAuthority[] = ['A', 'B', 'C', 'D', 'E', 'Da valutare'];

const RELIABILITY_OPTIONS: SourceReliability[] = [
  'Da valutare',
  'Alta',
  'Buona',
  'Limitata',
  'Solo esplorativa',
];

function verificationClass(status: SourceVerificationStatus): string {
  switch (status) {
    case 'Aperta':
    case 'Indice verificato':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'Parziale':
      return 'text-amber-700 dark:text-amber-400';
    case 'Inaccessibile':
      return 'text-rose-700 dark:text-rose-400';
    default:
      return 'text-slate-500 dark:text-slate-400';
  }
}

export function SourcesView({
  kit,
  state,
  onUpdateSource,
  onAddCustomSource,
  onDeleteCustomSource,
}: SourcesViewProps) {
  const [groupFilter, setGroupFilter] = useState<'Tutte' | 'Principali' | 'Statistiche' | 'Aggiunte'>('Tutte');
  const [authorityFilter, setAuthorityFilter] = useState<SourceAuthority | 'Tutte'>('Tutte');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newId, setNewId] = useState('');
  const [newName, setNewName] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newAuthority, setNewAuthority] = useState<SourceAuthority>('B');
  const [formError, setFormError] = useState('');

  const allSources: KitSource[] = useMemo(
    () => [...kit.sources, ...state.customSources, ...kit.statSources],
    [kit.sources, kit.statSources, state.customSources]
  );

  const lessonCountBySource = useMemo(() => {
    const counts = new Map<string, number>();
    for (const rec of Object.values(state.nodeRecords)) {
      for (const srcId of rec.linkedSourceIds) {
        counts.set(srcId, (counts.get(srcId) ?? 0) + 1);
      }
    }
    return counts;
  }, [state.nodeRecords]);

  const filteredSources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allSources.filter((src) => {
      if (groupFilter === 'Principali' && (src.isStatistical || src.isCustom)) return false;
      if (groupFilter === 'Statistiche' && !src.isStatistical) return false;
      if (groupFilter === 'Aggiunte' && !src.isCustom) return false;
      const inferred = inferDefaultSourceMeta(src);
      const rec = state.sourceRecords[src.id];
      const authority = rec?.authority ?? inferred.authority;
      if (authorityFilter !== 'Tutte' && authority !== authorityFilter) return false;
      if (q) {
        const hay = `${src.id} ${src.name} ${src.summary} ${src.url} ${rec?.author ?? inferred.author}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allSources, groupFilter, authorityFilter, query, state.sourceRecords]);

  const activeSource = useMemo(
    () => allSources.find((s) => s.id === selectedId) ?? null,
    [allSources, selectedId]
  );

  const activeDefaults = activeSource ? inferDefaultSourceMeta(activeSource) : undefined;
  const activeRecord: SourceUserRecord = activeSource
    ? state.sourceRecords[activeSource.id] ?? createEmptySourceRecord(activeDefaults)
    : createEmptySourceRecord();

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = (newId.trim() || `SRC-NEW-${String(state.customSources.length + 1).padStart(3, '0')}`).toUpperCase();
    if (!newName.trim() || !newUrl.trim()) {
      setFormError('Inserisci almeno titolo e URL della fonte.');
      return;
    }
    if (allSources.some((s) => s.id === id)) {
      setFormError(`L'ID ${id} è già presente nel registro.`);
      return;
    }
    if (!/^https?:\/\//i.test(newUrl.trim())) {
      setFormError('L’URL deve iniziare con http:// o https://');
      return;
    }

    const source: KitSource = {
      id,
      name: newName.trim(),
      url: newUrl.trim(),
      summary: newSummary.trim() || 'Nuova fonte aggiunta nel workspace.',
      isCustom: true,
    };
    const record = createEmptySourceRecord({
      author: newAuthor.trim() || newName.trim(),
      authority: newAuthority,
      accessDate: new Date().toISOString().slice(0, 10),
    });

    onAddCustomSource(source, record);
    setNewId('');
    setNewName('');
    setNewAuthor('');
    setNewUrl('');
    setNewSummary('');
    setFormError('');
    setShowAddForm(false);
    setSelectedId(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Registro delle fonti
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Fonti iniziali verificate nella Parte VI del Kit Master e piattaforme statistiche
            candidate. Ogni URL va riaperto e controllato nella sessione corrente.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Aggiungi fonte
          </button>
          <button
            type="button"
            onClick={() =>
              downloadFile(
                'SOURCE_REGISTER.csv',
                buildSourceRegisterCsv(kit, state),
                'text/csv;charset=utf-8'
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Esporta CSV
          </button>
        </div>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Nuova fonte individuata
            </h2>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              aria-label="Chiudi modulo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {formError && (
            <p className="text-xs font-medium text-rose-700 dark:text-rose-400">{formError}</p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                ID fonte (opzionale)
              </span>
              <input
                type="text"
                value={newId}
                onChange={(e) => setNewId(e.target.value)}
                placeholder="SRC-NEW-001"
                className="w-full px-3 py-2 text-sm font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Autore / coach
              </span>
              <input
                type="text"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                placeholder="Nome autore o organizzazione"
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Livello autorità (§3.1)
              </span>
              <select
                value={newAuthority}
                onChange={(e) => setNewAuthority(e.target.value as SourceAuthority)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
              >
                {AUTHORITY_OPTIONS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Titolo fonte *
              </span>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Titolo esatto della guida o del corso"
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                URL diretto *
              </span>
              <input
                type="url"
                required
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
              />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Temi verificati / contributo
            </span>
            <input
              type="text"
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Breve descrizione del contenuto accessibile"
              className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
            />
          </label>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer"
            >
              Annulla
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md cursor-pointer"
            >
              Salva fonte
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
          {(['Tutte', 'Principali', 'Statistiche', 'Aggiunte'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroupFilter(g)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                groupFilter === g
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca per ID, coach, titolo o URL..."
            aria-label="Cerca nel registro fonti"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
          />
        </div>

        <select
          value={authorityFilter}
          onChange={(e) => setAuthorityFilter(e.target.value as SourceAuthority | 'Tutte')}
          aria-label="Filtra per livello di autorità"
          className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
        >
          <option value="Tutte">Tutti i livelli (A–E)</option>
          {AUTHORITY_OPTIONS.map((a) => (
            <option key={a} value={a}>
              Livello {a}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div
          className={`${
            activeSource ? 'xl:col-span-7' : 'xl:col-span-12'
          } overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900`}
        >
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60">
              <tr>
                <th className="py-2.5 px-3.5 font-medium whitespace-nowrap">ID</th>
                <th className="py-2.5 px-3.5 font-medium">Fonte e contributo iniziale</th>
                <th className="py-2.5 px-3.5 font-medium whitespace-nowrap hidden md:table-cell">
                  Liv.
                </th>
                <th className="py-2.5 px-3.5 font-medium whitespace-nowrap text-right tabular-nums hidden sm:table-cell">
                  Nodi
                </th>
                <th className="py-2.5 px-3.5 font-medium whitespace-nowrap">Verifica</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredSources.map((src) => {
                const inferred = inferDefaultSourceMeta(src);
                const rec = state.sourceRecords[src.id];
                const verStatus = rec?.verificationStatus ?? 'Da riverificare';
                const auth = rec?.authority ?? inferred.authority;
                const linkedCount = lessonCountBySource.get(src.id) ?? 0;
                const isSelected = selectedId === src.id;

                return (
                  <tr
                    key={src.id}
                    onClick={() => setSelectedId(src.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-blue-50/70 dark:bg-blue-950/40'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <td className="py-2.5 px-3.5 font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap align-top">
                      {src.id}
                    </td>
                    <td className="py-2.5 px-3.5 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-medium text-slate-900 dark:text-slate-100 leading-snug">
                          {src.name}
                        </span>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Apri ${src.name} in una nuova scheda`}
                          className="text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 shrink-0 mt-0.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                        {src.summary}
                      </div>
                    </td>
                    <td className="py-2.5 px-3.5 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap hidden md:table-cell align-top">
                      {auth}
                    </td>
                    <td className="py-2.5 px-3.5 text-xs text-right tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap hidden sm:table-cell align-top">
                      {linkedCount}
                    </td>
                    <td
                      className={`py-2.5 px-3.5 text-xs font-medium whitespace-nowrap align-top ${verificationClass(
                        verStatus
                      )}`}
                    >
                      {verStatus}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredSources.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Nessuna fonte trovata con i filtri attuali.
            </div>
          )}
        </div>

        {activeSource && (
          <aside className="xl:col-span-5 xl:sticky xl:top-20 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="min-w-0">
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {activeSource.id}
                </div>
                <h2 className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {activeSource.name}
                </h2>
                <a
                  href={activeSource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-xs text-blue-800 dark:text-blue-400 hover:underline break-all"
                >
                  {activeSource.url}
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Chiudi scheda fonte"
                className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Stato verifica
                </span>
                <select
                  value={activeRecord.verificationStatus}
                  onChange={(e) =>
                    onUpdateSource(
                      activeSource.id,
                      { verificationStatus: e.target.value as SourceVerificationStatus },
                      activeDefaults
                    )
                  }
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                >
                  {VERIFICATION_OPTIONS.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Autorità (§3.1)
                </span>
                <select
                  value={activeRecord.authority}
                  onChange={(e) =>
                    onUpdateSource(
                      activeSource.id,
                      { authority: e.target.value as SourceAuthority },
                      activeDefaults
                    )
                  }
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                >
                  {AUTHORITY_OPTIONS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Affidabilità
                </span>
                <select
                  value={activeRecord.reliability}
                  onChange={(e) =>
                    onUpdateSource(
                      activeSource.id,
                      { reliability: e.target.value as SourceReliability },
                      activeDefaults
                    )
                  }
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                >
                  {RELIABILITY_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Accessibilità
                </span>
                <select
                  value={activeRecord.accessStatus}
                  onChange={(e) =>
                    onUpdateSource(
                      activeSource.id,
                      { accessStatus: e.target.value },
                      activeDefaults
                    )
                  }
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                >
                  <option value="Pubblica">Pubblica</option>
                  <option value="Gratuita con registrazione">Gratuita con registrazione</option>
                  <option value="A pagamento">A pagamento</option>
                  <option value="Privata">Privata</option>
                  <option value="Fornita dall'utente">Fornita dall’utente</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Data consultazione
                </span>
                <input
                  type="date"
                  value={activeRecord.accessDate}
                  onChange={(e) =>
                    onUpdateSource(
                      activeSource.id,
                      { accessDate: e.target.value },
                      activeDefaults
                    )
                  }
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Contesto patch / stagione
                </span>
                <input
                  type="text"
                  value={activeRecord.patchContext}
                  onChange={(e) =>
                    onUpdateSource(
                      activeSource.id,
                      { patchContext: e.target.value },
                      activeDefaults
                    )
                  }
                  className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Limiti e porzioni non accessibili
              </span>
              <textarea
                rows={2}
                value={activeRecord.limitations}
                onChange={(e) =>
                  onUpdateSource(
                    activeSource.id,
                    { limitations: e.target.value },
                    activeDefaults
                  )
                }
                className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Note sui contenuti verificati
              </span>
              <textarea
                rows={3}
                value={activeRecord.notes}
                onChange={(e) =>
                  onUpdateSource(activeSource.id, { notes: e.target.value }, activeDefaults)
                }
                className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
              />
            </label>

            {activeSource.isCustom && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onDeleteCustomSource(activeSource.id);
                    setSelectedId(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-md cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Rimuovi fonte aggiunta
                </button>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
