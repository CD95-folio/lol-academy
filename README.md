# LoL Academy — Workspace Corso e Manuale

Workspace interattivo (React + Vite + TypeScript + Tailwind CSS v4) per la redazione, lettura e stampa A4 del corso e manuale in italiano su League of Legends.

> **Nota nome:** l'eventuale titolo di lavoro presente nei file sorgente originali del Kit è **provvisorio** e non viene mai citato dentro le lezioni.

## Stato attuale (1 gennaio 2027)

- **Fase 0, 1, 2:** completate (manifest, censimento fonti gratuite HTTP 200, crosswalk, `44` dossier, `21/21` questioni risolte/chiuse, motore di stampa A4, prototipo tecnico `PILOT-A6` fuori conteggio).
- **Fase 3 (scrittura integrale lezioni):** **Modulo `A0` completato (`7/7`)** — `7 / 394` nodi canonici del Kit (`7 / 409` incl. `15` estensioni `EXT`).
- **Prossima lezione:** **`A1.01`** (*Panoramica della Landa degli evocatori e delle sue aree*).
- **Fase 4 (PWA finale):** non iniziata (solo blueprint in `PWA_ARCHITECTURE_GUIDE.md` v0.8).

## Funzionalità principali dell'app

- **Lettore lezioni (`src/components/LessonReaderView.tsx`):** skin unica Hextech scura, barra compatta `Blocco` / `Modulo`, **Indice** modale (`Ctrl+K`) con **2 colonne su desktop** e **riquadro unico accordion con freccette su smartphone** (senza auto-focus tastiera su mobile/touch), floating button `Sezioni`, blocco `Prerequisiti e lezioni collegate` espandibile chiuso di base (escluso dal PDF).
- **Glossario EN ↔ IT automatico (`src/data/bilingualGlossary.ts` + `src/components/GlossaryText.tsx`):** nuvoletta hover/tap su `56` termini inglesi di LoL con traduzione italiana (si chiude toccando fuori, scorrendo o con `Esc`; invisibile in stampa PDF).
- **Motore di stampa A4 naturale (`src/config/printConfig.ts` + `src/utils/printPagination.ts` + `src/components/PrintableLesson.tsx`):** paginazione automatica senza limiti artificiali di pagine, watermark SVG vettoriale e link cliccabili.

## Struttura essenziale

- `LESSONS/A0/` — lezioni integrali completate (`A0.01`–`A0.07`).
- `LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md` — prototipo tecnico `PILOT-A6` (fuori conteggio).
- `LESSONS_DELTA_MAP.md` — registro operativo vivo unico di avanzamento Fase 3.
- `CORREZIONE KIT ORIGINALE.md` — regole editoriali e tecniche vincolanti (`§1–§14`, incl. §14.6–§14.8).
- `PROJECT_STATE.md` / `CHANGELOG.md` — checkpoint di stato e cronologia storica.
- `MASTER_CURRICULUM.csv` · `LESSON_SOURCE_MATRIX.csv` · `LESSON_RESOURCES.csv` · `SOURCE_REGISTER.csv` · `CONFLICTS_AND_OPEN_QUESTIONS.csv` — database di progetto.
- `public/CORREZIONE_V0_TO_ALPHA.zip` — archivio di backup sincronizzato (include `PROTOTIPO_LEZIONE_PILOTA_A4.pdf` e `APP_SPEC/`).
- `KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.{md,docx}` — documenti sorgente originali del Kit.

## Comandi locali

```bash
npm install
npm run dev      # avvia in locale sulla porta 3000
npm run lint     # controllo TypeScript (tsc --noEmit)
npm run build    # build di produzione
npx --yes tsx --test src/utils/printPagination.test.ts src/utils/lessonMarkdownParser.test.ts src/utils/lessonNavigator.test.ts src/utils/bilingualGlossary.test.ts
```