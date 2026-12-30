# PROJECT_STATE.md — Stato Reale e Checkpoint del Progetto

**Ultimo aggiornamento:** 30 dicembre 2026 (**Alpha v1.0 — Audit conformità Patch 26.1 chiuso, pronta per Fase 3**)  
**Fase corrente:** **Fase 2 completata + Gate di Conformità §13 protocollato** (`44 dossier`, **`21 / 21`** questioni risolte/chiuse, copertura a livello modulo su `Crisis_Handling`, `Counterplay`, `Exceptions` e `Cross_Links` per i `394` nodi, timer Season 2026 / Patch 26.1 verificati su wave + giungla `-35s` + rimozione *Lane Swap Detector*) → **Fase 3 in attesa del Via** (`1 / 394` lezione pilota v7 scritta; **`393` da scrivere per moduli completi in italiano**) → **Fase 4 (PWA) non iniziata** (solo progetto in `PWA_ARCHITECTURE_GUIDE.md` v0.6).  
**Base dati stagionale dichiarata:** **Season 2026 (base Patch 26.1 / nota 26.24)** — 1ª wave **`0:30`**, Buff/Wolves/Raptors **`0:55`**, Gromp/Krugs **`1:07`**, Scuttle **`2:55`**, `5` piastre × `120g` (senza scadenza `14:00`), Baron **`20:00`**, rimossi *Atakhan*, *Blood Roses*, *Feats of Strength* e *Lane Swap Detector* 2025.  
**Policy fonti:** **nessuna fonte esterna a pagamento o con login** viene utilizzata nel manuale.

## 1. Stato reale delle 5 fasi

| Fase | Attività | Stato reale |
|---|---|---|
| **Fase 0** | Manifest, regole e perimetro | **Completata** |
| **Fase 1** | Censimento fonti aperte gratuite (escluse fonti esterne a pagamento / login) | **Completata** (policy applicata) |
| **Fase 2** | Crosswalk, **`44` dossier**, chiusura questioni (`21/21`), audit conformità Patch 26.1, Gate §13 e pilota v7 | **Completata — Alpha v1.0** |
| **Fase 3** | Redazione e correzione manuale in Italiano (`394` lezioni in perimetro, per moduli completi, Gate §13 obbligatorio) | **Pilota v7 scritta (`1 / 394`) — attesa del Via** |
| **Fase 4** | Creazione PWA modulare (Cloudflare Pages Free + repo privata) | **Non iniziata (solo `PWA_ARCHITECTURE_GUIDE.md` v0.6)** |

## 2. Priorità chiuse in questo ciclo

- [x] **P1 — Critica (`PilotLessonMockup.tsx` v6):** **rimosso `scale-x-[-1]`** dalla card *Freeze Difensivo*. Ora usa un **ritaglio reale, non ruotato e non specchiato** sulla vera **torre Top alleata Blu** (`x=10..190, y=88..178` su `map11.png`), con fiume a destra, raggio torre proporzionato, minion/campioni/ward verificati pixel-per-pixel su terreno reale.
- [x] **P2 — Base operativa (`LESSON_RESOURCES.csv`):** creata la tabella di riferimento con priorità **1 video YouTube gratuito autorevole → fallback diretto a fonte scritta primaria**. Lezione pilota già collegata a **AloisNL** (`https://www.youtube.com/watch?v=4_LjLmvBWTg`, minutaggi `0:34 / 1:34 / 7:20 / 13:40`) sia su web sia come link cliccabile in PDF A4; restano pronte le 17 righe anchor `A0–E0` per compilare i singoli video man mano che si scrivono le lezioni in Fase 3.
- [x] **P3 — Baseline Season 2026 (`OQ-013`, `OQ-017` chiuse):** fissati i dati **Patch 26.1** (`5` piastre da `120g` su T1/T2/T3 senza scadenza `14:00`, First Blood `+100g`, First Turret `+300g`, Baron `20:00`, rimossi *Atakhan* / *Blood Roses* / *Feats of Strength*, `Crystalline Overgrowth` `2%–3,3%` → `8,8%–18,9%`).
- [x] **P4 — Blueprint PWA `v0.6` (`PWA_ARCHITECTURE_GUIDE.md`):** predisposti senza costruire l'app ora:
  - **Archivio Season / Nucleo Evergreen vs Modulo Season**, **`IT | EN`**, **lazy puro senza cache dei testi nel browser**;
  - **Layer asset sostituibile** (`assetId → path` separato da posizioni/ritagli) + **fonti cliccabili con URL reale**;
  - **Interruttori configurabili** (`canPrintPdf`, `canCopyText`, `canSaveOffline`, `showWatermark` lato server) + **Anti-DevTools parcheggiato (NON applicare senza autorizzazione esplicita)** + nota verificata *Legal Jibber Jabber* su Patreon;
  - **React/dipendenze confermati compatibili su Cloudflare Pages Free** (file statici, banda illimitata, 0 €, nessuna carta) + allineamento a **`CD95-folio/cd95-folio.github.io/docs-privati`** e skin **100% Hextech LoL**.
- [x] **P5 — Audit reale «Cosa fare se va male», `Counterplay`, `Exceptions`, `Cross_Links` (`OQ-019`, `OQ-020`):**
  - Scoperto che **`313 / 394`** righe in `LESSON_SOURCE_MATRIX.csv` non avevano ancora `Crisis_Handling` reale (**`308 / 394`** senza `Counterplay`, **`93 / 394`** senza `Exceptions`, nessuna colonna `Cross_Links`).
  - Aggiunti **`Dossier 37–44`** in `PRIMARY_RESEARCH_DOSSIER.md` da fonti aperte reali + corretto lo spawn 1ª wave Patch 26.1 (**`0:30`**, non `1:05`).
  - Popolati tutti i `394` nodi in perimetro (`+15 EXT`) a **livello modulo verificato** (`0` placeholder, `0` cross-link rotti su `19` colonne RFC-4180). *Nota onesta:* in Fase 3 ciascuna singola lezione dovrà comunque adattare il recovery al proprio scenario specifico.
- [x] **P6 — Audit Conformità Season 2026 / Patch 26.1 e Gate §13 (`OQ-021`):**
  - Scansionato l'intero progetto contro timer pre-2026 e segnaposti (`26.x`, `Season XXXX`, `da verificare`): corretti **Dossier 1/30/31**, **`EXT-11`/`EXT-13`**, **`CORREZIONE KIT ORIGINALE.md` §9/§11.7**, **`PWA_ARCHITECTURE_GUIDE.md`**, **`LESSON_SOURCE_MATRIX.csv`**, **`MASTER_CURRICULUM.csv`** e **`LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md`** (allineata alla pilota **v9** con timbro patch reale).
  - Documentato lo shift `-35 s` sui campi giungla (`0:55` Buff/Wolves/Raptors, `1:07` Gromp/Krugs, *late invade*/ward `0:40–0:50`) e la **rimozione ufficiale del *Lane Swap Detector* 2025** (sostituito dalle *Role Quests*).
  - Protocollato il **Check di Conformità Obbligatorio Pre/Post-Scrittura (`CORREZIONE KIT ORIGINALE.md` §13)** con timbro patch reale su ogni lezione (**zero segnaposti**).
  - Aggiunto il **dizionario operativo obbligatorio (§11.8 e Dossier 28)**: nominare **sempre le azioni reali di gioco** (*«fare recall»*, *«recallare»*, raramente *«richiamo alla base»*), **mai i tasti personalizzabili** (*«premere B»*, *«premere F/D»*, *«premere Tab»*, *«premere 4»*). Rimossi tutti i riferimenti impropri dalla pilota web, dal `.md` e dai dossier.
  - Protocollati **stampa PDF A4 dinamica live (§10.5)** (`@page` header/footer generati live dai metadati `LESSON_META`, slot placeholder **`[LOGO / BOLLINO]`**, link cliccabile alla pagina della lezione), **scheda applicabilità in due fasce distinte (§11.9)** (*Via principale* blu sopra vs *Piano alternativo opposto* ambra caldo sotto — non sbagliato, ma strategia alternativa valida — + caso *«se muori mentre ci provi»* e rimandi per livello) ed **etichetta di difficoltà (§11.10)** (`Base / Intermedio / Avanzato` + nota Elo/coach esplicita). Applicati sulla lezione pilota **v9** (web, Markdown e PDF A4 `4/4`).

## 3. Copertura fonti (`394 / 394` in perimetro) & 58 fonti registrate

- **Argomenti in perimetro:** `405` nodi del Kit Master − `11` metodo live (§8) = **`394` nodi coperti al `100%` da fonti aperte nei dossier** *(lezioni complete scritte: `1 / 394`)*.
- **Fonti (`SOURCE_REGISTER.csv`, 58):** **29 gratuite attive (`HTTP 200`)** · **14 escluse per policy** (login/paywall esterni) · **15 blocco bot / SPA / parziali** (sostituite da canali aperti).
- **Questioni (`CONFLICTS_AND_OPEN_QUESTIONS.csv`, 21):** **`21 / 21` risolte o chiuse** (incluse `OQ-019` audit recovery/cross-link, `OQ-020` wave spawn `0:30` e `OQ-021` campi giungla `-35 s` / rimozione Lane Swap Detector / Gate §13).

## 4. Prossimo passo operativo

In attesa del **Via** dell'utente per avviare la **Fase 3 — redazione in ordine `A0 → E0` per interi moduli completi** (NON 3–5 lezioni alla volta), specializzando in ciascuna lezione il proprio *«Cosa fare se va male»*, `Cross_Links`, fonti cliccabili con URL reale e risorsa puntuale in `LESSON_RESOURCES.csv`. Solo dopo la chiusura delle lezioni: brainstorming nome/logo/copy, traduzione inglese per moduli approvati e costruzione della PWA seguendo `PWA_ARCHITECTURE_GUIDE.md` v0.7 (con Anti-DevTools **non** applicato senza autorizzazione esplicita).
