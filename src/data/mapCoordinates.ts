/**
 * Certified Season 2026 · Patch 26.1 coordinate registry (0..100% normalized space)
 * calibrated pixel-for-pixel on our 1024x1024 orthographic 2D map (/assets/lol/map11.png).
 *
 * Orientation is strictly unrotated and unmirrored (§10.3):
 *   - (0, 0)   = top-left (Top Alcove)
 *   - (100, 0) = top-right (Red Fountain)
 *   - (0, 100) = bottom-left (Blue Fountain)
 *   - (100, 100) = bottom-right (Bot Alcove)
 */

export interface MapPoint2D {
  readonly x: number;
  readonly y: number;
  readonly label?: string;
}

export const SR_COORDS_S26 = {
  fountains: {
    blue: { x: 4, y: 96, label: 'Fontana Blu' },
    red: { x: 96, y: 4, label: 'Fontana Rossa' },
  },
  nexus: {
    blue: { x: 11, y: 89, label: 'Nexus Blu' },
    red: { x: 89, y: 11, label: 'Nexus Rosso' },
  },
  inhibitors: {
    blue: {
      top: { x: 8.5, y: 74, label: 'Inibitore Top Blu' },
      mid: { x: 21.5, y: 78.5, label: 'Inibitore Mid Blu' },
      bot: { x: 26, y: 91.5, label: 'Inibitore Bot Blu' },
    },
    red: {
      top: { x: 74, y: 8.5, label: 'Inibitore Top Rosso' },
      mid: { x: 78.5, y: 21.5, label: 'Inibitore Mid Rosso' },
      bot: { x: 91.5, y: 26, label: 'Inibitore Bot Rosso' },
    },
  },
  turrets: {
    blue: {
      top1: { x: 9.5, y: 31, label: 'T1 Top Blu' },
      top2: { x: 10.5, y: 53.5, label: 'T2 Top Blu' },
      top3: { x: 9.0, y: 70, label: 'T3 Top Blu' },
      mid1: { x: 39.5, y: 60.5, label: 'T1 Mid Blu' },
      mid2: { x: 33.0, y: 66.5, label: 'T2 Mid Blu' },
      mid3: { x: 25.5, y: 74.5, label: 'T3 Mid Blu' },
      bot1: { x: 70.5, y: 90.0, label: 'T1 Bot Blu' },
      bot2: { x: 46.5, y: 89.5, label: 'T2 Bot Blu' },
      bot3: { x: 30.0, y: 91.0, label: 'T3 Bot Blu' },
      nexusTop: { x: 13.0, y: 83.5, label: 'Torre Nexus Sup. Blu' },
      nexusBot: { x: 16.5, y: 87.0, label: 'Torre Nexus Inf. Blu' },
    },
    red: {
      top1: { x: 29.5, y: 10.0, label: 'T1 Top Rossa' },
      top2: { x: 53.5, y: 10.5, label: 'T2 Top Rossa' },
      top3: { x: 70.0, y: 9.0, label: 'T3 Top Rossa' },
      mid1: { x: 60.5, y: 39.5, label: 'T1 Mid Rossa' },
      mid2: { x: 67.0, y: 33.5, label: 'T2 Mid Rossa' },
      mid3: { x: 74.5, y: 25.5, label: 'T3 Mid Rossa' },
      bot1: { x: 90.5, y: 69.0, label: 'T1 Bot Rossa' },
      bot2: { x: 89.5, y: 46.5, label: 'T2 Bot Rossa' },
      bot3: { x: 91.0, y: 30.0, label: 'T3 Bot Rossa' },
      nexusTop: { x: 83.5, y: 13.0, label: 'Torre Nexus Sup. Rossa' },
      nexusBot: { x: 87.0, y: 16.5, label: 'Torre Nexus Inf. Rossa' },
    },
  },
  alcoves: {
    top: { x: 9.2, y: 9.2, label: 'Alcove Top' },
    bot: { x: 90.8, y: 90.8, label: 'Alcove Bot' },
  },
  triBushes: {
    topRed: { x: 22.8, y: 17.5, label: 'Tri-bush Top (Rosso)' },
    botBlue: { x: 77.2, y: 82.5, label: 'Tri-bush Bot (Blu)' },
  },
  laneBushes: {
    top: [
      { x: 11.5, y: 21.0, label: 'Cespuglio Top Ovest' },
      { x: 16.5, y: 14.5, label: 'Cespuglio Top Centro' },
      { x: 37.5, y: 11.5, label: 'Cespuglio Top Est' },
    ],
    mid: {
      topSide: { x: 42.5, y: 43.0, label: 'Cespuglio Mid Alto' },
      botSide: { x: 57.5, y: 57.0, label: 'Cespuglio Mid Basso' },
    },
    bot: [
      { x: 64.0, y: 88.5, label: 'Cespuglio Bot Ovest' },
      { x: 83.5, y: 85.5, label: 'Cespuglio Bot Centro' },
      { x: 88.5, y: 78.5, label: 'Cespuglio Bot Est' },
    ],
  },
  jungleCamps: {
    blueBlue: { x: 25.5, y: 47.0, spawn: '0:55', label: 'Blue Buff (Blu)' },
    blueGromp: { x: 15.5, y: 44.0, spawn: '1:07', label: 'Gromp (Blu)' },
    blueWolves: { x: 26.0, y: 57.5, spawn: '0:55', label: 'Wolves (Blu)' },
    blueRaptors: { x: 47.0, y: 64.5, spawn: '0:55', label: 'Raptors (Blu)' },
    blueRed: { x: 52.5, y: 73.5, spawn: '0:55', label: 'Red Buff (Blu)' },
    blueKrugs: { x: 57.0, y: 83.5, spawn: '1:07', label: 'Krugs (Blu)' },
    redRed: { x: 47.5, y: 26.5, spawn: '0:55', label: 'Red Buff (Rosso)' },
    redRaptors: { x: 53.0, y: 35.5, spawn: '0:55', label: 'Raptors (Rosso)' },
    redKrugs: { x: 43.0, y: 16.5, spawn: '1:07', label: 'Krugs (Rosso)' },
    redBlue: { x: 74.5, y: 53.0, spawn: '0:55', label: 'Blue Buff (Rosso)' },
    redGromp: { x: 84.5, y: 56.0, spawn: '1:07', label: 'Gromp (Rosso)' },
    redWolves: { x: 74.0, y: 42.5, spawn: '0:55', label: 'Wolves (Rosso)' },
  },
  pits: {
    upper: {
      center: { x: 33.5, y: 29.0, label: 'Fossa Superiore (Voidgrubs/Herald/Baron)' },
      mouth: { x: 29.0, y: 34.0, label: 'Bocca aperta verso Blu' },
      backWall: { x: 38.0, y: 25.0, label: 'Muro posteriore lato Rosso' },
    },
    lower: {
      center: { x: 66.5, y: 71.0, label: 'Fossa Inferiore (Dragon/Elder)' },
      mouth: { x: 71.0, y: 66.0, label: 'Bocca aperta verso Rosso' },
      backWall: { x: 61.0, y: 75.0, label: 'Muro posteriore lato Blu' },
    },
  },
  river: {
    scuttleTop: { x: 30.0, y: 37.5, label: 'Rift Scuttler Alto (2:55)' },
    midCenter: { x: 50.0, y: 50.0, label: 'Centro Mid / Crocevia' },
    scuttleBot: { x: 70.0, y: 62.5, label: 'Rift Scuttler Basso (2:55)' },
  },
  chokeGatesLv1: {
    blue: [
      { x: 24.0, y: 28.0, label: 'Varco Alto Fiume Blu' },
      { x: 43.0, y: 52.0, label: 'Varco Raptors / Mid Blu' },
      { x: 76.0, y: 79.0, label: 'Tri-bush Bot Blu' },
    ],
    red: [
      { x: 23.0, y: 19.0, label: 'Tri-bush Top Rosso' },
      { x: 57.0, y: 48.0, label: 'Varco Raptors / Mid Rosso' },
      { x: 77.0, y: 72.0, label: 'Varco Basso Fiume Rosso' },
    ],
  },
  plants: {
    blastCone: {
      upperPitBack: { x: 38.0, y: 25.0, label: 'Blast Cone Fossa Alta' },
      lowerPitBack: { x: 61.0, y: 75.0, label: 'Blast Cone Fossa Bassa' },
      blueGrompWall: { x: 19.0, y: 36.0, label: 'Blast Cone Blu Top' },
      redGrompWall: { x: 81.0, y: 64.0, label: 'Blast Cone Rosso Bot' },
    },
    scryerBloom: {
      riverTopBlue: { x: 31.0, y: 40.0, label: "Scryer's Bloom Fiume Alto" },
      riverBotRed: { x: 69.0, y: 60.0, label: "Scryer's Bloom Fiume Basso" },
      topRedApproach: { x: 32.0, y: 20.0, label: "Scryer's Bloom Top Rosso" },
      botBlueApproach: { x: 68.0, y: 80.0, label: "Scryer's Bloom Bot Blu" },
    },
    honeyfruit: {
      riverTop: { x: 43.0, y: 40.0, label: 'Honeyfruit Fiume Alto' },
      riverBot: { x: 57.0, y: 60.0, label: 'Honeyfruit Fiume Basso' },
    },
  },
} as const;
