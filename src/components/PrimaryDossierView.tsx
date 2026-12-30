import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download } from 'lucide-react';
import type { ProjectData } from '../data/projectData';
import { downloadFile } from '../utils/exports';
import { PilotLessonMockup } from './PilotLessonMockup';

interface PrimaryDossierViewProps {
  project: ProjectData;
}

export function PrimaryDossierView({ project }: PrimaryDossierViewProps) {
  const [tab, setTab] = useState<'mockup' | 'pilot' | 'assets' | 'dossier'>('mockup');

  const officialIcons = [
    {
      label: 'Dragon (minimappa)',
      url: 'https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/dragon.png',
      origin: 'CommunityDragon',
    },
    {
      label: 'Baron Nashor',
      url: 'https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/baron.png',
      origin: 'CommunityDragon',
    },
    {
      label: 'Voidgrubs',
      url: 'https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/grub.png',
      origin: 'CommunityDragon',
    },
    {
      label: 'Torre (minimappa)',
      url: 'https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/icon_ui_tower_minimap.png',
      origin: 'CommunityDragon',
    },
    {
      label: 'Inibitore',
      url: 'https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/icon_ui_inhibitor_minimap_v2.png',
      origin: 'CommunityDragon',
    },
    {
      label: 'Nexus',
      url: 'https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/icon_ui_nexus_minimap_v2.png',
      origin: 'CommunityDragon',
    },
    {
      label: 'Flash',
      url: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/spell/SummonerFlash.png',
      origin: 'Data Dragon',
    },
    {
      label: 'Teleport',
      url: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/spell/SummonerTeleport.png',
      origin: 'Data Dragon',
    },
    {
      label: 'Smite',
      url: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/spell/SummonerSmite.png',
      origin: 'Data Dragon',
    },
    {
      label: 'Stealth Ward',
      url: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/item/3340.png',
      origin: 'Data Dragon',
    },
    {
      label: 'Control Ward',
      url: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/item/2055.png',
      origin: 'Data Dragon',
    },
    {
      label: 'Oracle Lens',
      url: 'https://ddragon.leagueoflegends.com/cdn/16.24.1/img/item/3364.png',
      origin: 'Data Dragon',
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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Lezione pilota (.md)
          </button>
        </div>
      </div>

      {/* Clean horizontal tabs */}
      <div className="no-print flex flex-wrap items-center gap-6 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setTab('mockup')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'mockup'
              ? 'border-[#C89B3C] text-slate-900 dark:text-[#F0E6D2]'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          Mockup lezione (Stile LoL)
        </button>
        <button
          type="button"
          onClick={() => setTab('pilot')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'pilot'
              ? 'border-blue-800 dark:border-blue-400 text-blue-800 dark:text-blue-400'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          Lezione pilota (Testo Parte V)
        </button>
        <button
          type="button"
          onClick={() => setTab('assets')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'assets'
              ? 'border-blue-800 dark:border-blue-400 text-blue-800 dark:text-blue-400'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          Asset ufficiali LoL (§14)
        </button>
        <button
          type="button"
          onClick={() => setTab('dossier')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'dossier'
              ? 'border-blue-800 dark:border-blue-400 text-blue-800 dark:text-blue-400'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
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
                Mappa ufficiale Summoner&apos;s Rift — Riot Data Dragon
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Asset ufficiale verificato (HTTP 200) per il rispetto di §14 del Kit Master. Gli
                asset appartengono a Riot Games e restano soggetti alle Riot General Policies.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <figure className="md:col-span-5 space-y-2">
                <img
                  src="https://ddragon.leagueoflegends.com/cdn/16.24.1/img/map/map11.png"
                  alt="Mappa ufficiale della Landa degli Evocatori da Riot Data Dragon"
                  className="w-full aspect-square rounded-md border border-slate-200 dark:border-slate-700 object-cover bg-slate-950"
                />
                <figcaption className="text-xs text-slate-500 dark:text-slate-400">
                  <code className="font-mono">map11.png</code> · Fonte: Riot Data Dragon (`16.24.1`)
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
