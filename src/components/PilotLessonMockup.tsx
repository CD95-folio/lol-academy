import { useState } from 'react';
import { Eye, EyeOff, Printer, ChevronDown } from 'lucide-react';

interface DotMinion {
  x: number;
  y: number;
  team: 'blue' | 'red';
  cannon?: boolean;
}

interface ChampPin {
  x: number;
  y: number;
  team: 'blue' | 'red';
  icon: string;
  alt: string;
  faded?: boolean;
  recall?: boolean;
}

interface WaveStage {
  id: string;
  step: string;
  shortTitle: string;
  title: string;
  windowLabel: string;
  xpStatus: string;
  waveState: string;
  objective: string;
  risk: string;
  explanation: string;
  cropStyle?: React.CSSProperties;
  turretRange?: { w: string; h: string };
  turret: { x: number; y: number; team: 'blue' | 'red' };
  champs: ChampPin[];
  minions: DotMinion[];
  ward?: { x: number; y: number };
  arrow?: { x1: number; y1: number; x2: number; y2: number; color: string };
  recallItems?: Array<{ name: string; gold: string; img: string }>;
}

interface KeywordItem {
  term: string;
  def: string;
  stageIndex?: number;
}

interface FaqItem {
  q: string;
  a: string;
}

const LESSON_META = {
  brandPlaceholder: 'LoL Academy',
  sealPlaceholder: 'LOGO / BOLLINO',
  id: 'PILOT-A6',
  displayId: 'Lezione Pilota · A06',
  shortTitle: 'Prime 4 wave',
  title: 'Come gestire le prime 4 wave (e cosa fare dopo)',
  level: 'Base–Intermedio',
  patchStamp: 'Scritta e verificata: Season 2026 · Patch 26.1 (nota 26.24)',
  shortPatch: 'Patch 26.1 (nota 26.24)',
  updatedAt: '30 dic 2026',
  canonicalPath: '?lesson=PILOT-A6',
};

const DDRAGON_VER = '16.24.1';
const MAP_URL = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/map/map11.png`;
const HERO_SPLASH_URL = 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Darius_0.jpg';
const DARIUS_ICON = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/champion/Darius.png`;
const GAREN_ICON = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/champion/Garen.png`;
const LEESIN_ICON = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/champion/LeeSin.png`;
const TOWER_ICON =
  'https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/icon_ui_tower_minimap.png';
const WARD_ICON = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/item/3340.png`;
const CONTROL_WARD_ICON = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/item/2055.png`;
const DORAN_BLADE_ICON = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/item/1055.png`;
const PICKAXE_ICON = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/item/1037.png`;
const BOOTS_ICON = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VER}/img/item/1001.png`;

// Exact pixel-verified unrotated, unmirrored crops on map11.png (512x512):
// - Red-side Top T1 (horizontal top edge): x=22..192 (170px), y=10..95 (85px) -> 2:1
// - Blue-side Top T1 (vertical left edge): x=10..190 (180px), y=88..178 (90px) -> 2:1
// NEVER mirror, rotate, or warp the official map.
const STRIP_STYLE = {
  width: '301.18%',
  height: 'auto',
  left: '-12.94%',
  top: '-11.76%',
  filter: 'blur(0.45px) brightness(0.92)',
} as const;

const BLUE_TOP_FREEZE_STYLE = {
  width: '284.44%',
  height: 'auto',
  left: '-5.56%',
  top: '-97.78%',
  filter: 'blur(0.45px) brightness(0.92)',
} as const;

// Patch 26.1 verified spawn: 1st wave at 0:30, then every 30s (1:00, 1:30, 2:00).
const WAVE_STAGES: WaveStage[] = [
  {
    id: 'slow-push',
    step: '01',
    shortTitle: 'Slow Push',
    title: 'Wave 1–2 · Fai crescere la tua wave',
    windowLabel: 'spawn 0:30 / 1:00',
    xpStatus: 'Liv. 2 sul 1° minion della 2ª wave (280 XP)',
    waveState: 'Tieni 2–3 minion blu in più del nemico',
    objective: 'Arrivare al Liv. 2 prima e sommare le wave 1, 2 e 3',
    risk: 'Stai avanzando verso il fiume: sei più esposto ai gank',
    explanation:
      'Non spingere tutto subito: fai solo last-hit tenendo 2–3 minion blu in più dei rossi. Così la 1ª wave non si schianta da sola e si unisce alla 2ª. Appena muore il primo minion della 2ª wave sei Liv. 2 prima del nemico e controlli tu la corsia.',
    turret: { x: 82.1, y: 32.9, team: 'red' },
    champs: [
      { x: 34.5, y: 45.5, team: 'blue', icon: DARIUS_ICON, alt: 'Darius (Blu)' },
      { x: 62.5, y: 33.5, team: 'red', icon: GAREN_ICON, alt: 'Garen (Rosso)' },
      { x: 47.0, y: 73.5, team: 'red', icon: LEESIN_ICON, alt: 'Lee Sin (Rosso)' },
    ],
    minions: [
      { x: 41.2, y: 38.5, team: 'blue' },
      { x: 41.2, y: 44.5, team: 'blue' },
      { x: 43.2, y: 41.2, team: 'blue' },
      { x: 44.5, y: 36.2, team: 'blue' },
      { x: 45.2, y: 41.8, team: 'blue' },
      { x: 45.8, y: 46.8, team: 'blue' },
      { x: 52.2, y: 34.8, team: 'red' },
      { x: 52.8, y: 40.5, team: 'red' },
      { x: 54.5, y: 37.2, team: 'red' },
    ],
    arrow: { x1: 40, y1: 21, x2: 59, y2: 19, color: '#2B9BFF' },
  },
  {
    id: 'crash',
    step: '02',
    shortTitle: 'Crash Wave 3',
    title: 'Wave 3 · Spingi tutto sotto torre',
    windowLabel: 'cannon spawn 1:30',
    xpStatus: 'Liv. 3 sui primi minion della 3ª wave (660 XP)',
    waveState: 'Ondata blu + cannone dentro il cerchio della torre rossa',
    objective: 'Far prendere i colpi della torre a tutta la tua wave',
    risk: 'Se i minion si fermano fuori dal cerchio, il nemico li congela',
    explanation:
      'Quando arriva il cannone, uccidi in fretta i minion rossi così la tua grossa ondata entra tutta nel raggio di tiro della torre nemica. Il cannone regge molti colpi di torre e tiene il nemico bloccato a raccogliere: ti guadagni tempo gratis per tornare in base o aiutare nel fiume.',
    turret: { x: 82.1, y: 32.9, team: 'red' },
    champs: [
      { x: 56.0, y: 33.2, team: 'blue', icon: DARIUS_ICON, alt: 'Darius (Blu)' },
      { x: 92.2, y: 33.8, team: 'red', icon: GAREN_ICON, alt: 'Garen (Rosso)' },
    ],
    minions: [
      { x: 66.2, y: 29.2, team: 'blue' },
      { x: 66.8, y: 36.8, team: 'blue' },
      { x: 70.0, y: 33.0, team: 'blue', cannon: true },
      { x: 72.5, y: 28.2, team: 'blue' },
      { x: 73.2, y: 37.4, team: 'blue' },
      { x: 75.8, y: 31.2, team: 'blue' },
      { x: 75.8, y: 36.2, team: 'blue' },
      { x: 86.2, y: 41.2, team: 'red' },
      { x: 87.2, y: 34.8, team: 'red' },
    ],
    arrow: { x1: 58, y1: 19, x2: 74, y2: 19, color: '#F0E6D2' },
  },
  {
    id: 'recall-bounce',
    step: '03',
    shortTitle: 'Recall & Bounce',
    title: 'Cheater Recall · Base gratis e ritorno',
    windowLabel: 'post-crash Wave 3',
    xpStatus: 'Torni con un oggetto in più e senza perdere XP',
    waveState: 'La nuova wave rossa torna indietro verso la tua torre blu',
    objective: 'Fai recall subito, compra in 2 secondi e rientra subito in lane',
    risk: 'Se resti fermo in negozio perdi la wave che sta tornando',
    explanation:
      'Appena la torre rossa spara ai tuoi minion, fai recall da un punto sicuro. Mentre compri un oggetto piccolo (es. Doran’s Blade, Boots o una Control Ward), la nuova wave rossa cammina da sola verso la tua torre (bounce). Quando torni in lane raccogli al sicuro e sei più forte di chi non è tornato.',
    turret: { x: 82.1, y: 32.9, team: 'red' },
    ward: { x: 46.0, y: 72.0 },
    champs: [
      {
        x: 24.5,
        y: 54.0,
        team: 'blue',
        icon: DARIUS_ICON,
        alt: 'Darius in recall (Blu)',
        faded: true,
        recall: true,
      },
      { x: 68.0, y: 33.2, team: 'red', icon: GAREN_ICON, alt: 'Garen (Rosso)' },
    ],
    minions: [
      { x: 42.5, y: 41.0, team: 'blue' },
      { x: 44.0, y: 45.2, team: 'blue' },
      { x: 54.5, y: 34.5, team: 'red' },
      { x: 54.5, y: 40.5, team: 'red' },
      { x: 57.8, y: 36.2, team: 'red', cannon: true },
      { x: 60.2, y: 31.5, team: 'red' },
      { x: 60.8, y: 36.8, team: 'red' },
      { x: 61.5, y: 41.8, team: 'red' },
    ],
    arrow: { x1: 63, y1: 19, x2: 43, y2: 23, color: '#E84057' },
    recallItems: [
      { name: "Doran's Blade", gold: '450g', img: DORAN_BLADE_ICON },
      { name: 'Pickaxe', gold: '875g', img: PICKAXE_ICON },
      { name: 'Boots', gold: '300g', img: BOOTS_ICON },
      { name: 'Control Ward', gold: '75g', img: CONTROL_WARD_ICON },
    ],
  },
  {
    id: 'freeze',
    step: '04',
    shortTitle: 'Freeze',
    title: 'Wave 4+ · Blocca la wave vicino a casa',
    windowLabel: 'dopo la 4ª wave',
    xpStatus: 'Il nemico perde oro e XP e deve scoprirsi per farmare',
    waveState: 'Lasci vivi 3–4 minion rossi fuori dal tiro della tua T1 Blu',
    objective: 'Fai solo last-hit fuori dalla torre · chiama il jungler se vuoi killare',
    risk: 'Se non hai abbastanza HP, il nemico può spingere e romperti il blocco',
    explanation:
      'Quando rientri con l’oggetto nuovo, ferma 3–4 minion rossi appena fuori dal cerchio della tua torre blu (non farli colpire dalla torre!). Fai solo l’ultimo colpo per l’oro: la wave resta ferma lì. Il nemico deve camminare avanti senza sicurezza per prendere XP ed è un bersaglio facile per il tuo jungler.',
    // Real unmirrored, unrotated Blue-side Top T1 crop (x=10..190, y=88..178 on map11.png)
    cropStyle: BLUE_TOP_FREEZE_STYLE,
    turretRange: { w: '29.7%', h: '59.3%' },
    turret: { x: 17.8, y: 77.8, team: 'blue' },
    ward: { x: 43.0, y: 14.0 },
    champs: [
      { x: 16.5, y: 56.0, team: 'blue', icon: DARIUS_ICON, alt: 'Darius (Blu)' },
      { x: 28.5, y: 16.0, team: 'red', icon: GAREN_ICON, alt: 'Garen (Rosso)' },
      { x: 48.0, y: 26.0, team: 'blue', icon: LEESIN_ICON, alt: 'Lee Sin (Blu)' },
    ],
    minions: [
      { x: 16.5, y: 44.0, team: 'blue' },
      { x: 20.5, y: 44.5, team: 'blue' },
      { x: 18.0, y: 32.0, team: 'red' },
      { x: 22.5, y: 31.5, team: 'red' },
      { x: 27.0, y: 31.0, team: 'red' },
      { x: 19.5, y: 25.0, team: 'red' },
      { x: 24.0, y: 24.5, team: 'red' },
      { x: 28.5, y: 24.0, team: 'red' },
    ],
    arrow: { x1: 43.5, y1: 24.0, x2: 33.5, y2: 18.5, color: '#2B9BFF' },
  },
];

const KEYWORDS: KeywordItem[] = [
  { term: 'Slow push', def: 'Tieni 2–3 minion tuoi in più così le ondate si sommano lentamente.', stageIndex: 0 },
  { term: 'Fast push', def: 'Pulisci i minion nemici il più in fretta possibile per arrivare sotto torre.' },
  { term: 'Crash', def: 'I tuoi minion entrano tutti nel cerchio di tiro della torre avversaria.', stageIndex: 1 },
  { term: 'Bounce', def: 'Dopo un crash pulito, la wave successiva del nemico torna da sola verso la tua torre.', stageIndex: 2 },
  { term: 'Cheater recall', def: 'Recall subito dopo il crash della 3ª wave per tornare con un oggetto in più senza perdere XP.', stageIndex: 2 },
  { term: 'Freeze', def: 'Fermi 3–4 minion nemici appena fuori dal tiro della tua torre e fai solo last-hit.', stageIndex: 3 },
  { term: 'Last-hit', def: 'Dare solo l’ultimo colpo al minion per prendere l’oro senza spingere la wave.' },
  { term: 'Tempo', def: 'Secondi liberi che ottieni mentre il nemico deve restare sotto torre a farmare.' },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Quando arriva il Liv. 2 e il Liv. 3 in solo lane rispetto alla Bot Lane?',
    a: 'In Top e Mid (solo lane) fai Liv. 2 sul 1° minion della 2ª wave (280 XP) e Liv. 3 sui primi minion della 3ª wave (660 XP). In Bot Lane (XP divisa in due, ~65% ciascuno) il Liv. 2 arriva durante la 2ª wave e il Liv. 3 tra la 3ª e la 4ª wave.',
  },
  {
    q: 'Perché fermare la wave fuori dalla torre nemica è peggio che non spingere?',
    a: 'Perché lasci al nemico esattamente ciò che vuole: la linea ferma vicino alla sua torre, dove lui prende oro ed XP al sicuro e tu devi stare scoperto davanti al fiume se vuoi farmare.',
  },
  {
    q: 'Dopo la 4ª wave il piano è sempre fare freeze?',
    a: 'No. Puoi congelare se sei più forte o vuoi giocare sicuro da weakside. Se invece vuoi aiutare il jungler (Grubs/Drago) o fare un altro recall, ti conviene accumulare una nuova wave con cannone e spingerla sotto torre.',
  },
  {
    q: 'E se il nemico si mette a spingere forte al Liv. 1 e non riesco a fare slow push?',
    a: 'Non perdere metà vita per lottare contro una wave più grande: proteggi l’XP, accetta di lasciare la priorità e aspetta che i minion entrino sotto la tua torre per raccogliere in sicurezza.',
  },
];

const SOURCE_LINKS = [
  {
    label: 'AloisNL (YouTube — video laning verificato)',
    url: 'https://www.youtube.com/watch?v=4_LjLmvBWTg',
  },
  {
    label: 'Official Community LoL Wiki (XP, raggio 1500, minion)',
    url: 'https://wiki.leagueoflegends.com/en-us/',
  },
  {
    label: 'Riot Games — Note Patch 26.24 (IT)',
    url: 'https://www.leagueoflegends.com/it-it/news/game-updates/league-of-legends-patch-26-24-notes/',
  },
  {
    label: 'Riot Games Data Dragon (versions.json · 16.24.1)',
    url: 'https://ddragon.leagueoflegends.com/api/versions.json',
  },
  {
    label: 'We Teach League (YouTube)',
    url: 'https://www.youtube.com/@WeTeachLeague',
  },
  {
    label: 'Coach Chippys (YouTube)',
    url: 'https://www.youtube.com/@CoachChippys',
  },
  {
    label: 'Coach Curtis (YouTube)',
    url: 'https://www.youtube.com/@CoachCurtis',
  },
  {
    label: 'Mobalytics — Wave Management',
    url: 'https://mobalytics.gg/blog/wave-management/',
  },
];

function WaveBoard({ stage, printMode = false }: { stage: WaveStage; printMode?: boolean }) {
  return (
    <div className="hextech-map-stage relative w-full aspect-[2/1] overflow-hidden border border-[#785A28] bg-[#010A13]">
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src={MAP_URL}
          alt={`Corsia Top — ${stage.title}`}
          referrerPolicy="no-referrer"
          className="hextech-map-img absolute max-w-none"
          style={stage.cropStyle ?? STRIP_STYLE}
        />
      </div>

      {/* True turret attack range ring (775u circle scaled to the active unmirrored crop) */}
      <div
        aria-hidden="true"
        className={`absolute rounded-full border-2 border-dashed -translate-x-1/2 -translate-y-1/2 pointer-events-none ${
          stage.turret.team === 'blue' ? 'border-[#2B9BFF]/85' : 'border-[#E84057]/85'
        }`}
        style={{
          left: `${stage.turret.x}%`,
          top: `${stage.turret.y}%`,
          width: stage.turretRange?.w ?? '31.2%',
          height: stage.turretRange?.h ?? '62.4%',
        }}
      />

      {stage.arrow && (
        <svg
          viewBox="0 0 100 50"
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45))' }}
          aria-hidden="true"
        >
          <defs>
            <marker
              id={`ah-${printMode ? 'p-' : 's-'}${stage.id}`}
              markerWidth="3.8"
              markerHeight="3.8"
              refX="2.8"
              refY="1.9"
              orient="auto"
            >
              <polygon points="0 0, 3.8 1.9, 0 3.8" fill={stage.arrow.color} />
            </marker>
          </defs>
          <line
            x1={stage.arrow.x1}
            y1={stage.arrow.y1 * 0.5}
            x2={stage.arrow.x2}
            y2={stage.arrow.y2 * 0.5}
            stroke={stage.arrow.color}
            strokeWidth={printMode ? '1.1' : '0.95'}
            strokeLinecap="round"
            markerEnd={`url(#ah-${printMode ? 'p-' : 's-'}${stage.id})`}
          />
        </svg>
      )}

      <img
        src={TOWER_ICON}
        alt={stage.turret.team === 'blue' ? 'Torre Blu' : 'Torre Rossa'}
        referrerPolicy="no-referrer"
        className={`absolute -translate-x-1/2 -translate-y-1/2 object-contain pointer-events-none ${
          printMode ? 'w-7 h-7' : 'w-6 h-6 sm:w-8 sm:h-8'
        } ${stage.turret.team === 'blue' ? 'lol-tower-blue' : 'lol-tower-red'}`}
        style={{ left: `${stage.turret.x}%`, top: `${stage.turret.y}%` }}
      />

      {stage.minions.map((m, idx) => (
        <span
          key={`${stage.id}-m-${idx}`}
          aria-hidden="true"
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none ${
            m.cannon
              ? printMode
                ? 'w-3.5 h-3.5 border-[1.5px] border-[#C89B3C]'
                : 'w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-[#C89B3C] shadow-[0_1px_4px_rgba(0,0,0,0.85)]'
              : printMode
                ? 'w-2 h-2 border border-[#010A13]'
                : 'w-2 h-2 sm:w-2.5 sm:h-2.5 border border-[#010A13] shadow-[0_1px_2px_rgba(0,0,0,0.8)]'
          } ${m.team === 'blue' ? 'bg-[#2B9BFF]' : 'bg-[#E84057]'}`}
          style={{ left: `${m.x}%`, top: `${m.y}%` }}
        />
      ))}

      {stage.ward && (
        <img
          src={WARD_ICON}
          alt="Ward Blu"
          referrerPolicy="no-referrer"
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#2B9BFF] bg-[#010A13] pointer-events-none ${
            printMode ? 'w-5 h-5' : 'w-5 h-5 sm:w-6 sm:h-6'
          }`}
          style={{ left: `${stage.ward.x}%`, top: `${stage.ward.y}%` }}
        />
      )}

      {stage.champs.map((ch) => (
        <div
          key={ch.alt}
          className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none ${
            ch.faded ? 'opacity-65' : ''
          }`}
          style={{ left: `${ch.x}%`, top: `${ch.y}%` }}
        >
          <img
            src={ch.icon}
            alt={ch.alt}
            referrerPolicy="no-referrer"
            className={`rounded-full border-2 bg-[#010A13] object-cover ${
              printMode ? 'w-7 h-7' : 'w-7 h-7 sm:w-9 sm:h-9 shadow-[0_2px_6px_rgba(0,0,0,0.85)]'
            } ${ch.team === 'blue' ? 'border-[#2B9BFF]' : 'border-[#E84057]'}`}
          />
          {ch.recall && (
            <span
              aria-label="In recall"
              className={`absolute -bottom-1 -right-1 rounded-full bg-[#0A323C] border border-[#2B9BFF] text-[#F0E6D2] font-bold flex items-center justify-center ${
                printMode ? 'w-3 h-3 text-[7px]' : 'w-3.5 h-3.5 text-[8px]'
              }`}
            >
              B
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function PilotLessonMockup() {
  const [stageIndex, setStageIndex] = useState(0);
  const [showFigure, setShowFigure] = useState(true);
  const [heroFailed, setHeroFailed] = useState(false);
  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const stage = WAVE_STAGES[stageIndex];
  const lessonUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}${LESSON_META.canonicalPath}`
      : `https://example.invalid/${LESSON_META.canonicalPath}`;

  // Dynamic CSS @page margin boxes driven LIVE from LESSON_META (updates automatically on every lesson edit)
  const dynamicPrintCss = `@media print {
    @page {
      @top-left {
        content: ${JSON.stringify(`[${LESSON_META.sealPlaceholder}] · ${LESSON_META.brandPlaceholder} · ${LESSON_META.id} — ${LESSON_META.shortTitle}`)};
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 7pt;
        color: #5b6270;
        border-bottom: 0.5pt solid #d4c49c;
        padding-bottom: 1.5mm;
        vertical-align: bottom;
        white-space: nowrap;
      }
      @top-right {
        content: ${JSON.stringify(`${LESSON_META.level} · ${LESSON_META.shortPatch}`)};
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 7pt;
        color: #7d5b14;
        border-bottom: 0.5pt solid #d4c49c;
        padding-bottom: 1.5mm;
        vertical-align: bottom;
        white-space: nowrap;
      }
      @bottom-left {
        content: ${JSON.stringify(`© ${LESSON_META.brandPlaceholder} [${LESSON_META.sealPlaceholder}] · Agg. ${LESSON_META.updatedAt} · Testo originale; asset Riot Games`)};
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 6.8pt;
        color: #5b6270;
        border-top: 0.5pt solid #d4c49c;
        padding-top: 2mm;
        vertical-align: top;
        white-space: nowrap;
      }
    }
  }`;

  const handleKeywordClick = (item: KeywordItem) => {
    setSelectedKeyword((prev) => (prev === item.term ? null : item.term));
    if (typeof item.stageIndex === 'number') {
      setStageIndex(item.stageIndex);
      if (!showFigure) setShowFigure(true);
    }
  };

  return (
    <div className="space-y-4">
      <style>{dynamicPrintCss}</style>

      {/* Compact review bar outside printable sheet */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="text-xs text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Modello Lezione v9 (stampa PDF live + applicabilità a due fasce):
          </span>{' '}
          header/footer PDF aggiornati live dai metadati con slot <em>Logo / Bollino</em> e link
          cliccabile alla pagina, e scheda applicabilità staccata tra{' '}
          <strong>Via principale</strong> (blu) e <strong>Piano alternativo opposto</strong>{' '}
          (ambra caldo, non errore).
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowFigure((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            {showFigure ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showFigure ? 'Nascondi schema' : 'Mostra schema'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-[#0A323C] text-[#F0E6D2] border border-[#C89B3C]/70 hover:bg-[#0E4350] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5 text-[#C89B3C]" />
            Stampa / Salva PDF
          </button>
        </div>
      </div>

      {/* Hextech Lesson Article */}
      <article className="hextech-lesson rounded-md overflow-hidden">
        {/* Print-only live masthead with Logo/Seal Placeholder & Clickable Lesson URL */}
        <div className="print-only mb-1.5 px-2.5 py-1.5 border border-[#b39248] bg-[#fcfaf4]">
          <div className="flex items-center justify-between gap-3 text-[8.5px] leading-tight">
            <div className="flex items-center gap-2 min-w-0">
              <div className="hextech-seal-slot shrink-0 px-2 py-1 text-[7.5px] hextech-mono font-semibold uppercase tracking-[0.08em] rounded-xs">
                {LESSON_META.sealPlaceholder}
              </div>
              <div className="min-w-0">
                <div className="font-semibold print-ink truncate">
                  {LESSON_META.brandPlaceholder} · {LESSON_META.id} ({LESSON_META.level})
                </div>
                <div className="print-muted">
                  Scheda live aggiornata al {LESSON_META.updatedAt} · {LESSON_META.shortPatch}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[7.5px] uppercase tracking-[0.06em] print-gold font-semibold">
                Pagina online della lezione
              </div>
              <a
                href={lessonUrl}
                className="hextech-mono text-[8px] print-blue underline break-all"
              >
                {lessonUrl}
              </a>
            </div>
          </div>
        </div>

        {/* Hero */}
        <header className="hextech-hero relative overflow-hidden border-b border-[#785A28]/80 px-5 sm:px-10 py-8 sm:py-10">
          {!heroFailed && (
            <img
              src={HERO_SPLASH_URL}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setHeroFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-[72%_22%] opacity-[0.22] pointer-events-none select-none"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#010A13]/95 via-[#091428]/88 to-[#091428]/65 pointer-events-none"
          />
          <div className="relative max-w-3xl space-y-2.5 print:space-y-1.5">
            <div className="space-y-0.5 text-[11px] print:text-[9.5px] uppercase tracking-[0.15em] text-[#C89B3C] font-semibold">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span>{LESSON_META.displayId}</span>
                <span aria-hidden="true" className="text-[#785A28]">
                  ·
                </span>
                <span>Livello: {LESSON_META.level}</span>
              </div>
              <div>{LESSON_META.patchStamp}</div>
            </div>
            <div className="text-[12px] print:text-[10px] text-[#D9D2C0]">
              <strong className="text-[#F0E6D2]">Fascia d&apos;uso:</strong> fondamentale insegnato
              dai coach a tutti i rank (da Ferro a Challenger; nessuna soglia Elo rigida fissata
              dalle fonti — rende di più appena impari il last-hit pulito).
            </div>

            <h1 className="hextech-display text-2xl sm:text-4xl font-semibold tracking-[0.03em] leading-[1.2] text-[#F0E6D2]">
              {LESSON_META.title}
            </h1>

            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#D9D2C0] max-w-[66ch]">
              Come accumulare le prime ondate, spingere sotto torre al momento giusto, tornare in
              base gratis e capire subito cosa fare se qualcosa va storto.
            </p>
          </div>
        </header>

        {/* Body Content — Essential & practical FIRST, secondary reference AT THE BOTTOM */}
        <div className="hextech-body px-4 sm:px-10 py-7 sm:py-9 space-y-9 sm:space-y-11 print:space-y-3 max-w-[1040px] mx-auto">
          {/* 1. Core Summary + 4-part Applicability Guide */}
          <section className="space-y-3 print:space-y-2 print-avoid-break">
            <h2 className="hextech-display text-sm sm:text-base uppercase tracking-[0.12em] text-[#C89B3C] print-gold font-semibold">
              1 · L&apos;idea in parole semplici
            </h2>
            <p className="text-[15.5px] leading-[1.7] print:text-[12px] print:leading-[1.45] text-[#E6E0D0] print-ink max-w-[74ch]">
              Le prime wave decidono chi comanda la corsia senza bisogno di fare giocate difficili.
              In pratica fai quasi sempre questo giro: <strong>tieni 2–3 minion in più</strong> sulle
              prime due wave per prendere il <strong>Liv. 2 per primo</strong>, spingi tutta la{' '}
              <strong>3ª wave con il cannone dentro la torre nemica</strong>, poi{' '}
              <strong>torni in base</strong> mentre la nuova wave avversaria torna da sola verso di
              te.
            </p>
            {/* Two visually distinct bands: Primary Path (blue) ABOVE Alternative Opposite Strategy (warm amber, NOT an error) */}
            <div className="space-y-2.5 print:space-y-1.5 text-[13.5px] leading-[1.5] print:text-[10px] print:leading-[1.32] text-[#D9D2C0] print-ink">
              {/* Band 1 — Positive / Primary Strategy */}
              <div className="hextech-band-primary rounded-xs p-3 print:px-2.5 print:py-1.5 space-y-1.5 print:space-y-1">
                <div className="flex items-center justify-between gap-2 border-b border-[#2B9BFF]/25 print:border-[#7ea6d1]/50 pb-1 print:pb-0.5">
                  <span className="text-[10.5px] print:text-[8.5px] hextech-mono uppercase tracking-[0.11em] font-semibold text-[#5CC0FF] print-blue">
                    + Via principale · Quando applicare questa strategia
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 print:gap-2.5">
                  <div>
                    <div className="text-[10.5px] print:text-[8.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                      A cosa serve
                    </div>
                    Arrivare prima al Liv. 2, fare un recall sicuro senza perdere XP e rientrare in
                    lane con un oggetto in più e la wave già dalla tua parte.
                  </div>
                  <div className="md:border-l md:border-[#2B9BFF]/25 md:print:border-[#7ea6d1]/50 md:pl-3 md:print:pl-2.5">
                    <div className="text-[10.5px] print:text-[8.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                      Quando puoi usarla
                    </div>
                    Quando nei primi livelli sei forte quanto (o più di) chi hai davanti, riesci a
                    toccare i minion senza perdere metà vita e sai dove si trova il jungler nemico.
                  </div>
                </div>
              </div>

              {/* Explicit non-judgmental separator */}
              <div className="flex items-center gap-2 py-0.5 print:py-0" aria-hidden="true">
                <span className="h-px flex-1 bg-[#E6A23C]/40 print:bg-[#d49b63]/70" />
                <span className="text-[9.5px] print:text-[7.5px] hextech-mono uppercase tracking-[0.12em] hextech-alt-label font-semibold whitespace-nowrap">
                  ↓ Oppure · Strategia opposta (non sbagliata, ma piano alternativo) ↓
                </span>
                <span className="h-px flex-1 bg-[#E6A23C]/40 print:bg-[#d49b63]/70" />
              </div>

              {/* Band 2 — Opposite / Alternative Valid Strategy */}
              <div className="hextech-band-alt rounded-xs p-3 print:px-2.5 print:py-1.5 space-y-1.5 print:space-y-1">
                <div className="flex items-center justify-between gap-2 border-b border-[#E6A23C]/30 print:border-[#d49b63]/55 pb-1 print:pb-0.5">
                  <span className="text-[10.5px] print:text-[8.5px] hextech-mono uppercase tracking-[0.11em] font-semibold hextech-alt-label">
                    ⇄ Piano alternativo · Quando cambiare approccio
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 print:gap-2.5">
                  <div>
                    <div className="text-[10.5px] print:text-[8.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                      Quando NON si applica
                    </div>
                    Se usi un campione debole nei primi livelli (es. scaling in un matchup perso
                    early), se il nemico spinge molto più forte o se rischi il gank senza visione.
                  </div>
                  <div className="md:border-l md:border-[#E6A23C]/30 md:print:border-[#d49b63]/55 md:pl-3 md:print:pl-2.5">
                    <div className="text-[10.5px] print:text-[8.5px] hextech-mono uppercase tracking-[0.08em] font-semibold text-[#F0E6D2] print-ink mb-0.5">
                      Cosa fai invece
                    </div>
                    Lascia la priorità al nemico, non forzare trade in mezzo a troppi minion
                    avversari: stai nel raggio XP, lascia arrivare la wave sotto la tua torre e
                    raccogli al sicuro finché il matchup gira o arriva il jungler.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Interactive Tactical Board (Screen) */}
          {showFigure && (
            <section className="no-print space-y-4">
              <div className="hextech-divider">
                <span className="hextech-diamond" />
                <h2 className="hextech-display text-sm sm:text-base uppercase tracking-[0.12em] text-[#C89B3C] font-semibold text-center">
                  2 · Schema Tattico (Top Lane — mappa originale)
                </h2>
                <span className="hextech-diamond" />
              </div>

              <div className="hextech-frame hextech-corners p-3 sm:p-5 space-y-4">
                <div
                  className="grid grid-cols-2 lg:grid-cols-4 gap-2"
                  role="tablist"
                  aria-label="Fasi delle prime 4 wave"
                >
                  {WAVE_STAGES.map((s, idx) => {
                    const active = idx === stageIndex;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStageIndex(idx)}
                        className={`text-left px-3 py-2 border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0A323C] border-[#C89B3C] text-[#F0E6D2]'
                            : 'bg-[#06111F]/80 border-[#785A28]/45 text-[#A09B8C] hover:border-[#C89B3C]/65 hover:text-[#D9D2C0]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[10px] hextech-mono uppercase tracking-[0.04em]">
                          <span className={active ? 'text-[#5CC0FF]' : 'text-[#785A28]'}>
                            {s.step}
                          </span>
                          <span>{s.windowLabel}</span>
                        </div>
                        <div className="mt-0.5 text-xs font-semibold leading-snug">
                          {s.shortTitle}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <WaveBoard stage={stage} />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-2 border-t border-[#785A28]/35">
                  <div className="md:col-span-6 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] hextech-mono uppercase tracking-[0.1em] text-[#C89B3C]">
                      <span>Passo {stage.step} / 04</span>
                      <span>{stage.windowLabel}</span>
                    </div>
                    <h3 className="hextech-display text-lg sm:text-xl font-semibold text-[#F0E6D2] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-[15px] leading-[1.68] text-[#D9D2C0] pt-1">
                      {stage.explanation}
                    </p>
                  </div>

                  <div className="md:col-span-6 space-y-3">
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="space-y-0.5">
                        <dt className="text-[10.5px] uppercase tracking-[0.1em] text-[#A09B8C]">
                          Livello / XP
                        </dt>
                        <dd className="font-semibold text-[#5CC0FF]">{stage.xpStatus}</dd>
                      </div>
                      <div className="space-y-0.5">
                        <dt className="text-[10.5px] uppercase tracking-[0.1em] text-[#A09B8C]">
                          Come deve stare la wave
                        </dt>
                        <dd className="text-[#F0E6D2]">{stage.waveState}</dd>
                      </div>
                      <div className="space-y-0.5">
                        <dt className="text-[10.5px] uppercase tracking-[0.1em] text-[#A09B8C]">
                          Cosa vuoi ottenere
                        </dt>
                        <dd className="text-[#D9D2C0]">{stage.objective}</dd>
                      </div>
                      <div className="space-y-0.5">
                        <dt className="text-[10.5px] uppercase tracking-[0.1em] text-[#A09B8C]">
                          Attenzione a
                        </dt>
                        <dd className="text-[#FF7A8B]">{stage.risk}</dd>
                      </div>
                    </dl>

                    {stage.recallItems && (
                      <div className="pt-2 border-t border-[#785A28]/35 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {stage.recallItems.map((it) => (
                          <div
                            key={it.name}
                            className="flex items-center gap-2 p-1.5 border border-[#785A28]/40 bg-[#06111F]/70"
                          >
                            <img
                              src={it.img}
                              alt={it.name}
                              referrerPolicy="no-referrer"
                              className="w-6 h-6 rounded-sm border border-[#C89B3C]/45 shrink-0"
                            />
                            <div className="min-w-0 leading-tight">
                              <div className="text-[11px] font-medium text-[#F0E6D2] truncate">
                                {it.name}
                              </div>
                              <div className="text-[10px] hextech-mono text-[#C89B3C]">
                                {it.gold}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 3. Essential Tables: Wave Timers (Patch 26.1) + XP Thresholds */}
          <section className="space-y-4 print:space-y-2 print-avoid-break">
            <h2 className="hextech-display text-sm sm:text-base uppercase tracking-[0.12em] text-[#C89B3C] print-gold font-semibold">
              <span className="no-print">3</span>
              <span className="print-only-inline">2</span> · Timer delle wave (Patch 26.1) e soglie di livello
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:gap-2.5">
              <div className="hextech-frame print-table-wrap overflow-x-auto">
                <table className="print-tight-table w-full text-left border-collapse text-[13.5px]">
                  <thead>
                    <tr className="border-b border-[#C89B3C]/40 bg-[#0A2633]/75 text-[#F0E6D2]">
                      <th className="py-2.5 px-3 hextech-display text-xs uppercase tracking-[0.06em] font-semibold">
                        Momento (Season 2026)
                      </th>
                      <th className="py-2.5 px-3 hextech-display text-xs uppercase tracking-[0.06em] font-semibold">
                        Mid
                      </th>
                      <th className="py-2.5 px-3 hextech-display text-xs uppercase tracking-[0.06em] font-semibold">
                        Top / Bot
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#785A28]/25 text-[#D9D2C0] print-ink">
                    <tr>
                      <td className="py-2 px-3 font-semibold">Spawn 1ª wave</td>
                      <td className="py-2 px-3 hextech-mono print-blue text-[#5CC0FF]">0:30</td>
                      <td className="py-2 px-3 hextech-mono print-blue text-[#5CC0FF]">0:30</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3">Incontro al centro (1ª wave)</td>
                      <td className="py-2 px-3 hextech-mono">~0:48–0:52</td>
                      <td className="py-2 px-3 hextech-mono">~0:58–1:02</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3">Crash naturale senza tocchi</td>
                      <td className="py-2 px-3 hextech-mono">~1:15–1:20</td>
                      <td className="py-2 px-3 hextech-mono">~1:25–1:35</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3">Intervallo spawn</td>
                      <td colSpan={2} className="py-2 px-3 hextech-mono">
                        30s (→ 25s da 14:00 · 20s da 30:00)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="hextech-frame print-table-wrap overflow-x-auto">
                <table className="print-tight-table w-full text-left border-collapse text-[13.5px]">
                  <thead>
                    <tr className="border-b border-[#C89B3C]/40 bg-[#0A2633]/75 text-[#F0E6D2]">
                      <th className="py-2.5 px-3 hextech-display text-xs uppercase tracking-[0.06em] font-semibold">
                        Livello
                      </th>
                      <th className="py-2.5 px-3 hextech-display text-xs uppercase tracking-[0.06em] font-semibold">
                        XP
                      </th>
                      <th className="py-2.5 px-3 hextech-display text-xs uppercase tracking-[0.06em] font-semibold">
                        Solo (Top/Mid)
                      </th>
                      <th className="py-2.5 px-3 hextech-display text-xs uppercase tracking-[0.06em] font-semibold">
                        Duo (Bot)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#785A28]/25 text-[#D9D2C0] print-ink">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold whitespace-nowrap">Liv. 2</td>
                      <td className="py-2.5 px-3 hextech-mono font-semibold text-[#5CC0FF] print-blue whitespace-nowrap">
                        280 XP
                      </td>
                      <td className="py-2.5 px-3">1° minion della 2ª wave</td>
                      <td className="py-2.5 px-3">Durante la 2ª wave</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold whitespace-nowrap">Liv. 3</td>
                      <td className="py-2.5 px-3 hextech-mono font-semibold text-[#C89B3C] print-gold whitespace-nowrap">
                        660 XP
                      </td>
                      <td className="py-2.5 px-3">Primi minion della 3ª wave</td>
                      <td className="py-2.5 px-3">Tra la 3ª e la 4ª wave</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 4. Practical Comparison in PLAIN, CLEAR ITALIAN */}
          <section className="space-y-4 print:space-y-2 print-avoid-break">
            <h2 className="hextech-display text-sm sm:text-base uppercase tracking-[0.12em] text-[#C89B3C] print-gold font-semibold">
              <span className="no-print">4</span>
              <span className="print-only-inline">3</span> · Esempio pratico: cosa funziona e dove ci si brucia
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:gap-2.5">
              <div className="hextech-frame p-5 print:p-3 space-y-2 print:space-y-1">
                <div className="hextech-display text-xs uppercase tracking-[0.12em] text-[#2B9BFF] print-blue font-semibold">
                  Fatto bene · Top Lane
                </div>
                <p className="text-[15px] leading-[1.68] print:text-[11px] print:leading-[1.4] text-[#D9D2C0] print-ink">
                  Arrivi al Liv. 2 sul primo minion della 2ª wave. Sulla 3ª (col cannone) finisci in
                  fretta i minion rossi finché la tua wave entra tutta sotto la torre nemica. Fai
                  recall subito, compri una <strong>Doran&apos;s Blade</strong> o gli{' '}
                  <strong>Boots</strong> e torni di corsa: la wave rossa sta già arrivando sotto la
                  tua torre. Non hai perso XP e ora hai un oggetto in più.
                </p>
              </div>
              <div className="hextech-frame p-5 print:p-3 space-y-2 print:space-y-1">
                <div className="hextech-display text-xs uppercase tracking-[0.12em] text-[#E84057] print-red font-semibold">
                  Errore classico · Recall fatto troppo presto
                </div>
                <p className="text-[15px] leading-[1.68] print:text-[11px] print:leading-[1.4] text-[#D9D2C0] print-ink">
                  Spinti i minion solo fino a metà corsia, fai recall con la wave fermata{' '}
                  <strong>fuori dal tiro della torre nemica</strong>. Mentre sei in base il nemico
                  ha tutto il tempo di fare una delle due cose peggiori: o blocca i tuoi minion lì
                  davanti per non farti più toccare farm, oppure spinge tutto sotto la tua torre così
                  quando torni hai perso 1–2 wave intere di oro ed XP (e magari una piastra).
                </p>
              </div>
            </div>
          </section>

          {/* Dedicated A4 Print Page 2 — All 4 horizontal map boards */}
          {showFigure && (
            <section className="print-only hextech-page-break space-y-3">
              <div className="hextech-divider mb-3">
                <span className="hextech-diamond" />
                <h2 className="hextech-display text-sm uppercase tracking-[0.12em] print-gold font-semibold text-center">
                  4 · Schema Tattico — Prime 4 Wave in Top Lane
                </h2>
                <span className="hextech-diamond" />
              </div>

              <div className="space-y-3">
                {WAVE_STAGES.map((s) => (
                  <div
                    key={`print-${s.id}`}
                    className="hextech-frame p-3 grid grid-cols-12 gap-4 items-center"
                  >
                    <div className="col-span-7">
                      <WaveBoard stage={s} printMode />
                    </div>
                    <div className="col-span-5 space-y-1.5">
                      <div className="flex items-center justify-between text-[9px] hextech-mono uppercase tracking-[0.06em] print-gold font-semibold">
                        <span>Passo {s.step} / 04</span>
                        <span>{s.windowLabel}</span>
                      </div>
                      <h3 className="hextech-display text-[13px] font-semibold print-ink leading-tight">
                        {s.title}
                      </h3>
                      <p className="text-[10px] leading-[1.45] print-ink">{s.explanation}</p>
                      <div className="pt-1 border-t border-[#b39248]/40 space-y-0.5 text-[9.5px] leading-snug">
                        <div>
                          <strong className="print-blue">Livello:</strong>{' '}
                          <span className="print-ink">{s.xpStatus}</span>
                        </div>
                        <div>
                          <strong className="print-red">Attenzione:</strong>{' '}
                          <span className="print-muted">{s.risk}</span>
                        </div>
                      </div>
                      {s.recallItems && (
                        <div className="pt-1 grid grid-cols-2 gap-1">
                          {s.recallItems.map((it) => (
                            <div
                              key={it.name}
                              className="print-item-chip flex items-center gap-1.5 px-1.5 py-1 border rounded-xs"
                            >
                              <img
                                src={it.img}
                                alt={it.name}
                                referrerPolicy="no-referrer"
                                className="w-4 h-4 rounded-xs border border-[#9d7a32] shrink-0"
                              />
                              <span className="text-[9px] font-semibold print-ink truncate">
                                {it.name} <span className="hextech-mono print-gold">{it.gold}</span>
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-center print-muted pt-1">
                Blu (#2B9BFF) contro Rosso (#E84057) · Punto medio = minion · Punto grande bordato
                oro = cannone · Linea tratteggiata = raggio torre (775u).
              </p>
            </section>
          )}

          {/* 5. After Wave 4 & What to do when it goes wrong */}
          <section className="hextech-page-break space-y-4 print-avoid-break print:space-y-2.5">
            <h2 className="hextech-display text-sm sm:text-base uppercase tracking-[0.12em] text-[#C89B3C] print-gold font-semibold">
              5 · Dopo la 4ª wave e «Cosa fare se va male»
            </h2>
            <p className="text-[15px] leading-[1.68] print:text-[12.5px] print:leading-[1.45] text-[#D9D2C0] print-ink max-w-[76ch]">
              Chiuso il primo giro (wave 1–4), scegli in base alla partita: puoi{' '}
              <strong>congelare</strong> la wave fuori dalla tua torre per far rischiare il nemico,
              oppure <strong>accumulare un&apos;altra ondata con cannone</strong> per tornare in
              base o aiutare il tuo jungler su Grubs/Drago.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 print:gap-2 text-[14.5px] leading-[1.6] print:text-[11px] print:leading-[1.38] text-[#D9D2C0] print-ink">
              <div className="hextech-frame p-4 print:p-2.5 space-y-1">
                <div className="font-semibold text-[#FF7A8B] print-red">
                  Se muori mentre provi a fare il push
                </div>
                <p>
                  Non rientrare di corsa per cercare subito rivincita: accetta i minion già persi,
                  non bruciare Teleport su una wave ormai compromessa e aspetta sotto torre che la
                  linea torni verso di te difendendo l&apos;XP.
                </p>
              </div>
              <div className="hextech-frame p-4 print:p-2.5 space-y-1">
                <div className="font-semibold text-[#FF7A8B] print-red">
                  Se il nemico ti ferma la wave davanti alla sua torre
                </div>
                <p>
                  Non camminare avanti da solo per un singolo minion se rischi di morire. Stai nel
                  raggio XP, usa abilità a distanza per sfoltire oppure chiedi al jungler di
                  spingerla insieme sotto torre per resettare la corsia.
                </p>
              </div>
              <div className="hextech-frame p-4 print:p-2.5 space-y-1">
                <div className="font-semibold text-[#FF7A8B] print-red">
                  Se arriva il jungler nemico mentre stai spingendo
                </div>
                <p>
                  Non provare a finire la wave se stai per morire: scappa subito o accetta il trade
                  1v1 solo se hai vantaggio netto di livello. Dopo un gank subito, dai per scontato
                  che possa tornare se sei senza Flash o ward.
                </p>
              </div>
              <div className="hextech-frame p-4 print:p-2.5 space-y-1">
                <div className="font-semibold text-[#FF7A8B] print-red">
                  Se rientri tardi dalla base e hai minion sotto torre
                </div>
                <p>
                  Non bruciare Flash né mezzo HP per salvare 2 minion ranged. Raccogli l&apos;XP,
                  sopravvivi alla wave sotto torre e aspetta che la linea rimbalzi di nuovo dalla
                  tua parte.
                </p>
              </div>
            </div>
            <div className="hextech-frame p-3.5 print:p-2.5 text-[13.5px] print:text-[10.5px] leading-[1.5] text-[#C8C2B4] print-ink">
              <strong className="text-[#5CC0FF] print-blue">
                Prossimi passi (per non appesantire questa lezione base):
              </strong>{' '}
              <strong>A6.06–07</strong> <em>(Base–Intermedio)</em> Freeze difensivo/offensivo (es.
              tenere ferma la wave per favorire un gank) · <strong>A8.04–05</strong>{' '}
              <em>(Intermedio)</em> Pathing e preparazione gank · <strong>A9.03–04</strong>{' '}
              <em>(Intermedio)</em> Timer recall e reset sincronizzati · <strong>A7.05–06</strong>{' '}
              <em>(Base–Intermedio)</em> Visione e rimozione ward.
            </div>
          </section>

          {/* 6. Video gratuito */}
          <section className="hextech-frame p-4 sm:p-5 print:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 print-avoid-break">
            <div className="space-y-1 min-w-0">
              <div className="text-[10.5px] hextech-mono uppercase tracking-[0.12em] text-[#C89B3C] print-gold font-semibold">
                Video gratuito di approfondimento · Canale primario
              </div>
              <div className="text-[14px] font-semibold text-[#F0E6D2] print-ink">
                AloisNL — The ONLY Laning guide you&apos;ll EVER need (Beginner to Challenger)
              </div>
              <div className="text-[12px] text-[#C8C2B4] print-muted">
                Minutaggi utili: <span className="hextech-mono">0:34</span> fondamentali ·{' '}
                <span className="hextech-mono">1:34</span> 2nd Wave Crash ·{' '}
                <span className="hextech-mono">7:20</span> 3rd Wave Crash ·{' '}
                <span className="hextech-mono">13:40</span> 4th Wave Crash
              </div>
              <a
                href="https://www.youtube.com/watch?v=4_LjLmvBWTg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[11px] hextech-mono text-[#5CC0FF] print-blue underline break-all"
              >
                https://www.youtube.com/watch?v=4_LjLmvBWTg
              </a>
            </div>
            <a
              href="https://www.youtube.com/watch?v=4_LjLmvBWTg"
              target="_blank"
              rel="noopener noreferrer"
              className="no-print shrink-0 inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-[#F0E6D2] bg-[#0A323C] hover:bg-[#0E4350] border border-[#C89B3C]/70 rounded-sm whitespace-nowrap"
            >
              Apri video su YouTube
            </a>
          </section>

          {/* 7. SECONDARY SECTION AT THE BOTTOM: FAQ (with answers!), Exercise, Objectives & Glossary */}
          <section className="space-y-6 pt-2 border-t border-[#785A28]/45 print:space-y-3 print:border-t-0 print:pt-0">
            <div className="space-y-3 print-avoid-break print:space-y-2">
              <h2 className="hextech-display text-xs sm:text-sm uppercase tracking-[0.12em] text-[#C89B3C] print-gold font-semibold">
                Domande frequenti (FAQ con risposte)
              </h2>
              <div className="space-y-2 print:space-y-1.5">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="hextech-frame overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-4 py-3 print:py-1.5 print:px-3 text-left flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <span className="text-[14px] print:text-[12px] font-semibold text-[#F0E6D2] print-ink">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`no-print w-4 h-4 shrink-0 text-[#C89B3C] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <div
                        className={`${isOpen ? 'block' : 'hidden print-only'} px-4 pb-3 print:px-3 print:pb-2 print:pt-1.5 text-[14px] print:text-[11.5px] leading-[1.6] print:leading-[1.42] text-[#C8C2B4] print-ink border-t border-[#785A28]/25 pt-2.5`}
                      >
                        {item.a}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="hextech-page-break grid grid-cols-1 md:grid-cols-12 gap-5 print:gap-3 print-avoid-break">
              <div className="md:col-span-5 hextech-frame p-4 space-y-2">
                <h3 className="hextech-display text-xs uppercase tracking-[0.1em] text-[#2B9BFF] print-blue font-semibold">
                  Esercizio veloce (3 replay)
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#C8C2B4] print-ink">
                  Apri 3 tue partite recenti e guarda dove è finita la 3ª wave (col cannone): è
                  entrata davvero dentro il cerchio della torre nemica oppure si è fermata fuori?
                  Controlla anche chi ha toccato per primo il Liv. 2 e il Liv. 3.
                </p>
              </div>
              <div className="md:col-span-7 hextech-frame p-4 space-y-2">
                <h3 className="hextech-display text-xs uppercase tracking-[0.1em] text-[#C89B3C] print-gold font-semibold">
                  Obiettivi di questa lezione (riepilogo)
                </h3>
                <ul className="space-y-1 text-[13.5px] leading-[1.5] text-[#D9D2C0] print-ink list-disc pl-4">
                  <li>Capire la differenza tra Liv. 2 / Liv. 3 in solo lane e Bot Lane.</li>
                  <li>Fare il crash della 3ª wave senza lasciarla fermare davanti alla torre.</li>
                  <li>Sapere cosa fare se il nemico blocca la linea o arriva il jungler.</li>
                </ul>
              </div>
            </div>

            {/* Quick Glossary (moved to bottom as requested!) */}
            <div className="hextech-frame p-4 space-y-3 print-avoid-break">
              <h3 className="hextech-display text-xs uppercase tracking-[0.1em] text-[#C89B3C] print-gold font-semibold">
                Glossario rapido
                <span className="no-print"> (clicca un termine per vedere la fase nello schema)</span>
              </h3>
              <div className="no-print flex flex-wrap gap-2">
                {KEYWORDS.map((item) => {
                  const active = selectedKeyword === item.term;
                  return (
                    <button
                      key={item.term}
                      type="button"
                      data-active={active}
                      onClick={() => handleKeywordClick(item)}
                      className="hextech-keyword cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rotate-45 ${
                          active ? 'bg-[#F0E6D2]' : 'bg-[#C89B3C]'
                        }`}
                      />
                      <span>{item.term}</span>
                    </button>
                  );
                })}
              </div>
              {selectedKeyword && (
                <div className="no-print pt-2 border-t border-[#785A28]/35 text-sm text-[#D9D2C0]">
                  <span className="font-semibold text-[#C89B3C]">{selectedKeyword}:</span>{' '}
                  {KEYWORDS.find((k) => k.term === selectedKeyword)?.def}
                </div>
              )}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-1">
                {KEYWORDS.map((item) => (
                  <div
                    key={`gl-${item.term}`}
                    className="pb-1.5 border-b border-[#785A28]/25 text-[12px] leading-snug"
                  >
                    <dt className="hextech-term inline mr-1.5">{item.term}:</dt>
                    <dd className="inline text-[#C8C2B4] print-muted">{item.def}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Footer: Clickable real source links + Season note + Riot attribution */}
          <footer className="pt-5 border-t border-[#785A28]/55 space-y-3 print-avoid-break">
            <h2 className="hextech-display text-xs uppercase tracking-[0.14em] text-[#C89B3C] print-gold font-semibold">
              Fonti verificabili (clicca per aprire), correzioni e nota Season 2026
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs leading-relaxed">
              {SOURCE_LINKS.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5CC0FF] print-blue underline hover:text-[#F0E6D2] break-words"
                  >
                    {src.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-[11.5px] leading-relaxed text-[#A09B8C] print-muted">
              <strong className="text-[#D9D2C0] print-ink">Correzioni / Season 2026:</strong> spawn
              1ª wave aggiornato a <span className="hextech-mono">0:30</span> (Patch 26.1) · Liv. 3
              Bot Lane confermato tra 3ª e 4ª wave · 5 piastre da 120g su T1/T2/T3, Baron 20:00,{' '}
              <em>Crystalline Overgrowth</em>.
            </p>
            <p className="text-[11px] text-[#7F7A6D] print-muted">
              Mappa, ritratti campioni, oggetti e icone appartengono a Riot Games (Data Dragon
              &amp; CommunityDragon, policy <em>Legal Jibber Jabber</em>). Testo originale e
              impaginazione didattica riservati all&apos;autore.
            </p>
            <div className="print-only pt-2 border-t border-[#d4c49c]">
              <div className="flex items-center justify-between gap-3 text-[8.5px]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="hextech-seal-slot px-2 py-0.5 text-[7.5px] hextech-mono font-semibold uppercase tracking-[0.08em] rounded-xs shrink-0">
                    {LESSON_META.sealPlaceholder}
                  </span>
                  <span className="print-muted truncate">
                    {LESSON_META.brandPlaceholder} · {LESSON_META.id} · Verificata{' '}
                    {LESSON_META.shortPatch} · Agg. {LESSON_META.updatedAt}
                  </span>
                </div>
                <a href={lessonUrl} className="hextech-mono text-[8px] print-blue underline shrink-0">
                  {lessonUrl}
                </a>
              </div>
            </div>
          </footer>
        </div>
      </article>
    </div>
  );
}
