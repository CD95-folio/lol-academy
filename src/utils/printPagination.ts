/**
 * Algoritmo puro di impaginazione automatica su fogli A4.
 *
 * Non dipende da React né dal DOM: riceve blocchi atomici già misurati in pixel
 * e li distribuisce in pagine bilanciate rispettando la spaziatura uniforme (`gapPx`),
 * le interruzioni editoriali opzionali (`forceBreakBefore`) e il divieto di taglio a metà.
 */

export interface PrintableBlockMetrics {
  id: string;
  heightPx: number;
  /** Se true, forza l'inizio di una nuova pagina (se la pagina corrente non è vuota). */
  forceBreakBefore?: boolean;
  /** Se true, un blocco `heading` cerca di restare agganciato al blocco successivo. */
  keepWithNext?: boolean;
}

export interface PaginationOptions {
  /** Altezza utile disponibile per i blocchi su ciascun foglio (px). */
  maxPageHeightPx: number;
  /** Spaziatura verticale tra due blocchi consecutivi sulla stessa pagina (px). */
  gapPx: number;
}

export interface PackedPage {
  pageNumber: number;
  blockIds: string[];
  usedHeightPx: number;
}

/**
 * Distribuisce ordinatamente i blocchi nelle pagine evitando blocchi spezzati,
 * titoli orfani (`keepWithNext`) e sovrapposizioni con il footer.
 */
export function packBlocksIntoPages(
  blocks: readonly PrintableBlockMetrics[],
  options: PaginationOptions
): PackedPage[] {
  const maxHeight = Math.max(1, options.maxPageHeightPx);
  const gap = Math.max(0, options.gapPx);

  if (blocks.length === 0) {
    return [];
  }

  const pages: PackedPage[] = [];
  let currentIds: string[] = [];
  let currentHeight = 0;

  const flushCurrentPage = () => {
    if (currentIds.length === 0) return;
    pages.push({
      pageNumber: pages.length + 1,
      blockIds: currentIds,
      usedHeightPx: Math.round(currentHeight * 100) / 100,
    });
    currentIds = [];
    currentHeight = 0;
  };

  for (let i = 0; i < blocks.length; i += 1) {
    const block = blocks[i];
    const safeHeight = Math.max(0, block.heightPx);

    if (block.forceBreakBefore && currentIds.length > 0) {
      flushCurrentPage();
    }

    // Altezza richiesta includendo lo spazio negativo sopra il blocco se non è il primo della pagina.
    const requiredForCurrent = currentIds.length === 0 ? safeHeight : currentHeight + gap + safeHeight;

    // Se il blocco è un titolo/intro con `keepWithNext`, verifica che entri almeno insieme al successivo.
    const nextBlock = block.keepWithNext ? blocks[i + 1] : undefined;
    const minGroupHeight = nextBlock
      ? safeHeight + gap + Math.max(0, nextBlock.heightPx)
      : safeHeight;
    const requiredWithNext = currentIds.length === 0 ? minGroupHeight : currentHeight + gap + minGroupHeight;

    const fitsOnCurrent =
      currentIds.length === 0
        ? true // Un blocco singolo più alto della pagina occupa comunque una pagina intera senza loop infiniti.
        : nextBlock && !nextBlock.forceBreakBefore && minGroupHeight <= maxHeight
          ? requiredWithNext <= maxHeight
          : requiredForCurrent <= maxHeight;

    if (!fitsOnCurrent) {
      flushCurrentPage();
    }

    currentHeight = currentIds.length === 0 ? safeHeight : currentHeight + gap + safeHeight;
    currentIds.push(block.id);
  }

  flushCurrentPage();

  return pages;
}
