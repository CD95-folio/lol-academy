/**
 * Single centralized registry for Summoner's Rift map & core tactical assets.
 * Swapping SR_MAP_URL here updates every lesson diagram (A1 -> E0, Pilot, Dossier)
 * simultaneously without touching individual lesson files.
 */
export const SR_MAP_URL = '/assets/lol/map11.png';

export const SR_MAP_META = {
  season: 'Season 2026',
  patchBaseline: 'Patch 26.1 (nota 26.24)',
  projection: '2D ortogonale 0° (1024×1024)',
  ownership: 'Mappa tattica proprietaria illustrata per il corso',
} as const;
