/**
 * File centrale unico per identità brand, logo, dominio, watermark e impaginazione A4.
 *
 * Quando avrai nome definitivo, logo, dominio e pagina contatti, modifica SOLO questo file:
 * tutte le lezioni web e tutti i PDF A4 (presenti e future) leggeranno automaticamente da qui.
 */

export interface PrintBrandConfig {
  /** Nome provvisorio del progetto (sostituibile quando definito il brand finale). */
  name: string;
  /** Sigla mostrata nello stemma esagonale finché `logoSrc` resta `null`. */
  monogram: string;
  /** Percorso o URL del logo definitivo (es. '/assets/logo.svg'). Se `null`, usa il monogramma SVG. */
  logoSrc: string | null;
  /** Testo alternativo del logo definitivo. */
  logoAlt: string;
  /** Intestatario dei diritti mostrato nel piè di pagina PDF. */
  copyrightHolder: string;
  /** Anno di riferimento del copyright. */
  copyrightYear: number;
  /** Dicitura breve diritti nel footer PDF. */
  rightsLine: string;
  /** Nota uso personale nel footer PDF. */
  personalUseNote: string;
  /**
   * Dominio base definitivo senza slash finale (es. 'https://tuodominio.it').
   * Se `null`, usa automaticamente l'origine della pagina corrente (`window.location`).
   */
  baseUrl: string | null;
  /** Etichetta sopra il link contatti nel footer PDF. */
  contactLabel: string;
  /** URL definitivo della pagina contatti / portfolio. Se `null`, rimanda alla pagina della lezione. */
  contactUrl: string | null;
  /** Testo cliccabile in alto a destra nel PDF. */
  onlineLinkLabel: string;
  /** Testo cliccabile in basso a destra nel PDF. */
  contactLinkLabel: string;
}

export interface PrintWatermarkConfig {
  /** Attiva o disattiva il watermark diagonale su tutte le pagine stampate. */
  enabled: boolean;
  /** Seconda riga discreta sotto il nome del brand + codice lezione. */
  secondaryText: string;
  /** Colore della riga principale (formato hex). */
  primaryColor: string;
  /** Opacità della riga principale (0..1). */
  primaryOpacity: number;
  /** Colore della riga secondaria (formato hex). */
  secondaryColor: string;
  /** Opacità della riga secondaria (0..1). */
  secondaryOpacity: number;
  /** Angolo di inclinazione in gradi. */
  angleDeg: number;
  /** Dimensione della mattonella ripetuta (px SVG). */
  tileWidth: number;
  tileHeight: number;
}

export interface PrintPageLayoutConfig {
  /** Formato standard A4 verticale in millimetri (210 × 297). */
  widthMm: number;
  /** 296 mm lascia 1 mm di margine di sicurezza anti-pagina vuota tra browser diversi. */
  heightMm: number;
  marginTopMm: number;
  marginRightMm: number;
  marginBottomMm: number;
  marginLeftMm: number;
  /** Spazio riservato alla fascia header (stemma + riga oro + margine inferiore). */
  headerReserveMm: number;
  /** Spaziatura verticale uniforme (spazio negativo) tra blocchi sulla stessa pagina. */
  blockGapMm: number;
  /** Aria extra garantita sopra il bordo del footer così i blocchi non toccano mai la linea. */
  bottomBufferMm: number;
  /** Altezza della fascia footer ancorata in basso. */
  footerHeightMm: number;
  /** Distanza del footer dal bordo inferiore del foglio. */
  footerBottomMm: number;
}

export interface PrintConfig {
  brand: PrintBrandConfig;
  watermark: PrintWatermarkConfig;
  page: PrintPageLayoutConfig;
  browserTipText: string;
}

export const PRINT_CONFIG: PrintConfig = {
  brand: {
    name: 'LoL Academy',
    monogram: 'LA',
    logoSrc: null,
    logoAlt: 'Logo LoL Academy',
    copyrightHolder: 'LoL Academy',
    copyrightYear: 2026,
    rightsLine: 'Tutti i diritti riservati',
    personalUseNote: 'Manuale ad uso personale — riproduzione non autorizzata vietata',
    baseUrl: null,
    contactLabel: 'Contatti & Portfolio',
    contactUrl: null,
    onlineLinkLabel: 'Apri la lezione online ↗',
    contactLinkLabel: 'Pagina lezione & segnalazioni',
  },
  watermark: {
    enabled: true,
    secondaryText: 'USO PERSONALE · COPIA PROTETTA',
    primaryColor: '#7D5B14',
    primaryOpacity: 0.11,
    secondaryColor: '#181E29',
    secondaryOpacity: 0.07,
    angleDeg: -28,
    tileWidth: 230,
    tileHeight: 145,
  },
  page: {
    widthMm: 210,
    heightMm: 296,
    marginTopMm: 8,
    marginRightMm: 11,
    marginBottomMm: 17,
    marginLeftMm: 11,
    headerReserveMm: 13.5,
    blockGapMm: 2.6,
    bottomBufferMm: 6.5,
    footerHeightMm: 8.5,
    footerBottomMm: 6.5,
  },
  browserTipText:
    'Per rimuovere le righe nere aggiunte dal browser (data, URL, titolo), soprattutto su Firefox, nel pannello di stampa deseleziona «Intestazioni e piè di pagina», lascia margini su Predefinito/Nessuno, scala 100% e attiva «Sfondi».',
};

/** Restituisce il testo principale del watermark per una specifica lezione. */
export function getWatermarkPrimaryText(lessonId: string, config: PrintConfig = PRINT_CONFIG): string {
  return `${config.brand.name.toUpperCase()} · ${lessonId}`;
}

/** Costruisce l'URL canonico reale della lezione dal dominio centrale o dall'origine corrente. */
export function resolveLessonUrl(canonicalPath: string, config: PrintConfig = PRINT_CONFIG): string {
  const normalizedPath = canonicalPath.startsWith('?') || canonicalPath.startsWith('/')
    ? canonicalPath
    : `/${canonicalPath}`;

  if (config.brand.baseUrl) {
    const cleanBase = config.brand.baseUrl.replace(/\/+$/, '');
    return normalizedPath.startsWith('?') ? `${cleanBase}/${normalizedPath}` : `${cleanBase}${normalizedPath}`;
  }

  if (typeof window !== 'undefined') {
    const basePath = normalizedPath.startsWith('?')
      ? window.location.pathname
      : window.location.pathname.replace(/\/+$/, '');
    return `${window.location.origin}${basePath}${normalizedPath}`;
  }

  return `https://example.invalid/${normalizedPath.replace(/^\/+/, '')}`;
}

/** Costruisce l'URL del link contatti / portfolio nel piè di pagina PDF. */
export function resolveContactUrl(lessonUrl: string, config: PrintConfig = PRINT_CONFIG): string {
  return config.brand.contactUrl ?? lessonUrl;
}

/** Conversione standard CSS (`96 dpi`: `1 in = 25.4 mm`). */
export function mmToPx(mm: number): number {
  return (mm * 96) / 25.4;
}

/** Larghezza utile dell'area contenuto in millimetri. */
export function getUsableWidthMm(config: PrintConfig = PRINT_CONFIG): number {
  return config.page.widthMm - config.page.marginLeftMm - config.page.marginRightMm;
}

/** Altezza massima sicura per i blocchi dentro un foglio A4 in millimetri. */
export function getUsableBodyHeightMm(config: PrintConfig = PRINT_CONFIG): number {
  const { heightMm, marginTopMm, marginBottomMm, headerReserveMm, bottomBufferMm } = config.page;
  return Math.max(80, heightMm - marginTopMm - marginBottomMm - headerReserveMm - bottomBufferMm);
}
