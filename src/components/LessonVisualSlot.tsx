import { useState } from 'react';
import type { LessonVisualSlot as LessonVisualSlotData } from '../data/lessons/types';
import { GlossaryText } from './GlossaryText';

import { SR_MAP_URL } from '../constants/mapAssets';

// Local assets served exclusively from /assets/lol/ (§10.7 / §14.10, zero external runtime requests).
// NEVER mirror, rotate, or warp the base orthographic map (§10.3 / §10.8).
const DRAGON_ICON = '/assets/lol/dragon.png';
const BARON_ICON = '/assets/lol/baron.png';
const GRUB_ICON = '/assets/lol/grub.png';
const TOWER_ICON = '/assets/lol/icon_ui_tower_minimap.png';
const INHIB_ICON = '/assets/lol/icon_ui_inhibitor_minimap_v2.png';
const NEXUS_ICON = '/assets/lol/icon_ui_nexus_minimap_v2.png';

// §10.2 — 7 unmistakable non-clashing hues (NO amber + gold together!)
const C = {
  blueBase: '#2B9BFF',
  redBase: '#E84057',
  top: '#F97316', // Arancione acceso
  mid: '#E2E8F0', // Bianco-perla neutrale
  midStroke: '#64748B', // Ardesia per leggibilità anche su carta chiara
  bot: '#A855F7', // Viola
  jungle: '#22C55E', // Verde
  river: '#0AC8B9', // Turchese acqua
} as const;

type ExplorerTab = 'all' | 'bases' | 'top' | 'mid' | 'bot' | 'jungle' | 'river';

const EXPLORER_INFO: Record<
  ExplorerTab,
  { label: string; color: string; stroke?: string; title: string; points: string[] }
> = {
  all: {
    label: 'Mappa completa',
    color: C.river,
    title: 'Le 5 aree in un colpo d’occhio',
    points: [
      'Blu e Rosso = le 2 basi (in basso a sinistra e in alto a destra).',
      'Arancione = Top · Bianco-perla = Mid · Viola = Bot.',
      'Verde = i 4 quadranti della giungla.',
      'Turchese = il fiume con le due fosse degli obiettivi.',
    ],
  },
  bases: {
    label: 'Basi',
    color: C.blueBase,
    title: 'Base Blu e Base Rossa',
    points: [
      'Dentro ogni base trovi fontana, negozio, 3 inibitori e il Nexus.',
      'Il Nexus è protetto da 2 torri: vince chi distrugge quello nemico.',
      'Gli inibitori abbattuti si rigenerano dopo 5 minuti.',
    ],
  },
  top: {
    label: 'Top',
    color: C.top,
    title: 'Top Lane (corsia lunga superiore)',
    points: [
      'Corsia isolata, tipicamente un duello 1 contro 1.',
      'È vicina alla fossa superiore (Voidgrubs, Rift Herald e Baron).',
      'Ha 3 torri di corsia (T1, T2, T3) con 5 piastre da 120 oro ciascuna.',
    ],
  },
  mid: {
    label: 'Mid',
    color: C.mid,
    stroke: C.midStroke,
    title: 'Mid Lane (corsia corta centrale)',
    points: [
      'La strada più breve tra le due basi: i minion arrivano per primi.',
      'Chi la controlla si sposta subito sia verso il lato Top sia verso il lato Bot.',
      'Perdere la T1 Mid apre subito il centro della mappa agli avversari.',
    ],
  },
  bot: {
    label: 'Bot',
    color: C.bot,
    title: 'Bot Lane (corsia lunga inferiore)',
    points: [
      'Corsia lunga giocata in coppia (ADC + Support).',
      'È vicina alla fossa inferiore (Elemental Dragon ed Elder Dragon).',
      'L’esperienza dei minion si divide tra due campioni.',
    ],
  },
  jungle: {
    label: 'Giungla',
    color: C.jungle,
    title: 'I 4 quadranti della giungla',
    points: [
      '2 quadranti lato Blu (bordo azzurro) e 2 lato Rosso (bordo rosso).',
      'Blue Buff, Red Buff, Wolves e Raptors nascono a 0:55.',
      'Gromp e Krugs nascono a 1:07.',
    ],
  },
  river: {
    label: 'Fiume',
    color: C.river,
    title: 'Il fiume e le 2 fosse obiettivi',
    points: [
      'Taglia tutta la mappa in diagonale e collega le 3 corsie.',
      'Rift Scuttler nasce su entrambi i lati a 2:55 (poi uno ogni 2:30).',
      'Fossa bassa: Dragon (5:00). Fossa alta: Voidgrubs (8:00) → Herald (15:00) → Baron (20:00).',
    ],
  },
};

function MapLayerFrame({
  aspect = 'aspect-square',
  viewBoxCrop,
  children,
}: {
  aspect?: string;
  /** Optional real unrotated, unmirrored crop window in 0..100 percentages of map11.png */
  viewBoxCrop?: { x: number; y: number; w: number; h: number };
  children?: React.ReactNode;
}) {
  const imgStyle = viewBoxCrop
    ? ({
        position: 'absolute' as const,
        width: `${(100 / viewBoxCrop.w) * 100}%`,
        height: `${(100 / viewBoxCrop.h) * 100}%`,
        left: `${-(viewBoxCrop.x / viewBoxCrop.w) * 100}%`,
        top: `${-(viewBoxCrop.y / viewBoxCrop.h) * 100}%`,
        maxWidth: 'none',
        filter: 'brightness(0.78) contrast(1.06)',
      })
    : ({
        filter: 'brightness(0.74) contrast(1.06)',
      });

  return (
    <div
      className={`relative w-full ${aspect} rounded-xs overflow-hidden border border-[#C89B3C]/45 bg-[#040B14]`}
    >
      <img
        src={SR_MAP_URL}
        alt="Mappa tattica ortogonale 2D Season 2026"
        className={viewBoxCrop ? 'select-none' : 'w-full h-full object-cover select-none'}
        style={imgStyle}
        draggable={false}
      />
      {children}
    </div>
  );
}

function ZoneSvgOverlay({ active, hideLabels = false }: { active: ExplorerTab; hideLabels?: boolean }) {
  const on = (key: ExplorerTab) => active === 'all' || active === key;
  const fo = (key: ExplorerTab, hi: number, lo = 0.0) => (on(key) ? hi : lo);
  const so = (key: ExplorerTab, hi: number, lo = 0.1) => (on(key) ? hi : lo);

  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
      {/* River */}
      <polygon
        points="19,14 27,16 37,28 51,48 70,67 84,78 78,84 63,75 49,54 29,34 15,21"
        fill={C.river}
        fillOpacity={fo('river', 0.30, 0.02)}
        stroke={C.river}
        strokeOpacity={so('river', 0.95, 0.08)}
        strokeWidth={active === 'river' ? '1.1' : '0.6'}
        strokeDasharray="1.8 1.2"
      />

      {/* Top */}
      <path
        d="M 6.5 72 L 6.5 18 Q 6.5 7 18 7 L 72 7 L 72 13 L 19 13 Q 12.5 13 12.5 19.5 L 12.5 72 Z"
        fill={C.top}
        fillOpacity={fo('top', 0.36, 0.02)}
        stroke={C.top}
        strokeOpacity={so('top', 0.98, 0.08)}
        strokeWidth={active === 'top' ? '1.15' : '0.65'}
      />

      {/* Mid (pearl white with crisp slate border — zero clash with orange/red!) */}
      <polygon
        points="22,74 74,22 78,26 26,78"
        fill={C.mid}
        fillOpacity={fo('mid', 0.38, 0.02)}
        stroke={active === 'mid' ? '#FFFFFF' : C.midStroke}
        strokeOpacity={so('mid', 0.98, 0.1)}
        strokeWidth={active === 'mid' ? '1.15' : '0.7'}
      />

      {/* Bot */}
      <path
        d="M 28 87 L 80.5 87 Q 87 87 87 80.5 L 87 28 L 93.5 28 L 93.5 82 Q 93.5 93 82 93 L 28 93 Z"
        fill={C.bot}
        fillOpacity={fo('bot', 0.36, 0.02)}
        stroke={C.bot}
        strokeOpacity={so('bot', 0.98, 0.08)}
        strokeWidth={active === 'bot' ? '1.15' : '0.65'}
      />

      {/* 4 Jungle quadrants */}
      <polygon
        points="15,27 42,46 27,65 15,65"
        fill={C.jungle}
        fillOpacity={fo('jungle', 0.28, 0.01)}
        stroke={C.blueBase}
        strokeOpacity={so('jungle', 0.92, 0.08)}
        strokeWidth={active === 'jungle' ? '0.95' : '0.55'}
        strokeDasharray="1.6 1.2"
      />
      <polygon
        points="33,73 48,59 71,83 33,83"
        fill={C.jungle}
        fillOpacity={fo('jungle', 0.28, 0.01)}
        stroke={C.blueBase}
        strokeOpacity={so('jungle', 0.92, 0.08)}
        strokeWidth={active === 'jungle' ? '0.95' : '0.55'}
        strokeDasharray="1.6 1.2"
      />
      <polygon
        points="29,16 68,16 68,26 52,41"
        fill={C.jungle}
        fillOpacity={fo('jungle', 0.28, 0.01)}
        stroke={C.redBase}
        strokeOpacity={so('jungle', 0.92, 0.08)}
        strokeWidth={active === 'jungle' ? '0.95' : '0.55'}
        strokeDasharray="1.6 1.2"
      />
      <polygon
        points="58,53 84,33 84,71 74,71"
        fill={C.jungle}
        fillOpacity={fo('jungle', 0.28, 0.01)}
        stroke={C.redBase}
        strokeOpacity={so('jungle', 0.92, 0.08)}
        strokeWidth={active === 'jungle' ? '0.95' : '0.55'}
        strokeDasharray="1.6 1.2"
      />

      {/* Bases */}
      <polygon
        points="3,72 19,72 28,81 28,97 3,97"
        fill={C.blueBase}
        fillOpacity={fo('bases', 0.36, 0.04)}
        stroke={C.blueBase}
        strokeOpacity={so('bases', 1, 0.14)}
        strokeWidth={active === 'bases' ? '1.2' : '0.8'}
      />
      <polygon
        points="72,3 97,3 97,28 81,28 72,19"
        fill={C.redBase}
        fillOpacity={fo('bases', 0.36, 0.04)}
        stroke={C.redBase}
        strokeOpacity={so('bases', 1, 0.14)}
        strokeWidth={active === 'bases' ? '1.2' : '0.8'}
      />

      {/* Minimal crisp badges ONLY when that zone is active */}
      <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" textAnchor="middle">
        {!hideLabels && on('top') && (
          <>
            <rect x="21" y="6.8" width="15" height="5.6" rx="1" fill="#091428" fillOpacity="0.92" stroke={C.top} strokeWidth="0.55" />
            <text x="28.5" y="10.8" fontSize="3.3" fill="#FDBA74">TOP</text>
          </>
        )}
        {!hideLabels && on('mid') && (
          <>
            <rect x="42.5" y="47.2" width="15" height="5.6" rx="1" fill="#091428" fillOpacity="0.94" stroke={C.mid} strokeWidth="0.55" />
            <text x="50" y="51.2" fontSize="3.3" fill="#F8FAFC">MID</text>
          </>
        )}
        {!hideLabels && on('bot') && (
          <>
            <rect x="64" y="87.2" width="15" height="5.6" rx="1" fill="#091428" fillOpacity="0.92" stroke={C.bot} strokeWidth="0.55" />
            <text x="71.5" y="91.2" fontSize="3.3" fill="#E9D5FF">BOT</text>
          </>
        )}
        {active === 'jungle' && !hideLabels && (
          <>
            <text x="24" y="49" fontSize="2.9" fill="#DCFCE7">BLU TOP</text>
            <text x="49" y="76" fontSize="2.9" fill="#DCFCE7">BLU BOT</text>
            <text x="51" y="24" fontSize="2.9" fill="#DCFCE7">ROSSA TOP</text>
            <text x="75" y="53" fontSize="2.9" fill="#DCFCE7">ROSSA BOT</text>
          </>
        )}
        {active === 'bases' && (
          <>
            <text x="14.5" y="94" fontSize="2.9" fill="#BFDBFE">BASE BLU</text>
            <text x="85.5" y="7.8" fontSize="2.9" fill="#FECACA">BASE ROSSA</text>
          </>
        )}
        {active === 'river' && (
          <>
            <text x="33" y="39" fontSize="2.8" fill="#99F6E4">FOSSA ALTA</text>
            <text x="66" y="79" fontSize="2.8" fill="#99F6E4">FOSSA BASSA</text>
          </>
        )}
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-01A · Interactive Overview Explorer (1 clean map, clickable tabs)   */
/* -------------------------------------------------------------------------- */
function FigA101AExplorer({ slot, isPrint }: { slot: LessonVisualSlotData; isPrint: boolean }) {
  const [tab, setTab] = useState<ExplorerTab>('all');
  const currentTab: ExplorerTab = isPrint ? 'all' : tab;
  const info = EXPLORER_INFO[currentTab];

  const tabs: Array<{ id: ExplorerTab; label: string; color: string }> = [
    { id: 'all', label: 'Tutta la mappa', color: C.river },
    { id: 'bases', label: 'Basi', color: C.blueBase },
    { id: 'top', label: 'Top', color: C.top },
    { id: 'mid', label: 'Mid', color: C.mid },
    { id: 'bot', label: 'Bot', color: C.bot },
    { id: 'jungle', label: 'Giungla', color: C.jungle },
    { id: 'river', label: 'Fiume', color: C.river },
  ];

  return (
    <figure className="scroll-mt-20 border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2 space-y-2">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Mappa interattiva (1 area alla volta)
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink">
          {slot.title}
        </figcaption>
        {!isPrint && (
          <div className="flex flex-wrap gap-1.5 no-print" role="tablist" aria-label="Scegli area da studiare">
            {tabs.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={`px-2.5 py-1.5 rounded-xs border text-[11px] hextech-mono flex items-center gap-1.5 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#0A323C] border-[#0AC8B9] text-[#F0E6D2] font-semibold'
                      : 'bg-[#091428]/80 border-[#C89B3C]/25 text-[#B8C4D4] hover:border-[#C89B3C]/60'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-xs shrink-0 border border-black/30"
                    style={{ backgroundColor: t.color }}
                  />
                  {t.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 print-grid-12 gap-3.5 items-center">
        <div className="md:col-span-6 print-col-6">
          <MapLayerFrame>
            <ZoneSvgOverlay active={currentTab} />
            {(currentTab === 'all' || currentTab === 'river') && (
              <>
                <img
                  src={BARON_ICON}
                  alt="Fossa superiore"
                  className="absolute w-[6.2%] h-[6.2%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ left: '33%', top: '30%', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.9))' }}
                />
                <img
                  src={DRAGON_ICON}
                  alt="Fossa Drago"
                  className="absolute w-[6.2%] h-[6.2%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ left: '66%', top: '70%', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.9))' }}
                />
              </>
            )}
          </MapLayerFrame>
        </div>

        <div className="md:col-span-6 print-col-6 space-y-2.5">
          <div className="rounded-xs border border-[#C89B3C]/25 bg-[#091428]/70 print-callout-light p-3 space-y-2">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-xs shrink-0 border border-black/30"
                style={{ backgroundColor: info.color }}
              />
              <span className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink">
                <GlossaryText text={info.title} />
              </span>
            </div>
            <ul className="space-y-1.5 text-[12.5px] text-[#D9D2C0] print-ink leading-snug list-disc pl-4">
              {info.points.map((pt, i) => (
                <li key={i}>
                  <GlossaryText text={pt} />
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[10.5px] hextech-mono">
            {[
              { label: 'Base Blu', color: C.blueBase },
              { label: 'Base Rossa', color: C.redBase },
              { label: 'Top (arancione)', color: C.top },
              { label: 'Mid (bianco-perla)', color: C.mid },
              { label: 'Bot (viola)', color: C.bot },
              { label: 'Giungla (verde)', color: C.jungle },
              { label: 'Fiume (turchese)', color: C.river },
            ].map((sw) => (
              <div
                key={sw.label}
                className="flex items-center gap-1.5 px-2 py-1 rounded-xs bg-[#050C18]/75 print-callout-light border border-[#C89B3C]/15 text-[#D9D2C0] print-ink"
              >
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0 border border-black/30"
                  style={{ backgroundColor: sw.color }}
                />
                <span className="truncate">{sw.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-01B · Blue & Red Bases Detail (real zoomed unrotated crops)         */
/* -------------------------------------------------------------------------- */
function BasePin({
  x,
  y,
  label,
  color,
  icon,
  redTint,
}: {
  x: number;
  y: number;
  label: string;
  color: string;
  icon?: string;
  redTint?: boolean;
}) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {icon ? (
        <span
          className="flex items-center justify-center rounded-full p-0.5 bg-[#050C18]/85 border"
          style={{ borderColor: color }}
        >
          <img
            src={icon}
            alt={label}
            className="w-4 h-4 sm:w-[18px] sm:h-[18px] object-contain"
            style={{
              filter: redTint
                ? 'sepia(1) hue-rotate(-45deg) saturate(4) brightness(1.05)'
                : 'brightness(1.1)',
            }}
          />
        </span>
      ) : (
        <span
          className="w-3 h-3 rounded-full border border-white/80"
          style={{ backgroundColor: color }}
        />
      )}
      <span
        className="mt-0.5 px-1 py-0.5 rounded-[2px] bg-[#050C18]/92 border text-[8.5px] leading-none font-semibold hextech-mono whitespace-nowrap text-[#F0E6D2]"
        style={{ borderColor: color }}
      >
        {label}
      </span>
    </div>
  );
}

function FigA101BBases({ slot }: { slot: LessonVisualSlotData }) {
  return (
    <figure className="border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Zoom reale sulle due basi (map11.png non alterata)
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink mt-0.5">
          {slot.title}
        </figcaption>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-3.5">
        {/* Blue Base Zoom: x=0..42, y=58..100 */}
        <div className="space-y-1.5">
          <div className="text-[11px] hextech-mono font-semibold text-[#60A5FA] print-blue uppercase tracking-[0.06em]">
            Base Blu · In basso a sinistra
          </div>
          <MapLayerFrame viewBoxCrop={{ x: 0, y: 58, w: 42, h: 42 }}>
            <BasePin x={11} y={90} label="Fontana" color={C.blueBase} />
            <BasePin x={32} y={67} label="Nexus + 2 torri" color={C.blueBase} icon={NEXUS_ICON} />
            <BasePin x={23} y={40} label="Inib. Top" color={C.top} icon={INHIB_ICON} />
            <BasePin x={46} y={53} label="Inib. Mid" color={C.midStroke} icon={INHIB_ICON} />
            <BasePin x={58} y={76} label="Inib. Bot" color={C.bot} icon={INHIB_ICON} />
            <BasePin x={22} y={24} label="T3" color={C.blueBase} icon={TOWER_ICON} />
            <BasePin x={74} y={76} label="T3" color={C.blueBase} icon={TOWER_ICON} />
          </MapLayerFrame>
        </div>

        {/* Red Base Zoom: x=58..100, y=0..42 */}
        <div className="space-y-1.5">
          <div className="text-[11px] hextech-mono font-semibold text-[#F87171] print-red uppercase tracking-[0.06em]">
            Base Rossa · In alto a destra
          </div>
          <MapLayerFrame viewBoxCrop={{ x: 58, y: 0, w: 42, h: 42 }}>
            <BasePin x={89} y={13} label="Fontana" color={C.redBase} />
            <BasePin x={67} y={32} label="Nexus + 2 torri" color={C.redBase} icon={NEXUS_ICON} redTint />
            <BasePin x={42} y={24} label="Inib. Top" color={C.top} icon={INHIB_ICON} redTint />
            <BasePin x={54} y={47} label="Inib. Mid" color={C.midStroke} icon={INHIB_ICON} redTint />
            <BasePin x={77} y={60} label="Inib. Bot" color={C.bot} icon={INHIB_ICON} redTint />
            <BasePin x={26} y={24} label="T3" color={C.redBase} icon={TOWER_ICON} redTint />
            <BasePin x={78} y={76} label="T3" color={C.redBase} icon={TOWER_ICON} redTint />
          </MapLayerFrame>
        </div>
      </div>

      <p className="text-[11px] text-[#B8C4D4] print-muted leading-snug">
        Ogni base ha lo stesso schema specchiato sull’asse reale: <strong>Fontana + Negozio</strong> sul fondo, <strong>Nexus</strong> protetto da <strong>2 torri</strong>, <strong>3 Inibitori</strong> (ricomparsa dopo <strong>5:00</strong>) e <strong>3 torri T3</strong> all’ingresso delle corsie.
      </p>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-01C · Top, Mid, Bot Side-by-Side (1 lane per map, zero clutter)     */
/* -------------------------------------------------------------------------- */
function FigA101CLanes({ slot }: { slot: LessonVisualSlotData }) {
  const lanes: Array<{
    key: 'top' | 'mid' | 'bot';
    title: string;
    color: string;
    clashText: string;
    note: string;
    blueTurrets: Array<{ x: number; y: number; label: string }>;
    redTurrets: Array<{ x: number; y: number; label: string }>;
    clash: { x: number; y: number };
    pitIcon: string;
    pitPos: { x: number; y: number };
    pitLabel: string;
  }> = [
    {
      key: 'top',
      title: 'Top · Lunga (1v1)',
      color: C.top,
      clashText: 'Spawn 0:30 → Clash ~0:58–1:02 (+28–32 s)',
      note: 'Vicina a Voidgrubs, Herald e Baron. Corsia lunga: le torri proteggono lo spazio attorno alla fossa alta.',
      blueTurrets: [
        { x: 9.2, y: 68.1, label: 'T3' },
        { x: 9.5, y: 50, label: 'T2' },
        { x: 9.5, y: 31, label: 'T1' },
      ],
      redTurrets: [
        { x: 29, y: 9.5, label: 'T1' },
        { x: 49, y: 9.5, label: 'T2' },
        { x: 68.9, y: 10.1, label: 'T3' },
      ],
      clash: { x: 11.5, y: 12.5 },
      pitIcon: BARON_ICON,
      pitPos: { x: 33, y: 30 },
      pitLabel: 'Fossa alta',
    },
    {
      key: 'mid',
      title: 'Mid · Corta (snodo)',
      color: C.mid,
      clashText: 'Spawn 0:30 → Clash ~0:48–0:52 (+18–22 s)',
      note: 'La più corta (~10 s prima delle altre): accesso rapido a entrambe le fosse e alle 2 giungle.',
      blueTurrets: [
        { x: 24, y: 76, label: 'T3' },
        { x: 32, y: 68, label: 'T2' },
        { x: 39.5, y: 60.5, label: 'T1' },
      ],
      redTurrets: [
        { x: 60.5, y: 39.5, label: 'T1' },
        { x: 68, y: 32, label: 'T2' },
        { x: 76, y: 24, label: 'T3' },
      ],
      clash: { x: 50, y: 50 },
      pitIcon: DRAGON_ICON,
      pitPos: { x: 66, y: 70 },
      pitLabel: 'Entrambi i lati',
    },
    {
      key: 'bot',
      title: 'Bot · Lunga (2v2)',
      color: C.bot,
      clashText: 'Spawn 0:30 → Clash ~0:58–1:02 (+28–32 s)',
      note: 'Vicina al Dragon (5:00). Esperienza divisa tra ADC e Support fino alle rotazioni di metà partita.',
      blueTurrets: [
        { x: 31.1, y: 89.9, label: 'T3' },
        { x: 51, y: 89.9, label: 'T2' },
        { x: 70.5, y: 89.9, label: 'T1' },
      ],
      redTurrets: [
        { x: 90.5, y: 69, label: 'T1' },
        { x: 90.5, y: 50, label: 'T2' },
        { x: 90.8, y: 31.9, label: 'T3' },
      ],
      clash: { x: 88.5, y: 87.5 },
      pitIcon: DRAGON_ICON,
      pitPos: { x: 66, y: 70 },
      pitLabel: 'Fossa bassa',
    },
  ];

  const renderTurret = (t: { x: number; y: number; label: string }, color: string, side: string) => (
    <div
      key={`${side}-${t.label}`}
      className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center"
      style={{ left: `${t.x}%`, top: `${t.y}%` }}
      title={`${side} ${t.label}`}
    >
      <span
        className="w-[17px] h-[17px] rounded-full flex items-center justify-center border border-[#050C18] text-[7.5px] font-bold hextech-mono text-white shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
        style={{ backgroundColor: color }}
      >
        {t.label}
      </span>
    </div>
  );

  return (
    <figure className="border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2 space-y-1.5">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Torri per lato e punto di clash della 1ª ondata
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink">
          {slot.title}
        </figcaption>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] hextech-mono text-[#B8C4D4] print-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: C.blueBase }} />
            Torri Blu (T1–T3)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: C.redBase }} />
            Torri Rosse (T1–T3)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rotate-45 inline-block bg-[#FACC15] border border-[#050C18]" />
            Punto di clash (1ª wave)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 print-grid-3 gap-3">
        {lanes.map((lane) => (
          <div key={lane.key} className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] hextech-mono font-semibold text-[#F0E6D2] print-ink">
              <span
                className="w-2.5 h-2.5 rounded-xs shrink-0 border border-black/30"
                style={{ backgroundColor: lane.color }}
              />
              {lane.title}
            </div>
            <MapLayerFrame>
              <ZoneSvgOverlay active={lane.key} hideLabels />
              {lane.key === 'mid' ? (
                <>
                  <img
                    src={BARON_ICON}
                    alt="Fossa alta"
                    className="absolute w-[6.5%] h-[6.5%] -translate-x-1/2 -translate-y-1/2 opacity-85 pointer-events-none"
                    style={{ left: '33%', top: '30%' }}
                  />
                  <img
                    src={DRAGON_ICON}
                    alt="Fossa bassa"
                    className="absolute w-[6.5%] h-[6.5%] -translate-x-1/2 -translate-y-1/2 opacity-85 pointer-events-none"
                    style={{ left: '66%', top: '70%' }}
                  />
                </>
              ) : (
                <img
                  src={lane.pitIcon}
                  alt={lane.pitLabel}
                  className="absolute w-[7%] h-[7%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ left: `${lane.pitPos.x}%`, top: `${lane.pitPos.y}%` }}
                />
              )}
              {lane.blueTurrets.map((t) => renderTurret(t, C.blueBase, 'Blu'))}
              {lane.redTurrets.map((t) => renderTurret(t, C.redBase, 'Rosso'))}
              {/* First wave clash diamond */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ left: `${lane.clash.x}%`, top: `${lane.clash.y}%` }}
                title="Punto di incontro della prima ondata"
              >
                <span className="block w-3 h-3 rotate-45 bg-[#FACC15] border-[1.5px] border-[#050C18] shadow-[0_0_6px_rgba(250,204,21,0.8)]" />
              </div>
            </MapLayerFrame>
            <div className="text-[10px] hextech-mono font-semibold text-[#FACC15] print-gold leading-tight">
              {lane.clashText}
            </div>
            <p className="text-[11px] text-[#B8C4D4] print-muted leading-snug">
              <GlossaryText text={lane.note} />
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-01D · ONE Single Unified Jungle Map (all 12 camps together!)        */
/* -------------------------------------------------------------------------- */
function FigA101DJungle({ slot }: { slot: LessonVisualSlotData; isPrint?: boolean }) {
  const camps: Array<{
    x: number;
    y: number;
    label: string;
    group: '055' | '107';
    side: 'blue' | 'red';
  }> = [
    // Blue Side 0:55
    { x: 26, y: 47, label: 'Blue', group: '055', side: 'blue' },
    { x: 28, y: 58, label: 'Wolves', group: '055', side: 'blue' },
    { x: 47, y: 63, label: 'Raptors', group: '055', side: 'blue' },
    { x: 52, y: 72, label: 'Red', group: '055', side: 'blue' },
    // Red Side 0:55
    { x: 48, y: 28, label: 'Red', group: '055', side: 'red' },
    { x: 53, y: 37, label: 'Raptors', group: '055', side: 'red' },
    { x: 72, y: 42, label: 'Wolves', group: '055', side: 'red' },
    { x: 74, y: 53, label: 'Blue', group: '055', side: 'red' },
    // 1:07 (outer corners — diamond marker!)
    { x: 15, y: 42, label: 'Gromp', group: '107', side: 'blue' },
    { x: 56, y: 82, label: 'Krugs', group: '107', side: 'blue' },
    { x: 85, y: 58, label: 'Gromp', group: '107', side: 'red' },
    { x: 44, y: 18, label: 'Krugs', group: '107', side: 'red' },
  ];

  return (
    <figure className="border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Mappa unica della giungla (tutti i 12 campi insieme)
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink mt-0.5">
          {slot.title}
        </figcaption>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 print-grid-12 gap-3.5 items-center">
        <div className="md:col-span-6 print-col-6">
          <MapLayerFrame>
            <ZoneSvgOverlay active="jungle" hideLabels />
            {/* Quiet corner labels for the 4 quadrants so zero overlap with camps */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
              <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.35" opacity="0.82">
                <text x="16" y="30" fill="#93C5FD">BLU TOP</text>
                <text x="34" y="81.5" fill="#93C5FD">BLU BOT</text>
                <text x="53.5" y="18.5" fill="#FCA5A5">ROSSA TOP</text>
                <text x="72" y="69.5" fill="#FCA5A5">ROSSA BOT</text>
              </g>
            </svg>
            {camps.map((c) => {
              const isLate = c.group === '107';
              return (
                <div
                  key={`${c.side}-${c.label}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
                  style={{ left: `${c.x}%`, top: `${c.y}%` }}
                >
                  {isLate ? (
                    <span className="w-2.5 h-2.5 rotate-45 bg-[#F8FAFC] border-[1.5px] border-[#050C18] shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
                  ) : (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] border border-[#050C18] shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
                  )}
                  <span
                    className={`mt-0.5 px-1 py-0.5 rounded-[2px] bg-[#050C18]/92 border text-[7.5px] hextech-mono leading-none whitespace-nowrap ${
                      isLate
                        ? 'border-[#F8FAFC]/85 text-[#F8FAFC]'
                        : 'border-[#22C55E] text-[#DCFCE7]'
                    }`}
                  >
                    {c.label}
                  </span>
                </div>
              );
            })}
          </MapLayerFrame>
        </div>

        <div className="md:col-span-6 print-col-6 space-y-2.5 text-[12px] text-[#D9D2C0] print-ink">
          <div className="rounded-xs border border-[#22C55E]/35 bg-[#091428]/70 print-callout-light p-3 space-y-2">
            <div className="text-[11px] hextech-mono uppercase text-[#86EFAC] print-gold font-semibold">
              Tutti i 12 campi in una sola vista · 2 orari di spawn
            </div>
            <ul className="space-y-1.5 leading-snug">
              <li className="flex items-start gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] border border-[#050C18] shrink-0 mt-1" />
                <span>
                  <strong className="hextech-mono text-[#86EFAC]">0:55 (8 campi):</strong>{' '}
                  <GlossaryText text="Blue Buff, Red Buff (respawn 5:00), Wolves e Raptors (respawn 2:15)." />
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2.5 h-2.5 rotate-45 bg-[#F8FAFC] border border-[#050C18] shrink-0 mt-1" />
                <span>
                  <strong className="hextech-mono text-[#F8FAFC]">1:07 (4 campi):</strong>{' '}
                  <GlossaryText text="Gromp e Krugs (respawn 2:15), 12 secondi dopo, alle estremità esterne." />
                </span>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10.5px] hextech-mono">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-xs bg-[#050C18]/75 print-callout-light border border-[#2B9BFF]/35">
              <span className="w-3 h-2 border border-dashed border-[#2B9BFF] bg-[#22C55E]/25 inline-block" />
              <span>Lato Blu (2 quadranti)</span>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-xs bg-[#050C18]/75 print-callout-light border border-[#E84057]/35">
              <span className="w-3 h-2 border border-dashed border-[#E84057] bg-[#22C55E]/25 inline-block" />
              <span>Lato Rosso (2 quadranti)</span>
            </div>
          </div>
          <p className="text-[11px] text-[#B8C4D4] print-muted leading-snug">
            Così vedi subito sia la simmetria tra le due metà sia la posizione esatta di ogni mostro, senza dover saltare tra tre mappe separate.
          </p>
        </div>
      </div>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-01E · River Objective Pits + Step Timelines (real zoomed crops)     */
/* -------------------------------------------------------------------------- */
function FigA101ERiverPits({ slot }: { slot: LessonVisualSlotData }) {
  return (
    <figure className="border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Zoom reale sulle due fosse del fiume
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink mt-0.5">
          {slot.title}
        </figcaption>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-3.5">
        {/* Upper pit crop: x=16..52, y=14..50 */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] hextech-mono font-semibold text-[#0AC8B9] print-blue uppercase">
            <img src={BARON_ICON} alt="" className="w-4 h-4 object-contain" />
            Fossa superiore (lato Top)
          </div>
          <MapLayerFrame viewBoxCrop={{ x: 16, y: 14, w: 36, h: 36 }}>
            <BasePin x={48} y={45} label="Fossa alta" color={C.river} icon={BARON_ICON} />
            <BasePin x={65} y={66} label="Scuttler 2:55" color={C.river} />
          </MapLayerFrame>
          <ol className="space-y-1 text-[11.5px] text-[#D9D2C0] print-ink bg-[#091428]/65 print-callout-light border border-[#0AC8B9]/25 rounded-xs p-2.5">
            <li><strong className="hextech-mono text-[#0AC8B9]">2:55</strong> · <GlossaryText text="Rift Scuttler" /> nel fiume</li>
            <li className="flex items-center gap-1.5">
              <img src={GRUB_ICON} alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
              <span><strong className="hextech-mono text-[#C084FC]">8:00</strong> · <GlossaryText text="Voidgrubs" /> (spariscono a 14:45)</span>
            </li>
            <li><strong className="hextech-mono text-[#C084FC]">15:00</strong> · <GlossaryText text="Rift Herald" /> (sparisce a 19:45)</li>
            <li><strong className="hextech-mono text-[#E879F9]">20:00</strong> · <GlossaryText text="Baron Nashor" /> (<GlossaryText text="respawn" /> 6:00)</li>
          </ol>
        </div>

        {/* Lower pit crop: x=48..84, y=50..86 */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] hextech-mono font-semibold text-[#0AC8B9] print-blue uppercase">
            <img src={DRAGON_ICON} alt="" className="w-4 h-4 object-contain" />
            Fossa inferiore (lato Bot)
          </div>
          <MapLayerFrame viewBoxCrop={{ x: 48, y: 50, w: 36, h: 36 }}>
            <BasePin x={50} y={56} label="Fossa Dragon" color={C.river} icon={DRAGON_ICON} />
            <BasePin x={36} y={32} label="Scuttler 2:55" color={C.river} />
          </MapLayerFrame>
          <ol className="space-y-1 text-[11.5px] text-[#D9D2C0] print-ink bg-[#091428]/65 print-callout-light border border-[#0AC8B9]/25 rounded-xs p-2.5">
            <li><strong className="hextech-mono text-[#0AC8B9]">2:55</strong> · <GlossaryText text="Rift Scuttler" /> nel fiume</li>
            <li><strong className="hextech-mono text-[#F97316]">5:00</strong> · <GlossaryText text="Elemental Dragon" /> (<GlossaryText text="respawn" /> 5:00)</li>
            <li><strong className="hextech-mono text-[#F97316]">4 draghi</strong> · <GlossaryText text="Dragon Soul" /> permanente</li>
            <li><strong className="hextech-mono text-[#F87171]">Dopo Soul</strong> · <GlossaryText text="Elder Dragon" /> (<GlossaryText text="respawn" /> 6:00)</li>
          </ol>
        </div>
      </div>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-01F · 4 Phases of the Map Over Time (genuinely explanatory!)        */
/* -------------------------------------------------------------------------- */
function FigA101FPhases({ slot, isPrint }: { slot: LessonVisualSlotData; isPrint: boolean }) {
  const [phaseIdx, setPhaseIdx] = useState(0);

  const phases = [
    {
      id: 0,
      time: '0:00–4:59',
      title: 'Corsie e primo clash',
      summary: 'I minion nascono alla base a 0:30, ma non si scontrano subito: percorrono la Mid più corta in ~18–22 s (clash ~0:48–0:52) e Top/Bot in ~28–32 s (clash ~0:58–1:02). A 2:55 nascono i Rift Scuttler.',
      focus: 'Capire perché la Mid si muove per prima (~10 s di vantaggio sulle corsie laterali).',
      badge: 'Spawn 0:30 · Clash Mid ~0:50 · Top/Bot ~1:00',
    },
    {
      id: 1,
      time: '5:00–14:59',
      title: 'Primi obiettivi nel fiume',
      summary: 'Le torri T1 difendono ancora i confini, ma la squadra si raduna verso le fosse: Dragon (5:00) in basso e Voidgrubs (8:00) in alto. Da 14:00 le wave partono ogni 25 s (le piastre restano attive).',
      focus: 'Chi spinge prima la wave (priority) arriva per primo alle fosse con Support e Jungle.',
      badge: 'Dragon 5:00 · Grubs 8:00 · Wave 25 s (14:00)',
    },
    {
      id: 2,
      time: '15:00–19:59',
      title: 'Rift Herald e rotazione in Mid',
      summary: 'I Voidgrubs spariscono (14:45) e nasce il Rift Herald (15:00, sparisce 19:45) nella fossa alta. È la fase in cui cadono le prime T1: la coppia Bot ruota spesso verso la Mid per controllare entrambe le fosse e sfruttare il Herald sulla torre centrale.',
      focus: 'Aprire la T1 Mid libera l’accesso a entrambe le metà del fiume e sposta il gioco vicino alle T2.',
      badge: 'Herald 15:00 · Focus T1 Mid e rotazioni',
    },
    {
      id: 3,
      time: '20:00+',
      title: 'Baron, Elder e assedio ai 2 lati',
      summary: 'A 20:00 nasce il Baron Nashor in alto (respawn 6:00); dopo la Dragon Soul compare l’Elder Dragon in basso (respawn 6:00). Le squadre spingono le corsie laterali per forzare errori e aprire gli inibitori. Da 30:00 le wave partono ogni 20 s.',
      focus: 'Non camminare mai al buio tra le due fosse: una morte qui costa l’obiettivo e spesso la partita.',
      badge: 'Baron 20:00+ · Elder dopo Soul · Wave 20 s (30:00)',
    },
  ];

  const renderPhaseMap = (p: (typeof phases)[number]) => (
    <MapLayerFrame>
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <marker id={`arr-teal-${p.id}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 Z" fill={C.river} />
          </marker>
          <marker id={`arr-violet-${p.id}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 Z" fill={C.bot} />
          </marker>
          <marker id={`arr-orange-${p.id}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 Z" fill={C.top} />
          </marker>
          <marker id={`arr-white-${p.id}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 Z" fill="#F8FAFC" />
          </marker>
        </defs>

        {p.id === 0 && (
          <>
            {/* Wave travel dashed arrows from both Nexuses */}
            <path d="M 10 74 L 10 18" stroke={C.top} strokeWidth="0.9" strokeDasharray="2 1.5" />
            <path d="M 74 10 L 18 10" stroke={C.top} strokeWidth="0.9" strokeDasharray="2 1.5" />
            <path d="M 21 79 L 47 53" stroke={C.mid} strokeWidth="1" strokeDasharray="2 1.5" />
            <path d="M 79 21 L 53 47" stroke={C.mid} strokeWidth="1" strokeDasharray="2 1.5" />
            <path d="M 26 90 L 82 90" stroke={C.bot} strokeWidth="0.9" strokeDasharray="2 1.5" />
            <path d="M 90 26 L 90 82" stroke={C.bot} strokeWidth="0.9" strokeDasharray="2 1.5" />
            {/* 3 clash diamonds */}
            <polygon points="11.5,9.5 14.5,12.5 11.5,15.5 8.5,12.5" fill="#FACC15" stroke="#050C18" strokeWidth="0.7" />
            <polygon points="50,47 53,50 50,53 47,50" fill="#FACC15" stroke="#050C18" strokeWidth="0.7" />
            <polygon points="88.5,84.5 91.5,87.5 88.5,90.5 85.5,87.5" fill="#FACC15" stroke="#050C18" strokeWidth="0.7" />
            {/* Scuttler spots */}
            <circle cx="38" cy="37" r="2" fill={C.river} stroke="#050C18" strokeWidth="0.6" />
            <circle cx="62" cy="63" r="2" fill={C.river} stroke="#050C18" strokeWidth="0.6" />
            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.55" textAnchor="middle">
              <rect x="15.5" y="13" width="27" height="5.2" rx="0.9" fill="#050C18" fillOpacity="0.92" stroke={C.top} strokeWidth="0.45" />
              <text x="29" y="16.5" fill="#FDBA74">Top ~0:58–1:02</text>
              <rect x="54.5" y="47.4" width="27" height="5.2" rx="0.9" fill="#050C18" fillOpacity="0.92" stroke={C.mid} strokeWidth="0.45" />
              <text x="68" y="50.9" fill="#F8FAFC">Mid ~0:48–0:52</text>
              <rect x="57.5" y="81.2" width="27" height="5.2" rx="0.9" fill="#050C18" fillOpacity="0.92" stroke={C.bot} strokeWidth="0.45" />
              <text x="71" y="84.7" fill="#E9D5FF">Bot ~0:58–1:02</text>
            </g>
          </>
        )}

        {p.id === 1 && (
          <>
            {/* Active river objective rings */}
            <circle cx="33" cy="30" r="8.5" fill={C.bot} fillOpacity="0.22" stroke={C.bot} strokeWidth="0.9" />
            <circle cx="66" cy="70" r="8.5" fill={C.top} fillOpacity="0.22" stroke={C.top} strokeWidth="0.9" />
            {/* Rotation arrows toward Voidgrubs (8:00) */}
            <line x1="16" y1="16" x2="26" y2="24" stroke={C.bot} strokeWidth="1" markerEnd={`url(#arr-violet-${p.id})`} />
            <line x1="46" y1="45" x2="38" y2="36" stroke={C.bot} strokeWidth="1" markerEnd={`url(#arr-violet-${p.id})`} />
            {/* Rotation arrows toward Dragon (5:00) */}
            <line x1="82" y1="84" x2="72" y2="76" stroke={C.top} strokeWidth="1" markerEnd={`url(#arr-orange-${p.id})`} />
            <line x1="54" y1="55" x2="61" y2="63" stroke={C.top} strokeWidth="1" markerEnd={`url(#arr-orange-${p.id})`} />
            {/* Labels */}
            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.7" textAnchor="middle">
              <rect x="20" y="39" width="26" height="5" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.bot} strokeWidth="0.4" />
              <text x="33" y="42.4" fill="#E9D5FF">Voidgrubs 8:00</text>
              <rect x="54" y="56.5" width="24" height="5" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.top} strokeWidth="0.4" />
              <text x="66" y="59.9" fill="#FDBA74">Dragon 5:00</text>
            </g>
          </>
        )}

        {p.id === 2 && (
          <>
            {/* Herald upper pit highlight */}
            <circle cx="33" cy="30" r="8.5" fill={C.river} fillOpacity="0.24" stroke={C.river} strokeWidth="0.95" />
            {/* Central Mid T1 key control ring */}
            <circle cx="50" cy="50" r="9.5" fill="none" stroke="#FACC15" strokeWidth="0.95" strokeDasharray="2.2 1.4" />
            {/* Symmetric Bot-to-Mid swap arrows + Mid-to-Herald arrow */}
            <path d="M 76 86 Q 66 68 57 57" fill="none" stroke="#F8FAFC" strokeWidth="0.95" strokeDasharray="2 1.4" markerEnd={`url(#arr-white-${p.id})`} />
            <path d="M 86 24 Q 68 34 57 43" fill="none" stroke="#F8FAFC" strokeWidth="0.95" strokeDasharray="2 1.4" markerEnd={`url(#arr-white-${p.id})`} />
            <line x1="43" y1="43" x2="38" y2="36" stroke={C.river} strokeWidth="1" markerEnd={`url(#arr-teal-${p.id})`} />
            <line x1="56" y1="56" x2="62" y2="63" stroke={C.top} strokeWidth="0.9" strokeDasharray="1.8 1.2" markerEnd={`url(#arr-orange-${p.id})`} />
            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.6" textAnchor="middle">
              <rect x="20" y="39" width="26" height="5" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.river} strokeWidth="0.4" />
              <text x="33" y="42.4" fill="#99F6E4">Herald 15:00</text>
              <rect x="38" y="60.5" width="24" height="5" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke="#FACC15" strokeWidth="0.4" />
              <text x="50" y="63.9" fill="#FEF08A">Focus T1 Mid</text>
              <rect x="59" y="77" width="22" height="5" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.top} strokeWidth="0.4" />
              <text x="70" y="80.4" fill="#FDBA74">Dragon 5:00</text>
            </g>
          </>
        )}

        {p.id === 3 && (
          <>
            {/* Baron upper + Elder lower */}
            <circle cx="33" cy="30" r="9.5" fill={C.bot} fillOpacity="0.28" stroke={C.bot} strokeWidth="1" />
            <circle cx="66" cy="70" r="9.5" fill={C.redBase} fillOpacity="0.24" stroke={C.redBase} strokeWidth="1" />
            {/* Side-lane siege arrows */}
            <path d="M 14 26 L 14 13 L 62 13" fill="none" stroke={C.top} strokeWidth="1" strokeDasharray="2.4 1.4" markerEnd={`url(#arr-orange-${p.id})`} />
            <path d="M 38 87 L 87 87 L 87 38" fill="none" stroke={C.river} strokeWidth="1" strokeDasharray="2.4 1.4" markerEnd={`url(#arr-teal-${p.id})`} />
            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.65" textAnchor="middle">
              <rect x="20" y="40.5" width="26" height="5" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.bot} strokeWidth="0.4" />
              <text x="33" y="43.9" fill="#E9D5FF">Baron 20:00</text>
              <rect x="53" y="55" width="26" height="5" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.redBase} strokeWidth="0.4" />
              <text x="66" y="58.4" fill="#FECACA">Elder / Soul</text>
              <rect x="33" y="6.2" width="26" height="4.8" rx="0.8" fill="#050C18" fillOpacity="0.9" stroke={C.top} strokeWidth="0.35" />
              <text x="46" y="9.5" fill="#FDBA74">Spinta corsia alta</text>
            </g>
          </>
        )}
      </svg>

      {/* Pit icons aligned to phase */}
      {p.id === 1 && (
        <>
          <img src={GRUB_ICON} alt="Voidgrubs" className="absolute w-[6.5%] h-[6.5%] -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ left: '33%', top: '30%' }} />
          <img src={DRAGON_ICON} alt="Dragon" className="absolute w-[7%] h-[7%] -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ left: '66%', top: '70%' }} />
        </>
      )}
      {p.id === 2 && (
        <>
          <img src={BARON_ICON} alt="Rift Herald" className="absolute w-[7%] h-[7%] -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ left: '33%', top: '30%' }} />
          <img src={DRAGON_ICON} alt="Dragon" className="absolute w-[6.5%] h-[6.5%] -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ left: '66%', top: '70%' }} />
        </>
      )}
      {p.id === 3 && (
        <>
          <img src={BARON_ICON} alt="Baron Nashor" className="absolute w-[7.5%] h-[7.5%] -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ left: '33%', top: '30%' }} />
          <img src={DRAGON_ICON} alt="Elder Dragon" className="absolute w-[7.5%] h-[7.5%] -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ left: '66%', top: '70%' }} />
        </>
      )}

      <div className="absolute left-2 bottom-2 px-1.5 py-0.5 rounded-[2px] bg-[#050C18]/92 border border-[#C89B3C]/45 text-[8.5px] hextech-mono text-[#F0E6D2]">
        {p.badge}
      </div>
    </MapLayerFrame>
  );

  return (
    <figure className="border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2 space-y-2">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Come cambia davvero la mappa nelle 4 fasi
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink">
          {slot.title}
        </figcaption>
        {!isPrint && (
          <div className="flex flex-wrap gap-1.5 no-print" role="tablist">
            {phases.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={phaseIdx === i}
                onClick={() => setPhaseIdx(i)}
                className={`px-2.5 py-1.5 rounded-xs border text-[10.5px] hextech-mono cursor-pointer transition-colors ${
                  phaseIdx === i
                    ? 'bg-[#0A323C] border-[#0AC8B9] text-[#F0E6D2] font-semibold'
                    : 'bg-[#091428]/80 border-[#C89B3C]/25 text-[#B8C4D4] hover:border-[#C89B3C]/60'
                }`}
              >
                {i + 1} · {p.time}
              </button>
            ))}
          </div>
        )}
      </div>

      {isPrint ? (
        <div className="grid grid-cols-2 print-grid-2 gap-3">
          {phases.map((p, i) => (
            <div key={p.id} className="space-y-1">
              <div className="text-[10px] hextech-mono font-semibold text-[#0D589F]">
                Fase {i + 1} · {p.time} — {p.title}
              </div>
              {renderPhaseMap(p)}
              <p className="text-[10px] text-[#464F5E] leading-snug">{p.summary}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
          <div className="md:col-span-6">{renderPhaseMap(phases[phaseIdx])}</div>
          <div className="md:col-span-6">
            <div className="rounded-xs border border-[#C89B3C]/25 bg-[#091428]/70 p-3 space-y-2">
              <div className="text-[11px] hextech-mono uppercase text-[#0AC8B9] font-semibold">
                Fase {phaseIdx + 1} · {phases[phaseIdx].time}
              </div>
              <div className="text-[15px] font-semibold text-[#F0E6D2]">
                {phases[phaseIdx].title}
              </div>
              <p className="text-[12.5px] text-[#D9D2C0] leading-relaxed">
                <GlossaryText text={phases[phaseIdx].summary} />
              </p>
              <div className="pt-1.5 border-t border-[#C89B3C]/15 text-[11.5px] text-[#B8C4D4]">
                <strong className="text-[#F0E6D2]">Cosa conta qui:</strong>{' '}
                <GlossaryText text={phases[phaseIdx].focus} />
              </div>
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Helpers for cropped-map coordinate conversion (map11.png 0..100%)          */
/* -------------------------------------------------------------------------- */
function cropPt(
  fx: number,
  fy: number,
  crop: { x: number; y: number; w: number; h: number }
) {
  return {
    x: ((fx - crop.x) / crop.w) * 100,
    y: ((fy - crop.y) / crop.h) * 100,
  };
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-02A · Lane Geometry & Asymmetry (Top / Mid / Bot — no clutter)      */
/* -------------------------------------------------------------------------- */
function FigA102ALaneGeometry({ slot, isPrint }: { slot: LessonVisualSlotData; isPrint: boolean }) {
  const [laneTab, setLaneTab] = useState<'top' | 'mid' | 'bot'>('top');

  const items: Array<{
    id: 'top' | 'mid' | 'bot';
    label: string;
    color: string;
    crop: { x: number; y: number; w: number; h: number };
    subtitle: string;
    summary: string;
    points: string[];
    pins: Array<{ fx: number; fy: number; text: string; color: string; shape?: 'dot' | 'tri' | 'sq' }>;
  }> = [
    {
      id: 'top',
      label: 'Top Lane',
      color: C.top,
      crop: { x: 2, y: 2, w: 42, h: 42 },
      subtitle: 'Corsia lunga 1v1 · Tri-bush lato Rosso',
      summary:
        'La Top curva in alto a sinistra con 3 cespugli esterni e una Alcove. Il Tri-bush sta dietro alla T1 Rossa: chi gioca dal lato Blu deve fare attenzione al fiume e all’angolo dietro torre nemico.',
      points: [
        '3 cespugli lunghi sul muro esterno + 1 Alcove nell’angolo.',
        'Tri-bush vicino alla T1 Rossa (asimmetrico rispetto alla Bot).',
        '1ª wave: spawn 0:30 → clash ~0:58–1:02.',
      ],
      pins: [
        { fx: 9.2, fy: 9.2, text: 'Alcove', color: C.top, shape: 'sq' },
        { fx: 13.5, fy: 11.2, text: '3 cespugli', color: C.top, shape: 'dot' },
        { fx: 22.8, fy: 17.5, text: 'Tri-bush (Rosso)', color: C.redBase, shape: 'tri' },
        { fx: 9.5, fy: 31, text: 'T1 Blu', color: C.blueBase, shape: 'sq' },
        { fx: 29, fy: 9.5, text: 'T1 Rossa', color: C.redBase, shape: 'sq' },
      ],
    },
    {
      id: 'mid',
      label: 'Mid Lane',
      color: C.mid,
      crop: { x: 26, y: 26, w: 48, h: 48 },
      subtitle: 'Corsia corta centrale · 4 varchi giungla',
      summary:
        'Strada dritta tra le basi con 2 cespugli laterali lunghi verso il fiume e 4 ingressi diretti dai campi di Raptors e Wolves. Non ha Alcove, ma collega entrambe le metà del fiume.',
      points: [
        '2 cespugli laterali + 4 varchi di giungla intorno alle T1.',
        'I minion arrivano ~10 s prima rispetto a Top e Bot (~0:48–0:52).',
        'Nessuna Alcove: tutto ruota attorno a fiume e cespugli laterali.',
      ],
      pins: [
        { fx: 42.5, fy: 43, text: 'Cespuglio alto', color: C.river, shape: 'dot' },
        { fx: 57.5, fy: 57, text: 'Cespuglio basso', color: C.river, shape: 'dot' },
        { fx: 48.5, fy: 65.5, text: 'Varco Raptors (Blu)', color: C.jungle, shape: 'tri' },
        { fx: 51.5, fy: 34.5, text: 'Varco Raptors (Rosso)', color: C.jungle, shape: 'tri' },
        { fx: 39.5, fy: 60.5, text: 'T1 Blu', color: C.blueBase, shape: 'sq' },
        { fx: 60.5, fy: 39.5, text: 'T1 Rossa', color: C.redBase, shape: 'sq' },
      ],
    },
    {
      id: 'bot',
      label: 'Bot Lane',
      color: C.bot,
      crop: { x: 56, y: 56, w: 42, h: 42 },
      subtitle: 'Corsia lunga 2v2 · Tri-bush lato Blu',
      summary:
        'Speculare opposta alla Top: ha 3 cespugli esterni, una Alcove nell’angolo basso e il Tri-bush alle spalle della T1 Blu. È la porta diretta sul lato inferiore del fiume e sul Dragon.',
      points: [
        '3 cespugli esterni + 1 Alcove nell’angolo in basso a destra.',
        'Tri-bush alle spalle della T1 Blu (gank e dive dietro torre).',
        '1ª wave: spawn 0:30 → clash ~0:58–1:02.',
      ],
      pins: [
        { fx: 90.8, fy: 90.8, text: 'Alcove', color: C.bot, shape: 'sq' },
        { fx: 86.5, fy: 88.8, text: '3 cespugli', color: C.bot, shape: 'dot' },
        { fx: 77.2, fy: 82.5, text: 'Tri-bush (Blu)', color: C.blueBase, shape: 'tri' },
        { fx: 70.5, fy: 89.9, text: 'T1 Blu', color: C.blueBase, shape: 'sq' },
        { fx: 90.5, fy: 69, text: 'T1 Rossa', color: C.redBase, shape: 'sq' },
      ],
    },
  ];

  const renderCrop = (item: (typeof items)[number]) => (
    <MapLayerFrame viewBoxCrop={item.crop}>
      {item.pins.map((p) => {
        const pt = cropPt(p.fx, p.fy, item.crop);
        return (
          <div
            key={`${item.id}-${p.text}-${p.fx}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
            style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
          >
            {p.shape === 'tri' ? (
              <span
                className="w-3 h-3 rotate-45 border-[1.5px] border-[#050C18] shadow"
                style={{ backgroundColor: p.color }}
              />
            ) : p.shape === 'sq' ? (
              <span
                className="w-3 h-3 rounded-[2px] border-[1.5px] border-[#050C18] shadow"
                style={{ backgroundColor: p.color }}
              />
            ) : (
              <span
                className="w-3 h-3 rounded-full border-[1.5px] border-[#050C18] shadow"
                style={{ backgroundColor: p.color }}
              />
            )}
            <span
              className="mt-0.5 px-1 py-0.5 rounded-[2px] bg-[#050C18]/92 border text-[8px] hextech-mono leading-none whitespace-nowrap text-[#F0E6D2]"
              style={{ borderColor: p.color }}
            >
              {p.text}
            </span>
          </div>
        );
      })}
    </MapLayerFrame>
  );

  const active = items.find((x) => x.id === laneTab) ?? items[0];

  return (
    <figure className="border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2 space-y-2">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Zoom reali sulla forma delle 3 corsie (map11.png non alterata)
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink">
          {slot.title}
        </figcaption>
        {!isPrint && (
          <div className="flex flex-wrap gap-1.5 no-print" role="tablist" aria-label="Scegli corsia">
            {items.map((it) => {
              const on = laneTab === it.id;
              return (
                <button
                  key={it.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setLaneTab(it.id)}
                  className={`px-2.5 py-1.5 rounded-xs border text-[11px] hextech-mono flex items-center gap-1.5 cursor-pointer transition-colors ${
                    on
                      ? 'bg-[#0A323C] border-[#0AC8B9] text-[#F0E6D2] font-semibold'
                      : 'bg-[#091428]/80 border-[#C89B3C]/25 text-[#B8C4D4] hover:border-[#C89B3C]/60'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-xs shrink-0 border border-black/30"
                    style={{ backgroundColor: it.color }}
                  />
                  {it.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {isPrint ? (
        <div className="grid grid-cols-3 print-grid-3 gap-3">
          {items.map((it) => (
            <div key={it.id} className="space-y-1.5">
              <div className="text-[10.5px] hextech-mono font-semibold text-[#0D589F]">
                {it.label} — {it.subtitle}
              </div>
              {renderCrop(it)}
              <p className="text-[10px] text-[#464F5E] leading-snug">{it.summary}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
          <div className="md:col-span-6">{renderCrop(active)}</div>
          <div className="md:col-span-6 space-y-2.5">
            <div className="rounded-xs border border-[#C89B3C]/25 bg-[#091428]/70 p-3 space-y-2">
              <div className="flex items-center gap-2 text-[11px] hextech-mono uppercase text-[#0AC8B9] font-semibold">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0 border border-black/30"
                  style={{ backgroundColor: active.color }}
                />
                {active.subtitle}
              </div>
              <p className="text-[12.5px] text-[#D9D2C0] leading-relaxed">
                <GlossaryText text={active.summary} />
              </p>
              <ul className="space-y-1 text-[12px] text-[#B8C4D4] list-disc pl-4">
                {active.points.map((pt, i) => (
                  <li key={i}>
                    <GlossaryText text={pt} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-02B · Connections: Lv.1 Defense Gates, Gank Paths & Mid Hub/Plants  */
/* -------------------------------------------------------------------------- */
function FigA102BConnections({ slot, isPrint }: { slot: LessonVisualSlotData; isPrint: boolean }) {
  const [mode, setMode] = useState<'lv1' | 'ganks' | 'hub'>('lv1');

  const modes: Array<{
    id: 'lv1' | 'ganks' | 'hub';
    label: string;
    title: string;
    summary: string;
    bullets: string[];
  }> = [
    {
      id: 'lv1',
      label: '1 · Difesa 0:00–0:50',
      title: 'I 3 varchi principali per lato prima dello spawn (0:55)',
      summary:
        'Appena esci dalla base non stare sotto torre: copri gli imbocchi che collegano fiume e giungla. Così vedi in tempo un Early invade o un Late invade (0:40–0:50) senza fare facecheck nei cespugli.',
      bullets: [
        'Blu: imbocco alto fiume (Gromp), centro fiume/Raptors e Tri-bush basso.',
        'Rosso: Tri-bush alto, centro fiume/Raptors e imbocco basso fiume.',
        'Rientra verso la corsia in tempo per l’arrivo dei minion (0:30 dalla base).',
      ],
    },
    {
      id: 'ganks',
      label: '2 · Ingressi gank',
      title: 'Le 3 porte reali da cui arriva un gank in corsia',
      summary:
        'Chi attacca una corsia arriva sempre da uno di tre varchi fissi: dal fiume frontale (turchese), alle spalle tramite Tri-bush o Raptors (rosso), oppure nascosto lungo i cespugli esterni della corsia stessa (arancione).',
      bullets: [
        'Fiume: la porta frontale, fermata con una Ward sull’imbocco.',
        'Tri-bush / Raptors: l’angolo alle spalle quando spingi sotto torre nemica.',
        'Lane bushes: ingresso silenzioso dentro i cespugli esterni se perdi il controllo.',
      ],
    },
    {
      id: 'hub',
      label: '3 · Snodo Mid e piante',
      title: 'La Mid Lane come crocevia + le 3 piante della giungla',
      summary:
        'Dalla Mid raggiungi con uguale velocità entrambe le fosse e le due corsie laterali. Blast Cone, Scryer’s Bloom e Honeyfruit aprono scorciatoie sopra i muri, rivelano cespugli bui o ti curano sul fiume.',
      bullets: [
        'Mid (~0:48–0:52 clash): circa 10 s prima di Top e Bot per ruotare sul fiume.',
        'Blast Cone (rosso): salta dentro o fuori dalle fosse senza passare dalla porta.',
        'Scryer’s Bloom (azzurro) + Honeyfruit (verde): visione sicura e cura rapida.',
      ],
    },
  ];

  const renderMap = (mId: 'lv1' | 'ganks' | 'hub') => (
    <MapLayerFrame>
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <marker id={`c2-arr-red-${mId}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 Z" fill={C.redBase} />
          </marker>
          <marker id={`c2-arr-teal-${mId}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 Z" fill={C.river} />
          </marker>
          <marker id={`c2-arr-orange-${mId}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 Z" fill={C.top} />
          </marker>
          <marker id={`c2-arr-white-${mId}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 Z" fill="#F8FAFC" />
          </marker>
        </defs>

        {mId === 'lv1' && (
          <>
            {/* Blue defense line & gates */}
            <path d="M 22 28 Q 38 48 75 78" fill="none" stroke={C.blueBase} strokeWidth="0.9" strokeDasharray="2 1.4" />
            <circle cx="24" cy="28" r="2.7" fill={C.blueBase} stroke="#050C18" strokeWidth="0.7" />
            <circle cx="43" cy="52" r="2.7" fill={C.blueBase} stroke="#050C18" strokeWidth="0.7" />
            <circle cx="76" cy="79" r="2.7" fill={C.blueBase} stroke="#050C18" strokeWidth="0.7" />
            {/* Red defense line & gates */}
            <path d="M 23 19 Q 59 45 77 72" fill="none" stroke={C.redBase} strokeWidth="0.9" strokeDasharray="2 1.4" />
            <circle cx="23" cy="19" r="2.7" fill={C.redBase} stroke="#050C18" strokeWidth="0.7" />
            <circle cx="57" cy="48" r="2.7" fill={C.redBase} stroke="#050C18" strokeWidth="0.7" />
            <circle cx="77" cy="72" r="2.7" fill={C.redBase} stroke="#050C18" strokeWidth="0.7" />
            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.55" textAnchor="middle">
              <rect x="7" y="21" width="26" height="4.8" rx="0.8" fill="#050C18" fillOpacity="0.9" stroke={C.blueBase} strokeWidth="0.4" />
              <text x="20" y="24.3" fill="#BFDBFE">3 varchi Blu</text>
              <rect x="64" y="64" width="28" height="4.8" rx="0.8" fill="#050C18" fillOpacity="0.9" stroke={C.redBase} strokeWidth="0.4" />
              <text x="78" y="67.3" fill="#FECACA">3 varchi Rossi</text>
            </g>
          </>
        )}

        {mId === 'ganks' && (
          <>
            {/* 3 classic gank entries shown clearly on Top & Bot without clutter */}
            <line x1="25" y1="26" x2="15" y2="15" stroke={C.river} strokeWidth="1.05" markerEnd={`url(#c2-arr-teal-${mId})`} />
            <line x1="25" y1="16" x2="18" y2="12" stroke={C.redBase} strokeWidth="1.05" markerEnd={`url(#c2-arr-red-${mId})`} />
            <path d="M 10 42 L 10 20" stroke={C.top} strokeWidth="0.95" strokeDasharray="1.8 1.2" markerEnd={`url(#c2-arr-orange-${mId})`} />

            {/* Bot examples */}
            <line x1="74" y1="73" x2="85" y2="85" stroke={C.river} strokeWidth="1.05" markerEnd={`url(#c2-arr-teal-${mId})`} />
            <line x1="75" y1="84" x2="82" y2="88" stroke={C.redBase} strokeWidth="1.05" markerEnd={`url(#c2-arr-red-${mId})`} />
            {/* Mid side raptor flank */}
            <line x1="45" y1="62" x2="49" y2="54" stroke={C.redBase} strokeWidth="0.95" markerEnd={`url(#c2-arr-red-${mId})`} />

            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.45" textAnchor="middle">
              <rect x="27" y="13" width="21" height="4.6" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.redBase} strokeWidth="0.4" />
              <text x="37.5" y="16.2" fill="#FECACA">Tri-bush</text>
              <rect x="25" y="25" width="16" height="4.6" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.river} strokeWidth="0.4" />
              <text x="33" y="28.2" fill="#99F6E4">Fiume</text>
              <rect x="13" y="34" width="22" height="4.6" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.top} strokeWidth="0.4" />
              <text x="24" y="37.2" fill="#FDBA74">Lane bush</text>
            </g>
          </>
        )}

        {mId === 'hub' && (
          <>
            {/* Mid hub radiating to both pits & sides */}
            <circle cx="50" cy="50" r="6" fill={C.mid} fillOpacity="0.22" stroke="#F8FAFC" strokeWidth="0.85" />
            <line x1="46" y1="45" x2="36" y2="33" stroke="#F8FAFC" strokeWidth="0.95" markerEnd={`url(#c2-arr-white-${mId})`} />
            <line x1="54" y1="55" x2="64" y2="67" stroke="#F8FAFC" strokeWidth="0.95" markerEnd={`url(#c2-arr-white-${mId})`} />
            <path d="M 45 48 Q 22 36 14 17" fill="none" stroke={C.top} strokeWidth="0.85" strokeDasharray="2 1.3" markerEnd={`url(#c2-arr-orange-${mId})`} />
            <path d="M 55 52 Q 78 64 86 83" fill="none" stroke={C.river} strokeWidth="0.85" strokeDasharray="2 1.3" markerEnd={`url(#c2-arr-teal-${mId})`} />

            {/* Plants key spots */}
            <circle cx="38" cy="25" r="2.2" fill={C.redBase} stroke="#050C18" strokeWidth="0.6" />
            <circle cx="61" cy="75" r="2.2" fill={C.redBase} stroke="#050C18" strokeWidth="0.6" />
            <circle cx="31" cy="40" r="2.2" fill={C.blueBase} stroke="#050C18" strokeWidth="0.6" />
            <circle cx="43" cy="40" r="2.1" fill={C.jungle} stroke="#050C18" strokeWidth="0.6" />

            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.35" textAnchor="middle">
              <rect x="39" y="19" width="23" height="4.4" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.redBase} strokeWidth="0.4" />
              <text x="50.5" y="22.1" fill="#FECACA">Blast Cone</text>
              <rect x="13" y="42" width="24" height="4.4" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.blueBase} strokeWidth="0.4" />
              <text x="25" y="45.1" fill="#BFDBFE">Scryer Bloom</text>
              <rect x="52" y="39" width="21" height="4.4" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.jungle} strokeWidth="0.4" />
              <text x="62.5" y="42.1" fill="#DCFCE7">Honeyfruit</text>
            </g>
          </>
        )}
      </svg>
    </MapLayerFrame>
  );

  const cur = modes.find((x) => x.id === mode) ?? modes[0];

  return (
    <figure className="border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2 space-y-2">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Collegamenti tra corsie, giungla e fiume
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink">
          {slot.title}
        </figcaption>
        {!isPrint && (
          <div className="flex flex-wrap gap-1.5 no-print" role="tablist" aria-label="Scegli vista collegamenti">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                onClick={() => setMode(m.id)}
                className={`px-2.5 py-1.5 rounded-xs border text-[11px] hextech-mono cursor-pointer transition-colors ${
                  mode === m.id
                    ? 'bg-[#0A323C] border-[#0AC8B9] text-[#F0E6D2] font-semibold'
                    : 'bg-[#091428]/80 border-[#C89B3C]/25 text-[#B8C4D4] hover:border-[#C89B3C]/60'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {isPrint ? (
        <div className="grid grid-cols-3 print-grid-3 gap-3">
          {modes.map((m) => (
            <div key={m.id} className="space-y-1.5">
              <div className="text-[10.5px] hextech-mono font-semibold text-[#0D589F]">{m.label}</div>
              {renderMap(m.id)}
              <p className="text-[10px] text-[#464F5E] leading-snug">{m.summary}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
          <div className="md:col-span-6">{renderMap(cur.id)}</div>
          <div className="md:col-span-6 space-y-2.5">
            <div className="rounded-xs border border-[#C89B3C]/25 bg-[#091428]/70 p-3 space-y-2">
              <div className="text-[12px] hextech-mono font-semibold text-[#0AC8B9]">{cur.title}</div>
              <p className="text-[12.5px] text-[#D9D2C0] leading-relaxed">
                <GlossaryText text={cur.summary} />
              </p>
              <ul className="space-y-1 text-[12px] text-[#B8C4D4] list-disc pl-4">
                {cur.bullets.map((b, i) => (
                  <li key={i}>
                    <GlossaryText text={b} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-02C · Blue vs Red Side Pit Asymmetry (Upper vs Lower Pit Crops)    */
/* -------------------------------------------------------------------------- */
function FigA102CPitAsymmetry({ slot }: { slot: LessonVisualSlotData }) {
  const topCrop = { x: 18, y: 14, w: 34, h: 34 };
  const botCrop = { x: 48, y: 52, w: 34, h: 34 };

  const topPit = cropPt(33.5, 29, topCrop);
  const topMouth = cropPt(29, 34, topCrop);
  const topCone = cropPt(38, 25, topCrop);

  const botPit = cropPt(66.5, 71, botCrop);
  const botMouth = cropPt(71, 66, botCrop);
  const botCone = cropPt(61, 75, botCrop);

  return (
    <figure className="border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Perché Blue Side e Red Side non entrano uguali nelle fosse
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink mt-0.5">
          {slot.title}
        </figcaption>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-3.5">
        {/* Upper Pit */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] hextech-mono font-semibold text-[#0AC8B9] print-blue uppercase">
            <img src={BARON_ICON} alt="" className="w-4 h-4 object-contain" />
            Fossa alta · Aperta verso Blu / Muro dietro Rosso
          </div>
          <MapLayerFrame viewBoxCrop={topCrop}>
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
              <path d={`M ${topPit.x - 10} ${topPit.y - 12} A 16 16 0 0 1 ${topPit.x + 14} ${topPit.y + 10}`} fill="none" stroke={C.redBase} strokeWidth="1.5" strokeDasharray="2.2 1.2" />
              <circle cx={topMouth.x} cy={topMouth.y} r="7" fill={C.blueBase} fillOpacity="0.28" stroke={C.blueBase} strokeWidth="1.1" />
            </svg>
            <BasePin x={topPit.x} y={topPit.y} label="Baron / Herald" color={C.river} icon={BARON_ICON} />
            <BasePin x={topMouth.x - 6} y={topMouth.y + 14} label="Bocca aperta (Blu)" color={C.blueBase} />
            <BasePin x={topCone.x + 4} y={topCone.y - 8} label="Muro + Blast Cone (Rosso)" color={C.redBase} />
          </MapLayerFrame>
          <p className="text-[11px] text-[#B8C4D4] print-muted leading-snug">
            <GlossaryText text="Il Blue Side entra dritto dal fiume; il Red Side ha il muro alle spalle (comodo per ward e Blast Cone da sopra, ma più chiuso se entra a piedi)." />
          </p>
        </div>

        {/* Lower Pit */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] hextech-mono font-semibold text-[#0AC8B9] print-blue uppercase">
            <img src={DRAGON_ICON} alt="" className="w-4 h-4 object-contain" />
            Fossa bassa · Aperta verso Rosso / Muro dietro Blu
          </div>
          <MapLayerFrame viewBoxCrop={botCrop}>
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
              <path d={`M ${botPit.x - 14} ${botPit.y - 10} A 16 16 0 0 0 ${botPit.x + 10} ${botPit.y + 12}`} fill="none" stroke={C.blueBase} strokeWidth="1.5" strokeDasharray="2.2 1.2" />
              <circle cx={botMouth.x} cy={botMouth.y} r="7" fill={C.redBase} fillOpacity="0.28" stroke={C.redBase} strokeWidth="1.1" />
            </svg>
            <BasePin x={botPit.x} y={botPit.y} label="Dragon / Elder" color={C.river} icon={DRAGON_ICON} />
            <BasePin x={botMouth.x + 6} y={botMouth.y - 14} label="Bocca aperta (Rosso)" color={C.redBase} />
            <BasePin x={botCone.x - 4} y={botCone.y + 8} label="Muro + Blast Cone (Blu)" color={C.blueBase} />
          </MapLayerFrame>
          <p className="text-[11px] text-[#B8C4D4] print-muted leading-snug">
            <GlossaryText text="Qui accade l’opposto: il Red Side cammina nella bocca del Drago dal fiume; il Blue Side controlla il muro posteriore con ward e salti." />
          </p>
        </div>
      </div>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* FIG-A1-02D · Territory & Connections Shift When T1 Towers Fall             */
/* -------------------------------------------------------------------------- */
function FigA102DTurretShift({ slot, isPrint }: { slot: LessonVisualSlotData; isPrint: boolean }) {
  const [step, setStep] = useState<'alive' | 'midDead' | 'sideDead'>('alive');

  const steps: Array<{
    id: 'alive' | 'midDead' | 'sideDead';
    label: string;
    title: string;
    summary: string;
    note: string;
  }> = [
    {
      id: 'alive',
      label: '1 · Tutte le T1 vive',
      title: 'Confini bloccati lungo il fiume',
      summary:
        'Finché le tue tre T1 (Top, Mid, Bot) sono in piedi, i quattro ingressi verso i tuoi campi sono protetti dalle torri. Per rubare campi nella tua giungla i nemici devono esporsi a lungo.',
      note: 'Stato iniziale (0:00–12:00 tipico): varchi sotto controllo.',
    },
    {
      id: 'midDead',
      label: '2 · Cade la T1 Mid',
      title: 'Si apre la porta centrale su entrambi i lati',
      summary:
        'Appena cade la T1 Mid Blu, i nemici spingono la Mid più avanti ed entrano direttamente da entrambi i lati dietro i Raptors e i Wolves, minacciando sia la parte alta sia quella bassa.',
      note: 'Priorità alta: proteggere e illuminare gli accessi vicino ai Raptors.',
    },
    {
      id: 'sideDead',
      label: '3 · Cade una T1 Side',
      title: 'Il confine sicuro arretra fino alla T2',
      summary:
        'Se perdi la T1 Bot Blu, tutto il quadrante inferiore Blu diventa terreno conteso: gli avversari entrano dal fiume e dal Tri-bush. Prima di spingere oltre la tua T2 controlla sempre la visione.',
      note: 'Dopo il crollo della T1 laterale non tagliare al buio dal Tri-bush.',
    },
  ];

  const renderStepMap = (id: 'alive' | 'midDead' | 'sideDead') => (
    <MapLayerFrame>
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <marker id={`t-red-${id}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 Z" fill={C.redBase} />
          </marker>
        </defs>

        {id === 'alive' && (
          <>
            {/* Stable defensive border for Blue side */}
            <path d="M 10 31 L 39.5 60.5 L 70.5 89.9" fill="none" stroke={C.blueBase} strokeWidth="1.2" strokeDasharray="2.5 1.4" />
            <circle cx="9.5" cy="31" r="2.6" fill={C.blueBase} stroke="#050C18" strokeWidth="0.7" />
            <circle cx="39.5" cy="60.5" r="2.6" fill={C.blueBase} stroke="#050C18" strokeWidth="0.7" />
            <circle cx="70.5" cy="89.9" r="2.6" fill={C.blueBase} stroke="#050C18" strokeWidth="0.7" />
            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.55" textAnchor="middle">
              <rect x="11" y="54" width="33" height="5" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.blueBase} strokeWidth="0.4" />
              <text x="27.5" y="57.4" fill="#BFDBFE">T1 vive · Confine sicuro</text>
            </g>
          </>
        )}

        {id === 'midDead' && (
          <>
            <path d="M 10 31 L 28 72 L 70.5 89.9" fill="none" stroke={C.blueBase} strokeWidth="1" strokeDasharray="2 1.4" opacity="0.85" />
            {/* Fallen T1 Mid X */}
            <circle cx="39.5" cy="60.5" r="3" fill={C.redBase} fillOpacity="0.35" stroke={C.redBase} strokeWidth="0.9" />
            <line x1="37.5" y1="58.5" x2="41.5" y2="62.5" stroke="#FECACA" strokeWidth="1.1" />
            <line x1="41.5" y1="58.5" x2="37.5" y2="62.5" stroke="#FECACA" strokeWidth="1.1" />
            {/* Enemy unlocks both Blue quadrants */}
            <line x1="44" y1="56" x2="29" y2="48" stroke={C.redBase} strokeWidth="1.1" markerEnd={`url(#t-red-${id})`} />
            <line x1="44" y1="58" x2="51" y2="71" stroke={C.redBase} strokeWidth="1.1" markerEnd={`url(#t-red-${id})`} />
            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.45" textAnchor="middle">
              <rect x="19" y="38" width="29" height="4.8" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.redBase} strokeWidth="0.4" />
              <text x="33.5" y="41.3" fill="#FECACA">Varchi aperti (T1 Mid)</text>
            </g>
          </>
        )}

        {id === 'sideDead' && (
          <>
            {/* Safe border pulled back to T2 Bot */}
            <path d="M 10 31 L 39.5 60.5 L 51 89.9" fill="none" stroke={C.blueBase} strokeWidth="1.1" strokeDasharray="2 1.4" />
            <circle cx="51" cy="89.9" r="2.6" fill={C.blueBase} stroke="#050C18" strokeWidth="0.7" />
            {/* Fallen T1 Bot X */}
            <circle cx="70.5" cy="89.9" r="3" fill={C.redBase} fillOpacity="0.35" stroke={C.redBase} strokeWidth="0.9" />
            <line x1="68.5" y1="87.9" x2="72.5" y2="91.9" stroke="#FECACA" strokeWidth="1.1" />
            <line x1="72.5" y1="87.9" x2="68.5" y2="91.9" stroke="#FECACA" strokeWidth="1.1" />
            {/* Red invading lower Blue quadrant */}
            <line x1="72" y1="73" x2="56" y2="75" stroke={C.redBase} strokeWidth="1.1" markerEnd={`url(#t-red-${id})`} />
            <line x1="77" y1="83" x2="62" y2="83" stroke={C.redBase} strokeWidth="1.1" markerEnd={`url(#t-red-${id})`} />
            <g fontFamily="IBM Plex Mono, monospace" fontWeight="700" fontSize="2.45" textAnchor="middle">
              <rect x="44" y="65" width="32" height="4.8" rx="0.8" fill="#050C18" fillOpacity="0.92" stroke={C.redBase} strokeWidth="0.4" />
              <text x="60" y="68.3" fill="#FECACA">Quadrante basso esposto</text>
            </g>
          </>
        )}
      </svg>
    </MapLayerFrame>
  );

  const cur = steps.find((s) => s.id === step) ?? steps[0];

  return (
    <figure className="border border-[#C89B3C]/40 bg-[#050C18]/85 print-callout-light rounded-xs p-3 sm:p-4 space-y-3">
      <div className="border-b border-[#C89B3C]/20 pb-2 space-y-2">
        <div className="text-[10px] hextech-mono uppercase tracking-[0.09em] text-[#C89B3C] print-gold font-semibold">
          Figura {slot.assetId} · Come si aprono i varchi quando cade una T1
        </div>
        <figcaption className="text-[13.5px] font-semibold text-[#F0E6D2] print-ink">
          {slot.title}
        </figcaption>
        {!isPrint && (
          <div className="flex flex-wrap gap-1.5 no-print" role="tablist" aria-label="Scegli stato delle torri">
            {steps.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={step === s.id}
                onClick={() => setStep(s.id)}
                className={`px-2.5 py-1.5 rounded-xs border text-[11px] hextech-mono cursor-pointer transition-colors ${
                  step === s.id
                    ? 'bg-[#0A323C] border-[#0AC8B9] text-[#F0E6D2] font-semibold'
                    : 'bg-[#091428]/80 border-[#C89B3C]/25 text-[#B8C4D4] hover:border-[#C89B3C]/60'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {isPrint ? (
        <div className="grid grid-cols-3 print-grid-3 gap-3">
          {steps.map((s) => (
            <div key={s.id} className="space-y-1.5">
              <div className="text-[10.5px] hextech-mono font-semibold text-[#0D589F]">{s.label}</div>
              {renderStepMap(s.id)}
              <p className="text-[10px] text-[#464F5E] leading-snug">{s.summary}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
          <div className="md:col-span-6">{renderStepMap(cur.id)}</div>
          <div className="md:col-span-6 space-y-2.5">
            <div className="rounded-xs border border-[#C89B3C]/25 bg-[#091428]/70 p-3 space-y-2">
              <div className="text-[12px] hextech-mono font-semibold text-[#0AC8B9]">{cur.title}</div>
              <p className="text-[12.5px] text-[#D9D2C0] leading-relaxed">
                <GlossaryText text={cur.summary} />
              </p>
              <div className="pt-1.5 border-t border-[#C89B3C]/15 text-[11.5px] text-[#B8C4D4]">
                <strong className="text-[#F0E6D2]">Regola pratica:</strong> {cur.note}
              </div>
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}

export function LessonVisualSlot({
  slot,
  isPrint = false,
}: {
  slot: LessonVisualSlotData;
  isPrint?: boolean;
}) {
  const key = slot.assetId.toUpperCase();
  if (key === 'FIG-A1-01A' || key === 'FIG-A1-01') {
    return <FigA101AExplorer slot={slot} isPrint={isPrint} />;
  }
  if (key === 'FIG-A1-01B') return <FigA101BBases slot={slot} />;
  if (key === 'FIG-A1-01C') return <FigA101CLanes slot={slot} />;
  if (key === 'FIG-A1-01D') return <FigA101DJungle slot={slot} isPrint={isPrint} />;
  if (key === 'FIG-A1-01E') return <FigA101ERiverPits slot={slot} />;
  if (key === 'FIG-A1-01F') return <FigA101FPhases slot={slot} isPrint={isPrint} />;

  // A1.02 Visual Plates
  if (key === 'FIG-A1-02A' || key === 'FIG-A1-02') {
    return <FigA102ALaneGeometry slot={slot} isPrint={isPrint} />;
  }
  if (key === 'FIG-A1-02B') return <FigA102BConnections slot={slot} isPrint={isPrint} />;
  if (key === 'FIG-A1-02C') return <FigA102CPitAsymmetry slot={slot} />;
  if (key === 'FIG-A1-02D') return <FigA102DTurretShift slot={slot} isPrint={isPrint} />;

  return (
    <div className="border border-[#C89B3C]/35 bg-[#050C18]/75 print-callout-light rounded-xs p-3 space-y-1">
      <div className="flex items-center justify-between gap-2 text-[10.5px] hextech-mono uppercase tracking-[0.08em] text-[#C89B3C] print-gold font-semibold">
        <span>Schema tattico · {slot.assetId}</span>
        <span>Layer asset §10.7</span>
      </div>
      <div className="text-[13px] font-semibold text-[#F0E6D2] print-ink">{slot.title}</div>
      {slot.caption && (
        <p className="text-[12px] print-p-small text-[#B8C4D4] print-muted">{slot.caption}</p>
      )}
    </div>
  );
}

