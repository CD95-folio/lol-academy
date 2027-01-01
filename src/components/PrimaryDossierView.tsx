import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download } from 'lucide-react';
import type { ProjectData } from '../data/projectData';
import { downloadFile } from '../utils/exports';
import { PilotLessonMockup } from './PilotLessonMockup';
import { SR_MAP_META, SR_MAP_URL } from '../constants/mapAssets';

interface PrimaryDossierViewProps {
  project: ProjectData;
}

export function PrimaryDossierView({ project }: PrimaryDossierViewProps) {
  const [tab, setTab] = useState<'mockup' | 'pilot' | 'assets' | 'dossier'>('mockup');

  const officialIcons = [
    {
      label: 'Dragon (minimappa)',
      url: '/assets/lol/dragon.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Baron Nashor',
      url: '/assets/lol/baron.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Voidgrubs',
      url: '/assets/lol/grub.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Torre (minimappa)',
      url: '/assets/lol/icon_ui_tower_minimap.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Inibitore',
      url: '/assets/lol/icon_ui_inhibitor_minimap_v2.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Nexus',
      url: '/assets/lol/icon_ui_nexus_minimap_v2.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Flash',
      url: '/assets/lol/SummonerFlash.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Teleport',
      url: '/assets/lol/SummonerTeleport.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Smite',
      url: '/assets/lol/SummonerSmite.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Stealth Ward',
      url: '/assets/lol/3340.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Control Ward',
      url: '/assets/lol/2055.png',
      origin: 'Locale (/assets/lol)',
    },
    {
      label: 'Oracle Lens',
      url: '/assets/lol/3364.png',
      origin: 'Locale (/assets/lol)',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Dossier primari e lezione pilota
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Ricerche fondate sulle fonti primarie (<span className="font-medium text-slate-800 dark:text-slate-200">We Teach League, Broken by Concept, Coach Curtis, Nathan Mott, Coach Chippys, AloisNL, Shok, Coach Cupcake, xFSN Saber, Sinerias, Veigarv2/LS, Riot e LoL Wiki</span>).{' '}
            <em>The Disciplined Jungler</em> è declassata a confronto secondario.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              downloadFile(
                'PRIMARY_RESEARCH_DOSSIER.md',
                project.primaryDossierMd,
                'text/markdown;charset=utf-8'
              )
            }
            className="hextech-btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#C8AA6E]" />
            Dossier (.md)
          </button>
          <button
            type="button"
            onClick={() =>
              downloadFile(
                'A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md',
                project.pilotLessonMd,
                'text/markdown;charset=utf-8'
              )
            }
            className="hextech-btn-primary px-3.5 py-2 text-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Lezione pilota (.md)
          </button>
        </div>
      </div>

      {/* Clean horizontal tabs */}
      <div className="no-print flex flex-wrap items-center gap-6 border-b border-[#785A28]/40">
        <button
          type="button"
          onClick={() => setTab('mockup')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'mockup'
              ? 'border-[#C8AA6E] text-[#F0E6D2]'
              : 'border-transparent text-[#A09B8C] hover:text-[#F0E6D2]'
          }`}
        >
          Mockup lezione (Stile LoL)
        </button>
        <button
          type="button"
          onClick={() => setTab('pilot')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'pilot'
              ? 'border-[#C8AA6E] text-[#F0E6D2]'
              : 'border-transparent text-[#A09B8C] hover:text-[#F0E6D2]'
          }`}
        >
          Lezione pilota (Testo Parte V)
        </button>
        <button
          type="button"
          onClick={() => setTab('assets')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'assets'
              ? 'border-[#C8AA6E] text-[#F0E6D2]'
              : 'border-transparent text-[#A09B8C] hover:text-[#F0E6D2]'
          }`}
        >
          Asset ufficiali LoL (§14)
        </button>
        <button
          type="button"
          onClick={() => setTab('dossier')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'dossier'
              ? 'border-[#C8AA6E] text-[#F0E6D2]'
              : 'border-transparent text-[#A09B8C] hover:text-[#F0E6D2]'
          }`}
        >
          Dossier multi-fonte (44 pilastri)
        </button>
      </div>

      {tab === 'mockup' ? (
        <PilotLessonMockup />
      ) : tab === 'assets' ? (
        <section className="max-w-4xl space-y-6">
          <div className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Mappa tattica 2D ortogonale proprietaria ({SR_MAP_META.season}) &amp; Icone LoL
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Mappa illustrata proprietaria in vista piana {SR_MAP_META.projection} calibrata su{' '}
                <code className="font-mono">src/data/mapCoordinates.ts</code>. Le icone minimappa/spell
                restano soggette alle Riot General Policies.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <figure className="md:col-span-5 space-y-2">
                <img
                  src={SR_MAP_URL}
                  alt="Mappa tattica 2D ortogonale proprietaria Season 2026"
                  className="w-full aspect-square rounded-md border border-slate-200 dark:border-slate-700 object-cover bg-slate-950"
                />
                <figcaption className="text-xs text-slate-500 dark:text-slate-400">
                  <code className="font-mono">map11.png</code> · {SR_MAP_META.ownership} ({SR_MAP_META.projection})
                </figcaption>
              </figure>
              <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {officialIcons.map((icon) => (
                  <div
                    key={icon.label}
                    className="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60"
                  >
                    <img
                      src={icon.url}
                      alt={icon.label}
                      className="w-8 h-8 rounded object-contain bg-slate-900/90 p-0.5 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                        {icon.label}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {icon.origin}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <article className="border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 p-6 sm:p-8 kit-prose text-sm text-slate-800 dark:text-slate-200 max-w-4xl">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {tab === 'pilot' ? project.pilotLessonMd : project.primaryDossierMd}
          </ReactMarkdown>
        </article>
      )}
    </div>
  );
}
