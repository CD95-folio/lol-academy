import test from 'node:test';
import assert from 'node:assert/strict';
import { extractCrossLinksFromText, parseLessonMarkdown } from './lessonMarkdownParser.ts';

test('parseLessonMarkdown parses full Parte V structure without dropping subsections, 1-line FAQs, or links', () => {
  const sampleMd = `# Come è organizzato il percorso 0 to Challenger

**ID:** \`A0.01\` · **Modulo:** \`A0 — Orientamento, metodo e lessico iniziale\` · **Ruoli:** Tutti i ruoli  
**Livello:** **Base** *(punto di partenza per tutti i rank; nessuna soglia Elo restrittiva)*  
**Scritta e verificata: Season 2026 · Patch 26.1 (nota 26.24)**

---

## Prerequisiti e lezioni collegate

- **Prerequisiti:** \`A0.00\` *(Base)* Nessun prerequisito tecnico
- **Lezioni collegate:** **\`A0.02\`** *(Base)* Come impari davvero · **\`A0.03\`** *(Base)* Terminologia e glossario · **\`A1.01\`** *(Base)* Panoramica della Landa

---

## 1 · L'idea in parole semplici

Paragrafo iniziale di contesto chiaro.

**Via principale — quando applicare:**

| Voce | Dettaglio |
|---|---|
| **A cosa serve** | Tagliare la confusione iniziale. |
| **Quando puoi usarla** | All'inizio del percorso o dopo una pausa. |

**OPPURE**

**Piano alternativo:**

| Voce | Dettaglio |
|---|---|
| **Quando NON si applica** | Se hai già padronanza delle basi. |
| **Cosa fai invece** | Vai diretto sul modulo \`A6\` e tieni \`A0\` come verifica rapida. |

---

## 2 · Spiegazione estesa, principi e variabili

Primo paragrafo esteso del capitolo editoriale.

Secondo paragrafo di approfondimento sui principi dei coach.

**Figura [FIG-A0-01]: Mappa del percorso 0 to Challenger** Flusso visivo da A0 a E0.

### Variabili da osservare prima di scegliere il ruolo

- **Comfort sul ruolo:** preferenza reale su ritmo e responsabilità.
- **Dimensione del pool:** 1–2 campioni semplici.

### Decisione più conveniente e alternative

| Situazione | Scelta migliore |
|---|---|
| Inizio da zero | 1 ruolo + 1 campione base |
| Rientro dopo pausa | Ripasso \`A0–A2\` + blocchi da 3 game |

> **Regola chiave:** Non mescolare 5 corsie insieme nella stessa settimana.

---

## Esempi e controesempi pratici

- **Fatto bene · Progressione lineare:** Un giocatore sceglie Top Lane con 2 campioni e segue \`A0→A6\`.
- **Fatto bene · Rientro graduale:** Un giocatore reduce da 6 mesi di pausa usa \`A0.03\` prima delle rank.
- **Errore classico · Studio disordinato:** Guardare 10 guide di ruoli diversi nella stessa sera.
- **Controesempio · Cambio ruolo impulsivo:** Abbandonare il ruolo dopo 2 sconfitte consecutive.

---

## Cosa fare se va male e prossimi passi

- **Se ti senti sommerso:** Fermati e ripassa \`A0.03\`.
- **Prossimi passi:** **\`A0.02\`** *(Base)* Metodo cognitivo · **\`D0.01\`** *(Intermedio)* Mentalità sostenibile

---

## Risorsa gratuita di approfondimento

- **Riot Games — Come si gioca a League of Legends (IT):** https://www.leagueoflegends.com/it-it/how-to-play/
  Guida ufficiale di base.

---

## Domande frequenti (FAQ)

1. **Serve finire tutto prima di giocare?** No, alterna studio e blocchi brevi.
2. **Quanti campioni tenere in pool?**
   Uno o due campioni semplici finché i fondamentali non diventano automatici.

## Esercizio veloce (5 minuti)

Scrivi ruolo principale, due campioni e il prossimo modulo.

## Obiettivi (riepilogo)

- Comprendere la struttura A0→E0.
- Fissare un ruolo stabile.

## Glossario rapido

- **Mental stack:** Quantità limitata di attenzione disponibile nello stesso secondo.

## Questioni aperte e contesto patch

- Nessuna divergenza critica aperta sui fondamentali A0; le note di patch non alterano il metodo.

## Fonti verificabili e nota di verifica

- [Riot Games — How to Play (IT)](https://www.leagueoflegends.com/it-it/how-to-play/)
- [We Teach League (YouTube)](https://www.youtube.com/@WeTeachLeague)

**Nota di verifica:** Lezione controllata su Season 2026 · Patch 26.1.
`;

  const parsed = parseLessonMarkdown(sampleMd, {
    id: 'A0.01',
    moduleId: 'A0',
    moduleTitle: 'Orientamento, metodo e lessico iniziale',
    shortTitle: 'Percorso 0 to Challenger',
    canonicalPath: '?lesson=A0.01',
    markdownFilename: 'A0_01_PERCORSO_0_TO_CHALLENGER.md',
  });

  assert.equal(parsed.id, 'A0.01');
  assert.equal(parsed.prerequisites.length, 1);
  assert.equal(parsed.prerequisites[0].id, 'A0.00');
  assert.equal(parsed.relatedLessons.length, 3);
  assert.deepEqual(
    parsed.relatedLessons.map((l) => l.id),
    ['A0.02', 'A0.03', 'A1.01']
  );

  assert.equal(parsed.sections.length, 1);
  const sec2 = parsed.sections[0];
  assert.equal(sec2.intro, 'Primo paragrafo esteso del capitolo editoriale.');
  assert.deepEqual(sec2.paragraphs, ['Secondo paragrafo di approfondimento sui principi dei coach.']);
  assert.equal(sec2.visualSlots?.length, 1);
  assert.equal(sec2.visualSlots?.[0].assetId, 'FIG-A0-01');
  assert.equal(sec2.subsections?.length, 2);
  assert.equal(sec2.subsections?.[0].bullets?.length, 2);
  assert.equal(sec2.subsections?.[1].table?.rows.length, 2);
  assert.equal(sec2.subsections?.[1].callout?.title, 'Regola chiave');

  assert.equal(parsed.examples?.length, 4);
  assert.equal(parsed.examples?.filter((e) => e.kind === 'good').length, 2);
  assert.equal(parsed.examples?.filter((e) => e.kind === 'bad').length, 2);

  assert.equal(parsed.faqs.length, 2);
  assert.equal(parsed.faqs[0].answer, 'No, alterna studio e blocchi brevi.');
  assert.match(parsed.faqs[1].answer, /Uno o due campioni/);

  assert.equal(parsed.whatIfWrong.nextSteps.length, 2);
  assert.equal(parsed.openQuestions?.length, 1);
  assert.equal(parsed.sources.length, 2);

  const practicalParsed = parseLessonMarkdown(
    sampleMd.replace('## Esercizio veloce (5 minuti)', '## Esercizio pratico (10 minuti)'),
    {
      id: 'A0.01',
      moduleId: 'A0',
      moduleTitle: 'Orientamento, metodo e lessico iniziale',
      shortTitle: 'Percorso 0 to Challenger',
      canonicalPath: '?lesson=A0.01',
      markdownFilename: 'A0_01_PERCORSO_0_TO_CHALLENGER.md',
    }
  );
  assert.equal(practicalParsed.exercise.durationLabel, '10 minuti');
  assert.match(practicalParsed.exercise.text, /Scrivi ruolo principale/);
});

test('extractCrossLinksFromText handles markdown links and inline backtick lesson codes', () => {
  const links = extractCrossLinksFromText(
    '- **Lezioni collegate:** [`A1.03`](#lezione-A1.03) *(Base)* Torri e piastre · **`EXT-02`** *(Intermedio)* Role Quests',
    'collegata'
  );
  assert.equal(links.length, 2);
  assert.equal(links[0].id, 'A1.03');
  assert.equal(links[0].level, 'Base');
  assert.equal(links[1].id, 'EXT-02');
  assert.equal(links[1].level, 'Intermedio');
});

test('parseLessonMarkdown preserves visualSlots declared inside ### subsections', () => {
  const md = `# Titolo\n\n## 3 · Collegamenti\n\n### C · Piante e percorsi\n- **Blast Cone:** salta i muri.\n\n**Figura [FIG-A1-02B]: Collegamenti chiave** Descrizione di test.\n`;
  const parsed = parseLessonMarkdown(md, {
    id: 'A1.02',
    moduleId: 'A1',
    moduleTitle: 'Regole, mappa, obiettivi e risorse',
    shortTitle: 'Corsie e collegamenti',
    canonicalPath: '?lesson=A1.02',
    markdownFilename: 'A1_02_CORSIE_GIUNGLA_FIUME_E_COLLEGAMENTI.md',
  });
  assert.equal(parsed.sections[0].subsections?.[0].visualSlots?.length, 1);
  assert.equal(parsed.sections[0].subsections?.[0].visualSlots?.[0].assetId, 'FIG-A1-02B');
});
