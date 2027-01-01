export interface BilingualGlossaryEntry {
  id: string;
  en: string;
  it: string;
  aliases?: string[];
  note: string;
}

/**
 * Dizionario unico EN ↔ IT per i termini chiave di League of Legends.
 * Un solo file aggiorna automaticamente tutte le lezioni nel lettore web
 * (senza modificare centinaia di file .md) e prepara la futura ambivalenza IT ↔ EN.
 * Nota: evitiamo parole ambigue dell'italiano comune (es. "tempo") come match isolati.
 */
export const BILINGUAL_GLOSSARY: BilingualGlossaryEntry[] = [
  // Obiettivi e mappa
  {
    id: 'summoners-rift',
    en: "Summoner's Rift",
    it: 'Landa degli evocatori',
    note: 'La mappa principale 5 contro 5 di League of Legends.',
  },
  {
    id: 'blue-side',
    en: 'Blue Side',
    it: 'Lato Blu',
    note: 'La squadra con la base nell’angolo in basso a sinistra della mappa.',
  },
  {
    id: 'red-side',
    en: 'Red Side',
    it: 'Lato Rosso',
    note: 'La squadra con la base nell’angolo in alto a destra della mappa.',
  },
  {
    id: 'top-lane',
    en: 'Top Lane',
    it: 'Corsia superiore',
    note: 'Corsia lunga in alto a sinistra: di solito duello 1 contro 1 vicino alla fossa superiore.',
  },
  {
    id: 'mid-lane',
    en: 'Mid Lane',
    it: 'Corsia centrale',
    note: 'Corsia più corta al centro: collega subito entrambi i lati del fiume.',
  },
  {
    id: 'bot-lane',
    en: 'Bot Lane',
    it: 'Corsia inferiore',
    note: 'Corsia lunga in basso a destra: di solito 2 contro 2 vicino alla fossa del Drago.',
  },
  {
    id: 'dragon-soul',
    en: 'Dragon Soul',
    it: 'Anima del drago',
    note: 'Bonus permanente fortissimo ottenuto dopo aver ucciso 4 draghi elementali.',
  },
  {
    id: 'elemental-dragon',
    en: 'Elemental Dragon',
    it: 'Drago elementale',
    note: 'Uno dei draghi che compaiono dal minuto 5:00 nella fossa inferiore (respawn 5:00).',
  },
  {
    id: 'elder-dragon',
    en: 'Elder Dragon',
    it: 'Drago maggiore',
    aliases: ['Elder'],
    note: 'Drago di fine partita che fa bruciare ed eseguire i nemici con poca vita.',
  },
  {
    id: 'baron-nashor',
    en: 'Baron Nashor',
    it: 'Barone Nashor',
    aliases: ['Baron'],
    note: 'Grande obiettivo (20:00+) che potenzia minion e team per buttare giù le torri.',
  },
  {
    id: 'rift-herald',
    en: 'Rift Herald',
    it: 'Messaggero della Landa',
    aliases: ['Herald'],
    note: 'Obiettivo superiore (15:00) da usare per danneggiare o distruggere torri.',
  },
  {
    id: 'voidgrubs',
    en: 'Voidgrubs',
    it: 'Larve del Vuoto',
    note: 'Gruppo di mostri in alto (8:00) che aiuta a fare più danni alle torri.',
  },
  {
    id: 'rift-scuttler',
    en: 'Rift Scuttler',
    it: 'Granchio del fiume',
    aliases: ['Scuttle Crab', 'Scuttle', 'Scuttler'],
    note: 'Mostro pacifico nel fiume (2:55) che lascia una zona di visione e velocità.',
  },
  {
    id: 'blue-buff',
    en: 'Blue Buff',
    it: 'Guardiano di cristallo (Buff blu)',
    note: 'Campo giungla (0:55, respawn 5:00) che dà recupero mana/energia e riduzione ricarica.',
  },
  {
    id: 'red-buff',
    en: 'Red Buff',
    it: 'Rovobestia (Buff rosso)',
    note: 'Campo giungla (0:55, respawn 5:00) che dà rigenerazione vita, danni nel tempo e rallentamento.',
  },
  {
    id: 'wolves',
    en: 'Wolves',
    it: 'Lupi',
    note: 'Campo standard della giungla (0:55, respawn 2:15) vicino alla corsia centrale.',
  },
  {
    id: 'raptors',
    en: 'Raptors',
    it: 'Rapaci',
    note: 'Campo standard della giungla (0:55, respawn 2:15) accanto alla corsia centrale.',
  },
  {
    id: 'gromp',
    en: 'Gromp',
    it: 'Rospo gigante',
    note: 'Campo singolo della giungla (1:07, respawn 2:15) dietro il Buff blu.',
  },
  {
    id: 'krugs',
    en: 'Krugs',
    it: 'Krugs (rocce)',
    note: 'Campo standard della giungla (1:07, respawn 2:15) dietro il Buff rosso.',
  },
  {
    id: 'turret-plating',
    en: 'Turret Plating',
    it: 'Piastre della torre',
    note: '5 scudi sulla torre: ciascuno dà 120 oro quando viene distrutto.',
  },
  {
    id: 'crystalline-overgrowth',
    en: 'Crystalline Overgrowth',
    it: 'Crescita cristallina',
    note: 'Cristalli Season 2026 sulle torri bersagliabili: il primo attacco infligge danno vero bonus.',
  },
  {
    id: 'role-quests',
    en: 'Role Quests',
    it: 'Missioni di ruolo',
    note: 'Missioni automatiche della Season 2026 che premiano ciascun ruolo con bonus dedicati.',
  },
  {
    id: 'super-minion',
    en: 'Super Minion',
    it: 'Super Minion',
    aliases: ['Super Minions'],
    note: 'Minion gigante molto resistente che parte nella corsia di un inibitore nemico distrutto.',
  },
  {
    id: 'ward',
    en: 'Ward',
    it: 'Lume di visione',
    aliases: ['Wards'],
    note: 'Oggetto che illumina una zona della mappa per evitare imboscate.',
  },
  {
    id: 'gank',
    en: 'Gank',
    it: 'Imboscata di corsia',
    aliases: ['Ganks'],
    note: 'Quando il giunglatore o un compagno arriva di sorpresa in corsia per creare superiorità numerica.',
  },
  {
    id: 'respawn',
    en: 'Respawn',
    it: 'Tempo di ricomparsa',
    note: 'Secondi dopo i quali un mostro, un inibitore o un campione torna in mappa.',
  },
  {
    id: 'practice-tool',
    en: 'Practice Tool',
    it: 'Strumento di allenamento',
    note: 'Modalità in solitaria per provare mappa, last-hit, combo e timer senza pressione.',
  },
  {
    id: 'dragon',
    en: 'Dragon',
    it: 'Drago',
    note: 'Obiettivo nella metà bassa della mappa (5:00) che dà bonus cumulativi.',
  },
  {
    id: 'jungle',
    en: 'Jungle',
    it: 'Giungla',
    note: 'L’area tra le corsie divisa in 4 quadranti, piena di campi neutrali e cespugli.',
  },
  {
    id: 'jungler',
    en: 'Jungler',
    it: 'Giunglatore',
    note: 'Il ruolo che pulisce i campi della giungla, crea imboscate e guida gli obiettivi.',
  },
  {
    id: 'support',
    en: 'Support',
    it: 'Supporto',
    aliases: ['Supp'],
    note: 'Il ruolo in corsia inferiore che protegge l’AD Carry, gestisce la visione e si sposta per aiutare.',
  },
  {
    id: 'adc',
    en: 'ADC',
    it: 'AD Carry',
    aliases: ['Marksman', 'Bot Carry'],
    note: 'Tiratore in corsia inferiore specializzato nei danni continui a torri, obiettivi e nemici.',
  },
  {
    id: 'lane',
    en: 'Lane',
    it: 'Corsia',
    aliases: ['Lanes'],
    note: 'Una delle tre strade principali (superiore, centrale, inferiore) percorse dai minion.',
  },
  {
    id: 'turret',
    en: 'Turret',
    it: 'Torre',
    aliases: ['Turrets', 'Tower', 'Towers'],
    note: 'Struttura difensiva (T1, T2, T3 e torri del Nexus) che protegge corsie e base.',
  },
  {
    id: 'inhibitor',
    en: 'Inhibitor',
    it: 'Inibitore',
    aliases: ['Inhib'],
    note: 'Struttura interna della base: se cade, partono Super Minion alleati finché non rinasce (5:00).',
  },
  {
    id: 'minimap',
    en: 'Minimap',
    it: 'Minimappa',
    note: 'La piccola mappa nell’angolo dello schermo che mostra alleati, nemici visti, onde e timer.',
  },
  {
    id: 'clash',
    en: 'Clash',
    it: 'Scontro tra ondate',
    note: 'Il momento in cui i minion blu e rossi si incontrano davvero in corsia (dopo il cammino dallo spawn).',
  },
  {
    id: 'split-push',
    en: 'Split push',
    it: 'Spinta divisa',
    note: 'Mandare un giocatore a spingere una corsia laterale mentre il resto della squadra crea pressione altrove.',
  },
  {
    id: 'tri-bush',
    en: 'Tri-bush',
    it: 'Tri-cespuglio (bivio a tre)',
    aliases: ['Tribush'],
    note: 'Cespuglio a Y vicino alla torre esterna di Top Rossa e Bot Blu: snodo classico per imboscate e controllo visione.',
  },
  {
    id: 'alcove',
    en: 'Alcove',
    it: 'Alcova esterna',
    aliases: ['Alcoves'],
    note: 'Nicchia laterale curva sull’esterno della Top Lane e della Bot Lane, utile per duelli e giocate attorno ai cespugli.',
  },
  {
    id: 'choke-point',
    en: 'Choke point',
    it: 'Strettoia / collo di bottiglia',
    aliases: ['Choke points'],
    note: 'Passaggio stretto tra muri della giungla dove una squadra rischia di incastrarsi su abilità ad area.',
  },
  {
    id: 'invade',
    en: 'Invade',
    it: 'Invasione in giungla nemica',
    aliases: ['Early invade'],
    note: 'Entrare in gruppo o in solitaria nella metà giungla avversaria per rubare campi, visione o trovare un’eliminazione.',
  },
  {
    id: 'late-invade',
    en: 'Late invade',
    it: 'Invasione ritardata (0:40–0:50)',
    note: 'Aspettare vicino all’avvio della prima ondata (0:30) per entrare sul buff nemico poco prima dello spawn (0:55).',
  },
  {
    id: 'counter-jungle',
    en: 'Counter-jungle',
    it: 'Contro-giungla',
    aliases: ['Counter-jungling'],
    note: 'Rubare mostri neutrali dentro la giungla avversaria mentre il giunglatore nemico si mostra altrove.',
  },
  {
    id: 'blast-cone',
    en: 'Blast Cone',
    it: 'Bulbo esplosivo',
    note: 'Pianta rossa esplosiva della giungla: se colpita lancia chi è vicino oltre i muri (anche dentro le fosse).',
  },
  {
    id: 'scryers-bloom',
    en: "Scryer's Bloom",
    it: 'Fiore della veggenza',
    note: 'Pianta azzurra della giungla: manda un cono di luce che rivela nemici, trappole e ward nascoste.',
  },
  {
    id: 'honeyfruit',
    en: 'Honeyfruit',
    it: 'Frutto di miele',
    note: 'Pianta verde nel fiume che lascia frutti a terra per recuperare vita e mana (rallentando leggermente chi li raccoglie).',
  },

  // Ondate e gestione corsia
  {
    id: 'wave-state',
    en: 'Wave state',
    it: "Stato dell'ondata",
    note: 'Posizione, numero e direzione in cui si muovono i minion in corsia.',
  },
  {
    id: 'slow-push',
    en: 'Slow push',
    it: 'Spinta lenta',
    note: 'Accumulare piano un gruppo grosso di minion prima di farlo arrivare sotto torre.',
  },
  {
    id: 'fast-push',
    en: 'Fast push',
    it: 'Spinta veloce',
    note: 'Ripulire subito i minion nemici per schiantare la tua ondata e liberarti.',
  },
  {
    id: 'wave',
    en: 'Wave',
    it: 'Ondata',
    note: 'Il gruppo di minion che parte dalla base ogni 30 s (25 s da 14:00, 20 s da 30:00).',
  },
  {
    id: 'freeze',
    en: 'Freeze',
    it: 'Congelare la corsia',
    note: 'Tenere fermi i minion nemici vicino alla tua torre per negare oro ed esperienza.',
  },
  {
    id: 'crash',
    en: 'Crash',
    it: 'Schiantare sotto torre',
    note: 'Portare la tua ondata fino alla torre nemica per guadagnare tempo o farla rimbalzare.',
  },
  {
    id: 'bounce',
    en: 'Bounce',
    it: 'Rimbalzo',
    note: "Quando l'ondata torna indietro verso di te dopo essere finita sotto torre.",
  },
  {
    id: 'priority',
    en: 'Priority',
    it: 'Priorità',
    aliases: ['Prio'],
    note: 'Possibilità di muoversi per primi perché hai già spinto la tua ondata.',
  },
  {
    id: 'last-hit',
    en: 'Last-hit',
    it: 'Ultimo colpo',
    note: 'Dare il colpo finale a un minion per incassare l’oro.',
  },
  {
    id: 'proxy',
    en: 'Proxy',
    it: 'Farmare dietro torre',
    note: 'Uccidere i minion nemici dietro la loro torre prima che si incontrino.',
  },
  {
    id: 'roam',
    en: 'Roam',
    it: 'Spostarsi verso un’altra corsia',
    aliases: ['Roaming'],
    note: 'Lasciare la propria corsia per aiutare un compagno o un obiettivo vicino.',
  },
  {
    id: 'laning',
    en: 'Laning',
    it: 'Fase di corsia',
    note: 'Parte iniziale della partita in cui si gioca soprattutto nella propria corsia.',
  },

  // Risorse, ritmo e fasi
  {
    id: 'recall',
    en: 'Recall',
    it: 'Tornare in base',
    note: 'Rientro alla fontana per curarsi e spendere oro comprando oggetti.',
  },
  {
    id: 'power-spike',
    en: 'Power spike',
    it: 'Picco di forza',
    note: 'Momento in cui il tuo campione diventa molto più forte (livello o oggetto chiave).',
  },
  {
    id: 'snowball',
    en: 'Snowball',
    it: 'Effetto valanga',
    note: 'Usare un piccolo vantaggio per accumularne altri sempre più grandi.',
  },
  {
    id: 'early-game',
    en: 'Early Game',
    it: 'Inizio partita',
    note: 'Prima fase in corsia e sui primi obiettivi piccoli.',
  },
  {
    id: 'mid-game',
    en: 'Mid Game',
    it: 'Metà partita',
    note: 'Fase in cui cadono le prime torri e la squadra inizia a muoversi insieme.',
  },
  {
    id: 'late-game',
    en: 'Late Game',
    it: 'Fine partita',
    note: 'Fase decisiva con tanti oggetti, timer di morte lunghi e grandi obiettivi.',
  },
  {
    id: 'death-timer',
    en: 'Death timer',
    it: 'Tempo di attesa da morti',
    aliases: ['Death timers'],
    note: 'Secondi prima di tornare in vita: più avanti sei, più una morte pesa.',
  },
  {
    id: 'game-state',
    en: 'Game state',
    it: 'Stato della partita',
    note: 'Chi è avanti, quali torri restano e quale squadra controlla la mappa ora.',
  },
  {
    id: 'cs',
    en: 'CS',
    it: 'Minion uccisi',
    note: 'Conteggio di minion e mostri della giungla uccisi con il colpo finale.',
  },
  {
    id: 'xp',
    en: 'XP',
    it: 'Esperienza',
    note: 'Punti esperienza necessari per salire di livello.',
  },
  {
    id: 'ehp',
    en: 'EHP',
    it: 'Salute effettiva',
    note: 'Quanti danni puoi davvero reggere contando armatura, resistenza magica e scudi.',
  },

  // Combattimento, visione e mappa
  {
    id: 'tethering',
    en: 'Tethering',
    it: 'Distanza elastica',
    note: 'Muoversi proprio al limite della portata nemica per provocare e schivare colpi.',
  },
  {
    id: 'trading-stance',
    en: 'Trading stance',
    it: 'Postura da scambio',
    note: 'Stare vicino a un proprio minion quasi morto per colpire il nemico quando prova a prenderlo.',
  },
  {
    id: 'zoning',
    en: 'Zoning',
    it: 'Negare lo spazio',
    note: 'Costringere l’avversario a stare lontano dai minion per paura di perdere vita o morire.',
  },
  {
    id: 'fog-of-war',
    en: 'Fog of war',
    it: 'Nebbia di guerra',
    note: 'Zone buie della mappa in cui non puoi vedere i nemici.',
  },
  {
    id: 'true-sight',
    en: 'True Sight',
    it: 'Visione reale',
    note: 'Permette di rivelare unità, trappole o nemici invisibili.',
  },
  {
    id: 'face-check',
    en: 'Face-check',
    it: 'Controllare al buio',
    aliases: ['Facecheck'],
    note: 'Entrare in un cespuglio o zona senza visione rischiando di trovare imboscate.',
  },
  {
    id: 'strong-side',
    en: 'Strong side',
    it: 'Lato forte',
    note: 'Metà della mappa in cui la tua squadra ha vantaggio o il jungler vicino.',
  },
  {
    id: 'weak-side',
    en: 'Weak side',
    it: 'Lato debole',
    note: 'Metà della mappa lasciata senza aiuto: si gioca prudenti per non morire.',
  },
  {
    id: 'cross-map',
    en: 'Cross-map',
    it: 'Risposta sull’altro lato',
    note: 'Prendere un vantaggio dal lato opposto quando non puoi contestare un obiettivo.',
  },
  {
    id: 'win-condition',
    en: 'Win condition',
    it: 'Condizione di vittoria',
    note: 'Il piano principale con cui la tua squadra vince quella partita.',
  },
  {
    id: 'front-to-back',
    en: 'Front-to-back',
    it: 'Dal davanti al dietro',
    note: 'Scontro di squadra in cui si colpisce prima la prima linea nemica stando al sicuro.',
  },
  {
    id: 'teamfight',
    en: 'Teamfight',
    it: 'Scontro di squadra',
    note: 'Combattimento grande tra quasi tutti i giocatori di entrambe le squadre.',
  },
  {
    id: 'skirmish',
    en: 'Skirmish',
    it: 'Scaramuccia',
    note: 'Scontro veloce tra pochi giocatori (es. 2v2 o 3v3).',
  },
  {
    id: 'flank',
    en: 'Flank',
    it: 'Attacco dal fianco',
    note: 'Arrivare di lato o da dietro per sorprendere i nemici più fragili.',
  },
  {
    id: 'peel',
    en: 'Peel',
    it: 'Proteggere',
    note: 'Tenere lontani i nemici dal compagno più fragile e importante.',
  },
  {
    id: 'pick',
    en: 'Pick',
    it: 'Cattura isolata',
    note: 'Sorprendere ed eliminare un avversario da solo fuori posizione.',
  },

  // Draft e apprendimento
  {
    id: 'champion-pool',
    en: 'Champion Pool',
    it: 'Rosa campioni',
    note: 'Il piccolo gruppo di campioni (consigliato 1–2) che usi abitualmente.',
  },
  {
    id: 'blind-safe',
    en: 'Blind-safe',
    it: 'Sicuro da prendere per primo',
    note: 'Campione che regge bene anche se scelto prima di vedere l’avversario.',
  },
  {
    id: 'counterpick',
    en: 'Counterpick',
    it: 'Scelta di risposta',
    aliases: ['Counterpickare'],
    note: 'Scegliere un campione forte contro quello già preso dall’avversario.',
  },
  {
    id: 'matchup',
    en: 'Matchup',
    it: 'Scontro diretto',
    note: 'Confronto in corsia tra due campioni specifici.',
  },
  {
    id: 'draft',
    en: 'Draft',
    it: 'Scelta campioni',
    note: 'Fase prima della partita in cui le squadre bannano e scelgono i campioni.',
  },
  {
    id: 'vod-review',
    en: 'VOD review',
    it: 'Revisione replay',
    note: 'Riguardare una partita già giocata per trovare errori e decisioni migliori.',
  },
  {
    id: 'mental-stack',
    en: 'Mental Stack',
    it: 'Attenzione disponibile',
    note: 'Lo spazio libero che hai in testa mentre giochi per pensare a mappa e scelte.',
  },
  {
    id: 'autopilot',
    en: 'Autopilot',
    it: 'Pilota automatico',
    aliases: ['Autopilota'],
    note: 'Giocare per abitudine senza pensare davvero a cosa sta succedendo in partita.',
  },
  {
    id: 'tilt',
    en: 'Tilt',
    it: 'Perdere la calma',
    note: 'Frustrazione che ti fa giocare peggio e prendere scelte impulsive.',
  },
];

export type GlossarySegment =
  | { kind: 'text'; value: string }
  | { kind: 'term'; value: string; entry: BilingualGlossaryEntry };

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface CompiledGlossary {
  regex: RegExp;
  lookup: Map<string, BilingualGlossaryEntry>;
}

const COMPILED: CompiledGlossary = (() => {
  const lookup = new Map<string, BilingualGlossaryEntry>();
  const forms: string[] = [];

  for (const entry of BILINGUAL_GLOSSARY) {
    const allForms = [entry.en, ...(entry.aliases ?? [])];
    for (const form of allForms) {
      const key = form.toLowerCase();
      if (!lookup.has(key)) {
        lookup.set(key, entry);
        forms.push(form);
      }
    }
  }

  // Match longest multi-word phrases first (e.g. "Dragon Soul" before "Dragon").
  forms.sort((a, b) => b.length - a.length);
  const pattern = forms.map(escapeRegex).join('|');
  const regex = new RegExp(`(?<![\\p{L}\\p{N}])(${pattern})(?![\\p{L}\\p{N}])`, 'giu');

  return { regex, lookup };
})();

export function tokenizeWithGlossary(text: string): GlossarySegment[] {
  if (!text) return [];

  const segments: GlossarySegment[] = [];
  COMPILED.regex.lastIndex = 0;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = COMPILED.regex.exec(text)) !== null) {
    const start = match.index;
    const matched = match[0];

    if (start > lastIndex) {
      segments.push({ kind: 'text', value: text.slice(lastIndex, start) });
    }

    const entry = COMPILED.lookup.get(matched.toLowerCase());
    if (entry) {
      segments.push({ kind: 'term', value: matched, entry });
    } else {
      segments.push({ kind: 'text', value: matched });
    }

    lastIndex = start + matched.length;
  }

  if (lastIndex < text.length) {
    segments.push({ kind: 'text', value: text.slice(lastIndex) });
  }

  return segments;
}
