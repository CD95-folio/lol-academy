# PROJECT_STATE.md — Stato Reale e Checkpoint del Progetto

**Ultimo aggiornamento:** 1 gennaio 2027 (**Modulo `A0` completato `7/7`! · `7 / 394` Kit (`7 / 409` incl. 15 `EXT`) — prossima `A1.01`**)  
**Fase corrente:** **Fase 2 completata (Alpha v1.0) + Fase 3 in corso post-reset** (`7 / 394` nodi canonici del Kit · `0 / 15` `EXT` · **`PILOT-A6`** preservata separatamente in `"Dossier e pilota"` come prototipo tecnico di impaginazione fuori conteggio) → **Fase 4 (PWA) non iniziata** (solo blueprint in `PWA_ARCHITECTURE_GUIDE.md` v0.8; titolo *"0 to Challenger"* ancora provvisorio).  
**Registro vivo unico di avanzamento Fase 3:** **`LESSONS_DELTA_MAP.md`** (aggiornato lezione dopo lezione).  
**Base dati stagionale dichiarata:** **Season 2026 (base Patch 26.1 / nota 26.24)** — 1ª wave **`0:30`**, Buff/Wolves/Raptors **`0:55`**, Gromp/Krugs **`1:07`**, Scuttle **`2:55`**, `5` piastre × `120g` (senza scadenza `14:00`), Baron **`20:00`**, rimossi *Atakhan*, *Blood Roses*, *Feats of Strength* e *Lane Swap Detector* 2025.  
**Policy fonti:** **nessuna fonte esterna a pagamento o con login** viene utilizzata nel manuale.

## 1. Stato reale delle 5 fasi

| Fase | Attività | Stato reale |
|---|---|---|
| **Fase 0** | Manifest, regole e perimetro | **Completata** |
| **Fase 1** | Censimento fonti aperte gratuite (escluse fonti esterne a pagamento / login) | **Completata** (policy applicata) |
| **Fase 2** | Crosswalk, **`44` dossier**, chiusura questioni (`21/21`), audit Patch 26.1, motore stampa A4 e prototipo tecnico `PILOT-A6` | **Completata — Alpha v1.0** |
| **Fase 3** | Scrittura integrale lezioni in Italiano (Parte V, ritmo `1–3` lezioni, link cliccabili `[ID]`, Gate §13 + §14.6–§14.8 + `LESSONS_DELTA_MAP.md`) | **In corso (`A0` completato `7/7`: `7 / 394` Kit · `7 / 409` con `EXT` — prossima `A1.01`)** |
| **Fase 4** | Creazione PWA modulare (Cloudflare Pages Free + repo privata) | **Non iniziata (solo `PWA_ARCHITECTURE_GUIDE.md` v0.8)** |

## 2. Perché il reset editoriale del 31 dicembre 2026

- Le precedenti `35` bozze (`A0`, `A1`, `A2`) erano state compresse in schede sintetiche brevi (~930–1.160 parole), saltando parte delle 22 dimensioni di Parte V del Kit Master e riducendo i collegamenti interni a testo statico.
- Su mandato esplicito dell'autore, tutte le 35 bozze sono state rimosse e il contatore è stato riportato onestamente a **`0 / 394` (`0 / 409` con `EXT`)**.
- **`PILOT-A6`** (`LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md`) resta esclusivamente un **singolo prototipo tecnico di impaginazione** e **non** rappresenta il modulo `A6` completo né entra nel conteggio avanzamento.

## 3. Regole attive per la stesura (`CORREZIONE KIT ORIGINALE.md` §10–§14)

- **Ritmo tassativo (§14.2):** **`1` lezione per volta** se intensa/tecnica; al massimo **`3` lezioni per turno** se introduttive/leggere. Mai scrivere interi moduli in blocco.
- **Zero limiti artificiali (§10.5 & §13.3):** nessuna compressione o tetto prefissato di pagine; ogni lezione sviluppa integralmente le dimensioni della Parte V del Kit Master.
- **Prerequisiti & Lezioni collegate cliccabili con `[ID]` (§11.5 & §13.5):** ogni richiamo a fondamentali, lezioni precedenti o sviluppi successivi è cliccabile (`#lezione-<ID>`) sia per la navigazione che per futuri quiz/esercizi.
- **Protocollo leggero (§14.6):** su singola lezione si aggiornano solo `.md`, `module*.ts`, `LESSONS_DELTA_MAP.md` e riga CSV; `.zip`, `PROJECT_STATE.md` e `CHANGELOG.md` si aggiornano **solo a fine modulo, a traguardo chiave o su richiesta esplicita**.
- **Linguaggio reale da gamer e zero autocitazioni (§14.7):** titoli brevi e diretti, zero paroloni accademici/psicologici/tecnici fuori contesto, mai citare *«0 to Challenger»*, *«titolo provvisorio»* o *«questo manuale»* dentro le lezioni.
- **Ambivalenza linguistica EN ↔ IT (§14.8):** dizionario unico centrale (`src/data/bilingualGlossary.ts`) + nuvoletta automatica (`GlossaryText.tsx`, hover/tap, invisibile in PDF) per tradurre termini inglesi chiave (*Wave ↔ Ondata*, *Dragon Soul ↔ Anima del drago*, *Baron ↔ Barone*, ecc.) senza modificare centinaia di `.md`.

## 4. Copertura fonti verificata (`394 / 394` in perimetro) & Database ripulito

- **Argomenti in perimetro:** `405` nodi canonici del Kit Master − `11` metodo live (§8) = **`394` nodi coperti al `100%` da fonti aperte nei dossier** (`+15` estensioni `EXT-01..EXT-15` = **`409` lezioni redazionali totali**).
- **Integrità database (`MASTER_CURRICULUM.csv` & `LESSON_SOURCE_MATRIX.csv`):** **`26` moduli canonici esatti** (`0` moduli sdoppiati sugli `EXT-*`), **`0` violazioni §11.8** sui tasti personalizzabili in `A2`, **`0` cross-link rotti**, stati uniformati.
- **Fonti (`SOURCE_REGISTER.csv`, 58):** **29 gratuite attive (`HTTP 200`)** · **14 escluse per policy** · **15 blocco bot / SPA / parziali**.
- **Questioni (`CONFLICTS_AND_OPEN_QUESTIONS.csv`, 21):** **`21 / 21` risolte o chiuse**.

## 5. Punto esatto di ripresa

- **Modulo `A0` completato (`7/7`):** **`A0.01`**, **`A0.02`**, **`A0.03`**, **`A0.04`**, **`A0.05`**, **`A0.06`** *(riscritta con linguaggio diretto da gamer)* e **`A0.07`** — tutte approvate al Gate §13 (`7/7`), zero autocitazioni o paroloni fuori contesto (§14.7), link cliccabili `#lezione-*`, applicabilità a 2 fasce `OPPURE`, modale `Indice` (2 colonne su desktop, **riquadro unico accordion con freccette e zero auto-focus tastiera su smartphone/touch**), floating `Sezioni`, sezione `Prerequisiti e lezioni collegate` espandibile chiusa di base e fuori stampa (`screenOnly: true`), nuvoletta automatica EN ↔ IT (`56` termini, invisibile in PDF) e modale `Dev`.
- **Prossima lezione:** **`A1.01` — Panoramica della Landa degli evocatori e delle sue aree**.
- **Infrastruttura pronta & backup GitHub pulito:** skin 100% Hextech, parser Parte V multi-sezione/multi-esempio con link cliccabili `#lezione-<ID>`, paginazione A4 naturale senza limiti artificiali (`printConfig.ts` + `PrintableLesson.tsx`), dizionario/nuvoletta EN ↔ IT automatica (`bilingualGlossary.ts` + `GlossaryText.tsx`), modale `Indice` (`Ctrl+K`) responsive desktop/mobile + floating `Sezioni` auto-aggiornanti dai soli file `module*.ts`, stato dinamico in `ProjectStateView.tsx`, `README.md` e `.gitignore` pronti per il push di backup, `LESSONS_DELTA_MAP.md` integrata in app e nello ZIP aggiornato (`16/16` unit test passati).
