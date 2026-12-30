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
- **Squadre (tassativo su campioni, minion, torri, ward e frecce):** **Blu `#2B9BFF`** vs **Rosso `#E84057`** — mai colori casuali (es. giallo).
- **Contrasto Stampa A4 (obbligatorio su carta chiara):** testo `#181E29`, note `#464F5E`, oro stampa `#7D5B14`, blu stampa `#0D589F`, rosso stampa `#A61D32`, superfici riquadri `#FCFAF4`, intestazioni tabelle `#F2EAD3`.

### 10.3 Regole delle Tavole Tattiche (Standard Coach / RiftKit)
- **Ritaglio dedicato alla sola corsia/zona utile:** es. per la Top Lane lato Rosso, ritaglio `2:1` orizzontale sulla mappa ufficiale `map11.png` (`512×512`) — mai mostrare mezza mappa con aree vuote irrilevanti. Stesso principio per Mid, Bot, Dragon Pit, Baron Pit e percorsi giungla.
- **DIVIETO ASSOLUTO DI SPECCHIARE, RUOTARE O ALTERARE LA MAPPA:** è vietato usare `scale-x-[-1]`, rotazioni o deformazioni su `map11.png` *(errore del prototipo v5 corretto nel v6)*. Per mostrare una situazione difensiva lato Blu (es. Freeze sotto torre T1 Blu), **spostare semplicemente la finestra di ritaglio sulla vera torre Top alleata Blu** (`x=10..190, y=88..178` su `map11.png`, mantenendo intatti fiume, tri-bush, alcove e orientamento reale).
- **Minion standardizzati:** punto circolare medio = minion normale; punto circolare più grande bordato oro `#C89B3C` = cannone.
- **Torre e raggio reale (`775u`):** icona ufficiale minimappa `icon_ui_tower_minimap.png` centrata sulla posizione reale della torre + cerchio tratteggiato `31.2% W × 62.4% H` colorato di squadra.
- **Frecce pulite:** tratto singolo colorato con leggera ombra (`drop-shadow(0 1px 2px rgba(0,0,0,0.45))`) — **nessun bordo nero esterno** che copre la corsia.
- **Pulizia visiva:** **zero** riquadri flottanti, etichette sovrapposte sulla mappa (`Alcove`, `Fiume`) o legende prolisse sotto la figura.

### 10.4 Ordine di Lettura & Componenti Editoriali delle Lezioni (Aggiornato v7)
- **Contenuti essenziali SEMPRE in alto e centrali:** (1) Hero chiaro + **timbro patch reale** + **livello difficoltà (Base / Intermedio / Avanzato + nota Elo/coach)** + 1 frase umana → (2) Spiegazione pratica + **scheda sintetica 4 punti (*A cosa serve · Quando usarla · Quando NON si applica · Cosa fai invece*)** → (3) Schema tattico / tabelle operative → (4) Esempio giusto vs Errore classico **concreto** → (5) *«Dopo / Se va male»* (incluso **se muori mentre ci provi**) + **collegamenti a lezioni più avanzate** etichettati per livello → (6) Video gratuito YouTube (embed `youtube-nocookie.com` click-to-load sul sito, link cliccabile + URL visibile in PDF A4; fallback a fonte scritta primaria se manca video adatto).
- **Dettagli secondari SEMPRE in fondo:** FAQ con **risposte concrete** (mai solo domande vuote) → Esercizio pratico → **Obiettivi & Glossario rapido** (con placche cliccabili collegate allo schema) → **Fonti cliccabili con URL reali** + note Season + diritti Riot.
- **Fonti SOLO in fondo:** mai tag `[SRC-*]` o `(OQ-*)` dentro i paragrafi didattici.

### 10.5 Standard di Esportazione PDF A4 Dinamico (Valido per TUTTE le lezioni presenti e future)
- **Formato e margini dinamici:** `@page { size: A4 portrait; margin: 14mm 11mm 14mm 11mm; }` con **intestazione (`@top-left`, `@top-right`) e piè di pagina (`@bottom-left`, `@bottom-right`) alimentati LIVE dai metadati della singola lezione** (un solo oggetto `LESSON_META` → aggiornano automaticamente ID, titolo breve, livello, timbro patch, data revisione e `Pag. X / Y` a ogni modifica della lezione, zero stringhe fisse duplicate).
- **Spazio riservato a Marchio / Logo / Bollino (`brand_seal_slot`) + Link cliccabile alla pagina della lezione:**
  - In cima (`@top-left` e fascia stampa compatta su Pag. 1) e/o nel piè di pagina (fascia finale su ultima pagina), ogni lezione esportata riserva uno **spazio esplicito `[LOGO / BOLLINO]`** (placeholder etichettato pronto per essere sostituito da un singolo file quando esisterà il marchio definitivo) e una **voce di versione/aggiornamento live**.
  - Poiché i testi dei margini CSS `@page` non sono cliccabili nei lettori PDF, **il link ipertestuale reale (`<a href={lessonUrl}>`) alla pagina online della lezione** viene inserito **nell'HTML stampato** (fascia superiore di Pag. 1 + blocco finale fonti), costruito dinamicamente dal percorso canonico della lezione.
- **Selettori nascosti in stampa:** `.app-header`, `.app-sidebar`, `nav`, `.no-print` (**mai** `header` generico, altrimenti sparisce la copertina Hero della lezione!).
- **Regole generali valide su lezioni corte o lunghe:**
  - `break-after: avoid` su tutti i titoli `h2` / `h3` (mai titoli orfani a fine pagina).
  - `break-inside: avoid` su card, box esempi/controesempi, singole tavole tattiche, blocchi domande, box esercizio e piè di pagina fonti.
  - Tabelle sempre con `overflow: visible !important`, `thead { display: table-header-group; }` (l'intestazione si ripete se la tabella va su due pagine) e `tr { break-inside: avoid; }`.
  - Componenti interattivi (tab delle fasi, schede multiple, spoiler/accordioni) **sempre espansi per intero in stampa** tramite contenitori `.print-only` / classi di visibilità stampa, così nessuna parte della lezione resta nascosta nel PDF.
  - Player video YouTube nascosto in stampa e sostituito da un **box compatto con `<a href="...">` cliccabile**, titolo, canale, minutaggio/nota e URL leggibile.
  - Nessun bordo esterno aperto tra più pagine sull'articolo principale.
- **Esempio verificato (`4/4` pagine — Lezione Pilota v9):** Pag. 1 (Fascia Logo/Link live + Hero con timbro patch reale + `1` Riassunto semplice + Scheda 4 parti a due fasce distinte + `2` Tabelle timer 26.1/XP + `3` Esempi concreti), Pag. 2 (`4` Schema Tattico con tutte e 4 le fasi in schede orizzontali ampie `7/12` + `5/12`), Pag. 3 (`5` *Dopo la 4ª wave / Se va male* + Prossimi passi + Video YouTube cliccabile + FAQ con risposte), Pag. 4 (Esercizio + Obiettivi + Glossario rapido + Fonti cliccabili, nota Season 2026, slot bollino/link pagina lezione e attribuzione Riot Games).

### 10.6 Regole Responsive Universali (Smartphone · Tablet · PC) per TUTTE le lezioni
- **Smartphone (`< 640px`):** colonna singola verticale, testo base `≥ 15px`, tavole tattiche `2:1` a piena larghezza (mai compresse accanto al testo), tabelle con scorrimento orizzontale contenuto (`overflow-x-auto`) senza far sbordare la pagina, pulsanti e placche toccabili (`≥ 40–44px`), menu laterale a cassetto richiudibile.
- **Tablet (`640–1024px`):** due colonne solo per contenuti brevi e bilanciati (esempio vs controesempio, definizioni glossario); tavole tattiche ancora a tutta larghezza per massima nitidezza dei dot e delle icone.
- **PC (`> 1024px`):** larghezza lettura controllata (`max-width: 72–78ch` per i paragrafi lunghi), indice sezioni o pannello laterale *sticky* nella futura PWA, tavole tattiche ampie con legenda/dettagli affiancati o sottostanti senza mai comprimere il terreno di gioco.

### 10.7 Layer Asset Sostituibili (Riot → Asset Privati Futuri)
- Le lezioni e le tavole tattiche devono **referenziare sempre ID logici, coordinate e ritagli** (mai percorsi rigidi duplicati nel testo), così gli asset ufficiali Riot usati oggi potranno in futuro essere **sostituiti in blocco** con asset privati/originali mantenendo gli stessi nomi e posizionamenti su tutte le 394 lezioni.

---

## 11. Standard Obbligatorio delle Lezioni (Audit Pre-Fase 3 — 30 dic 2026)

1. **Coerenza per singola lezione (zero copia-incolla inutile):** ogni lezione deve essere esaustiva sul **proprio argomento** (non ripetere gli stessi blocchi estranei ovunque).
2. **Linguaggio semplice, concreto e diretto (zero tono supponente):** scrivere come un giocatore esperto che spiega chiaramente a un altro giocatore cosa vede sullo schermo e **quale azione eseguire** — **mai** frasi vaghe o accademiche (es. spiegare sempre *dove* stanno i minion, *cosa* fa il nemico e *cosa* succede quando torni).
3. **Sezione obbligatoria «Cosa fare se va male» (*Piano B / Recovery reale*):** ogni lezione operativa deve adattare al proprio scenario il materiale verificato dei **Dossier 37–44** (errore proprio, errore del compagno, play fallito, svantaggio).
4. **FAQ concrete con risposte:** alla fine di ogni lezione, domande stile FAQ con **risposta chiara e immediata** (non elenchi di domande lasciate vuote).
5. **Collegamenti interni obbligatori (`Cross_Links` in `LESSON_SOURCE_MATRIX.csv`):** rimandi espliciti alle lezioni sorelle/prerequisiti.
6. **Fonti in fondo cliccabili con URL reale:** sia sul sito sia nel PDF A4 ogni fonte deve essere un link `<a href="...">` verificato.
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
   - **Divisore centrale esplicito:** *«Oppure · Strategia alternativa (opposta, non sbagliata)»*.
   - **Fascia inferiore — Piano alternativo (accento ambra/terracotta caldo `#E6A23C` / stampa `#9A4A16`, sfondo leggermente tinteggiato e distaccato dalla fascia superiore):**
     - **Quando NON si applica** *(es. campione scarso in early, matchup sfavorevole, wave già persa, assenza info jungler)*;
     - **Cosa si fa invece** *(alternativa valida e concreta per gestire comunque al meglio la partita, più nella sezione «Se va male» cosa fare se **muori mentre ci provi**)*.
   Per i concetti collegati ma più complessi (es. *freeze offensivo per favorire un gank*, *macro midgame*), **non gonfiare la lezione introduttiva**: inserire invece rimandi espliciti alle lezioni successive indicando il relativo livello.
10. **Etichetta di difficoltà obbligatoria (Base / Intermedio / Avanzato + nota Elo):** ogni lezione deve mostrare in testata la propria fascia (**Base**, **Base–Intermedio**, **Intermedio**, **Intermedio–Avanzato** o **Avanzato**, coerente con la colonna `Level` di `LESSON_SOURCE_MATRIX.csv`), esplicitando **quando documentato dai coach** la fascia Elo tipica d'uso *(es. «fondamentale da Ferro a Challenger; rifinitura tipica di elo alti»). Se non esiste una soglia Elo univoca dichiarata dalle fonti, dirlo apertamente senza inventare numeri.*

---

## 12. Protezioni Opzionali Futura PWA (Parcheggiate)

- **Anti-DevTools / Blocco F12:** annotato come sola idea tecnica opzionale (`blockDevTools`), **NON applicare senza autorizzazione esplicita dell'autore**. Eventuali futuri interruttori (stampa PDF, copia, salvabilità, filigrana) sono documentati in `PWA_ARCHITECTURE_GUIDE.md` v0.6.

---

## 13. Check di Conformità Obbligatorio Pre- e Post-Scrittura (Fase 3 — Gate Editoriale)

Prima e dopo aver redatto **OGNI lezione** (e a chiusura di **OGNI modulo completo `A0 → E0`**), è obbligatorio eseguire e superare tutti i **5 controlli** qui sotto. Se anche un solo punto fallisce, la lezione **NON è approvata**:

1. **Conformità Season 2026 / Patch 26.1 (zero timer vecchi):** ogni numero di spawn, wave, campo giungla, obiettivo, piastra e meccanica deve combaciare con §11.7. È vietato presentare come correnti: `1:05` (1ª wave), `1:30` (buff/wolves/raptors), `1:42` (gromp/krugs), `1:15–1:25` (ward/late invade pre-26.1), scadenza piastre a `14:00`, Baron `25:00`, *Atakhan*, *Blood Roses*, *Feats of Strength* o *Lane Swap Detector* 2025 (eventuali menzioni vanno confinate in riquadri storici espliciti).
2. **Timbro patch reale obbligatorio (ZERO segnaposti):** in testata di ogni lezione deve comparire la dicitura esplicita reale **`Scritta e verificata: Season 2026 · Patch 26.1 (nota 26.24)`** (o la patch effettivamente verificata al momento della modifica). Vietati segnaposti come `26.x`, `Season XXXX`, `TODO`, `TBD`, `da verificare` o `[SRC-*]` / `(OQ-*)` inline.
3. **Gerarchia di lettura v7:** nucleo operativo e tavole tattiche **sempre in alto e centrali**; in fondo **FAQ con risposte concrete**, Esercizio pratico, Obiettivi & Glossario rapido e **fonti cliccabili con URL reali** (`<a href="...">`) + attribuzione Riot Games.
4. **Coerenza editoriale, dizionario azioni e linguaggio diretto:** italiano semplice, concreto e da giocatore rankato (cosa succede sullo schermo, **quale azione eseguire** e cosa fare dopo); **rispetto assoluto di §11.8 (zero tasti personalizzabili imposti: niente «premere B», «premi F/D», «premi Tab», «premi 4»)**; sezione *«Cosa fare se va male»* specifica per **quella** lezione (zero copia-incolla di blocchi estranei); `Cross_Links` espliciti e verificati verso lezioni prerequisito/sorelle.
5. **Integrità visiva, responsive e stampa PDF A4 dinamica:** **zero** specchiature/rotazioni/alterazioni di `map11.png` (§10.3), coordinate e ritagli verificati per corsia/zona, leggibilità completa su Smartphone/Tablet/PC (§10.6) e stampa PDF A4 con **header/footer generati live dai metadati**, **slot logo/bollino placeholder**, **link cliccabile alla pagina della lezione**, zero titoli orfani, card tagliate o video/tab nascosti (§10.5).
6. **Applicabilità a due fasce distinte & etichetta di livello (§11.9–11.10):** presenza obbligatoria in apertura della fascia **Base / Intermedio / Avanzato** (con eventuale nota Elo se documentata) e della scheda separata visivamente in **Via principale** (*A cosa serve · Quando si applica*) sopra e **Piano alternativo** (*Quando NON si applica · Cosa si fa invece*, strategia opposta ma valida) sotto, più caso *«se muori mentre ci provi»* e rimandi espliciti alle lezioni successive più avanzate senza appesantire quella introduttiva.
