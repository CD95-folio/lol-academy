import {
  type CSSProperties,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  PRINT_CONFIG,
  type PrintConfig,
  getUsableBodyHeightMm,
  getUsableWidthMm,
  getWatermarkPrimaryText,
  mmToPx,
  resolveContactUrl,
  resolveLessonUrl,
} from '../config/printConfig';
import { type PackedPage, packBlocksIntoPages } from '../utils/printPagination';

export interface LessonPrintMeta {
  id: string;
  shortTitle: string;
  level: string;
  shortPatch: string;
  updatedAt: string;
  canonicalPath: string;
}

export interface PrintableBlock {
  id: string;
  /** Contenuto principale (usato su schermo e, se manca `printNode`, anche in stampa). */
  node: ReactNode;
  /** Variante opzionale per la sola stampa PDF (es. FAQ espanse o ID SVG univoci). */
  printNode?: ReactNode;
  /** Se true, il blocco compare solo nel PDF A4 stampato. */
  printOnly?: boolean;
  /** Se true, il blocco compare solo sul web interattivo (es. scheda a tab). */
  screenOnly?: boolean;
  /** Forza un'interruzione di pagina prima del blocco (facoltativo, es. tavola tattica dedicata). */
  forceBreakBefore?: boolean;
  /** Impedisce che un titolo/intestazione resti orfano a fine pagina senza il blocco successivo. */
  keepWithNext?: boolean;
  /** Classi opzionali applicate al solo contenitore web (mai nel PDF). */
  screenClassName?: string;
}

export function BrandCrest({
  size = 26,
  config = PRINT_CONFIG,
}: {
  size?: number;
  config?: PrintConfig;
}) {
  if (config.brand.logoSrc) {
    return (
      <img
        src={config.brand.logoSrc}
        alt={config.brand.logoAlt}
        width={size}
        height={size}
        className="shrink-0 object-contain"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="shrink-0"
    >
      <polygon
        points="18,2 32,10 32,26 18,34 4,26 4,10"
        fill="#091428"
        stroke="#C89B3C"
        strokeWidth="2"
      />
      <polygon
        points="18,5.5 28.8,11.8 28.8,24.2 18,30.5 7.2,24.2 7.2,11.8"
        fill="none"
        stroke="#F0E6D2"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <text
        x="18"
        y="22.5"
        textAnchor="middle"
        fill="#F0E6D2"
        fontFamily="Cinzel, Georgia, serif"
        fontSize="12"
        fontWeight="700"
        letterSpacing="0.8"
      >
        {config.brand.monogram}
      </text>
    </svg>
  );
}

export function PrintWatermark({
  lessonId,
  sheetKey,
  config = PRINT_CONFIG,
}: {
  lessonId: string;
  sheetKey: string | number;
  config?: PrintConfig;
}) {
  if (!config.watermark.enabled) return null;

  const patternId = `brand-wm-${lessonId.replace(/[^a-zA-Z0-9_-]/g, '')}-${sheetKey}`;
  const wm = config.watermark;

  return (
    <svg
      className="print-watermark"
      aria-hidden="true"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={patternId}
          width={wm.tileWidth}
          height={wm.tileHeight}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${wm.angleDeg})`}
        >
          <text
            x="16"
            y="58"
            fill={wm.primaryColor}
            fillOpacity={wm.primaryOpacity}
            fontFamily="Cinzel, Georgia, serif"
            fontSize="12.5"
            fontWeight="700"
            letterSpacing="1.6"
          >
            {getWatermarkPrimaryText(lessonId, config)}
          </text>
          <text
            x="24"
            y="74"
            fill={wm.secondaryColor}
            fillOpacity={wm.secondaryOpacity}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7.4"
            letterSpacing="0.9"
          >
            {wm.secondaryText}
          </text>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

function PrintSheetHeader({
  meta,
  lessonUrl,
  config,
}: {
  meta: LessonPrintMeta;
  lessonUrl: string;
  config: PrintConfig;
}) {
  return (
    <div className="print-sheet-header" aria-hidden="true">
      <div className="flex items-center gap-2.5 min-w-0">
        <BrandCrest size={25} config={config} />
        <div className="min-w-0 leading-tight">
          <div className="flex items-center gap-2">
            <span className="hextech-display text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#091428]">
              {config.brand.name}
            </span>
            <span className="w-px h-3 bg-[#C89B3C]" />
            <span className="text-[9.2px] font-semibold text-[#2d3544] truncate">
              {meta.id} · {meta.shortTitle}
            </span>
          </div>
          <div className="hextech-mono text-[6.7px] uppercase tracking-[0.08em] text-[#7d5b14] mt-0.5">
            {meta.level} · {meta.shortPatch}
          </div>
        </div>
      </div>
      <div className="text-right shrink-0 leading-tight">
        <a
          href={lessonUrl}
          className="text-[8.2px] font-medium text-[#0D589F] underline underline-offset-2"
        >
          {config.brand.onlineLinkLabel}
        </a>
        <div className="hextech-mono text-[6.7px] text-[#5b6270] mt-0.5">
          Agg. {meta.updatedAt}
        </div>
      </div>
    </div>
  );
}

function PrintSheetFooter({
  pageNumber,
  totalPages,
  lessonUrl,
  contactUrl,
  config,
}: {
  pageNumber: number;
  totalPages: number;
  lessonUrl: string;
  contactUrl: string;
  config: PrintConfig;
}) {
  return (
    <div className="print-sheet-footer" aria-hidden="true">
      <div className="flex items-center gap-2 min-w-0 leading-[1.35]">
        <BrandCrest size={20} config={config} />
        <div className="text-[8px] text-[#3f4756]">
          <span className="hextech-display font-bold tracking-[0.05em] text-[#091428]">
            © {config.brand.copyrightYear} {config.brand.copyrightHolder}
          </span>{' '}
          · {config.brand.rightsLine}
          <div className="text-[7.2px] text-[#565e6d]">{config.brand.personalUseNote}</div>
        </div>
      </div>
      <div className="flex items-center gap-4 shrink-0 leading-[1.35]">
        <div className="text-right">
          <div className="text-[7.2px] font-semibold text-[#7d5b14] uppercase tracking-[0.07em]">
            {config.brand.contactLabel}
          </div>
          <a
            href={contactUrl || lessonUrl}
            className="text-[7.6px] text-[#0D589F] underline underline-offset-2"
          >
            {config.brand.contactLinkLabel}
          </a>
        </div>
        <div className="pl-3 border-l border-[#C89B3C]/65 hextech-display text-[8.5px] font-bold tracking-[0.1em] text-[#7d5b14] whitespace-nowrap">
          PAG. {pageNumber} / {totalPages}
        </div>
      </div>
    </div>
  );
}

interface PrintableLessonProps {
  meta: LessonPrintMeta;
  blocks: readonly PrintableBlock[];
  config?: PrintConfig;
  /** Permette di ricevere il numero di pagine calcolato live e la funzione di stampa sicura. */
  renderToolbar?: (ctx: { pageCount: number; triggerPrint: () => void }) => ReactNode;
  /** Chiave che forza il ricalcolo dell'impaginazione (es. toggle schema o stato dinamico). */
  layoutKey?: string | number;
  /** Se true, evita il bordo esterno attorno ai blocchi web (evita cornice nella cornice). */
  frameless?: boolean;
}

/**
 * Motore di stampa riutilizzabile per tutte le lezioni del manuale (2, 4, 7+ pagine).
 *
 * 1. A schermo mostra il flusso web normale (solo i blocchi non `printOnly`).
 * 2. Misura l'altezza reale di ogni blocco stampabile dentro una sandbox fuori schermo larga `188 mm`.
 * 3. Usa `packBlocksIntoPages` per distribuire i blocchi su fogli A4 espliciti senza buchi né tagli.
 * 4. Applica header, footer brandizzati, numerazione `PAG. X / N` e watermark vettoriale su ogni foglio.
 */
export function PrintableLesson({
  meta,
  blocks,
  config = PRINT_CONFIG,
  renderToolbar,
  layoutKey,
  frameless = false,
}: PrintableLessonProps) {
  const measureRef = useRef<HTMLDivElement | null>(null);
  const screenBlocks = useMemo(() => blocks.filter((b) => !b.printOnly), [blocks]);
  const printBlocks = useMemo(() => blocks.filter((b) => !b.screenOnly), [blocks]);

  const blockMap = useMemo(() => {
    const map = new Map<string, PrintableBlock>();
    for (const block of printBlocks) {
      map.set(block.id, block);
    }
    return map;
  }, [printBlocks]);

  const lessonUrl = useMemo(() => resolveLessonUrl(meta.canonicalPath, config), [meta.canonicalPath, config]);
  const contactUrl = useMemo(() => resolveContactUrl(lessonUrl, config), [lessonUrl, config]);

  const [packedPages, setPackedPages] = useState<PackedPage[]>(() =>
    printBlocks.length > 0
      ? [{ pageNumber: 1, blockIds: printBlocks.map((b) => b.id), usedHeightPx: 0 }]
      : []
  );

  const measureAndPack = useCallback(() => {
    const host = measureRef.current;
    if (!host || printBlocks.length === 0) {
      setPackedPages([]);
      return;
    }

    // Se la sandbox è nascosta (es. mentre @media print è attivo), NON sovrascrivere le pagine con misure 0px.
    if (host.getBoundingClientRect().width === 0) {
      return;
    }

    const usableHeightPx = mmToPx(getUsableBodyHeightMm(config));
    const gapPx = mmToPx(config.page.blockGapMm);

    const metrics = printBlocks.map((block) => {
      const el = host.querySelector<HTMLElement>(`[data-measure-id="${block.id}"]`);
      const heightPx = el ? Math.ceil(el.getBoundingClientRect().height) : 0;
      return {
        id: block.id,
        heightPx,
        forceBreakBefore: block.forceBreakBefore,
        keepWithNext: block.keepWithNext,
      };
    });

    if (metrics.every((m) => m.heightPx === 0)) {
      return;
    }

    const nextPages = packBlocksIntoPages(metrics, {
      maxPageHeightPx: usableHeightPx,
      gapPx,
    });

    setPackedPages((prev) => {
      const prevSig = prev.map((p) => p.blockIds.join(',')).join('|');
      const nextSig = nextPages.map((p) => p.blockIds.join(',')).join('|');
      return prevSig === nextSig ? prev : nextPages;
    });
  }, [printBlocks, config]);

  const blockIdsSignature = useMemo(() => printBlocks.map((b) => b.id).join(','), [printBlocks]);

  useLayoutEffect(() => {
    measureAndPack();
  }, [measureAndPack, blockIdsSignature, layoutKey]);

  useEffect(() => {
    let active = true;

    const run = () => {
      if (active) measureAndPack();
    };

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(run).catch(() => {});
    }

    const timer = window.setTimeout(run, 250);
    window.addEventListener('beforeprint', run);
    window.addEventListener('resize', run);

    return () => {
      active = false;
      window.clearTimeout(timer);
      window.removeEventListener('beforeprint', run);
      window.removeEventListener('resize', run);
    };
  }, [measureAndPack]);

  const triggerPrint = useCallback(() => {
    measureAndPack();
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
      });
    });
  }, [measureAndPack]);

  const usableWidthMm = getUsableWidthMm(config);
  const printVars = {
    '--print-page-w': `${config.page.widthMm}mm`,
    '--print-page-h': `${config.page.heightMm}mm`,
    '--print-pad-t': `${config.page.marginTopMm}mm`,
    '--print-pad-r': `${config.page.marginRightMm}mm`,
    '--print-pad-b': `${config.page.marginBottomMm}mm`,
    '--print-pad-l': `${config.page.marginLeftMm}mm`,
    '--print-block-gap': `${config.page.blockGapMm}mm`,
    '--print-footer-h': `${config.page.footerHeightMm}mm`,
    '--print-footer-bottom': `${config.page.footerBottomMm}mm`,
    '--print-usable-w': `${usableWidthMm}mm`,
  } as CSSProperties;

  const totalPages = Math.max(1, packedPages.length);

  return (
    <div className="print-lesson-outer space-y-4" style={printVars}>
      {renderToolbar?.({ pageCount: totalPages, triggerPrint })}

      {/* 1. Vista Web Interattiva (nascosta in stampa) */}
      <article
        className={
          frameless
            ? 'no-print hextech-lesson-frameless space-y-4'
            : 'no-print hextech-lesson rounded-xs overflow-hidden'
        }
      >
        {screenBlocks.map((block) => (
          <div
            key={`web-${block.id}`}
            data-screen-block={block.id}
            className={
              block.screenClassName ? `${block.screenClassName} scroll-mt-4` : 'scroll-mt-4'
            }
          >
            {block.node}
          </div>
        ))}
      </article>

      {/* 2. Sandbox di misura fuori schermo alla larghezza esatta A4 utile (188 mm) */}
      <div
        ref={measureRef}
        aria-hidden="true"
        className="no-print print-doc print-doc-measure"
      >
        {printBlocks.map((block) => (
          <div key={`m-${block.id}`} data-measure-id={block.id} className="print-measure-block">
            {block.printNode ?? block.node}
          </div>
        ))}
      </div>

      {/* 3. Pagine A4 esplicite auto-impaginate (mostrate SOLO in stampa PDF) */}
      <div className="print-only print-sheets-root">
        {packedPages.map((page) => (
          <section
            key={`sheet-${page.pageNumber}`}
            className="print-doc print-sheet"
            data-sheet={page.pageNumber}
          >
            <PrintWatermark lessonId={meta.id} sheetKey={page.pageNumber} config={config} />
            <PrintSheetHeader meta={meta} lessonUrl={lessonUrl} config={config} />

            <div className="print-sheet-body">
              {page.blockIds.map((blockId) => {
                const block = blockMap.get(blockId);
                if (!block) return null;
                return (
                  <div key={`p-${page.pageNumber}-${block.id}`} className="print-block-slot">
                    {block.printNode ?? block.node}
                  </div>
                );
              })}
            </div>

            <PrintSheetFooter
              pageNumber={page.pageNumber}
              totalPages={totalPages}
              lessonUrl={lessonUrl}
              contactUrl={contactUrl}
              config={config}
            />
          </section>
        ))}
      </div>
    </div>
  );
}
