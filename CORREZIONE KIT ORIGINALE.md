# CORREZIONE KIT ORIGINALE — Note Verificate e Errori da Evitare

**Data:** 29 dicembre 2026 (Versione **Alpha** — passaggio `v0 → Alpha` verificato)  
**Riferimento invariato:** `KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.md` (v1.0)

> **Avvertenza fondamentale:** questo documento **NON propone di riscrivere la struttura, l'ordine dei moduli, il conteggio di pianificazione, il modello a 22 sezioni della Parte V né i criteri di controllo del Kit Master v1.0**. Quelli sono già corretti. Qui sono raccolte **solo** le integrazioni oggettive sulle fonti, gli asset ufficiali reali già verificati e gli errori commessi dall'AI in questa sessione affinché non vengano ripetuti.

---

## 1. Cosa nel Kit Master v1.0 è corretto e NON va toccato

- **Regola assoluta "NON INVENTARE" (§2)** e distinzione dei 4 tipi di contenuto (§2.1).
- **Ordine e progressione didattica (`0 → Challenger`)** della Parte II (`A0 → A17`, `B1 → B5`, `C0`, `D0`, `E0`).
- **Struttura estesa a 22 sezioni della Parte V** per le lezioni del manuale.
- **Gerarchia degli asset visivi (§14):** priorità agli **asset ufficiali Riot / Data Dragon**, Press Kit e screenshot reali da VOD/replay con attribuzione — mai grafiche astratte inventate che non rispettino l'aspetto reale di League of Legends.
- **Esclusione di casi studio off-meta e replay reviewer (§12–§13).**
- **Nessun capitolo artificiale sulle patch (§11):** le patch non vanno inseguite adesso né devono bloccare la costruzione del corso sui fondamentali dei coach.

---

## 2. Solo ciò che mancava nell'elenco fonti iniziale (§4–§5 / Parte VI)

| Area | Fonte mancante o handle da correggere | Stato reale verificato |
|---|---|---|
| Meccaniche base | **Official Community LoL Wiki** (`https://wiki.leagueoflegends.com/en-us/`) | HTTP 403 al fetch diretto; tabelle/meccaniche raggiungibili via ricerca web |
| Catalogo campioni ufficiale | **Data Dragon `champion.json` (it_IT)** | HTTP 200 JSON live |
| Pagine introduttive Riot | **How to Play EN / IT** (`leagueoflegends.com/en-us/how-to-play/` e `it-it`) | HTTP 200 *(nota: la versione IT mostra ancora "oltre 140 campioni", la EN "over 170")* |
| Alternative aperte a WTL (sito HTTP 403) | YouTube **`@WeTeachLeague`**, **`@CoachCurtis`**, **`@NathanMott`**, **Broken by Concept** (Apple Podcasts / Spotify) | HTTP 200 |
| Top Lane | YouTube **`@AloisNL`** e **`@CoachChippys`** | HTTP 200 *(aggirano il login gate di Summoner School e il 403 di WTL)* |
| Mid Lane | YouTube **`@ShokLeague`** *(correggere eventuale `@ShokLoL`, che è 404)* | HTTP 200 |
| ADC *(mancava fonte aperta)* | YouTube **`@xFSNSaber`** | HTTP 200 |
| Support | YouTube **`@Shodesu`** *(oltre a `@CoachCupcake` già nel Kit)* | HTTP 200 |
| Draft / analisi avanzata | YouTube **`@Veigarv2`** e **`@LSXYZ9`** *(correggere eventuale `@LastShadow9`, che è 404)* | HTTP 200 |
| Fonti aperte complementari (quando i video sono a pagamento) | **Mobalytics Guides** (`mobalytics.gg`), **Dignitas Articles** (`dignitas.gg`), **MOBAFire** (`mobafire.com`), **`r/SummonerSchool`** | Da consultare via ricerca quando i siti bloccano il fetch diretto (HTTP 403) |

---

## 3. Gerarchia tra coach primari e fonti secondarie

Unico chiarimento utile rispetto a §3.1 e §5 del Kit v1.0:
- **Fonti primarie per il metodo e i programmi di coaching:** We Teach League (Curtis, Nathan Mott, Chippys, Cupcake, Charlie, Leo), Coach Kirei (indici pubblici verificati finché i video sono paywall), Sinerias, Coach Rogue, AloisNL, Shok, xFSN Saber, ShoDesu, Veigar v2, LS, più Riot Games e LoL Wiki per le meccaniche oggettive.
- **Fonte secondaria (solo confronto):** ***The Disciplined Jungler* / Vambient** (`SRC-TDJ-001`, `SRC-TDJ-002`). Non va mai messa sullo stesso piano delle fonti primarie né usata come spina dorsale dei moduli, perché contiene regole rigide in conflitto con i coach primari (es. `OQ-011`, `OQ-016`).

---

## 4. Stato reale di accessibilità verificato (29 dicembre 2026)

- **HTTP 200 leggibili direttamente:** Riot Data Dragon JSON e immagini ufficiali, Riot `docs`/`policies`/`terms`/`how-to-play`, indici pubblici `kirei.gg` (106 titoli/durate; video paywall), canali YouTube sopra elencati, Apple Podcasts/Spotify *Broken by Concept*, `op.gg`, `lolalytics.com`, `gol.gg`, `disciplinedjungler.com` (secondaria), `gameleap.com` (archivio storico datato).
- **HTTP 403 al fetch diretto (ma interrogabili via ricerca):** `weteachleague.com`, `wiki.leagueoflegends.com`, `mobalytics.gg`, `mobafire.com`, `u.gg`, `leagueofgraphs.com`, `oracleselixir.com`.
- **SPA JavaScript / Login / Paywall:** `coachrogue.com` (SPA vuota), `skill-capped.com` (SPA + paywall), `sinerias.podia.com` (HTML minimo + paywall), `summonerschool.com/course/fundamentals-course` (login LearnWorlds).

---

## 5. Asset ufficiali League of Legends già verificati live (conformi a §14 del Kit)

Tutti i seguenti file ufficiali rispondono **`HTTP 200 image/png`**:
- **Mappa ufficiale Landa degli Evocatori (`map11.png`):** `https://ddragon.leagueoflegends.com/cdn/16.24.1/img/map/map11.png`
- **Icone minimappa ufficiali (CommunityDragon):** `dragon.png`, `baron.png`, `grub.png`, `icon_ui_tower_minimap.png`, `icon_ui_inhibitor_minimap_v2.png`, `icon_ui_nexus_minimap_v2.png` (base URL: `https://raw.communitydragon.org/latest/game/assets/ux/minimap/icons/`)
- **Icone spell e oggetti ufficiali (Data Dragon):** `SummonerFlash.png`, `SummonerTeleport.png`, `SummonerSmite.png`, `3340.png` (Stealth Ward), `2055.png` (Control Ward), `3364.png` (Oracle Lens), e tutte le icone campioni.

> *Attribuzione obbligatoria:* gli asset appartengono a Riot Games e restano soggetti alle Riot General Policies (`https://developer.riotgames.com/policies/general`).

---

## 6. Chiarimenti operativi espliciti dell'utente (da rispettare alla lettera)

1. **Fonti SOLO in fondo a ogni lezione:** testo didattico pulito, senza codici `[SRC-*]` o `(OQ-*)` sparsi dentro le frasi.
2. **Grafiche reali stile League of Legends:** attenersi rigorosamente a **§14 del Kit** (mappa ufficiale `map11.png`, icone ufficiali Riot, screenshot/frame da VOD/replay attribuiti). **Mai** inserire diagrammi SVG improvvisati con cerchi e barre astratte.
3. **Ordine graduale fedele al Kit (`0 → Challenger`):** rispettare la sequenza senza saltare prerequisiti né dare per scontati termini non ancora introdotti.
4. **Patch messe da parte per ora:** non distogliere energie dalle lezioni vere con capitoli o inseguimenti sulle patch.
5. **Quando un video è a pagamento, cercare altrove:** non fermarsi ai paywall lamentando il limite; integrare da guide aperte, articoli, VOD pubblici e trascrizioni verificabili mantenendo l'attribuzione corretta.
6. **Sezione `"Master"` sempre intatta** nell'app web.

---

## 7. Errori commessi dall'AI in questa sessione (da NON ripetere)

1. Aver usato *The Disciplined Jungler* come fonte primaria su decine di nodi (corretto: declassata a secondaria).
2. Aver disegnato SVG geometrici grezzi e astratti invece di usare la mappa e le icone ufficiali Riot (`map11.png`, Data Dragon, CommunityDragon) previste da §14 **(rimossi)**.
3. Aver inserito nella bozza precedente di questo file proposte non richieste di modificare struttura, numero di lezioni e modello a 22 sezioni del Kit Master **(rimosse)**.
4. Aver dato troppo peso alle patch del 2026 invece di concentrarsi sulla costruzione fedele delle lezioni.
5. Aver riempito la prima bozza della lezione pilota di tag tecnici inline (`[SRC-*]`, `(OQ-*)`) e di segnaposti vuoti `FIG-* (da disegnare)`.

---

## 8. Perimetro corretto: patch, build specifiche e singoli campioni (chiarimento esplicito dell'utente)

Una voce soggetta ad aggiornamenti continui di patch **NON va trattata come una lacuna del manuale**, ma come un richiamo a restare aggiornati usando fonti esterne live (come fanno i corsi dei coach professionisti).

| Tema | Nel manuale (SÌ — evergreen) | Fuori dal manuale (NO — non è una lacuna) |
|---|---|---|
| **Build e oggetti** | Logica generale di itemizzazione per classe/ruolo, adattamento situazionale (danno/difensivo, penetrazione, anti-cura, power spike concettuali) e **come verificare build aggiornate** su siti live. | Ricette fisse di build specifiche per singolo campione e patch (es. build di Master Yi che cambia più volte durante la stagione). |
| **Gold efficiency / stat worth** | Concetto e criterio per ragionare sul valore degli acquisti e sugli spike di spesa/tempo. | Tabelle rigide di numeri soggetti a bilanciamento continuo. |
| **Singoli campioni (`C0`, `A4.11`, `B*.*` matchup)** | Metodo per imparare un campione, richiami sintetici a identità/punti di forza/rischi e **counter generali**, più come controllare matchup e rune online. | Deep-dive esaustivi con combo esatte, passive, scaling numerici e matchup puntuali dei 173 campioni. |
| **Verifica live esterna** | Come leggere correttamente `OP.GG`, `Lolalytics`, `U.GG` (filtro patch, rank, regione, numerosità del campione, bias/normalizzazione). | Copiare staticamente tier list o percentuali destinate a scadere dopo 1–2 patch. |

---

## 9. Strategie avanzate e fuori dagli schemi da includere nel manuale

Su richiesta esplicita dell'utente, vanno integrate come estensioni mirate nelle relative fasi didattiche (mantenendo intatto l'ordine originale del Kit Master) le seguenti tattiche molto usate e inizialmente assenti o solo sfiorate:

1. **Proxy Farming & Difesa contro il Proxy** *(fase Gestione Wave e corsia superiore — Dossier 29)*: esecuzione, loop dei 30 secondi, uso del tempo libero, ward sui campi e contromosse difensive (non inseguire, last-hit pulito, collasso con il jungler, hard-push).
2. **Invasioni di Livello 1, *Late Invade* e Linea Difensiva** *(fase Inizio Partita e Giungla — Dossier 30)*: difesa dei 3 accessi `0:00–0:50`, invade rapido vs *late invade* `0:40–0:50`, ward profonda prima dello spawn dei buff (`0:55`). *(Timer anticipati di `35 s` in Patch 26.1 rispetto alle guide pre-2026; 1ª wave `0:30`, Gromp/Krugs `1:07`.)*
3. **Cheese nei cespugli e negazione XP sulla 1ª wave** *(fase Laning Base/Avanzato Top e Bot — Dossier 30)*: controllo del terzo cespuglio, *drop* dell'aggro minion, negazione dei primi 1–3 minion per anticipare il Livello 2.
4. **Scambio corsie (*Lane Swap*) — nota storica 2025 vs Season 2026** *(fase Strutture e Macro di inizio partita — Dossier 31)*: il ***Lane Swap Detector* del 2025 è stato ufficialmente rimosso in Patch 26.1** e sostituito dalle *Role Quests*. Le vecchie penalità del 2025 restano solo come archivio storico, mai come regola attiva di Season 2026.
5. **Morte tattica (“Good Death”) vs minimizzazione morti** *(fase Macro Avanzata e Gestione Tempo — Dossier 32)*: distinzione tra approccio fondamentale (*evitare morti*), eccezione su wave crashata early con timer brevi (`10–16s`) e divieto assoluto quando i timer superano i `30–50s`.
6. **Trappole sugli obiettivi (*Death Bush*, *Fishing* e *Baron Dance*)** *(fase Obiettivi Neutrali e Late Game — Dossier 32)*: pre-setup side lane, pulizia visione, imboscata senza colpire il Baron, esca e gestione dello stallo.

---

## 10. Kit Grafico Hextech & Impaginazione PDF A4 (Versione Alpha Approvata)

Integrato direttamente in questo file (nessun file esterno) a seguito della verifica visiva reale di schermo mobile (`390×844`) e PDF A4 (`3/3` pagine rasterizzate e ispezionate).

### 10.1 Tipografia (100% auto-ospitata nella futura PWA — zero CDN esterni)
- **Titoli / Intestazioni di sezione:** `Cinzel` (`500, 600, 700`) — analogo aperto di *Beaufort for LOL*.
- **Testo didattico:** `Source Sans 3` (`400, 500, 600, 700, italic`) — analogo aperto di *Spiegel*.
- **Timer, XP, oro, codici patch:** `IBM Plex Mono` (`400, 500`) con `tabular-nums`.
- *Nota passaggio Fase 4:* nel prototipo attuale i font arrivano ancora da Google Fonts, ma nella PWA finale andranno **auto-ospitati in `.woff2` dentro il codice** per eliminare ogni dipendenza esterna (`PWA_ARCHITECTURE_GUIDE.md` §3.1).

### 10.2 Palette Hextech & Coerenza Squadra
- **Sfondo / Cornici (Schermo):** Abisso `#010A13`, Blu Hextech `#091428`, Superficie `#0C1B30`, Oro `#C89B3C`, Oro spento `#785A28`, Oro chiaro `#F0E6D2`, Testo `#D9D2C0`.
- **Squadre (tassativo su campioni, minion, torri, ward e frecce):** **Blu `#2B9BFF`** vs **Rosso `#E84057`** — mai colori casuali.
- **Aree mappa (7 colori ad alto contrasto — VIETATO affiancare ambra e oro che si confondono):** **Base Blu `#2B9BFF`** · **Base Rossa `#E84057`** · **Top `#F97316` (arancione)** · **Mid `#E2E8F0` / contorno ardesia `#475569` (bianco-perla neutrale)** · **Bot `#A855F7` (viola)** · **Giungla `#22C55E` (verde, bordo azzurro/rosso di squadra)** · **Fiume e fosse `#0AC8B9` (turchese acqua)**.
- **Contrasto Stampa A4 (obbligatorio su carta chiara):** testo `#181E29`, note `#464F5E`, oro stampa `#7D5B14`, blu stampa `#0D589F`, rosso stampa `#A61D32`, superfici riquadri `#FCFAF4`, intestazioni tabelle `#F2EAD3`.

### 10.3 Regole delle Tavole Tattiche (Standard Coach / RiftKit)
- **Ritaglio dedicato alla sola corsia/zona utile:** es. per la Top Lane lato Rosso, ritaglio `2:1` orizzontale sulla mappa tattica centrale (`1024×1024` ortogonale, importata da `SR_MAP_URL` in `src/constants/mapAssets.ts`) — mai mostrare mezza mappa con aree vuote irrilevanti. Stesso principio per Mid, Bot, Dragon Pit, Baron Pit e percorsi giungla.
- **DIVIETO ASSOLUTO DI SPECCHIARE, RUOTARE O ALTERARE LA MAPPA:** è vietato usare `scale-x-[-1]`, rotazioni o deformazioni sulla mappa base (`0°` ortogonale fisso). Per mostrare una situazione difensiva lato Blu (es. Freeze sotto torre T1 Blu), **spostare semplicemente la finestra di ritaglio sulla vera torre Top alleata Blu** (`x=10..190, y=88..178` in scala `512` / equivalente `0–100%` in `src/data/mapCoordinates.ts`, mantenendo intatti fiume, tri-bush, alcove e orientamento reale).
- **Minion standardizzati:** punto circolare medio = minion normale; punto circolare più grande bordato oro `#C89B3C` = cannone.
- **Torre e raggio reale (`775u`):** icona ufficiale minimappa `icon_ui_tower_minimap.png` centrata sulla posizione reale della torre + cerchio tratteggiato `31.2% W × 62.4% H` colorato di squadra *(mai disegnare torri/inibitori/Nexus finti dentro l'immagine mappa di base perché sono strutture distruttibili)*.
- **Frecce pulite:** tratto singolo colorato con leggera ombra (`drop-shadow(0 1px 2px rgba(0,0,0,0.45))`) — **nessun bordo nero esterno** che copre la corsia.
- **Pulizia visiva:** **zero** riquadri flottanti, etichette sovrapposte non richieste o legende prolisse sotto la figura.

### 10.4 Ordine di Lettura & Componenti Editoriali delle Lezioni (Aggiornato v7)
- **Contenuti essenziali SEMPRE in alto e centrali:** (1) Hero chiaro + **timbro patch reale** + **livello difficoltà (Base / Intermedio / Avanzato + nota Elo/coach)** + 1 frase umana → (2) **Prerequisiti e lezioni collegate con codice `[ID]` e link cliccabile** *(su web mostrati come **sezione espandibile chiusa di base** con conteggio sintetico e freccia per non affollare l'avvio della lettura; **esclusa dalla stampa PDF A4** tramite `screenOnly: true`, restando però obbligatoria nel file `.md` sorgente per tracciabilità e quiz)* → (3) Spiegazione estesa + **scheda sintetica 4 punti in 2 fasce (*A cosa serve · Quando usarla / OPPURE / Quando NON si applica · Cosa fai invece*)** → (4) Principi, variabili da osservare, decisioni/alternative e schemi tattici §10.7/§14 → (5) Risposta avversaria (*Counterplay*) + Più esempi giusti ed errori classici **concreti** → (6) *«Dopo / Se va male»* (incluso **se muori mentre ci provi**) + **collegamenti cliccabili con codice `[ID]`** → (7) Video gratuito YouTube (embed `youtube-nocookie.com` click-to-load sul sito, link cliccabile + URL visibile in PDF A4; fallback a fonte scritta primaria se manca video adatto).
- **Dettagli secondari SEMPRE in fondo:** FAQ con **risposte concrete** (mai solo domande vuote) → Esercizio pratico → **Obiettivi & Glossario rapido** → **Questioni aperte / divergenze / patch context** → **Fonti cliccabili con URL reali** + note Season + diritti Riot.
- **Fonti SOLO in fondo:** mai tag `[SRC-*]` o `(OQ-*)` dentro i paragrafi didattici.

### 10.5 Standard di Esportazione PDF A4 Dinamico e Centralizzato (Promosso — Valido per TUTTE le lezioni)
- **File unico di configurazione (`src/config/printConfig.ts`):** raccoglie in un solo posto **nome brand**, **logo definitivo (`logoSrc`) o monogramma provvisorio**, **dominio (`baseUrl`)**, **pagina contatti (`contactUrl`)**, **testo/opacità/angolo del watermark**, **dicitura copyright** e **margini/soglie A4**. Modificando quel solo file si aggiornano insieme web e PDF di tutte le lezioni presenti e future.
- **Paginatore automatico a blocchi reali (`src/utils/printPagination.ts` + `src/components/PrintableLesson.tsx` — ZERO limiti artificiali di pagine):** ogni lezione fornisce blocchi atomici (`hero`, `idea`, `sections`, `examples`, singole tavole, `FAQ`, `esercizio`, `glossario`, `fonti`). Il motore misura fuori schermo l'altezza esatta di ciascun blocco alla larghezza utile A4 (`188 mm`), li impagina automaticamente rispettando lo spazio negativo uniforme (`blockGapMm`) e la protezione anti-orfani (`keepWithNext`), calcolando `PAG. X / N` senza limiti fissi (`2`, `4`, `6+` pagine in base alla profondità reale dell'argomento). È vietato introdurre modalità di compressione forzata per far entrare una lezione in un numero predefinito di fogli.
- **Protocollo di verifica stampa (risparmio risorse):** una volta validato il motore centralizzato, non eseguire esportazioni PDF ripetitive su ogni singola lezione scritta; riverificare visivamente solo quando cambiano componenti strutturali o nuove tipologie di tavole tattiche.
- **Architettura CSS cross-browser sicura (Firefox, Chrome, Edge — zero wrapper tabellari):**
  - `@page { size: A4 portrait; margin: 0; }` (elimina le barre nere predefinite su Chrome/Edge; per Firefox è inclusa nota trasparente nel pannello stampa per disattivare *«Intestazioni e piè di pagina»*, scala `100%` e *«Sfondi»*).
  - **DIVIETO** di avvolgere l'intera lezione in `<table>` o lasciare antenati `display: flex` attivi in `@media print`: tutti i wrapper esterni vanno azzerati a `display: block`, e `tbody tr { break-inside: avoid; }` va applicato **solo** alle vere tabelle dati (`.print-tight-table`).
  - Stili di stampa condivisi nella classe `.print-doc` (usata 1:1 sia dalla sandbox di misura sia dai fogli `.print-sheet`) con griglie esplicite `.print-grid-2` / `.print-grid-12` così anche chi stampa da smartphone ottiene il layout A4 a due colonne.
- **Watermark vettoriale protettivo, header/footer brandizzati e link cliccabili:** ogni foglio `.print-sheet` integra stemma (`BrandCrest`), titolo/livello/patch/data aggiornamento, link cliccabile online (`<a href={lessonUrl}>`), diritti d'autore, contatti, `PAG. X / N` e **watermark diagonale SVG vettoriale** ripetuto su margini e schede (visibile anche se «Grafica di sfondo» resta disattivata).
- **Selettori nascosti in stampa:** `.app-header`, `.app-sidebar`, `nav`, `.no-print` (mai `header` generico).
- **Componenti interattivi e video:** tab e FAQ sempre espansi in stampa tramite nodi dedicati `.print-only` / `printNode`; player video YouTube nascosto e sostituito da riquadro con `<a href="...">` cliccabile e URL leggibile. La mappa superiore **«Prerequisiti e lezioni collegate»** (`links-map`) è marcata `screenOnly: true` (chiusa di base sul web ed **esclusa dal PDF A4** per evitare elenchi inutili su carta).
- **Nota sul prototipo tecnico pilota (`PILOT-A6`):** `LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md` resta un **singolo prototipo tecnico di impaginazione** (`4/4` pagine A4), **NON** il modulo `A6` completo, e non viene conteggiato nell'avanzamento reale Fase 3 (`0 / 394` al reset editoriale del 31 dic 2026).

### 10.6 Regole Responsive Universali (Smartphone · Tablet · PC) per TUTTE le lezioni
- **Smartphone (`< 640px`):** colonna singola verticale, testo base `≥ 15px`, tavole tattiche `2:1` a piena larghezza (mai compresse accanto al testo), tabelle con scorrimento orizzontale contenuto (`overflow-x-auto`) senza far sbordare la pagina, pulsanti e placche toccabili (`≥ 40–44px`), menu laterale a cassetto richiudibile.
- **Tablet (`640–1024px`):** due colonne solo per contenuti brevi e bilanciati (esempio vs controesempio, definizioni glossario); tavole tattiche ancora a tutta larghezza per massima nitidezza dei dot e delle icone.
- **PC (`> 1024px`):** larghezza lettura controllata (`max-width: 72–78ch` per i paragrafi lunghi), navigazione corsi via **barra compatta a 2 livelli + modale `Indice` a due colonne (`Ctrl+K`)** e **pulsante floating `Sezioni`** fisso in basso a destra (presente su tutte le dimensioni e nascosto in stampa con `.no-print`) per saltare rapidamente tra i paragrafi delle lezioni lunghe senza spostare la pagina. Tavole tattiche ampie con legenda/dettagli affiancati o sottostanti senza mai comprimere il terreno di gioco.

### 10.7 Layer Asset Sostituibili & Centralizzazione (`src/constants/mapAssets.ts`)
- Tutti i componenti grafici devono importare la mappa base dal punto unico **`SR_MAP_URL`** (`src/constants/mapAssets.ts`, oggi puntato a `/assets/lol/map11.png` `1024×1024` proprietaria) e le posizioni dal registro **`SR_COORDS_S26`** (`src/data/mapCoordinates.ts`), evitando path sparsi nei singoli componenti o lezioni. In questo modo qualsiasi aggiornamento visivo stagionale aggiorna automaticamente tutte le lezioni esistenti e future con il cambio di un solo file.

### 10.8 Protocollo Mappa Ortogonale Proprietaria & Aggiornamento Future Season (Season 27+)
Per produrre o aggiornare la mappa proprietaria di una nuova Season (es. `Season 27`) mantenendo la sovrapponibilità esatta `0–100%` su tutte le lezioni:
1. **Doppia sorgente obbligatoria (`Blueprint ortogonale` + `Riferimento anatomico`):** usare l'attuale griglia ortogonale `2D` (`0°`, senza prospettiva) come maschera strutturale rigida per bordi esterni, piazze base, curve corsie e fosse, e uno screenshot/artwork dall'alto della nuova Season come riferimento per nuovi cespugli, varianti terrain, ponti e varchi.
2. **Regole grafiche rigorose di disegno:** vista piana `2D` perfettamente ortogonale dall'alto (zero inclinazione 3D, zero deformazione trapezoide); stile coerente con i colori reali di gioco (verdi, sentieri di terra, acqua turchese, fosse differenziate, mura leggibili) ma leggermente stilizzato per far risaltare le icone tattiche; **DIVIETO** di disegnare sopra torri, inibitori, Nexus, piante interattive, mostri o etichette testuali — lasciare solo i dischi di pietra a terra dove vanno poi sovrapposte le icone dinamiche (`T1–T3`, *Blast Cone*, *Scuttler*, ecc.).
3. **Controllo X-Ray sovrapposto a griglia `10×10`:** prima di sostituire l'asset, sovrapporre via `<canvas>` i contorni reali di camminamento/muri precedenti in ciano semi-trasparente + griglia `10–90%` per verificare che basi, entrambe le *Alcove*, le corsie e i muri delle fosse coincidano al pixel. Se il margine esterno risultasse compresso o slittato di qualche percento, riallineare con ritaglio/scala uniforme prima di esportare in PNG `1024×1024`.
4. **Pacchetto coordinate certificate (`src/data/mapCoordinates.ts`):** aggiornare e testare con `src/data/mapCoordinates.test.ts` tutti i punti normalizzati `[0..100]` (`fountains`, `nexus`, `inhibitors`, `22 turrets`, `alcoves`, `triBushes`, `laneBushes`, `12 jungleCamps`, `pits`, `river`, `chokeGatesLv1`, `plants`) e archiviare/rimuovere l'eventuale vecchio file di riferimento dopo verifica visiva in Chromium su `A1.01`, `A1.02` e prototipo pilota.

---

## 11. Standard Obbligatorio delle Lezioni (Audit Pre-Fase 3 & Post-Reset — 31 dic 2026)

1. **Coerenza per singola lezione (zero copia-incolla inutile) & zero schede sbrigative:** ogni lezione è un capitolo editoriale completo sul **proprio argomento**, sviluppando tutte le dimensioni pertinenti della **Parte V (22 sezioni)** del Kit Master. Le voci di baseline a livello modulo in `LESSON_SOURCE_MATRIX.csv` (`Counterplay`, `Crisis_Handling`) vanno sempre rese **specifiche sullo scenario reale della singola lezione**.
2. **Linguaggio semplice, concreto e diretto (zero tono supponente):** scrivere come un giocatore esperto che spiega chiaramente a un altro giocatore cosa vede sullo schermo e **quale azione eseguire** — **mai** frasi vaghe o accademiche (es. spiegare sempre *dove* stanno i minion, *cosa* fa il nemico e *cosa* succede quando torni).
3. **Sezione obbligatoria «Cosa fare se va male» (*Piano B / Recovery reale*):** ogni lezione operativa deve adattare al proprio scenario il materiale verificato dei **Dossier 37–44** (errore proprio, errore del compagno, play fallito, svantaggio).
4. **FAQ concrete con risposte:** alla fine di ogni lezione, domande stile FAQ con **risposta chiara e immediata** (non elenchi di domande lasciate vuote).
5. **Collegamenti interni e prerequisiti cliccabili con `[ID]` (`Cross_Links` + `Prerequisiti`):** ogni lezione che richiama fondamentali o concetti di lezioni precedenti (o anticipa sviluppi futuri) deve dichiarare nel file `.md` le sezioni **Prerequisiti** e **Lezioni collegate** con **codice lezione (`ID`)** e **link cliccabile immediato** (`#lezione-<ID>` + jump diretto nell'app), garantendo coerenza didattica, navigazione utente e tracciabilità per futuri quiz ed esercizi. Sul web la mappa in testa resta **espandibile e chiusa di base** (`screenOnly: true`: non viene stampata nel PDF A4).
6. **Fonti in fondo cliccabili con URL reale:** sia sul sito sia nel PDF A4 ogni fonte deve essere un link `<a href="...">` verificato; in `LESSON_RESOURCES.csv` le ancore di modulo vanno abbinate alla risorsa video/scritta puntuale di ciascuna lezione.
7. **Baseline unica Season 2026 (Patch 26.1 · nota 26.24 — Dossier 1, 30, 31, 37):**
   - **Minion:** 1ª wave **`0:30`** *(non più `1:05`)*, intervallo **`30 s`** (`25 s` da `14:00`, `20 s` da `30:00`); incontro indicativo centro Mid `~0:48–0:52`, Top/Bot `~0:58–1:02`; crash naturale Mid `~1:15–1:20`, Top/Bot `~1:25–1:35`.
   - **Giungla (`-35 s`):** Red Buff, Blue Buff, Wolves e Raptors **`0:55`** *(non più `1:30`)* · Gromp e Krugs **`1:07`** *(non più `1:42`)* · Difesa ingressi `0:00–0:50`, *late invade* e ward profonda `0:40–0:50` *(non più `1:15–1:25`)*.
   - **Obiettivi:** Scuttle **`2:55`** (respawn `2:30`) · Dragon **`5:00`** (respawn `5:00`) · Voidgrubs **`8:00`** (despawn `14:45`) · Rift Herald **`15:00`** (despawn `19:45`) · Baron **`20:00`** *(non più `25:00`)* (respawn `6:00`).
   - **Strutture e oro:** **`5` piastre × `120g`** su T1, T2 e T3 *(nessuna scadenza `14:00`)* · First Blood `+100g` · First Turret `+300g` · *Crystalline Overgrowth* `2%–3,3%` (Lv.1) → `8,8%–18,9%` (Lv.18), spento con *backdoor protection*.
   - **Meccaniche rimosse in Patch 26.1 (mai presentarle come attive):** *Atakhan*, *Blood Roses / Petals*, *Feats of Strength*, ***Lane Swap Detector* 2025** (sostituito dalle *Role Quests*).
8. **Dizionario operativo obbligatorio (nomi delle azioni, MAI tasti personalizzabili):** i comandi da tastiera in League of Legends sono configurabili da ogni giocatore; nel testo delle lezioni vanno usati **sempre i nomi tecnici delle azioni/funzioni**, mai il tasto predefinito come se fosse universale *(unica eccezione ammessa: spiegare le impostazioni/tasti predefiniti nella sezione `A2 — Controlli`, specificando sempre «di default» / «tasto personalizzabile»)*:
   - **Recall:** scrivere **«fare recall»**, **«recallare»** *(o raramente «richiamo alla base»)* — **mai** «premere B».
   - **Incantesimi dell'Evocatore:** scrivere **«usare Flash / Teleport / Smite / Ignite»** — **mai** «premere F / D».
   - **Visione e Trinket:** scrivere **«piazzare la Stealth Ward / usare l'Oracle Lens / attivare il trinket»** — **mai** «premere 4».
   - **Abilità / Negozio / Tabellone:** scrivere **«usare la Q/W/E o l'ultimate»** *(preferendo il nome abilità/ruolo nei testi generici)*, **«aprire il negozio»** *(mai «premere P»)*, **«aprire il tabellone punteggi»** *(mai solo «premere Tab»)*.
   - **Camera:** scrivere **«ricentrare la camera sul campione»**, **«camera libera / sbloccata»** e **«osservare i compagni»** — **mai** dare per scontato un tasto fisso come `Y`, `Spacebar` o `F2–F5` fuori dalla lezione controlli.
9. **Scheda obbligatoria 4 punti di applicabilità in DUE fasce visivamente distinte (subito dopo il riassunto):** mai impacchettare le 4 voci in una griglia 2×2 uniforme — vanno **separate in due fasce sovrapposte con stacco visivo immediato** (bordo laterale, sfondo tinteggiato e divisore esplicito) affinché lo studente riconosca a colpo d'occhio le due strategie **opposte ma entrambe valide** (*«negativa»* significa **piano alternativo/opposto**, **mai** strategia sbagliata; il rosso errore resta riservato ai veri sbagli!):
   - **Fascia superiore — Via principale (strategia positiva / standard, accento blu `#2B9BFF` / stampa `#0D589F`):**
     - **A cosa serve** *(vantaggio pratico reale)*;
     - **Quando si può applicare** *(condizioni concrete per usarla)*.
   - **Divisore centrale esplicito:** **`OPPURE`** *(sottotitolo sintetico centrato che stacca visivamente i due piani, senza frasi ridondanti)*.
   - **Fascia inferiore — Piano alternativo (accento ambra/terracotta caldo `#E6A23C` / stampa `#9A4A16`, sfondo leggermente tinteggiato e distaccato dalla fascia superiore):**
     - **Quando NON si applica** *(es. campione scarso in early, matchup sfavorevole, wave già persa, assenza info jungler)*;
     - **Cosa si fa invece** *(alternativa valida e concreta per gestire comunque al meglio la partita, più nella sezione «Se va male» cosa fare se **muori mentre ci provi**)*.
   Per i concetti collegati ma più complessi (es. *freeze offensivo per favorire un gank*, *macro midgame*), **non gonfiare la lezione introduttiva**: inserire invece rimandi espliciti alle lezioni successive indicando il relativo codice `[ID]`, link cliccabile e livello.
10. **Etichetta di difficoltà obbligatoria (Base / Intermedio / Avanzato + nota Elo):** ogni lezione deve mostrare in testata la propria fascia (**Base**, **Base–Intermedio**, **Intermedio**, **Intermedio–Avanzato** o **Avanzato**, coerente con la colonna `Level` di `LESSON_SOURCE_MATRIX.csv`), esplicitando **quando documentato dai coach** la fascia Elo tipica d'uso *(es. «fondamentale da Ferro a Challenger; rifinitura tipica di elo alti»). Se non esiste una soglia Elo univoca dichiarata dalle fonti, dirlo apertamente senza inventare numeri.*

---

## 12. Protezioni Opzionali Futura PWA (Parcheggiate)

- **Anti-DevTools / Blocco F12:** annotato come sola idea tecnica opzionale (`blockDevTools`), **NON applicare senza autorizzazione esplicita dell'autore**. Eventuali futuri interruttori (stampa PDF, copia, salvabilità, filigrana) sono documentati in `PWA_ARCHITECTURE_GUIDE.md` v0.8.

---

## 13. Check di Conformità Obbligatorio Pre- e Post-Scrittura (Fase 3 — Gate Editoriale)

Prima e dopo aver redatto **OGNI lezione** (secondo il ritmo rigoroso del §14: **`1` lezione intensa** oppure **max `3` leggere** per turno), è obbligatorio eseguire e superare tutti i **7 controlli** qui sotto. Se anche un solo punto fallisce, la lezione **NON è approvata**:

1. **Conformità Season 2026 / Patch 26.1 (zero timer vecchi):** ogni numero di spawn, wave, campo giungla, obiettivo, piastra e meccanica deve combaciare con §11.7. È vietato presentare come correnti: `1:05` (1ª wave), `1:30` (buff/wolves/raptors), `1:42` (gromp/krugs), `1:15–1:25` (ward/late invade pre-26.1), scadenza piastre a `14:00`, Baron `25:00`, *Atakhan*, *Blood Roses*, *Feats of Strength* o *Lane Swap Detector* 2025 (eventuali menzioni vanno confinate in riquadri storici espliciti).
2. **Timbro patch reale obbligatorio (ZERO segnaposti):** in testata di ogni lezione deve comparire la dicitura esplicita reale **`Scritta e verificata: Season 2026 · Patch 26.1 (nota 26.24)`** (o la patch effettivamente verificata al momento della modifica). Vietati segnaposti come `26.x`, `Season XXXX`, `TODO`, `TBD`, `da verificare` o `[SRC-*]` / `(OQ-*)` inline.
3. **Completezza integrale Parte V (22 sezioni) & zero compressione:** ogni lezione deve sviluppare con ampiezza editoriale da manuale definitivo tutte le dimensioni della Parte V (*spiegazione estesa, principi e regole, condizioni, eccezioni e limiti, variabili da osservare, alternative, macro/decisione migliore, counterplay avversario specifico, gestione crisi, errori comuni, più esempi e controesempi reali, figure/schemi §10.7, sintesi, FAQ con risposte, esercizio, obiettivi, glossario, divergenze/open questions, fonti verificabili*). **È vietato** comprimere le lezioni in schede brevi da ~1.000 parole o imporre un tetto fisso di pagine.
4. **Coerenza editoriale, linguaggio reale da gamer, zero autocitazioni e dizionario azioni:** italiano semplice, diretto e naturale da giocatore/coach (niente paroloni accademici, psicologici o ingegneristici fuori contesto, né titoli lunghi o traduzioni legnose dall'inglese; vedi §14.7); **mai** citare il nome provvisorio (*«0 to Challenger»*) o *«questo manuale»* dentro le lezioni; **rispetto assoluto di §11.8 (zero tasti personalizzabili imposti fuori da `A2`)**; sezione *«Cosa fare se va male»* specifica per **quella** lezione.
5. **Contesto, Prerequisiti, `Lezioni collegate` cliccabili e aggiornamento `LESSONS_DELTA_MAP.md`:** ogni lezione deve essere coerente con capitolo e manuale intero (`A0 → E0`), esporre nel sorgente `.md` codici `[ID]` e **link cliccabili** verso i prerequisiti e le lezioni collegate (resi su web in sezione espandibile chiusa di base ed esclusi dalla stampa PDF A4 superiore; utili anche per futuri quiz ed esercizi) e aggiornare **`LESSONS_DELTA_MAP.md`** subito dopo il controllo.
6. **Integrità visiva, responsive e stampa PDF A4 auto-impaginata:** **zero** specchiature/rotazioni/alterazioni di `map11.png` (§10.3), slot visivi compatibili con il layer sostituibile §10.7, leggibilità completa su Smartphone/Tablet/PC (§10.6) e compatibilità nativa con `PrintableLesson.tsx` (`PAG. X / N` senza tetto fisso di pagine, §10.5).
7. **Applicabilità a due fasce distinte & etichetta di livello (§11.9–11.10):** presenza obbligatoria della fascia **Base / Intermedio / Avanzato** (con eventuale nota Elo se documentata) e della scheda separata visivamente in **Via principale** (*A cosa serve · Quando si applica*) sopra e **Piano alternativo** (*Quando NON si applica · Cosa si fa invece*) sotto, più caso *«se muori mentre ci provi»*.

---

## 14. Skill di Composizione Editoriale Fase 3 (Protocollo Post-Reset — Obbligatorio)

Questa sezione codifica le regole vincolanti apprese dal reset del 31 dicembre 2026:

1. **Divieto assoluto di produzione di massa e abbreviazione:** è vietato generare interi moduli da `7–20` lezioni in una sola risposta o ridurre le lezioni a schede riassuntive. Un errore di fretta obbliga a buttare e rifare il lavoro.
2. **Ritmo controllato per complessità:**
   - **Lezione intensa / densa / tecnica:** scrivere **`1` sola lezione per volta**, completarla al 100%, eseguire tutti i 7 controlli del §13 e aggiornare `LESSONS_DELTA_MAP.md`.
   - **Lezioni leggere / introduttive semplici:** al massimo **`3` lezioni per turno**, verificando ognuna singolarmente in `LESSONS_DELTA_MAP.md`.
3. **Lettura preventiva obbligatoria prima di scrivere:** prima di redigere `X.YY`, leggere sempre:
   - la voce della lezione in `LESSON_SOURCE_MATRIX.csv` + il relativo `Dossier` in `PRIMARY_RESEARCH_DOSSIER.md`;
   - la mappa progressiva **`LESSONS_DELTA_MAP.md`** (termini già introdotti, lezioni già scritte, prerequisiti effettivi, moduli vicini);
   - la sezione `KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.md` pertinente per non perdere sfumature di contesto.
4. **Sorgente unica `.md` → Web / PDF senza perdita di sezioni:** ogni `.md` salvato sotto `LESSONS/<MODULO>/<ID>_<SLUG>.md` deve essere parsato integralmente dal reader (`src/utils/lessonMarkdownParser.ts`) senza troncare sotto-sezioni, multi-esempi, variabili, counterplay, questioni aperte o link cliccabili (`Prerequisiti` / `Lezioni collegate`).
5. **Tracciamento univoco in `LESSONS_DELTA_MAP.md`:** nessun altro file sparso deve duplicare l'avanzamento parziale delle lezioni. `LESSONS_DELTA_MAP.md` è l'unico registro progressivo vivo (confrontabile contro `PROJECT_STATE.md` a fine modulo).
6. **Protocollo leggero per singola lezione (NO rigenerazione `.zip` / `PROJECT_STATE.md` / `CHANGELOG.md` a ogni lezione):** dopo ogni singola lezione si aggiornano **solo** il file `.md`, il relativo `module*.ts`, **`LESSONS_DELTA_MAP.md`** e la singola riga in `LESSON_SOURCE_MATRIX.csv` / `LESSON_RESOURCES.csv`, eseguendo i controlli del Gate §13, test, build e lint. La rigenerazione di **`public/CORREZIONE_V0_TO_ALPHA.zip`** e il riallineamento di `PROJECT_STATE.md` / `CHANGELOG.md` avvengono **esclusivamente a fine modulo, a traguardo chiave o su richiesta esplicita dell'utente** (così da preservare risorse, tempo e chiarezza).
7. **Linguaggio reale da giocatore & Divieto assoluto di autocitazione / nome provvisorio:**
   - **Zero autocitazioni e zero nome provvisorio nelle lezioni:** **non** scrivere *«0 to Challenger»*, *«titolo provvisorio»* o *«questo manuale»* dentro titoli, testi, FAQ, glossari o note finali delle lezioni (al massimo *«nelle nostre lezioni»*, *«nel corso»*, *«qui»*). Quando in Fase 4 cambierà nome/identità non dovremo modificare centinaia di file a mano.
   - **Italiano semplice da gamer (zero paroloni o calchi dall'inglese):** titoli, sottotitoli e didascalie delle figure devono essere **brevi, chiari e immediati** (si capisce subito di cosa si parla). Vietati termini fuori contesto da psicologi, ingegneri o accademici (*overgeneralizzazione*, *survivorship bias*, *hindsight bias*, *albero decisionale condizionale*, *principio primo*, *euristica*, *conoscenza dichiarativa*, *motore di gioco* usato a caso, *rigidità mentale*, *relativismo*, *dogma* ripetuto a forza): usare parole vere e alla mano (*generalizzare*, *ricordare solo quando è andata bene*, *decidere in base alla partita*, *regole fisse del gioco*, *consigli pratici*, *colpo di fortuna*, *abitudine fissa*). Restano solo i termini inglesi di LoL usati davvero in partita (*CS*, *XP*, *prio*, *freeze*, *crash*, *recall*, *tempo*, *cross-map*, *Mental Stack*, *VOD review*, *autopilota*), spiegati in modo semplice.
8. **Ambivalenza linguistica EN ↔ IT — Nuvolette al posto delle parentesi ripetute (§14.8):**
   - **Obiettivo:** mantenere un dizionario unico (`src/data/bilingualGlossary.ts`) + componente automatico (`src/components/GlossaryText.tsx`) che sottolinea i termini inglesi chiave di LoL e apre una nuvoletta temporanea con traduzione italiana e nota breve (hover su PC, tocco su mobile; chiusura su tap esterno / scroll / `Esc`; invisibile in PDF).
   - **Regola di scrittura:** **preferire sempre la nuvoletta automatica** invece di riempire il testo di traduzioni tra parentesi ripetute ogni volta che compare lo stesso termine (*Rift Scuttler*, *Voidgrubs*, *Rift Herald*, *Dragon*, *Baron*, *Summoner's Rift*, ecc.). Se un termine chiave manca dal dizionario, aggiungerlo **nel dizionario centrale**, mai appesantire i paragrafi.
9. **Standard illustrazioni didattiche passo-passo (1 concetto = 1 tavola pulita, §14.9):**
   - **Mai sovrapporre tutto su 1–2 mappe affollate:** ogni concetto importante (es. basi/fontane/inibitori/torri, singole corsie Top/Mid/Bot, quadranti giungla, fossa Dragon, fossa Baron/Herald/Grubs, fasi temporali, *flank* o rotazioni macro) va mostrato **accanto alla sezione che lo spiega**, con **1 tavola pulita per concetto** e un massimo leggibile di `3–6` marker.
   - **Interattivo su web, completo in stampa A4:** sul web preferire tab/step cliccabili (es. `Mappa completa · Basi · Top · Mid · Bot · Giungla · Fiume` oppure fasi `1 → 2 → 3 → 4`), mentre in PDF A4 mostrare la sequenza completa ben distanziata tramite `printNode`.
   - **Mappa reale non alterata (§10.3) + colori non confondibili (§10.2):** solo `map11.png` ufficiale senza rotazioni né specchiature, ritagli reali (`2:1` o quadrati) e **7 colori distinti** senza accostare mai ambra e oro.
   - **Resoconto esplicito in chat a fine lezione:** indicare sempre numero parole, tavole visive create, logica espositiva scelta e i `7/7` controlli del Gate §13 realmente eseguiti.
10. **Gestione Update Stagionali (Season 27 → 28+) & Zero Dipendenze Esterne a Runtime (§14.10):**
   - **Registro dipendenze stagionali (`LESSONS_DELTA_MAP.md §6`):** ogni lezione che cita timer, piastre, mostri neutrali, meccaniche stagionali o conteggi patch viene tracciata nella tabella **`§6`** di `LESSONS_DELTA_MAP.md` (con livello di impatto `Zero / Basso / Medio / ALTO` e posizione esatta `§`/file), così da sapere subito cosa aggiornare quando arriveranno **Season 27, 28 e successive** (e predisporre in futuro una micro-nota sintetica *«Cosa è cambiato in questa Season»* sulle sole lezioni modificate).
   - **Zero dipendenze esterne a runtime (font e asset statici 100% locali):** tutte le risorse caricate automaticamente al render devono provenire dal dominio stesso dell'app: font tipografici self-hosted via `@fontsource/*` (`Cinzel`, `Source Sans 3`, `IBM Plex Mono`) senza chiamate CDN a Google Fonts, e mappe/icone ufficiali LoL servite localmente da `/assets/lol/` (preservando la dicitura *Riot Legal Jibber Jabber*). Restano esterni solo i link cliccati volontariamente dall'utente verso fonti ufficiali o YouTube.



