# PROJECT_STATE.md — Stato Reale e Checkpoint del Progetto

**Ultimo aggiornamento:** 31 dicembre 2026 (**Reset editoriale Fase 3 applicato — `0 / 394` Kit (`0 / 409` incl. 15 `EXT`) — Pronti per `A0.01`**)  
**Fase corrente:** **Fase 2 completata (Alpha v1.0) + Fase 3 azzerata per riavvio editoriale rigoroso** (`0 / 394` nodi canonici del Kit · `0 / 15` `EXT` · **`PILOT-A6`** preservata separatamente in `"Dossier e pilota"` come prototipo tecnico di impaginazione fuori conteggio) → **Fase 4 (PWA) non iniziata** (solo blueprint in `PWA_ARCHITECTURE_GUIDE.md` v0.8).  
**Registro vivo unico di avanzamento Fase 3:** **`LESSONS_DELTA_MAP.md`** (aggiornato lezione dopo lezione).  
**Base dati stagionale dichiarata:** **Season 2026 (base Patch 26.1 / nota 26.24)** — 1ª wave **`0:30`**, Buff/Wolves/Raptors **`0:55`**, Gromp/Krugs **`1:07`**, Scuttle **`2:55`**, `5` piastre × `120g` (senza scadenza `14:00`), Baron **`20:00`**, rimossi *Atakhan*, *Blood Roses*, *Feats of Strength* e *Lane Swap Detector* 2025.  
**Policy fonti:** **nessuna fonte esterna a pagamento o con login** viene utilizzata nel manuale.

## 1. Stato reale delle 5 fasi

| Fase | Attività | Stato reale |
|---|---|---|
| **Fase 0** | Manifest, regole e perimetro | **Completata** |
| **Fase 1** | Censimento fonti aperte gratuite (escluse fonti esterne a pagamento / login) | **Completata** (policy applicata) |
| **Fase 2** | Crosswalk, **`44` dossier**, chiusura questioni (`21/21`), audit Patch 26.1, motore stampa A4 e prototipo tecnico `PILOT-A6` | **Completata — Alpha v1.0** |
| **Fase 3** | Scrittura integrale manuale in Italiano (Parte V a 22 sezioni, ritmo `1–3` lezioni, link cliccabili `[ID]`, Gate §13 + `LESSONS_DELTA_MAP.md`) | **Pronta a ripartire da zero (`0 / 394` Kit · `0 / 409` con `EXT` — prossima `A0.01`)** |
| **Fase 4** | Creazione PWA modulare (Cloudflare Pages Free + repo privata) | **Non iniziata (solo `PWA_ARCHITECTURE_GUIDE.md` v0.8)** |

## 2. Perché il reset editoriale del 31 dicembre 2026

- Le precedenti `35` bozze (`A0`, `A1`, `A2`) erano state compresse in schede sintetiche brevi (~930–1.160 parole), saltando parte delle 22 dimensioni di Parte V del Kit Master e riducendo i collegamenti interni a testo statico.
- Su mandato esplicito dell'autore, tutte le 35 bozze sono state rimosse e il contatore è stato riportato onestamente a **`0 / 394` (`0 / 409` con `EXT`)**.
- **`PILOT-A6`** (`LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md`) resta esclusivamente un **singolo prototipo tecnico di impaginazione** e **non** rappresenta il modulo `A6` completo né entra nel conteggio avanzamento.

## 3. Regole attive per la stesura (`CORREZIONE KIT ORIGINALE.md` §10–§14)

- **Ritmo tassativo (§14):** **`1` lezione per volta** se intensa/tecnica; al massimo **`3` lezioni per turno** se introduttive/leggere. Mai scrivere interi moduli in blocco.
- **Zero limiti artificiali (§10.5 & §13.3):** nessuna compressione o tetto prefissato di pagine; ogni lezione sviluppa integralmente le dimensioni della Parte V del Kit Master.
- **Prerequisiti & Lezioni collegate cliccabili con `[ID]` (§11.5 & §13.5):** ogni richiamo a fondamentali, lezioni precedenti o sviluppi successivi è cliccabile (`#lezione-<ID>`) sia per la navigazione che per futuri quiz/esercizi.
- **Registro unico progressivo:** **`LESSONS_DELTA_MAP.md`** va aggiornato al termine di ogni singola lezione / mini-lotto insieme al superamento dei 7 controlli del Gate §13.

## 4. Copertura fonti verificata (`394 / 394` in perimetro) & Database ripulito

- **Argomenti in perimetro:** `405` nodi canonici del Kit Master − `11` metodo live (§8) = **`394` nodi coperti al `100%` da fonti aperte nei dossier** (`+15` estensioni `EXT-01..EXT-15` = **`409` lezioni redazionali totali**).
- **Integrità database (`MASTER_CURRICULUM.csv` & `LESSON_SOURCE_MATRIX.csv`):** **`26` moduli canonici esatti** (`0` moduli sdoppiati sugli `EXT-*`), **`0` violazioni §11.8** sui tasti personalizzabili in `A2`, **`0` cross-link rotti**, stati uniformati.
- **Fonti (`SOURCE_REGISTER.csv`, 58):** **29 gratuite attive (`HTTP 200`)** · **14 escluse per policy** · **15 blocco bot / SPA / parziali**.
- **Questioni (`CONFLICTS_AND_OPEN_QUESTIONS.csv`, 21):** **`21 / 21` risolte o chiuse**.

## 5. Punto esatto di ripresa

- **Prossima lezione:** **`A0.01` — Come è organizzato il percorso 0 to Challenger: livelli, prerequisiti e aree comuni/specifiche**.
- **Infrastruttura pronta:** skin 100% Hextech, parser Parte V multi-sezione/multi-esempio con link cliccabili `#lezione-<ID>`, paginazione A4 naturale senza limiti artificiali (`printConfig.ts` + `PrintableLesson.tsx`), `LESSONS_DELTA_MAP.md` integrata in app e nello ZIP aggiornato.
