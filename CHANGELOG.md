# CHANGELOG.md — Cronologia operativa del progetto

## 2026-12-29 — Checkpoint 1 (Fase 0 completata, Fase 1 avviata)

- Analizzato integralmente `KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.md` (v1.0).
- Creato `PROJECT_MANIFEST.md` con mandato, divieti non negoziabili, file attesi e **7 criteri oggettivi di chiusura del censimento** (Gate Fase 1 → Fase 2).
- Creato `CENSUS_METHOD.md` con metodo formale di censimento a singola lezione e tassonomia degli stati di verifica (`Verificata`, `Indice pubblico verificato`, `Parzialmente verificata`, `Login richiesto`, `Inaccessibile`).
- Eseguita verifica HTTP live su tutte le 30 URL `SRC-*` iniziali + `/league-of-legends` su GameLeap (`SRC-GAMELEAP-002`) + 6 delle 7 piattaforme statistiche (`STAT-001..006`) + API Data Dragon `versions.json` (`16.24.1`).
- Creato `SOURCE_REGISTER.csv` con 38 righe complete e stati di verifica onesti (HTTP 200 / HTTP 403 / SPA / Login / A pagamento).
- Creato `SOURCE_CURRICULUM_CATALOG.csv` con **128 voci verificate verbatim**:
  - 106 lezioni di Coach Kirei (`SRC-KIR-002`: 28, `SRC-KIR-003`: 63, `SRC-KIR-004`: 15) con sezioni, titoli e durate esatte;
  - 22 volumi/guide gratuite di The Disciplined Jungler (`SRC-TDJ-001`: 19 libri PDF + 3 guide web gratuite).
- Creato `CONFLICTS_AND_OPEN_QUESTIONS.csv` con 10 questioni reali (`OQ-001`–`OQ-010`).
- Aggiornata l'applicazione web: la vista precedente è stata preservata integralmente nella sezione **"Master"**, mentre sono state aggiunte le viste operative `Piano e Manifest`, `Stato e Checkpoint`, `Catalogo Lezioni`, `Registro Fonti Live` e `Questioni Aperte` alimentate direttamente dai file CSV/MD reali del repository.
- Nessuna lezione del manuale è stata ancora scritta (rispetto rigoroso del blocco di Fase 3 fino alla chiusura del censimento e del `MASTER_CURRICULUM`).

## 2026-12-29 — Checkpoint 2 (Fase 1b completata)

- Ampliato `SOURCE_REGISTER.csv` da 38 a **54 voci** con 16 nuove fonti verificate live (`SRC-NEW-001..016`): canali ufficiali HTTP 200 per Broken by Concept (`@WeTeachLeague`, Apple Podcasts, Spotify), Coach Curtis, Nathan Mott, AloisNL, Coach Chippys, Shok (`@ShokLeague`), xFSN Saber, ShoDesu, Veigar v2, LS (`@LSXYZ9`), pagine Riot `how-to-play` EN/IT, Data Dragon `16.24.1` `champion.json` (173 campioni) e blocco HTTP 403 di `wiki.leagueoflegends.com`.
- Scartati esplicitamente gli handle HTTP 404 `@ShokLoL` e `@LastShadow9` dopo verifica diretta.
- Ampliato `SOURCE_CURRICULUM_CATALOG.csv` da 128 a **147 righe** aggiungendo le 6 ulteriori guide web gratuite, le 12 *deep answers* e la pagina `/methodology/` di The Disciplined Jungler.
- Auditato l'archivio GameLeap (`/league-of-legends/guides` e `/courses`): rilevate principalmente tier-list datate (Patch 25.11–25.15) e nessun link statico nei corsi.
- Creato `VERIFIED_EXTRACTS_TDJ.md` con la prima scheda tecnica parafrasata e attribuita (`CAT-132`: *Objective Control — Own, Dance, Trade, Concede*).
- Aggiornato `CONFLICTS_AND_OPEN_QUESTIONS.csv` da 10 a **14 voci** (`OQ-011`–`OQ-014`).
- Integrata la vista degli estratti verificati nell'app web senza toccare la sezione **Master**.

## 2026-12-29 — Checkpoint 3 (Fase 1c + Crosswalk iniziale Fase 2)

- Lette integralmente tutte le 7 guide web TDJ residue e le 11 risposte profonde scaricate in sessione; espanso `VERIFIED_EXTRACTS_TDJ.md` da 1 a **19 schede parafrasate e attribuite** (`CAT-126..CAT-132`, `CAT-134..CAT-139`, `CAT-141..CAT-146`) con regole, condizioni, eccezioni, counterplay, gestione crisi, errori comuni e avvertenze Season 16.
- Aggiunto `OQ-015` in `CONFLICTS_AND_OPEN_QUESTIONS.csv` (**15 voci totali**) per tracciare soglie numeriche/euristiche e statistiche interne di `SRC-TDJ-001` in attesa di verifica indipendente.
- Creato `MASTER_CURRICULUM.csv` (**413 righe**: 405 nodi del Kit Master + 8 estensioni emerse da fonti `EXT-01..EXT-08`).
- Creato `LESSON_SOURCE_MATRIX.csv` (**413 righe**, 17 campi Parte IV + `Coverage_Status`): sui 405 nodi candidati, **81 `Contenuto letto` (20,0%)**, **50 `Solo indice pubblico` (12,3%)**, **274 `Lacuna aperta` (67,7%)**; sulle 8 estensioni, **6 lette** e **2 solo indice pubblico**.
- Aggiunta la vista **`Matrice e copertura`** nell'app web con filtri per percorso/copertura/origine, barre di distribuzione, pannello dettaglio per singola lezione ed export CSV (sezione **Master** preservata intatta).
- Aggiornato `PROJECT_STATE.md` con la tabella reale per percorso; Fase 3 (scrittura del manuale) resta bloccata sulle aree scoperte.

## 2026-12-29 — Checkpoint 4 (Riallineamento alle fonti primarie & Lezione pilota Parte V)

- Declassata *The Disciplined Jungler* (`SRC-TDJ-001..002`) a **fonte secondaria (`C (Secondaria)`)** in `SOURCE_REGISTER.csv` e rimossa da fonte primaria in `MASTER_CURRICULUM.csv` e `LESSON_SOURCE_MATRIX.csv`.
- Eseguita ricerca web mirata sulle **fonti primarie**: **We Teach League** (Curtis, Nathan Mott, Chippys, Cupcake, Charlie, Leo), **Broken by Concept**, **AloisNL**, **Shok**, **xFSN Saber**, **Sinerias**, **Coach Rogue**, **Veigarv2 / LS**, **Riot Patch 26.1** e **LoL Wiki XP/timer**.
- Creato `PRIMARY_RESEARCH_DOSSIER.md` (8 dossier tecnici approfonditi su Season 2026, Mental Stack/Review, Top, Mid, Jungle, ADC, Support, Draft Theory).
- Creata la prima lezione pilota integrale conforme a tutte le **22 sezioni della Parte V del Kit Master**: `LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md`.
- Aggiornato `CONFLICTS_AND_OPEN_QUESTIONS.csv` a **18 voci** (`OQ-011` risolta come divergenza, `OQ-015` aggiornata su Patch 26.1, aggiunte `OQ-016` Mental Stack vs focus live, `OQ-017` cambiamenti strutturali Season 2026, `OQ-018` correzione XP Liv. 3 bot).
- Ricostruita la matrice a 4 livelli sui 405 nodi del Kit: **69 primarie (Dossier)**, **54 solo secondaria TDJ**, **41 solo indice pubblico**, **241 lacune aperte** (più 8 estensioni: 4 primarie, 2 sec. TDJ, 2 indice).
- Aggiunta la vista **`Dossier e pilota`** nell'app web e aggiornata **`Matrice e copertura`** (sezione **Master** preservata intatta).

## 2026-12-29 — Checkpoint 5 (Audit Kit v1.0, `CORREZIONE KIT ORIGINALE.md`, Dossier `A2`/`A12`, SVG reali)

- Creato **`CORREZIONE KIT ORIGINALE.md`** (scaricabile direttamente dalle viste **`Stato progetto`** e **`Manifest e metodo`**) con: fonti mancanti, gerarchia corretta, errori/vaghezze del Kit v1.0, accessibilità reale HTTP 200/403/SPA/paywall, debolezze strutturali, nuove direttive utente e prompt di ripresa esatta v2.0.
- Verificato e corretto **`SOURCE_REGISTER.csv`** (`54` righe): `SRC-TDJ-001` e `SRC-TDJ-002` ora risultano esplicitamente **`C — fonte secondaria di confronto`** (`OQ-011; OQ-015; OQ-016`).
- Espanso **`PRIMARY_RESEARCH_DOSSIER.md`** da 8 a **10 dossier** aggiungendo **Dossier 9 (`A2` — controlli, `Attack Move Click`, `Target Champions Only`, camera sbloccata + `Spacebar`)** e **Dossier 10 (`A12` — side lane assignment, `Ping-Pong Wave`, `4-1` vs `1-3-1`)**, filtrando la formulazione impropria di una sintesi web sui support in mid.
- Aggiornati **`MASTER_CURRICULUM.csv`** e **`LESSON_SOURCE_MATRIX.csv`** (`413` righe): sui 405 nodi del Kit ora **83 primarie (20,5%)**, **53 solo secondaria TDJ (13,1%)**, **37 solo indice pubblico (9,1%)**, **232 lacune aperte (57,3%)**.
- Ripulita la lezione pilota `LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md`: **rimossi i tag inline `[SRC-*]` / `(OQ-*)`**, spostate tutte le fonti/divergenze/nota Season 2026 **solo nel blocco finale**, chiarita la terminologia in apertura e rimossi i segnaposti `FIG-* (da disegnare)`.
- Creato **`src/components/WaveDiagrams.tsx`** con 2 diagrammi originali SVG (`FIG-A6-01` Prime 4 Wave e `FIG-A6-02` Soglie XP Solo vs Duo `280/660 XP`) integrati nella vista **`Dossier e pilota`**.

## 2026-12-29 — Checkpoint 6 (Rimozione SVG rifiutati, asset reali Riot §14, pulizia `CORREZIONE KIT ORIGINALE.md`)

- **Eliminato `src/components/WaveDiagrams.tsx`** e rimosso ogni richiamo dai componenti e dalla lezione pilota.
- **Verificati live (`HTTP 200 image/png`) gli asset ufficiali League of Legends** secondo §14 del Kit Master: mappa **`map11.png`** (Riot Data Dragon `16.24.1`), icone ufficiali minimappa (`dragon`, `baron`, `grub`, `tower`, `inhibitor`, `nexus` da CommunityDragon) e icone spell/ward (`Flash`, `Teleport`, `Smite`, `Stealth Ward`, `Control Ward`, `Oracle Lens` da Data Dragon).
- Aggiunta la scheda **`Asset ufficiali LoL (§14)`** in `PrimaryDossierView.tsx` con attribuzione Riot.
- **Ripulito `CORREZIONE KIT ORIGINALE.md`**: tolte tutte le proposte non richieste che alteravano struttura, ordine, numero di lezioni, template a 22 sezioni o gate del Kit Master v1.0.

## 2026-12-29 — Checkpoint 7 (Ricerca aperta completa `A0→E0` · Dossier 11–21 · Aggiornamento matrice)

- Aggiunte 4 fonti aperte/asset a **`SOURCE_REGISTER.csv`** (`58` righe totali): `SRC-OPEN-001` (Mobalytics), `SRC-OPEN-002` (Dignitas), `SRC-OPEN-003` (`r/SummonerSchool`, solo verifica incrociata), `SRC-OPEN-004` (CommunityDragon icone ufficiali minimappa `HTTP 200`).
- Espanso **`PRIMARY_RESEARCH_DOSSIER.md`** da 10 a **21 dossier multi-fonte** coprendo tutti i moduli `A0–A17`, `B1–B5`, `C0`, `D0`, `E0` (nessuna nuova lezione del manuale redatta prima della raccolta).
- Aggiornate **`MASTER_CURRICULUM.csv`** e **`LESSON_SOURCE_MATRIX.csv`** (`413` righe): **+177 nodi mappati** (+139 da `Lacuna aperta`, +21 da `Solo fonte secondaria (TDJ)`, +17 da `Solo indice pubblico`). Sui **405 nodi del Kit**: **260 primarie (64,2%)**, **32 solo secondaria TDJ (7,9%)**, **20 solo indice pubblico (4,9%)**, **93 lacune aperte (23,0%)**.
- Aggiornata etichetta scheda in `PrimaryDossierView.tsx` da `(10 pilastri)` a **`(21 pilastri)`** e aggiornato `PROJECT_STATE.md` con il dettaglio reale modulo per modulo.

## 2026-12-29 — Checkpoint 8 (Perimetro §8 · Dossier 22–28 · Copertura 88,6% in perimetro)

- Aggiornato **`CORREZIONE KIT ORIGINALE.md`** con la **§8** (build specifiche di patch e schede dettagliate dei 173 campioni non sono lacune del manuale; restano nel perimetro logica generale, gold efficiency e metodo di verifica live su siti esterni).
- Espanso **`PRIMARY_RESEARCH_DOSSIER.md`** da 21 a **28 dossier multi-fonte** (`Dossier 22–28`: itemizzazione/stat sites, BBC mentalità e pratica deliberata, jungle avanzata e regola 25s, death timer/pick-skirmish-teamfight/comeback, modalità/raggi visione/skillshot/tracking laner, ruoli generici residui, glossario `A0.03`).
- Aggiornate **`MASTER_CURRICULUM.csv`** e **`LESSON_SOURCE_MATRIX.csv`** (`413` righe): **+89 nodi** portati a fonte primaria/aperta e **11 nodi** riclassificati **`Fuori perimetro (solo metodo live)`** (`0` mismatch, `0` TDJ usate come primarie). Totale sui 405 nodi del Kit: **349 primarie (86,2% · 88,6% dei 394 in perimetro)**, **11 metodo live**, **12 solo sec. TDJ**, **4 solo indice**, **29 lacune vere**.
- Aggiornati `MatrixCoverageView.tsx`, `ProjectStateView.tsx` e `PrimaryDossierView.tsx` (`28 pilastri`).

## 2026-12-29 — Checkpoint 9 (Dossier 29–36 · Copertura 100% in perimetro · Prototipo frecce e PDF A4)

- Aggiunta la **§9** in **`CORREZIONE KIT ORIGINALE.md`** (strategie avanzate e fuori schema da includere nel manuale: Proxy farming e difesa, Invasioni Lv1 e Late Invade, Cheese in bush al Lv1, Lane Swap e regole anti-swap, Good Death / timer di morte, Death Bush / Fishing / Baron Dance). Nessuna sezione `kit grafico` scritta prima dell'approvazione finale.
- Espanso **`PRIMARY_RESEARCH_DOSSIER.md`** da 28 a **36 dossier multi-fonte** (`Dossier 29–32` su strategie avanzate + `Dossier 33–36` su Mid Lane, Bot Lane 2v2, macro adattiva e piano pre-partita / draft).
- Aggiornate **`MASTER_CURRICULUM.csv`** e **`LESSON_SOURCE_MATRIX.csv`** (`420` righe: 405 nodi canonici + 15 estensioni `EXT-01..EXT-15`): **`394 / 394` nodi in perimetro coperti (100%)**, `11` nodi metodo live (§8), `0` mismatch, `0` TDJ usate come primarie, **`0` lacune aperte** sui nodi del Kit.
- Rifinito il prototipo pilota **`PilotLessonMockup.tsx`**, **`index.css`** e **`App.tsx`**: rimosso il bordo nero esterno attorno alle frecce della corsia superiore e aggiunta vera impaginazione **PDF A4 verticale** (numeri di pagina, contrasto chiaro per la stampa, chrome dell'app nascosto e griglia `2×2` con tutte e 4 le fasi dell'ondata).
- Aggiornata **`PrimaryDossierView.tsx`** a **`36 pilastri`** e sincronizzato **`PROJECT_STATE.md`**.

## 2026-12-29 — Versione Alpha (Checkpoint 10 — Audit PDF A4 · Double-check fonti · Pacchetto v0 → Alpha)

- **Controllo visivo reale del PDF A4 (Chromium headless + PNG delle 3 pagine):**
  - Risolto il bug che nascondeva l'intestazione Hero della lezione in stampa (`header` → `.app-header` / `.app-sidebar`).
  - Risolti tutti i contrasti chiari su sfondo bianco/avorio (`3:00` / `3:30`, `280 XP` / `660 XP`, titoli `h2`, etichette Esempio/Controesempio/Esercizio e divisori).
  - Rimosso il bordo esterno aperto tra le pagine e impaginato il PDF su **3 pagine A4 complete e bilanciate** (Pag. 1: Hero + Concetti chiave + Obiettivi/Glossario + Tabella XP; Pag. 2: tutte e 4 le schede tattiche Top Lane in formato orizzontale ampio con dot, cannone, frecce pulite, spiegazioni, soglie, rischi e icone recall; Pag. 3: Esempi + Verifica + Esercizio + Fonti e attribuzione Riot).
  - Verifica finale superata: `29/29` immagini caricate, tutti i font attivi (`Cinzel`, `Source Sans 3`, `IBM Plex Mono`), `0` errori console, `0` tagli.
- **Double-check completo fonti e CSV:**
  - Corretta la riga `OQ-010` in **`CONFLICTS_AND_OPEN_QUESTIONS.csv`** (virgole interne racchiuse tra virgolette → `0` righe malformate su tutti i 5 CSV).
  - Ripulite **82 righe** in **`MASTER_CURRICULUM.csv`** e **`LESSON_SOURCE_MATRIX.csv`**: **`0` righe** usano un indice a pagamento (`SRC-KIR-*`, `SRC-WTL-*`, `SRC-SIN-001`, `SRC-SC-001`), HTTP 500 (`SRC-OPEN-002`) o una stringa composta come `Primary_Source_ID`.
- Inserita la **§10 (`Kit Grafico Hextech & Impaginazione PDF A4`)** direttamente in **`CORREZIONE KIT ORIGINALE.md`** (nessun file esterno).
- Generato il pacchetto scaricabile **`CORREZIONE_V0_TO_ALPHA.zip`** (incluso il PDF A4 verificato) e collegato nell'app in **`Stato progetto`** e **`Manifest e metodo`**.

## 2026-12-30 — Chiusura onesta Fase 2 (Alpha v0.9 · Guida PWA · Regole universali PC/Tablet/Mobile/PDF)

- **Riallineamento onesto dello stato progetto (`ProjectStateView.tsx`, `PROJECT_STATE.md`):**
  - Chiarito che l'Alpha attuale è in **chiusura Fase 2** (`1 / 394` lezione pilota scritta; **Fase 3 non ancora completata**, **Fase 4 PWA non ancora iniziata**).
  - Spiegato esplicitamente il denominatore `394 / 394 = 100%` (`405 totali del Kit − 11 metodo live = 394 in perimetro`, aggiornato anche in `MatrixCoverageView.tsx`).
  - Sostituita la vecchia riga confusa a 5 conteggi con la separazione chiara delle **58 fonti**: **29 gratuite attive (`HTTP 200`)**, **14 escluse per policy (Login/Paywall esterni)** e **15 blocco bot (`403/500`), SPA JS o parziali** (incluso `Coach Cupcake` YouTube gratuito in attesa di mappatura al singolo video).
- **Risoluzione trasparente delle Questioni Aperte (`CONFLICTS_AND_OPEN_QUESTIONS.csv`, `OpenQuestionsView.tsx`):**
  - Aggiunte le colonne **`Resolved_Date`** e **`Resolution_How`** (18 righe × 11 colonne, `0` righe malformate) e mostrato finalmente lo stato reale anche in interfaccia (contatori e filtri `Tutte` / `Ancora aperte` / `Risolte / Chiuse`).
  - **9 risolte / documentate / corrette** + **6 chiuse per policy** (escluse fonti esterne a pagamento o con login) = **15 chiuse**.
  - **3 mantenute onestamente `Aperte`:** mappa di 1 video YouTube gratuito per lezione (Fase 2), numeri fini su torri/placche (Fase 3), verifica bilanciamento Season 2026 (Fase 3).
- **Regole universali per TUTTE le lezioni (`CORREZIONE KIT ORIGINALE.md` §10, `src/index.css`):**
  - Estese a tutte le 394 lezioni le regole per **Smartphone (`<640px`), Tablet (`640–1024px`), PC (`>1024px`)** e **PDF A4** (inclusi `thead` ripetuti, righe/blocchi non tagliati a metà pagina, multi-zona oltre alla Top Lane, font self-hosted `.woff2` in Fase 4 e riquadro video YouTube cliccabile anche in PDF).
- **Creato `PWA_ARCHITECTURE_GUIDE.md` (solo progetto documentale, nessun codice PWA):**
  - Collegato e scaricabile in **`Stato progetto`** e **`Manifest e metodo`**; copre architettura modulare portabile (GitHub Pages statico → futuro host con Google Login e piani server-side), zero dipendenze esterne a runtime, avviso uscita link esterni (eccezione YouTube `youtube-nocookie.com` click-to-load), `localStorage` senza tracciamento, dicitura legale **Riot Legal Jibber Jabber**, pagina **Privacy** e rimando al **Portfolio**.
- **Aggiornato `CORREZIONE_V0_TO_ALPHA.zip`** (preservando `PROTOTIPO_LEZIONE_PILOTA_A4.pdf` già verificato su 3 pagine e includendo `PWA_ARCHITECTURE_GUIDE.md`, CSV/MD e specifiche aggiornate).

## 2026-12-30 — Revisione prioritaria (Bug specchio mappa · Fallback fonti · Patch 26.1 · PWA v0.2)

- **Rilevato e documentato il bug critico nella card *Freeze Difensivo* (`PilotLessonMockup.tsx` righe 189 e 271):** `scale-x-[-1]` specchiava orizzontalmente `map11.png` trasformando la torre Rossa in una finta torre Blu. Rimossa la regola errata da **`CORREZIONE KIT ORIGINALE.md` §10.3** e introdotto il **divieto assoluto di specchiare, ruotare o alterare la mappa** (usare sempre il ritaglio reale non alterato sulla torre Top alleata Blu). *(Intervento sul componente TSX messo in **P1**.)*
- **Regola risorsa di riferimento aggiornata (`OQ-008`, §10.4, `PWA_ARCHITECTURE_GUIDE.md` §4):** priorità a 1 video YouTube gratuito autorevole (anche tra le video-fonti usate); in assenza di video adatto, link diretto alla **fonte primaria scritta** usata per la lezione.
- **Recuperati numeri Patch 26.1 (`OQ-013`, `OQ-017`):** documentati `5` piastre da `120g` su T1/T2/T3 senza scadenza `14:00`, First Blood `+100g`, First Turret `+300g`, Baron `20:00`, rimozione di *Atakhan*, *Blood Roses/Petals* e *Feats of Strength*, e scaling `Crystalline Overgrowth` (`2%–3,3%` Lv.1 → `8,8%–18,9%` Lv.18); resta il controllo finale `26.2–26.24` su LoL Wiki in Fase 3.
- **Aggiornato `PWA_ARCHITECTURE_GUIDE.md` a `v0.2` (solo blueprint, zero codice PWA):** aggiunti §8 (**Aggiornamenti Season e Archivio Storico**), §9 (**Multilingua `IT | EN` — struttura subito, traduzioni dopo approvazione moduli italiani**), §10 (**Lazy Loading + Cache locale codificata/compressa + avviso trasparente utente**), §11 (**Anti-bot/Scraper + Repo GitHub privata con Cloudflare Pages Free**).

## 2026-12-30 — Alpha v1.0 (P1 corretta · P2 tabella risorse · P3 baseline 26.1 · PWA v0.3)

- **P1 — Corretto `PilotLessonMockup.tsx` (v6):** rimosso definitivamente lo specchio `scale-x-[-1]` da *Freeze Difensivo* e sostituito con il ritaglio originale non alterato sulla **vera torre Top alleata Blu** (`x=10..190, y=88..178` su `map11.png`), con tutte le coordinate verificate su pixel reali di corsia e fiume. Aggiunto anche il box **video YouTube verificato (`AloisNL`, minutaggi)** cliccabile sia su web sia nel PDF A4.
- **P2 — Creato `LESSON_RESOURCES.csv` (18 righe anchor):** video specifico verificato per la lezione pilota (`https://www.youtube.com/watch?v=4_LjLmvBWTg`) + ancore per tutti i moduli `A0–E0` applicando il fallback **Video YT gratuito → fonte scritta primaria**.
- **P3 — Chiuse `OQ-013` e `OQ-017` alla base Season 2026 / Patch 26.1** (e `OQ-008` chiusa come tabella base pronta → **`18 / 18` questioni risolte/chiuse**).
- **P4 — Aggiornato `PWA_ARCHITECTURE_GUIDE.md` a `v0.3`:** confronto aggiornato **Cloudflare Pages Free** (banda statica illimitata, Bot Fight Mode con nota limite Free, WAF base, 100k req/gg Functions) vs **Firebase Hosting Spark Free** (10 GB spazio, `360 MB/giorno ≈ 10 GB/mese`), separazione diritti **Riot Games vs Testo/Lavoro originale dell'autore**, `_headers` CSP/anti-iframe, metadati/filigrana PDF, `rel="canonical"` e Cloudflare Turnstile opzionale.
- **Timeline visiva in prima pagina (`ProjectTimeline.tsx` → `ProjectStateView.tsx`) e `PWA_ARCHITECTURE_GUIDE.md` v0.4:** sostituita la tabella piatta delle fasi con una timeline reale, responsive e cliccabile (`Fase 0 → Fase 1 → Fase 2 → Fase 3 → Fase 4 → Futuro`), e documentati assenza di carta di credito/costi nascosti su Cloudflare Pages Free, effetto della mancata cache locale, uso commerciale consentito e colli di bottiglia reali.
- **`PWA_ARCHITECTURE_GUIDE.md` v0.5 (pre-build, in attesa del Via per Fase 3):** impostato **lazy puro con zero cache dei testi nel browser di default** (`localStorage` solo per preferenze scritte dall'utente); confermata compatibilità **React/dipendenze su Cloudflare Pages Free**; letti e integrati i blueprint pubblici dell'autore **`CD95-folio/cd95-folio.github.io/docs-privati`** (§12.1) e annotati i soli spunti UX opzionali dagli screenshot **WeTeachLeague** (§12.2, **skin 100% Hextech LoL** preservata).
- **Audit critico «Cosa fare se va male», `Counterplay`, `Exceptions` e `Cross_Links` (`Dossier 37–44`, `OQ-019`, `OQ-020`, `PWA_ARCHITECTURE_GUIDE.md` v0.6):** verificato su `LESSON_SOURCE_MATRIX.csv` il reale buco di copertura (`313/394` righe senza `Crisis_Handling`, `308/394` senza `Counterplay`, `93/394` senza `Exceptions`, `0` cross-link). Condotte ricerche aperte mirate e aggiunti **`Dossier 37–44`** in `PRIMARY_RESEARCH_DOSSIER.md` (incluso **spawn 1ª wave Patch 26.1 a `0:30`**, non `1:05`); popolata la matrice a livello modulo (`420` righe × `19` col., `0` placeholder, `0` cross-link rotti). Aggiornati `CORREZIONE KIT ORIGINALE.md` (§10.7 layer asset sostituibile, §11 standard lezioni + timer `0:30`, §12 Anti-DevTools **parcheggiato: NON applicare senza autorizzazione esplicita**), `PWA_ARCHITECTURE_GUIDE.md` v0.6 (`featureFlags`, fonti cliccabili, nota Riot Patreon) e `CORREZIONE_V0_TO_ALPHA.zip`.
- **Audit completo di conformità Season 2026 / Patch 26.1 & Gate §13 (`OQ-021`):** scansione integrale dei file attivi contro timer pre-2026 e segnaposti (`26.x`, `Season XXXX`, `da verificare`). Corretti **Dossier 1, 30 e 31** (giungla `-35 s`: Buff/Wolves/Raptors **`0:55`**, Gromp/Krugs **`1:07`**, *late invade*/ward **`0:40–0:50`**; ***Lane Swap Detector* 2025 ufficialmente rimosso in Patch 26.1** e sostituito dalle *Role Quests*), **`LESSON_SOURCE_MATRIX.csv`** (`A1.02`, `A1.03`, `A1.07`, `A7.03`, `A9.13`, `A10.02`, `A14.04`, `A17.08`, `EXT-02`, `EXT-07`, `EXT-08`, `EXT-11`, `EXT-13`), **`MASTER_CURRICULUM.csv`** (`EXT-11`, `EXT-13`), **`CORREZIONE KIT ORIGINALE.md`** (§9, §10.5, §11.7 e nuovo **§13 Check di Conformità Obbligatorio Pre/Post-Scrittura**), **`PWA_ARCHITECTURE_GUIDE.md`**, **`LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md`** (allineata alla pilota `v7` con timbro patch reale), `PilotLessonMockup.tsx` (timbro patch reale), `ProjectStateView.tsx` (`v0.6`), `ProjectTimeline.tsx` (`21/21` + Gate §13) e rigenerato **`public/CORREZIONE_V0_TO_ALPHA.zip`**.
- **Standardizzazione dizionario operativo (§11.8 & Dossier 28):** vietati nel manuale i tasti personalizzabili imposti come azioni universali (*«premere B»*, *«premere F/D»*, *«premere Tab»*, *«premere 4»*, *«premere P»*, camera fissa `Y`/`Spacebar` fuori da `A2 — Controlli`). Adottati ovunque i termini tecnici delle azioni (*«fare recall»* / *«recallare»* / raramente *«richiamo alla base»*, *«tabellone punteggi»*, *«ricentrare la camera»*). Ripuliti `PilotLessonMockup.tsx`, `LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md`, `PRIMARY_RESEARCH_DOSSIER.md` (Dossier 5, 9, 24, 28, 37, 44), `CORREZIONE KIT ORIGINALE.md` (§11.2, §11.8, §13.4) e rigenerato `public/CORREZIONE_V0_TO_ALPHA.zip`.
- **Scheda applicabilità 4 punti & etichetta di difficoltà (§11.9–11.10, Gate §13.6, Pilota v8):** resi obbligatori in ogni lezione **A cosa serve · Quando si applica · Quando NON si applica · Cosa fai invece** (incluso *«se muori mentre ci provi»* e rimandi etichettati per livello verso lezioni più avanzate come `A6.06–07`, `A8.04–05`, `A9.03–04`, `A7.05–06`) e la fascia **Base / Intermedio / Avanzato** con nota Elo trasparente (solo se supportata dalle fonti, nessuna soglia inventata). Aggiornati `PilotLessonMockup.tsx`, `LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md`, `CORREZIONE KIT ORIGINALE.md`, `PROJECT_STATE.md`, `ProjectTimeline.tsx`, riesportato `PROTOTIPO_LEZIONE_PILOTA_A4.pdf` (`4/4` pagine A4) e aggiornato `public/CORREZIONE_V0_TO_ALPHA.zip`.
- **Stampa PDF A4 dinamica live & applicabilità a due fasce distinte (§10.5, §11.9, PWA v0.7, Pilota v9):** aggiunti header/footer `@page` generati live da `LESSON_META` (ID, titolo breve, livello, patch, data aggiornamento, `Pag. X / Y`), slot placeholder **`[LOGO / BOLLINO]`** in testata Pag. 1 e piè di pagina Pag. 4, **link cliccabile reale alla pagina della lezione** nell'HTML stampato; sostituita la griglia 2×2 piatta con due fasce sovrapposte ben separate (**Via principale** blu sopra vs **Piano alternativo opposto** ambra caldo sotto — non sbagliato, ma strategia alternativa valida) in web, Markdown e PDF A4 (`4/4`).




