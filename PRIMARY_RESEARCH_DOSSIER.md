# PRIMARY_RESEARCH_DOSSIER.md — Dossier Tecnici Multi-Fonte (Modello Parte V del Kit Master)

**Stato:** Dossier di ricerca approfondita multi-fonte (Checkpoint 4 — Riallineamento alle fonti primarie).  
**Gerarchia editoriale applicata:**
- **Fonti primarie (`Livello A / B`):** Riot Games (Patch 26.1–26.24 / Data Dragon `16.24.1`), *Official Community LoL Wiki* (tabelle XP e timer via ricerca mirata), **We Teach League** (Coach Curtis, Nathan Mott, Coach Chippys, Coach Leo, Coach Charlie, Coach Cupcake), *Broken by Concept*, **AloisNL**, **xFSN Saber**, **Shok**, **Coach Rogue**, **Sinerias**, **Coach Kirei**, **Veigarv2** e **LS**.
- **Fonte secondaria di supporto (`Ruolo secondario`):** *The Disciplined Jungler* (`SRC-TDJ-001`, Vambient). **Non** viene mai usata come spina dorsale del curriculum: entra esclusivamente come prospettiva integrativa o termine di confronto esplicito (marcata con `OQ-011`, `OQ-015`, `OQ-016`).
- **Avvertenza metodologica trasparente:** i contenuti estratti tramite `search_web` sono sintetizzati fedelmente in italiano originale rispettando l'attribuzione e indicando i punti numerici ancora da confermare direttamente sul testo completo delle patch notes / video paywall (non pretendiamo di aver visionato lezioni video protette).

---

## Dossier 1 — Sistemi Season 2026 (Patch 26.1–26.24) & Meccanica XP / Livelli

- **Moduli:** `A1`, `A5`, `A6`, `A8`, `A11`, `B1–B5` · **Livello:** Beginner → Challenger
- **Fonti principali:** Riot Games Patch 26.1 (`SRC-RIOT-004`), Data Dragon `16.24.1` (`SRC-NEW-015`), LoL Wiki (`SRC-NEW-016`)
- **Fonte secondaria confrontata:** TDJ (`SRC-TDJ-001`) — *segnalata discrepanza `OQ-015` su timer piastre*

### Spiegazione estesa
La Season 2026 (avviata con **Patch 26.1**, tema Demacia) ha ristrutturato profondamente l'equilibrio tra **obiettivi neutrali** e **pressione strutturale sulle torri**, oltre a ribilanciare l'agenzia individuale dei ruoli tramite **Role Quests**. Qualunque guida o corso redatto prima del 2026 che parli di *Atakhan*, *Blood Roses*, *Feats of Strength*, Baron al minuto 25 o scadenza globale delle piastre al minuto 14:00 contiene presupposti **superati** (`OQ-017`). Sul fronte dei campioni, l'API ufficiale live `Data Dragon 16.24.1` attesta esattamente **173 campioni** (`OQ-012`).

### Principi, timer e tabelle documentate
1. **Esperienza campioni (livelli 1–18, più livelli 19–20 esclusivi Top Quest):**
   - Livello 2: **280 XP** totali (Solo lane: **1° minion della 2a wave**, ossia 6 minion della 1a + 1 melee della 2a).
   - Livello 3: **660 XP** totali (280 + 380; Solo lane: primi minion della **3a wave**).
   - Soglie successive (XP richiesta per passare al livello indicato): +480 (4°), +580 (5°), +680 (6°), +780 (7°), +880 (8°), +980 (9°), +1080 (10°), +1180 (11°), +1280 (12°), +1380 (13°), +1480 (14°), +1580 (15°), +1680 (16°), +1780 (17°), +1880 (18°; totale **18.360 XP**). Livelli 19–20 (solo Top Quest): +1980 / +2080 XP.
   - **Condivisione XP in corsia duo (Bot):** entro raggio `1500` unità, il pool condiviso riceve un bonus (~30%) e si divide fra i due campioni, risultando in circa **~65% dell'XP solo per campione** (Melee ~60 solo / ~39 duo; Caster ~30,4 solo / ~19,8 duo; Cannon ~93 solo / ~60,5 duo — valori base soggetti a lieve variazione temporale).
   - *Correzione critica `OQ-018`:* una sintesi web secondaria attribuiva il livello 3 in bot lane alla 2a wave; la tabella XP dimostra che in duo il livello 2 arriva **durante la 2a wave** e il livello 3 **tra la 3a e la 4a wave**.
2. **Timer principali campi e obiettivi neutrali (Season 2026 — Patch 26.1):**
   - **Minion 1ª wave:** spawn **`0:30`** (anticipato da `1:05` in Patch 26.1), ogni `30 s` (`25 s` da `14:00`, `20 s` da `30:00`).
   - **Campi giungla (anticipati di `35 s` in Patch 26.1):** **Red Buff, Blue Buff, Wolves e Raptors `0:55`** *(non più `1:30`)* · **Gromp e Krugs `1:07`** *(non più `1:42`)*.
   - **Rift Scuttler:** primo spawn **2:55** (entrambi i lati del fiume); respawn **2:30** (uno solo per volta casuale dopo la coppia iniziale).
   - **Elemental Dragon:** primo spawn **5:00**; respawn **5:00**. **Elder Dragon:** dopo 4 Draghi (Soul), respawn **6:00**.
   - **Voidgrubs:** primo spawn **8:00** (3 Grubs, una sola volta per partita); despawn **14:45**.
   - **Rift Herald:** primo spawn **15:00** (una sola volta per partita); despawn **19:45**.
   - **Baron Nashor:** ripristinato a **20:00** dopo la rimozione di Atakhan; respawn **6:00**.
   - **Tuning sistemico Patch 26.1:** rimossi *Atakhan*, *Blood Roses*, *Feats of Strength* e il ***Lane Swap Detector*** (sostituito dalle Role Quests); ripristinato oro First Blood (`+100g`) e First Turret (`+300g`); mostri epici ~15% più resistenti con scalata legata ai livelli dei campioni e XP di comeback aumentata.
3. **Strutture, Plating e Crystalline Overgrowth (Patch 26.1):**
   - **Turret Plating:** `5` piastre da `120g` su T1, T2 e T3 (estese oltre le outer turret e **senza scadenza `14:00`**).
   - **Crystalline Overgrowth:** cristalli che crescono sulle torri di corsia bersagliabili (circa 90s dall'inizio); il primo auto-attacco di un campione li frantuma infliggendo danno vero bonus proporzionale alla vita max della torre (`2%–3,3%` Lv.1 → `8,8%–18,9%` Lv.18; non si attivano durante protezione backdoor / assenza minion).
4. **Role Quests (Patch 26.1):**
   - **Top Lane:** accesso universale a Teleport (consente di scegliere una summoner di combattimento nello slot), bonus XP, **level cap portato a 20** e *Unleashed Teleport* (con scudo se Teleport era già equipaggiato).
   - **Mid Lane:** potenziamento gratuito degli stivali e **Empowered Recalls**.
   - **Bot Lane (ADC):** slot oggetto aggiuntivo (**6 oggetti + stivali**).
   - **Jungle & Support:** mantenute le quest di item/ward con tuning numerico.

### Questioni aperte e patch context
- Baseline fissata a **Season 2026 (Patch 26.1 / nota 26.24)** senza micro-check continui patch-per-patch (`OQ-013`, `OQ-017`, `OQ-020` chiuse). Rivedere al cambio Season 2027+.

---

## Dossier 2 — Mentalità, Mental Stack, Review Framework e Champion Pool

- **Moduli:** `A0`, `A15`, `A16`, `D0`, `C0` · **Livello:** Beginner → Challenger
- **Fonti principali:** **We Teach League** (`SRC-WTL-001`), **Broken by Concept** — Coach Curtis & Nathan Mott (`SRC-NEW-001..005`), **Shok** (`SRC-NEW-008`)
- **Fonte secondaria confrontata:** TDJ (`SRC-TDJ-001`) — *divergenza metodologica `OQ-016`*

### Spiegazione estesa
Il cuore pedagogico dell'ecosistema **We Teach League / Broken by Concept** (Coach Curtis e Nathan Mott) rifiuta il miglioramento basato sul volume cieco, sull'ossessione per i risultati a breve termine (*LP / outcome*) e sulla ricerca di consigli generici. Il modello poggia su un vincolo cognitivo reale: il **Mental Stack** (banda attentiva finita). Poiché *League of Legends* impone di gestire contemporaneamente micro, spacing, wave state, cooldown, minimappa e tracking del jungler, ogni elemento non automatizzato sottrae capacità decisionale al resto.

### Principi e regole documentati
1. **Processo vs Risultato (`Process over Outcome`):** misurare la qualità della propria partita dalla coerenza decisionale e dalle abitudini, non dall'esito LP o dal comportamento dei compagni.
2. **Il Ciclo WTL in 3 fasi:**
   - *(1) Detail-Focused VOD Review:* analisi approfondita di partite reali per isolare problemi **strutturali** e abitudini ricorrenti (non singole morti isolate).
   - *(2) Pattern Recognition:* riconoscere la causa radice (*root cause*) in scenari che si ripetono fra partite diverse.
   - *(3) Execution & Feedback Loop:* riportare le modifiche in solo queue su finestre di 1–2 settimane e rivalutare l'evoluzione.
3. **Trappola `"End of Review"` vs vera revisione:** limitarsi a constatare l'errore superficiale (*"sono morto perché sono stato gankato"*) non genera apprendimento. La revisione è essa stessa una competenza che mira a comprendere il percorso decisionale che ha prodotto lo scenario (modello delle fasi di competenza: *incompetenza inconscia → conscia → competenza conscia → inconscia*).
4. **Gestione del `Mental Stack` e Champion Pool ristretto:**
   - Curtis, Nathan Mott e Shok concordano su pool molto ridotti (**1–2 campioni**, oppure **1 blind-safe main + 1–2 pocket counterpick** secondo Shok).
   - Cambiare spesso campione o scegliere pick eccessivamente complessi/meta-chasing satura il Mental Stack perché costringe a pensare al funzionamento base del kit invece che al gioco macro.
5. **Divergenza critica con la fonte secondaria TDJ (`OQ-016`):**
   - **Posizione primaria WTL / BBC:** *non* portare in partita un *learning objective* micro rigido (es. *"in questa partita guarderò solo il fiume a 3:30"*), perché sovraccarica il Mental Stack e peggiora la lettura olistica live. La curiosità e gli obiettivi di studio appartengono alla **VOD review post-partita**.
   - **Posizione secondaria TDJ (Vambient):** suggerisce di scegliere un focus prima della coda e mantenere 1 sistema/pool per 50 partite (più regola stop dopo 2 sconfitte consecutive per evitare *tilt queue*).
   - *Sintesi critica:* la regola emotiva anti-tilt (fermarsi dopo sconfitte consecutive se non si è lucidi) è compatibile con WTL, mentre la differenza sull'uso dell'obiettivo *in-game* vs *post-game* va esposta trasparentemente allo studente.

### Errori comuni documentati
- Valutare una partita esclusivamente da KDA, danni o vittoria/sconfitta.
- Saltare da un campione all'altro in base alla tier list settimanale.
- Fare "review superficiale" fermandosi alla schermata di morte invece che ai 60–90 secondi precedenti.
- Riempire il Mental Stack con troppi micro-compiti simultanei durante la partita.

### Domande di verifica (Parte V)
1. Perché ruotare sei campioni diversi rallenta anche il miglioramento di wave management e map awareness?
2. Qual è la differenza operativa tra un errore osservato alla morte e una *pattern recognition* strutturale?
3. Perché WTL/BBC e TDJ divergono sull'inserire un *learning objective* rigido durante la partita live?

---

## Dossier 3 — Top Lane Fundamentals: Prime 4 Wave, Bounce, Freeze, Proxy & Tempo

- **Moduli:** `A5`, `A6`, `B1`, `A9` · **Livello:** Beginner → Challenger
- **Fonti principali:** **We Teach League Top Lane Academy — Coach Chippys** (`SRC-WTL-002`, `SRC-NEW-007`), **AloisNL** (`SRC-NEW-006`), **LoL Wiki XP** (`SRC-NEW-016`)

### Spiegazione estesa
La corsia superiore è la vera corsia isolata e lunga della mappa: gli errori di gestione della wave non restano piccoli ma si amplificano in svantaggi di esperienza, livelli, piastre (ora anche interne/inibitore in Patch 26.1) e vulnerabilità ai gank. Sia **AloisNL** sia **Coach Chippys** (WTL) strutturano la laning phase intorno al controllo deterministico delle **prime 4 wave** e al concetto che la posizione della minion wave detta **trading, sicurezza, recall e tempo**.

### Principi, regole e condizioni di applicazione
1. **Level Spikes (Solo Lane, verificato con Wiki XP):**
   - **Livello 2** = 1° minion della 2a wave (280 XP). Conferisce un'abilità extra e priorità immediata per forzare il controllo spazio o punire.
   - **Livello 3** = primi minion della 3a wave (660 XP totali). Abilita il kit base completo per scambi estesi o all-in.
2. **Sequenza standard delle prime 4 wave (Slow Push → Crash → Bounce / Cheater Recall):**
   - **Wave 1–2 (Slow Push):** invece di colpire i minion a caso, mantenere un leggero vantaggio numerico (spesso eliminando i caster nemici o gestendo il ritmo in base al matchup) per impilare una wave corposa.
   - **Wave 3 (cannon wave) / Wave 4 (Crash):** usare il vantaggio di minion per spingere con decisione l'intera wave sotto torre avversaria.
   - **Cheater Recall:** mentre l'avversario è bloccato a farmare sotto torre, eseguire un reset rapido per comprare un componente (es. *Long Sword*, *Amplifying Tome*, *Boots*, *Control Ward*) rientrando senza perdere oro/XP.
   - **Bounce naturale:** dopo il crash la torre elimina i minion alleati più velocemente dei nemici; la wave si ricompone e **rimbalza verso la propria torre**, proteggendo dal jungler nemico ed esponendo l'avversario.
3. **Freezing (congelamento):**
   - Mantenere la linea di scontro appena fuori dal raggio della propria torre lasciando vivi alcuni minion nemici extra (comunemente **3–4 caster**, da regolare per posizione e salute wave) e limitandosi ai last-hit.
   - *Perché è letale in Top:* essendo una corsia lunga e isolata, il freeze obbliga il nemico a camminare in zona scoperta per raccogliere XP/oro, esponendolo ad all-in e gank.
4. **Fast Push vs Slow Push (criterio di scelta):**
   - **Slow Push:** per costruire "scudo di minion", preparare un dive, coprire l'avvio di Voidgrubs o costringere l'avversario a scegliere tra farm e trade.
   - **Fast Push:** quando serve **tempo immediato** per un reset pulito, per raggiungere una schermaglia in fiume o per punire una morte/base avversaria.
5. **Proxy (avanzato):**
   - Superare il laner avversario per intercettare le wave *tra* la torre esterna e interna nemica. Crea pressione di mappa enorme, obbliga top e/o jungler a rispondere verso la base nemica e libera finestre di tempo per rubare campi, resettare o ruotare.
6. **Impatto Patch 26.1 sul Top Laner:**
   - La **Role Quest Top** assegna accesso universale a Teleport (aprendo slot a summoner di combattimento), bonus XP, **level cap a 20** e *Unleashed Teleport*: la gestione di side wave, XP e timing TP diventa ancora più incisiva nel mid/late game.

### Eccezioni, counterplay ed errori comuni
- **Eccezioni:** contro matchup ranged/lane bully che controllano il livello 1 non forzare il push a costo della barra HP; cedere priorità sulla 1a–2a wave per proteggere salute e attendere il rimbalzo sicuro o il livello 3.
- **Errori comuni:** colpire i minion senza un piano sulla wave 1–2; restare oltre metà corsia mentre la wave sta rimbalzando *lontano* dalla propria torre senza tracking del jungler; chiamare un recall quando la wave è neutra o spinge lentamente verso il nemico; proxare senza conoscere la posizione di mid/jungler avversari.

---

## Dossier 4 — Mid Lane Fundamentals: Catena Wave → Tempo → Roam → Recall

- **Moduli:** `A4`, `A5`, `A6`, `A9`, `B3`, `C0` · **Livello:** Beginner → Challenger
- **Fonti principali:** **We Teach League Mid Lane Academy — Coach Curtis** (`SRC-WTL-004`, `SRC-NEW-004`), **Shok** (`SRC-NEW-008`), **Coach Rogue** (`SRC-ROG-003`)

### Spiegazione estesa
A differenza della Top Lane, la Mid Lane è più corta e collega direttamente entrambi i lati del fiume e della giungla. Per **Coach Curtis** (WTL) e **Shok**, ogni decisione di Mid Lane discende da una rigida **catena causale**: *Wave Management → Tempo → Roaming / Controllo Mappa → Vantaggi di Oro/XP*.

### Principi, regole e condizioni di applicazione
1. **Le tre leve di trading in corsia:**
   - **Vantaggio di minion:** mai iniziare scambi prolungati dentro una wave nemica più numerosa nei primi livelli (il danno minion supera le abilità iniziali).
   - **Finestre di trading (`Cooldown & Last-Hit`):** colpire l'avversario nell'istante in cui è bloccato nell'animazione di auto-attacco per un last-hit oppure subito dopo che ha speso un'abilità chiave di wave clear/mobilità.
   - **Spacing & Vision Hugging:** mantenere distanza parallela alla wave al limite della propria portata e posizionarsi sul lato (**hug vision**) in cui si possiede una ward attiva o si trova il proprio jungler, riducendo l'esposizione sui due accessi laterali.
2. **Tempo e generazione di finestre (`15–30s`):**
   - Chi spinge la wave sotto torre nemica più velocemente dell'avversario costringe quest'ultimo a restare a pulire i minion, comprando **tempo libero** per muoversi per primo.
3. **Anti-Fake-Roam Checklist (Coach Curtis):**
   - Prima di lasciare la corsia verificare: *(1)* wave crashata in torre nemica? *(2)* posizione del jungler nemico nota (mai camminare alla cieca nel fiume)? *(3)* roam ad alta probabilità (CC garantito / bersagli low HP, non coin flip)?
   - *Alternative quando non c'è roam:* rubare campi giungla nemici (es. Raptor), piazzare ward profonde, assistere il jungler su obiettivo o eseguire un reset pulito per spike di oggetti.
4. **Regole di Recall (Shok):**
   - **Regola base:** non resettare se la wave è neutra o spinge lentamente verso l'avversario (si perdono 1–2 wave di oro/XP e si consegna il bounce).
   - **Matching Base:** se l'avversario crasha e resetta, di norma va pareggiato il timing a meno di avere Teleport o wave clear istantaneo per rimandargliela subito in faccia.
   - **Sincronizzazione obiettivi:** resettare **45–60 secondi** prima degli obiettivi neutrali per tornare in mappa pieni e con oggetti spesi *prima* dell'arrivo avversario.
   - **Impatto Patch 26.1:** la **Role Quest Mid** premia il ruolo con potenziamento gratuito degli stivali ed **Empowered Recalls**, amplificando ulteriormente il valore del tempo di base e di rotazione.
5. **Champion Pool Mid (Shok):** 1 campione **blind-safe** con pochi matchup ingiocabili come main fisso + 1–2 **pocket counterpick** situazionali (evitare di inseguire la tier list della patch).

### Errori comuni documentati
- *"Fake roaming"*: abbandonare Mid con la wave a metà strada regalando CS, XP e danno torre per un'azione incerta.
- Scambiare *just because* ignorando minion aggro e cooldown nemici.
- Resettare solo perché "ho abbastanza oro per un item" rompendo lo stato della wave.
- Giocare al centro della lane o sul lato cieco senza traccia del jungler.

---

## Dossier 5 — Jungle Fundamentals: Clearing, Pathing, Gank Theory & Obiettivi (Confronto Primario vs Secondario)

- **Moduli:** `A8`, `A9`, `A11`, `B2` · **Livello:** Beginner → Challenger
- **Fonti principali:** **We Teach League Jungle Academy — Nathan Mott & Coach Leo** (`SRC-WTL-003`, `SRC-NEW-005`), **Sinerias** (`SRC-SIN-001`), **Coach Kirei** (`SRC-KIR-002..003`, catalogo verificato)
- **Fonte secondaria confrontata:** **TDJ / Vambient** (`SRC-TDJ-001`, estratti in `VERIFIED_EXTRACTS_TDJ.md`)

### Spiegazione estesa
Per **Nathan Mott** (co-fondatore WTL / ex-Saltu) e **Sinerias**, giocare Jungle ad alto livello significa sostituire reazioni emotive e ping di squadra con **efficienza meccanica di clear, lettura dinamica della mappa, modelli rigorosi di gank e conversione degli obiettivi**. L'approccio secondario di *The Disciplined Jungler* (Vambient) è coerente su diversi pilastri (tempo, full clear disciplinato, evitare coin flip e morti inutili), ma contiene dogmi semplificati — come *"mai Herald sopra Dragon"* (`OQ-011`) e regole di patch superate (`OQ-015`) — che **non** reggono al confronto multi-fonte.

### Principi, regole e confronto multi-fonte
1. **Efficienza meccanica del clear (`Tempo`):**
   - Nathan Mott insiste sulla pulizia meccanica del campo (spacing, gestione cooldown, ottimizzazione tempi per non perdere vita e secondi), mirando a mantenere economia/CS competitivi (riferimento alto livello **8–10+ CS/min** in base al campione).
2. **Pathing dinamico (non solo apertura fissa):**
   - *WTL / Nathan Mott & Sinerias:* il pathing va risolto in **champ select e caricamento** sulla base dei matchup di corsia: abbinare o evitare il jungler avversario, giocare verso la corsia ad alto valore / dive potential o coprire una corsia volatile.
   - *Nota secondaria TDJ:* propone il `Red → Blue full clear` come sequenza risolta quasi fissa per apprendere la disciplina iniziale e le risposte ai 3 opener alternativi (Raptor start, 3-camp gank, gank-heavy). *Sintesi:* ottima rampa didattica di partenza, ma a livelli avanzati il pathing si adatta dinamicamente a matchup e priorità.
3. **Tracking avversario:**
   - Combinare: *(a)* ingresso in ritardo in corsia (leash/start), *(b)* CS nel tabellone punteggi per dedurre i campi ripuliti, *(c)* trigger di pressione delle corsie e *(d)* lettura delle assenze sulla minimappa (integrata anche da TDJ). Il tracking trasforma il ruolo da reattivo a proattivo (countergank, cross-map, invade sicuro).
4. **Gank Theory Model (Nathan Mott):**
   - I gank sono manovre ad alto rischio: si avviano solo quando coincidono **stato della wave** (bounce/freeze/crash per dive), **salute**, **summoner spell spese**, **CC affidabile** e **conversione post-gank** (piastra, dive, obiettivo — non solo la kill).
5. **Priorità Obiettivi — Risoluzione divergenza `OQ-011` (`Voidgrubs / Herald` vs `Dragon`):**
   - *Consenso primario (Sinerias, Kirei, meta S15–S16):* **gli obiettivi sono conversioni dello stato di mappa, non una checklist fissa.**
     - **Early/Mid comps e priorità Top/Mid:** favoriscono **Voidgrubs (8:00)** e **Rift Herald (15:00)** per accelerare l'abbattimento torri (potenziato in Patch 26.1 da plating interne/inibitore e *Crystalline Overgrowth*).
     - **Scaling comps e priorità Bot:** favoriscono l'accumulo dei **Draghi (5:00+)** verso la **Dragon Soul**, con forte impennata di priorità su **3° e 4° Drago**.
     - **Cross-Map Trade:** se il nemico mostra bot per il Drago senza che la tua bot lane abbia priorità, prendere Grubs/dive top/campi opposti batte un fight in svantaggio.
   - *Posizione secondaria/minoritaria TDJ:* afferma *"mai Herald al posto di Dragon"* (tiebreaker assoluto su Dragon). **Conservata solo come nota secondaria divergente, NON adottata come regola del manuale.**

---

## Dossier 6 — ADC Fundamentals: Trading Stance, Tethering & 10 Regole Teamfight

- **Moduli:** `A2`, `A4`, `A13`, `B4` · **Livello:** Beginner → Challenger
- **Fonti principali:** **xFSN Saber** (`SRC-NEW-009`), **We Teach League ADC Academy** (`SRC-WTL-005`)

### Spiegazione estesa
Il ruolo ADC (Bot Lane Carry) coniuga vulnerabilità fisica estrema con la massima scalata di danno sostenuto (ora amplificata in **Patch 26.1** dallo **slot oggetto aggiuntivo** fino a 6 oggetti + stivali). Il framework di **xFSN Saber** traduce il ruolo in regole comportamentali rigorose che rimuovono le morti evitabili e proteggono l'uptime di danno.

### Principi e regole documentati
1. **Laning & Wave Control Bot:**
   - **Auto-responsabilità economica (`Main Character`):** in solo queue puntare alla continuità del proprio farm (benchmark formativo `9–10 CS/min` nei game puliti) e prendere decisioni oggettive anche quando la squadra pinga fight caotici.
   - **Push vs Sustain:** contro corsie sustain (es. Soraka/Yuumi) cercare di spingere in sicurezza per inchiodarle sotto torre e impedirne il trade; tracciare sempre il jungler per ritirarsi prima del gank.
   - **Trading Stance & Tethering:** punire il last-hit avversario sfruttando il blocco animazione; oscillare costantemente al limite del proprio range di attacco rientrando fuori dalla portata degli skillshot nemici.
2. **Regole operative di Teamfight & Mid-Game (xFSN Saber):**
   1. **`"How do I die?"` (Threat Assessment):** prima di ogni fight nominare le **1–2 abilità nemiche** che ti uccidono istantaneamente (es. *Malphite R, hook Nautilus, burst assassino*). Finché sono disponibili, restare fuori dalla loro portata.
   2. **Mai impegnarsi alla cieca:** non avviare azioni senza sapere come può rispondere il nemico né inseguire nella fog of war.
   3. **Disciplina `Front-to-Back`:** colpire il **bersaglio sicuro più vicino** (frontline), senza inseguire la backline nemica esponendosi a tutto il team.
   4. **Danza sui cooldown ("The Circle"):** sincronizzare gli spostamenti con i principali cooldown di ingaggio avversari.
   5. **Flash difensivo:** usare Flash come assicurazione sulla vita contro diver/assassini, *non* offensivamente salvo fight già chiaramente vinti per chiudere un'uccisione decisiva.
   6. **Pacing del fight:** lasciare che partano gli ingaggi e i cooldown di panico prima di entrare a pieno DPS.
   7. **Side wave nel mid-game:** raccogliere wave laterali *solo* quando la posizione delle minacce nemiche è tracciata (oppure congelare in zona sicura dopo la caduta della torre esterna).
   8. **Rifiutare i `Bait Fight`:** non seguire fight senza visione, in inferiorità numerica o sotto uno spike di oggetti (evitare morti a catena).
   9. **Itemizzazione per la sopravvivenza:** un pezzo difensivo tempestivo (*Guardian Angel / Hexdrinker / Maw*) aumenta il DPS effettivo perché *"chi muore infligge zero danno"*.
   10. **Self-VOD Review post-fight:** chiedersi sempre se l'errore fosse posizionamento, selezione bersaglio o ingresso senza visione.

---

## Dossier 7 — Support Fundamentals: Sinergia 2v2, Vision Line & Roam Checklist

- **Moduli:** `A7`, `A11`, `B5` · **Livello:** Beginner → Challenger
- **Fonti principali:** **Coach Cupcake** (`SRC-CUP-001`), **We Teach League Support / Bot Academy** (`SRC-WTL-006`, Coach Charlie & Cupcake), **ShoDesu** (`SRC-NEW-010`), **LoL Wiki XP** (`SRC-NEW-016`)

### Spiegazione estesa
Come documentato da **Coach Cupcake** e nella *Support Academy* WTL, il Support controlla la fase di corsia 2v2, la **linea di visione** dell'intera squadra e i tempi di rotazione verso fiume e mid lane. La competenza non risiede nelle giocate spettacolari ma nella coerenza dei fondamentali e nella sincronizzazione continua con la wave dell'ADC.

### Principi e regole documentati
1. **Sinergia 2v2 e dinamiche Ranged vs Melee:**
   - Allineare sempre il focus e la posizione con l'ADC: quando l'ADC avanza per un last-hit, il Support deve proiettare minaccia sullo stesso asse per scoraggiare punizioni.
   - **Ranged vs Melee:** i Support ranged puniscono gli approcci ai minion mantenendo lo spacing; i Support melee preservano HP, controllano i **cespugli (brush)** e attendono finestre di all-in (dopo il livello 2/3 o su errore nemico).
   - **Soglie XP corrette (`OQ-018`):** tracciare la 2a wave per il **Livello 2 duo** (~65% XP condivisa) e la 3a/4a wave per il **Livello 3 duo** (non confondere con la solo lane!).
2. **Controllo wave in Bot (`War of Attrition`):**
   - **Fast Push:** per conquistare il livello 2 o crashare prima di reset/roam.
   - **Slow Build:** per accumulare wave che forzano il nemico sotto torre liberando spazio a ward, dive o supporto al Drago.
   - **Sincronizzazione reset:** non abbandonare l'ADC durante un crash nemico sulla propria torre (lo espone a perdita massiva di oro/XP o dive 2v1/3v1).
3. **Estensione della `Vision Line`:**
   - In early game: ward difensive/informative contro le rotte del jungler (fiume, tri-brush).
   - Con la caduta delle torri e nel mid-game: spingere la linea di visione in avanti verso la giungla nemica attorno agli obiettivi attivi (**Dragon / Baron / Herald**).
   - Usare **Control Ward** sui choke point chiave e passare ad **Oracle Lens (Sweeper)** una volta completata la quest dell'item Support per negare visione prima di pick e obiettivi.
4. **Checklist Roam (Coach Cupcake):**
   - *(1)* **Stato wave:** la wave è spinta lontano dalla propria torre?
   - *(2)* **Salute & Mana:** l'ADC può sopravvivere in sicurezza 1v2 mentre sei via?
   - *(3)* **Timer & Jungler:** dove si trova il jungler nemico? È sicuro il passaggio verso Mid o verso lo Scuttle/invade alleato?
5. **Archetipi e Identità in Draft:**
   - **Engage** (es. *Nautilus, Rell, Thresh*): creare pick e forzare fight; **Enchanter** (es. *Lulu, Janna, Milio*): scalare, fare peel e proteggere l'output del carry. In Enchanter vs Engage la win condition di lane è spacing, poke iniziale e interruzione degli ingaggi avversari.

---

## Dossier 8 — Draft Theory, Win Condition & Scaling Matematico

- **Moduli:** `A3`, `A10`, `A17`, `C0` · **Livello:** Intermediate → Challenger
- **Fonti principali:** **Veigarv2** (`SRC-NEW-011`), **LS** (`SRC-NEW-012`), **Coach Kirei** (`SRC-KIR-002..003`, catalogo verificato)

### Spiegazione estesa
Il framework analitico di **Veigarv2** e **LS** tratta la selezione campioni e la strategia di partita come un problema di **ottimizzazione probabilistica e sinergia strutturale**, evitando pick scelti solo per abitudine o ego di corsia.

### Principi e regole documentati
1. **Struttura e bilanciamento della composizione:**
   - Valutare **sinergia**, **copertura dei tipi di danno** (equilibrio AP/AD contro itemizzazioni difensive facili), **abilitazione del jungler** (priorità e setup CC nelle corsie adiacenti) e **profilo di scalata**.
2. **Allineare la condotta di gara alla Win Condition del Draft:**
   - Una comp da **scaling / hyper-carry** vince neutralizzando la pressione iniziale ed evitando fight coin-flip (accettando di perdere risorse minori per raggiungere gli spike).
   - Una comp da **early tempo** deve convertire la priorità iniziale in obiettivi strutturali (Voidgrubs, Herald, piastre estese Patch 26.1) prima di perdere efficacia.
   - Riconoscere i profili di vittoria classici: *front-to-back*, *split-push pressure*, *pick composition*, *siege*, *protect-the-carry*.
3. **Analisi per cause radice (stile Veigarv2/LS):**
   - Oltre il KDA: domandare a ogni snodo *perché è stato preso questo trade? Dove era il jungler nemico? Era disponibile un tempo di freeze o cheater recall?* Trattare ogni minion, cooldown e secondo come risorsa misurabile.

---

## Dossier 9 — Controlli Base, Attack Move, Target Champions Only e Camera Control (`A2`)

- **Moduli:** `A2` (prerequisito di `A4` e `B4`) · **Livello:** Beginner (`0 → Intermediate`)
- **Fonti principali:** **Coach Curtis** (`SRC-NEW-004`), **Skill Capped** (`SRC-SC-001..002`, sintesi pubblica su meccaniche/settaggi), documentazione impostazioni client
- **Nota metodologica:** nessun numero arbitrario di DPI o sensibilità imposto; le impostazioni vengono descritte per funzione operativa e abituamento progressivo nel Practice Tool.

### Spiegazione estesa
Prima di imparare *wave management*, *trading* o *teamfight*, un giocatore deve controllare correttamente il proprio campione e la propria visuale. Gli errori di clic (*death click* verso il nemico quando si manca il modello bersaglio) e la telecamera bloccata sono tra gli ostacoli meccanici più frequenti perché tolgono informazioni sulla mappa e causano morti evitabili.

### Principi e regole documentati
1. **`Attack Move Click` + `Attack Move on Cursor`:**
   - Cliccare il movimento a vuoto fa camminare il campione *dentro* la minaccia avversaria.
   - Associare **Attack Move Click** a un tasto personalizzato comodo *(es. di default `A` oppure click sinistro)* e attivare **Attack Move on Cursor** fa attaccare il bersaglio più vicino al puntatore, non al modello del campione.
   - Alternare ritirata (*movimento diretto* indietro) e *Attack Move Click* verso il nemico consente di eseguire **kiting / orbwalking** mantenendo distanza di sicurezza.
2. **`Target Champions Only`:**
   - Evita di colpire minion o torri per errore durante dive o combattimenti dentro grandi wave.
   - **Limite tecnico importante da ricordare:** la normale *Attack Move* continua a colpire i minion anche se *Target Champions Only* è attivo; la restrizione protegge i **clic diretti di attacco/movimento e le spell puntate su bersaglio**.
   - Può essere configurato in modalità *Toggle* o *Hold* sul tasto personalizzato più comodo durante i dive.
3. **Camera sbloccata + azione *Ricentra camera sul campione*:**
   - La telecamera bloccata limita la lettura delle corsie, dei gank e degli skillshot a lungo raggio.
   - Soluzione didattica consigliata: usare **camera sbloccata** per esplorare la mappa (cursore sui bordi, minimappa o i tasti personalizzabili *Osserva compagno*, di default `F2–F5`), usando il tasto *Ricentra camera sul campione* *(di default barra spaziatrice)* per riagganciare istantaneamente la visuale durante scambi concitati e teamfight.
4. **Routine di addestramento nel Practice Tool (fuori dalle Ranked):**
   - Esercitarsi separatamente prima su camera sbloccata + *Ricentra camera*, poi su *Attack Move Click* attorno ai minion, infine su *Target Champions Only* su manichino circondato da minion/torre.

---

## Dossier 10 — Macro Midgame: Side Lane Assignments, Ping-Pong Wave, `4-1` e `1-3-1` (`A12`)

- **Moduli:** `A10`, `A12`, `B1`, `B3`, `B4` · **Livello:** Intermediate → Advanced
- **Fonti principali:** **Coach Curtis** (`SRC-NEW-004`), **Coach Kirei** (`SRC-KIR-003`, indice + concetti macro), **AloisNL** (`SRC-NEW-006`)
- **Avvertenza di verifica:** una sintesi automatica web suggeriva di *"lasciare support/campioni low-economy a tenere la mid lane"*; questa formulazione è stata **filtrata e non adottata** perché confonde l'organizzazione tipica della Solo Queue. Il riferimento verificato con i coach principali resta **evitare di condividere risorse inutilmente**, mantenendo i carry protetti con visione e accesso rapido a entrambi i lati del fiume e inviando nelle corsie lunghe i solo laner con mobilità, duello o Teleport.

### Principi e regole documentati
1. **Transizione al midgame e assegnazione corsie (`Side Lane Assignment`):**
   - Dopo la caduta delle prime torri esterne (*Tier 1*), continuare a raggrupparsi senza motivo fa perdere oro ed esperienza condivisi.
   - **Carry / campioni con Teleport o forte 1v1** raccolgono oro ed XP in solitaria sulle side lane (corsie lunghe) applicando pressione.
   - **Jungler e Support** funzionano da raccordo: controllano la visione attorno agli obiettivi attivi e sostengono le corsie laterali o la mid lane.
   - **Regola di sicurezza in side lane (AloisNL):** non oltrepassare il fiume senza visione o tracciamento delle minacce nemiche; spingere *senza sapere dove siano i nemici* non è split push, è esporsi a una morte gratuita.
2. **Formazione `4-1` vs `1-3-1`:**
   - **`4-1`:** quattro giocatori raggruppati (di solito sul lato dell'obiettivo attivo o in Mid) e una minaccia solitaria sulla corsia opposta (spesso con *Teleport* disponibile per riunirsi). È la struttura più affidabile in Solo Queue perché richiede meno coordinamento.
   - **`1-3-1`:** un giocatore in Top, uno in Bot e tre in Mid. Richiede due solo laner capaci di vincere 1v1 o scappare facilmente e tre compagni al centro dotati di wave clear/disengage. Serve a dividere la difesa avversaria quando la mappa è controllata.
3. **Meccanica `Ping-Pong` delle wave (Coach Curtis / Kirei):**
   - Spingere una side lane fino al crash/oltre la linea del fiume genera un **rimbalzo naturale**: mentre l'ondata si sposta verso la torre avversaria e poi torna indietro, ottieni **30–45 secondi di tempo sicuro** per riunirti, fare visione o lottare su un obiettivo.
   - Evitare le side lane "statiche" a metà mappa senza crash: bloccano la tua posizione e ti impediscono di ottenere tempo libero.

---

## Dossier 11 — Orientamento, Fasi di Partita, MMR/LP e Metodo di Apprendimento (`A0`)

- **Moduli:** `A0.01–A0.07` · **Livello:** Beginner (`0`)
- **Fonti principali:** Riot Games (`SRC-NEW-013..014`, policy ranked), **Coach Curtis & Nathan Mott** (`SRC-NEW-001..005`), **Dignitas** (`SRC-OPEN-002`)
- **Struttura raccolta:**
  1. **Fasi di partita (fluide, non rigide):** *Early Game* (fase di corsia, primi scambi, farm e primi obiettivi), *Mid Game* (crollo delle torri esterne, rotazioni, controllo centro mappa e visione), *Late Game* (oggetti completi, timer di morte lunghi, teamfight decisivi per Baron/Elder/Soul e chiusura del Nexus).
  2. **Distinzione `MMR` vs `Rank/LP`:** l'**MMR** è il punteggio nascosto di abilità calcolato **solo su vittorie e sconfitte** rispetto al livello della lobby (non contano KDA o danni); **Rank e LP** sono la parte visibile. Se `MMR > Rank` si guadagna più LP per vittoria e se ne perde meno; se `MMR < Rank` accade l'opposto.
  3. **Come leggere una regola di coaching (`Regola → Condizione → Eccezione`):** *Regola* = comportamento predefinito nella maggior parte dei casi; *Condizione* = contesto che la attiva (visione, HP, tracking); *Eccezione* = variabile superiore che ribalta la scelta.
  4. **Metodo iniziale `A0`:** 1 ruolo, pool ristretto (1–2 campioni), isolare un fondamentale per volta e rivedere le sconfitte guardando solo le proprie decisioni e morti evitabili.

---

## Dossier 12 — Regole, Mappa, Aggro Minion, Priorità Torri, Oro, Risorse e Campi Jungle (`A1`)

- **Moduli:** `A1.01–A1.12` · **Livello:** Beginner (`0`)
- **Fonti principali:** **LoL Wiki** (`SRC-NEW-016`), Riot Games (`SRC-NEW-013..015`), **CommunityDragon** (`SRC-OPEN-004`)
- **Regole meccaniche raccolte (evergreen):**
  1. **Priorità aggro dei minion** (raggio `500` unità; ricalcolo su perdita bersaglio o attacco diretto): *(1)* campione nemico che attacca un alleato, *(2)* minion nemico che attacca un campione alleato, *(3)* minion nemico che attacca un minion alleato, *(4)* torre nemica che attacca un minion alleato, *(5)* minion nemico più vicino, *(6)* campione nemico più vicino. Attacchi base e spell puntate sul campione nemico attivano subito il focus dei minion vicini (entro `~1000` unità); la maggior parte di skillshot/AoE non diretti no.
  2. **Priorità aggro delle torri:** se un campione nemico danneggia un alleato dentro il raggio torre, la torre aggro subito quel campione. Altrimenti: *(1)* trappole bersagliabili (es. scatole Shaco), *(2)* pet/cloni (Tibbers, Maiden, Daisy), *(3)* Siege/Super minion, *(4)* Melee minion, *(5)* Caster minion, *(6)* campioni. La torre mantiene il bersaglio finché muore, esce dal raggio o diventa non bersagliabile.
  3. **Fonti d'oro:** oro passivo, last-hit minion (Melee < Caster < Cannon/Super), mostri jungle, kill/assist/bounty, strutture/piastre/obiettivi epici, quest degli oggetti Support. *(Nota: timer e regole esatte delle piastre vengono tenute separate dalle patch, non fissate rigidamente al vecchio "14:00".)*
  4. **Inibitori:** alla distruzione generano **Super Minion** nella corsia corrispondente e si rigenerano dopo **5 minuti**.
  5. **Risorse campioni:** *Salute (HP)*, *Mana* (gestione rientri/incantesimi), *Energia* (pool ridotto, rigenerazione rapida per combo brevi), *Furia/Rabbia* (accumulo in combattimento che potenzia il kit).
  6. **Campi jungle e respawn base:** *Buff camps* (Blue/Red, respawn `5:00`), *campi standard* (Gromp, Wolves, Raptors, Krugs, respawn `2:15`). *Elemental Dragon* `5:00`, *Baron / Elder* `6:00`.
  7. **Controllo territoriale dopo la caduta della torre esterna:** oro globale, rimozione del rifugio sicuro nemico, accesso a ward profonde nella giungla avversaria, furto campi e libertà di rotazione verso il Nexus.

---

## Dossier 13 — Meccaniche Avanzate di Esecuzione (`A2` — integrazione al Dossier 9)

- **Moduli:** `A2.06–A2.13` · **Livello:** Beginner → Intermediate
- **Fonti principali:** **Coach Curtis** (`SRC-NEW-004`), **xFSN Saber** (`SRC-NEW-009`), **Skill Capped** (`SRC-SC-001..002`), community tecnica
- **Contenuti raccolti:**
  1. **Wind-up e cooldown di attacco:** ogni auto-attacco ha fase di *wind-up* (annullarla prima dell'impatto cancella il danno!) e fase di *recovery* (tempo libero per muoversi). Il *kiting/orb-walking* taglia i frame morti di recovery alternando movimento e *Attack Move Click*.
  2. **Animation cancel e `Flash` in wind-up:** troncare la coda di animazione con un'abilità/attiva (es. Tiamat) subito dopo il danno; per abilità con cast lungo (es. Lux Q, Ahri E), *Spell → Flash* sposta l'origine e riduce il tempo di reazione nemico.
  3. **Skill buffering:** inserire un comando durante un CC o un'animazione in corso lo accoda così da farlo partire al primo istante disponibile (es. *Flash* / dash difensivo).
  4. **Hitbox e `Lollipopping`:** molti skillshot lineari allargano leggermente l'area di impatto alla punta estrema del range massimo.
  5. **Posizionamento del mouse e `Pathing` (nota comparativa):** cursore **vicino al campione** aiuta micro-dodge e cambi direzione rapidi (es. xFSN Saber); cursore **più distante** lungo la traiettoria favorisce spostamenti fluidi evitando scatti nervosi. Nei passaggi in giungla, cliccare vicino agli angoli dei muri riduce giri inutili e ingressi ciechi nei cespugli.

---

## Dossier 14 — Classi Ufficiali, Sottoclassi e Archetipi di Draft (`A3`)

- **Moduli:** `A3.01–A3.12` · **Livello:** Beginner → Advanced
- **Fonti principali:** Riot Games classi ufficiali, **Veigar v2** (`SRC-NEW-011`), **LS** (`SRC-NEW-012`)
- **Tassonomia raccolta:**
  - **Tank:** *Vanguard* (ingaggio offensivo: Malphite, Leona, Ornn, Zac) vs *Warden* (protezione/peel: Braum, Tahm Kench, Shen, Taric).
  - **Fighter/Bruiser:** *Juggernaut* (immobile, alto danno/durata: Darius, Garen, Mordekaiser, Illaoi) vs *Diver* (mobile verso la backline: Camille, Vi, Jarvan IV, Irelia).
  - **Mage:** *Burst* (Syndra, Annie, Lux, Veigar), *Battlemage* (DPS sostenuto a corto/medio raggio: Ryze, Cassiopeia, Viktor, Vladimir), *Artillery* (poke lunghissimo: Xerath, Ziggs, Vel'Koz).
  - **Slayer:** *Assassin* (Zed, Talon, Akali, Katarina) vs *Skirmisher/Duelist* (Fiora, Jax, Yasuo, Yone, Master Yi).
  - **Marksman:** DPS fisico sostenuto a distanza (Jinx, Vayne, Caitlyn, Jhin).
  - **Controller:** *Enchanter* (cura/scudi/buff: Janna, Lulu, Karma, Nami) vs *Catcher* (hook/bind/pick: Blitzcrank, Thresh, Morgana, Pyke).
- **Archetipi di composizione:** *Engage/Wombo* (CC ad area + burst sincronizzato), *Poke & Siege* (consumo vita a distanza prima di torri/obiettivi), *Pick* (sfruttare fog of war per 5v4), *Split Push* (duellante in corsia laterale + 4 alleati con wave clear/disengage).

---

## Dossier 15 — Micro di Corsia, Trading, Minion Aggro e Matchup Ranged vs Melee (`A4`, `A5`, `A6`)

- **Moduli:** `A4.01–A4.16`, `A5.01–A5.18`, `A6.09–A6.20` · **Livello:** Beginner → Advanced
- **Fonti principali:** **Coach Curtis** (`SRC-NEW-004`), **xFSN Saber** (`SRC-NEW-009`), **Coach Chippys** (`SRC-NEW-007`), **AloisNL** (`SRC-NEW-006`), **Mobalytics** (`SRC-OPEN-001`), **Dignitas** (`SRC-OPEN-002`)
- **Principi chiave raccolti:**
  1. **Trading Stance & Tethering:** posizionarsi vicino ai propri minion morenti così il nemico deve scegliere fra CS e danno; danzare sul bordo esatto del range nemico per provocare spell a vuoto e punire in recovery.
  2. **Durata dello scambio:** *Short trade* (raffiche brevi + uscita, ideali per scudi/Electrocute/Phase Rush); *Extended trade* (3+ auto-attacchi e rotazioni multiple, favorisce bruiser/DPS); *All-in* (100% risorse e summoner per uccidere o espellere dalla corsia).
  3. **Regola dei caster per leggere la wave:** wave standard = 3 melee + 3 caster (ogni 30s); cannon wave = 3 melee + 2 caster + 1 cannon. A parità, la wave resta neutra; vantaggio di caster verso di noi spinge verso la nostra torre (soglia classica di **freeze**: 3–4 caster nemici vivi fuori torre).
  4. **Melee vs Ranged:** al Livello 1–2 cedere priorità e preservare HP assorbendo XP (sostenuti da Doran's Shield / Second Wind); lo spike si ribalta spesso al **Livello 3** (kit base completo) e al **Livello 6** (ultimate).
  5. **Thinning della wave & anti-dive:** eliminare i caster nemici prima che l'ondata entri sotto torre rimuove lo scudo di danno; se arrivano 8–12+ minion con HP bassi e possibilità concreta di dive, **allontanarsi completamente** vale più che regalare kill + piastre + 2 wave XP.
  6. **Da dietro vs da vantaggio:** essere sotto di 15–20 CS senza morti è recuperabile (l'XP viene prima del singolo last-hit); da vantaggio, congelare/negare risorse oppure crash → *roam/proxy/steal camps*.

---

## Dossier 16 — Visione, Tipi di Ward, Vision Line e Minimap Awareness (`A7`)

- **Moduli:** `A7.01–A7.12` · **Livello:** Beginner → Advanced
- **Fonti principali:** **Coach Cupcake** (`SRC-CUP-001`), **ShoDesu** (`SRC-NEW-010`), **Coach Curtis** (`SRC-NEW-004`), **Mobalytics** (`SRC-OPEN-001`), **Dignitas** (`SRC-OPEN-002`)
- **Strumenti e regole:**
  - *Stealth Ward* (trinket/quest Support): invisibile, durata 90–120s.
  - *Control Ward* (75g): visibile, permanente finché distrutta, disabilita/rivela ward nemiche/camuffamento/trappole (max 2 in inventario, 1 sulla mappa). Nota di Coach Cupcake: i laner devono evitare acquisti compulsivi che ritardano i propri item spike; Support e Jungler guidano la spesa.
  - *Oracle Lens (Sweeper)*: rivela e disabilita ward/trappole nei dintorni per ripulire gli accessi.
  - *Farsight Alteration (Blue Trinket, liv. 9):* controllo a distanza (`4000` unità) per evitare *face-check* letali nei pit/cespugli.
- **Visione offensiva vs difensiva:** difensiva negli ingressi della propria giungla quando si gioca *weak side*/da dietro; offensiva nelle intersezioni profonde nemiche ("autostrade" near Raptor/Gromp) quando si ha priorità.
- **Abitudine minimappa:** sguardo ritmico dopo ogni last-hit o ogni 3–5 secondi leggendo sia chi si vede sia *chi manca*.

---

## Dossier 17 — Economia Macro, Recall Sincronizzati, Summoner Timing e Setup Obiettivi (`A9`, `A10`, `A11`)

- **Moduli:** `A9.01–A9.14`, `A10.01–A10.20`, `A11.01–A11.14` · **Livello:** Intermediate → Challenger
- **Fonti principali:** **Coach Kirei** (`SRC-KIR-003`), **Coach Curtis** (`SRC-NEW-004`), **Sinerias** (`SRC-SIN-001`), **Mobalytics** (`SRC-OPEN-001`)
- **Principi raccolti:**
  1. **Reset sincronizzati:** spingere le wave e rientrare insieme per spendere oro e rientrare in mappa contemporaneamente senza perdere tempo o risorse.
  2. **Summoner Spell Tracking:** tracciare `Flash` (`300s`), `Ignite`, `Teleport` e difensive determina le finestre di dive, trade aggressivi e fight su obiettivi.
  3. **Strong Side vs Weak Side & conversione pick:** investire risorse sul lato vincente/volatile con setup; sul lato debole "perdere con grazia" senza morire. Regola d'oro: *"se non sai indicare quale obiettivo ottieni dopo un pick o una kill, non forzare"*.
  4. **Protocollo Obiettivi (60–90s prima dello spawn):** *(1)* slow push sulle corsie adiacenti per forzare scelta nemica fra wave e pit (5v4), *(2)* reset a 45–60s per oggetti e Control Ward, *(3)* controllo perimetro/choke point (non sedersi dentro il pit!), *(4)* *zoning* & *fishing* per punire gli ingressi ciechi, *(5)* esecuzione sicura con stop DPS vicino alle soglie di burst nemiche e combinazione **ability + Smite**, *(6)* **reset immediato** post-obiettivo (oppure **cross-map trade** se non contestabile).

---

## Dossier 18 — Teamfight, Movimenti, Ruoli e Priorità dei Bersagli (`A13`)

- **Moduli:** `A13.01–A13.16` · **Livello:** Intermediate → Challenger
- **Fonti principali:** **xFSN Saber** (`SRC-NEW-009`), **Coach Curtis** (`SRC-NEW-004`), **Mobalytics** (`SRC-OPEN-001`)
- **Modelli:** *Front-to-Back* (frontline vs frontline proteggendo il DPS costante), *Flank* (angolo laterale/da fog of war verso la backline), *Dive* (scavalcare la frontline), *Engage vs Disengage* (forzare sui propri cooldown vs rompere l'ingaggio nemico e aspettare la fine delle ultimate avversarie), *Peel* (CC difensivo per i carry).
- **Compiti per classe:** *Tank* (spazio e ingaggio), *Bruiser* (frontline o flank/peel), *Assassin* (attesa cooldown difensivi fuori visione, mai 1v5 davanti), *Mage* (controllo spazio AoE + 1 spell difensiva tenuta), *Marksman* (DPS sicuro dietro frontline), *Enchanter* (incollato al carry con scudi/interruzioni).
- **Scala priorità bersagli:** *(1)* minaccia letale immediata addosso a te/al carry → *(2)* bersaglio prioritario sicuro più vicino → *(3)* backline nemica **solo** con mobilità, flank o cooldown chiave spesi.

---

## Dossier 19 — Crisi, Ragionamento Alto Elo, Solo Queue vs Pro Play (`A14`, `A17`, `E0`)

- **Moduli:** `A14.01–A14.14`, `A17.01–A17.12`, `E0.01–E0.10` · **Livello:** Intermediate → Challenger
- **Fonti principali:** **Coach Curtis** (`SRC-NEW-004`), **Coach Kirei** (`SRC-KIR-003`), **AloisNL** (`SRC-NEW-006`), **Veigar v2** (`SRC-NEW-011`), **LS** (`SRC-NEW-012`)
- **Crisi & "fermare l'emorragia":**
  - Con nemico feedato, 5-man mid e zero visione/priorità: **concedere strutture** invece di regalare un ACE; vietate giocate da "eroe" e inseguimenti nella fog (*revenge chasing*). Usare skill/Blue Trinket a distanza, raccogliere wave sicure sotto T2/inibitore senza condividere XP in 5 al centro (stagnando il vantaggio nemico).
  - **Chiusura partita (evitare la trappola "ARAM mid"):** dopo aver vinto un fight → wave prima di obiettivo; dopo **Baron** → **base, spendere oro, sincronizzare e assediare** con minion potenziati (non forzare due volte lo stesso fight!); per aprire una base servono **pressione su più corsie/inibitori** per dividere la difesa.
- **Decisioni con informazioni incomplete & `Opportunity Cost`:** la fog of war è una zona di minaccia attiva (calcolare dove *può* essere il nemico); ogni rotazione costa CS, XP e piastre. Leggere i segnali comportamentali nemici (*cambio improvviso di aggressività = jungler presente*).
- **Solo Queue vs Pro Play:** non tutto è trasferibile — in Pro Play esistono comms vocali, fiducia sistemica e draft coordinato; in Solo Queue serve maggiore agency individuale, ma restano universali fondamentali, wave, matematica dei danni, *tempo* e controllo emotivo.

---

## Dossier 20 — Approfondimenti per i 5 Ruoli (`B1` Top, `B2` Jungle, `B3` Mid, `B4` ADC, `B5` Support)

- **Moduli:** `B1.01–B1.22`, `B2.01–B2.24`, `B3.01–B3.20`, `B4.01–B4.18`, `B5.01–B5.20`
- **Fonti principali:** **AloisNL & Coach Chippys** (Top), **Nathan Mott, Sinerias & Coach Kirei** (Jungle), **Coach Curtis & Shok** (Mid), **xFSN Saber** (ADC), **Coach Cupcake & ShoDesu** (Support)
- **Top (`B1`):** blind pick sicuri/versatili vs counterpick sull'archetipo; strongside (slow push wave 3 → dive/Voidgrubs) vs weakside (sopravvivenza, XP); **Teleport** come strumento macro globale (pushare prima di usarlo, non per coprire una brutta morte); anti-dive (thinning o abbandono torre); split push con visione profonda vs group con tank/utility; da dietro zero ego 1v1 + item difensivi/utility.
- **Jungle (`B2`):** archetipi *Full-Clear/Farm* vs *Gank-Heavy* vs *Control/Hybrid*; *farm vs gank* (non abbandonare campi per ping emotivi o gank a bassa probabilità); *lane volatility* & lettura del *countergank*; **Vertical Jungling** (concedere un quadrante per prendere il quadrante nemico opposto); crisi "tutte le lane perdenti" (niente gank in lane perse, difendere XP/campi e giocare lontano dal lato feedato); mid/late cicli di campi sincronizzati 60–90s prima degli obiettivi.
- **Mid (`B3`):** roam proattivo (dopo crash cannon wave) vs roam reattivo (costo opportunità su skirmish critiche in fiume/invasione jungler); evitare la "falsa priorità" (spingere restando senza mana/HP per combattere).
- **ADC (`B4`):** sincronia 2v2 (muoversi allo stesso asse del support, non lasciarlo 1v2); last-hit sotto torre (melee: 2 colpi torre + 1 AA; caster: 1 AA preparatorio + 1 colpo torre + 1 AA a bassi livelli/AD; tasto `S` per ritmo); target selection 2v2 (di norma ADC nemico; cambio immediato su support squishy fuori posizione senza cooldown chiave).
- **Support (`B5`):** controllo *brush* (livello 1, drop aggro minion, negazione visione), *body blocking* fisico degli skillshot per l'ADC, finestre roam (dopo crash/reset sincronizzato, mai su freeze nemico o slow push avversario verso dive), *engage vs peel* in base al draft.

---

## Dossier 21 — Champion Mastery, Error Taxonomy & Mentalità (`C0`, `D0`, `A15`, `A16`)

- **Moduli:** `C0.01–C0.12`, `D0.01–D0.14`, `A15.01–A15.18`, `A16.01–A16.14`
- **Fonti principali:** **Broken by Concept / We Teach League** (`SRC-NEW-001..005`), **Veigar v2** (`SRC-NEW-011`), **Coach Kirei** (`SRC-KIR-004`)
- **Champion Mastery (`C0`):** pool ristretto/OTP per azzerare il carico cognitivo sul kit; conoscenza di soglie di danno, limiti matchup e interazioni meccaniche; selezione mirata dei VOD (partite equilibrate o sconfitte decise dai propri snodi, non stomp); stat check preliminare (*op.gg* → CS/min, morti, build/rune) + pausa/domanda prima di ogni evento chiave.
- **Error Taxonomy (`Knowledge` / `Decision` / `Execution`):**
  - *Errore di conoscenza:* regola/interazione/timer ignorato → fix: studio teoria.
  - *Errore di decisione:* info nota ma scelta sbagliata → fix: lettura mappa/rischio.
  - *Errore di esecuzione:* scelta giusta fallita meccanicamente → fix: ripetizione/Practice Tool.
- **Gestione losing streak & shotcalling:** regola di stop dopo 2 sconfitte consecutive se lucidità emotiva cala *(nota: compatibile col protocollo anti-tilt)*, `/mute all` contro rumore emotivo, ping tempestivi (*On My Way* ~10s prima, *Danger* dopo obiettivi/inibitori) al posto di scrivere in chat; in difesa base eliminare sempre prima i **caster minion**!

---

## Dossier 22 — Filosofia di Itemizzazione, Gold Efficiency & Uso Corretto dei Siti Statistiche (`A9.02`, `B1.21`, `B3.17`, `B4.11`, `B5.17`, `C0.09` metodo)

- **Moduli:** `A9.02`, `B1.21`, `B3.17`, `B4.11`, `B5.17`, cornice metodologica `C0.09` · **Natura:** *Evergreen (nessuna ricetta fissa per patch o campione)*
- **Fonti:** **Dignitas** (`SRC-OPEN-002`), **LoL Wiki** (`SRC-NEW-016`), **`OP.GG` / `Lolalytics` / `U.GG`** (`STAT-001..003`), consenso guide aperte (`SRC-OPEN-001`, `SRC-OPEN-003`)
- **Concetti chiave:**
  1. **Gold efficiency & valore degli effetti:** ogni statistica base ha un valore in oro derivato dai componenti più economici; gli oggetti leggendari completati esprimono la vera potenza nelle **passive/attive uniche**, non solo nelle statistiche grezze. **L'oro non speso ha efficienza 0%.**
  2. **HP vs Resistenze (nessun vero rendimento decrescente su EHP):** ogni punto di Armor/MR aumenta la salute effettiva (EHP) di ~1% degli HP massimi; resistenze e HP si moltiplicano a vicenda (se hai già tanti HP, compra resistenze; se hai resistenze alte, compra HP). Contro penetrazione nemica (`% Pen`), il puro stack di resistenze perde valore rispetto a HP misti.
  3. **Core vs Situazionale:** completare prima gli oggetti **core** dell'identità del campione prima di deviare verso slot difensivi reattivi (tranne quando la sopravvivenza impedisce di giocare). Le **scarpe** sono la leva difensiva più rapida (*Plated Steelcaps* contro auto-attacchi, *Mercury's Treads* contro CC pesanti o danno magico).
  4. **Penetrazione e Anti-Heal:** *Flat Pen* (Lethality / Magic Flat) punisce bersagli squishy con basse resistenze; *% Pen* diventa indispensabile contro frontline/tank che accumulano armature/MR. Contro cure sostenute, fermare il recupero presto con il **solo componente anti-heal** (*Executioner's Calling*, *Oblivion Orb*, *Bramble Vest*) prima di completare l'oggetto tardi.
  5. **Strumenti difensivi concettuali:** *Stasi (Zhonya)* per dive/burst prevedibili e reset cooldown; *Guardian Angel* in late-game dove una morte chiude la partita; *QSS* come "tassa" mirata solo contro soppressioni/CC letali inevitabili.
  6. **Filosofia per ruolo:** **Top** (sustain, duello 1v1, pivot difensivo mirato), **Mid** (spike burst/clear/tempo + utility difensive), **ADC** (scala moltiplicativa AD+AS+Crit+%Pen; difensivi di norma al 4°–5° slot), **Support** (massima utilità a basso costo).
  7. **Come verificare build, rune e matchup live (`STAT-001..003`):**
     - **Filtro rank:** impostare `Emerald+` (o superiore ad alto elo) per tagliare il rumore di build errate.
     - **Campione statistico:** `< 100` partite = rumore (spesso OTP); `500–1.000+` = segnale affidabile.
     - **Trappola normalizzazione `Lolalytics`:** *U.GG* normalizza attorno al 50%, mentre *Lolalytics* va letto sottraendo lo scostamento rispetto al win rate medio del tier/patch mostrato in pagina. *OP.GG* è ideale per scouting lobby e tendenze regionali.
     - **Matchup:** guardare anche *skill max order* e *starter item*, non solo la percentuale secca di vittoria.

---

## Dossier 23 — Mentalità Avanzata, Pratica Deliberata, Review Cycle e Sostenibilità (`A15`, `A16`, `D0`)

- **Moduli:** `A15.05/07/09/12/14..18`, `A16.02/04/09..14`, `D0.07/09/12..14` · **Livello:** Intermediate → Challenger
- **Fonti principali:** **Broken by Concept — Coach Curtis & Nathan Mott** (`SRC-NEW-001..005`), **We Teach League** (`SRC-WTL-001`)
- **Principi raccolti:**
  1. **Obiettivi di processo vs risultato:** legare il proprio umore a LP/vittorie/KDA genera ansia su variabili fuori controllo (compagni, matchmaking). Gli obiettivi di **processo** misurano solo input controllabili; se esegui il processo, la sessione è riuscita indipendentemente dall'esito del Nexus.
  2. **Pratica deliberata vs grinding:** giocare in autopilot consolida abitudini errate; la pratica vera ha alta intensità cognitiva su **un solo focus isolato** in blocchi sostenibili (es. max ~3 partite concentrate).
  3. **Regola `1-In, 1-Out` e obiettivi binari:** scegliere **un** obiettivo verificabile in modo binario (fatto / non fatto; es. guardare la minimappa ad ogni melee last-hit), legato alla *root cause* e non al sintomo superficiale, mantenendolo per un ciclo coerente di partite (es. 15–20 game) finché si automatizza.
  4. **Aspettative e varianza:** il miglioramento non è lineare ma alterna salite e downswing naturali; evitare il bias di recency (cambiare focus dopo una singola sconfitta) e misurare il progresso sulla ripetibilità su campioni di partite.
  5. **Fiducia reale e gestione della frustrazione/rabbia:** la fiducia nasce dall'affidabilità del proprio processo e dalla capacità di risolvere problemi, non dal risultato dello scoreboard. La frustrazione segnala uno scarto tra aspettativa e realtà: riconoscere i segnali precoci ("luce rossa"), ridurre lo scope durante gli slump, staccare dopo 2 sconfitte consecutive e mantenere una voce interiore clinica anziché emotiva.
  6. **Overthinking & mentalità avanzata:** ridurre il carico sul *Mental Stack* semplificando il champion pool e tornando ai fondamentali automatizzati sotto pressione.

---

## Dossier 24 — Jungle Avanzata: CS Counting, Hypertracking, Vertical Jungling & Regola dei 25 Secondi (`A8`, `B2`)

- **Moduli:** `A8.01/06/07/08/10..14`, `B2.05/06/11/12/15..17/20/22` · **Livello:** Intermediate → Challenger
- **Fonti principali:** **Nathan Mott** (`SRC-NEW-005`), **Coach Kirei** (`SRC-KIR-002..003`, guide pubbliche YouTube), **Sinerias** (`SRC-SIN-001`) *(TDJ tenuta solo come riscontro secondario)*
- **Contenuti chiave:**
  1. **Metodo deduttivo di tracking:** analisi in *loading screen* (chi spinge, chi deve gankare vs full-clear) → lettura opener (`0:55`, lato di partenza) → **CS counting** dal **tabellone punteggi** per ricostruire campi presi e rimanenti.
  2. **Hypertracking:** prevedere le **2–3 mosse successive** del jungler nemico incrociando timer di respawn dei campi con lo stato delle wave adiacenti.
  3. **Vertical Jungling & Invade:** dividere la mappa in due quadranti verticali/diagonali quando si conosce il lato opposto nemico o dopo un gank fallito avversario, isolando l'avversario ed evitando coin-flip 50/50.
  4. **Farm vs Gank:** il full-clear è la linea base perché garantisce oro ed XP certi; si esce dal tempo solo per finestre ad alta probabilità (estensione nemica, setup/CC alleato, wave favorevole).
  5. **Countergank proattivo:** non correre reattivamente su ping tardivi; posizionarsi preventivamente dietro la corsia volatile quando il tracking segnala l'arrivo nemico.
  6. **Regola dei 25 secondi & tempo:** rientrare in base circa **25 secondi prima del respawn dei campi** per spendere oro ed essere sul campo esattamente al respawn; restare fermi 15 secondi in corsia spezza il tempo e fa perdere interi quadranti.
  7. **Teamfight per archetipo (`B2.22`):** *Tank/Engage* (spazio, CC, peel se carry hyper-fed), *Bruiser/Diver* (flank o frontline secondaria), *Assassin* (attesa CD difensivi fuori visione), con comunicazione essenziale via ping.

---

## Dossier 25 — Death Timer Late-Game, Comeback Lines, Pick vs Skirmish vs Teamfight & Solo Queue Non Coordinata (`A9–A14`, `A17`, `E0`)

- **Moduli:** `A9.06/07/11/13/14`, `A10.02/07/16/18/20`, `A11.05/08/12/14`, `A12.09..18`, `A13.01/12/15/16`, `A14.01..04/09/11/13/14`, `A17.02/05..08/10`, `E0.01/04/05/07..09` · **Livello:** Intermediate → Challenger
- **Fonti principali:** **Coach Kirei** (`SRC-KIR-003` + video pubblici), **Coach Curtis** (`SRC-NEW-004`), **Mobalytics** (`SRC-OPEN-001`), **Dignitas** (`SRC-OPEN-002`)
- **Principi chiave:**
  1. **Death timer late-game:** oltre 35–40 minuti i timer raggiungono `50–70+` secondi — una sola morte o un assedio fallito senza minion wave può chiudere immediatamente la partita.
  2. **Pick vs Skirmish vs Teamfight (`A13.01`):** *Pick* (isolare un bersaglio fuori posizione, catalizzatore più sicuro in Solo Queue verso 5v4), *Skirmish* (2v2/3v3 rapidi su fiume/invasioni, decidono la maggior parte dei game), *Teamfight* (5v5 strutturato su obiettivi con frontline/peel/zoning).
  3. **Analisi post-fight in 3 domande (`A13.16`):** *(1)* che tipo di fight abbiamo davvero preso rispetto alla nostra comp? *(2)* dov'è nata la rottura (posizionamento, engage isolato, cooldown)? *(3)* abbiamo rispettato le tendenze reali dei compagni?
  4. **Comeback lines & snowball:** consolidare il vantaggio soffocando la mappa (campi nemici, visione profonda, negazione risorse, crossmap) senza forzare coin-flip; da dietro puntare su **punizione dell'impazienza nemica**, **pick/bounty** su carry isolati in side e **trade cross-map** (es. strutture/Baron per un Drake concesso).
  5. **Adattarsi a compagni non coordinati (`A14.14`):** una giocata sub-ottimale eseguita in 5 batte spesso un 3v5 mentre un giocatore resta ai campi; ridurre la dipendenza da 5v5 perfetti puntando su visione anticipata 45s e pick.

---

## Dossier 26 — Modalità/Queue Ufficiali, Raggi di Visione, Cespugli e Skillshot/Tracking Roam (`A1.12`, `A2.11`, `A4.10`, `A7.10`)

- **Moduli:** `A1.12`, `A2.11`, `A4.10`, `A7.10` · **Livello:** Beginner → Intermediate
- **Fonti principali:** **LoL Wiki** (`SRC-NEW-016`), Riot Docs (`SRC-NEW-013`), guide aperte di movimento/skillshot
- **Dati evergreen:**
  1. **Differenze fra modalità/queue (`A1.12`):** *Ranked Solo/Duo* (1–2 giocatori, scala competitiva primaria con MMR/LP e decay da Diamond+), *Ranked Flex* (1, 2, 3 o 5 giocatori — mai 4 — scala separata), *Normal Draft* (stesso draft 10 ban senza LP, 1–5 giocatori), *ARAM* (*Howling Abyss*, 1 corsia casuale con reroll, nessun jungle/ward), *Practice Tool* (sandbox 1 giocatore per test meccanici, CS e clear).
  2. **Raggi di visione e torri (`A2.11`):** Campioni, pet, Super Minion e **Torri** = `1350` unità di visione (*Torri:* `775` attack range + **True Sight**); Melee/Caster/Siege minion = `1200`; Stealth/Control Ward = `900`; Farsight (Blue Trinket) = `500`. I muri spessi bloccano la linea di vista; i cespugli nascondono dall'esterno salvo visione interna o attacco diretto.
  3. **Skillshot accuracy & psicologia schivata (`A4.10`):** mirare a *dove sarà* il bersaglio (ritardo cast + viaggio), sfruttare le finestre di last-hit/cast animazione, variare il timing; per schivare spezzare il ritmo regolare (sinistra-destra prevedibile), fare *skillbaiting* sul bordo del range e tenere il cursore vicino al campione.
  4. **Tracking rotazioni laner (`A7.10`):** segnali di finestra roam (wave crashata, reset di ritorno, obiettivo a 30–45s); ping *Missing* + *Danger* sulla direzione probabile; risposta binaria: **fast-push e punizione** (oro/XP/piastre) oppure **seguire per percorso sicuro** senza mai attraversare cespugli ciechi nel fiume.

---

## Dossier 27 — Approfondimenti Generici Mancanti per Ruolo (`B1` Top, `B3` Mid, `B4` ADC, `B5` Support)

- **Moduli:** `B1.04/07/08/12/15/19`, `B3.02/07/09/10/12/14/16/18/20`, `B4.06/07/13/15/16/18`, `B5.03/05/07/08/10/13/18/19` · **Natura:** *Concetti di ruolo evergreen (non single-champion)*
- **Fonti principali:** **Coach Curtis** (`SRC-NEW-004`), **Coach Cupcake** (`SRC-CUP-001`), **ShoDesu** (`SRC-NEW-010`), **AloisNL** (`SRC-NEW-006`), **xFSN Saber** (`SRC-NEW-009`), **Dignitas** (`SRC-OPEN-002`)
- **Contenuti chiave:**
  - **Top (`B1`):** roam/TP solo dopo crash favorevole; risposta **cross-map** se il Top nemico lascia la corsia (seguire solo se conveniente, altrimenti punire con piastre, torre e campi giungla); mai restare fermi senza estrarre valore economico equivalente.
  - **Mid (`B3`):** checklist roam in 3 passi (*push/crash* → *camera/HP/wave scouting* → *pathing di flank dietro al bersaglio*); **Bot** offre due bersagli + Drake (spesso più wardata), **Top** duello/Herald più puro; crisi **"nessuna priorità"**: non abbandonare wave impilate per skirmish perse nel fiume (pingare *SS/Danger* o dare solo abilità a distanza). Transizione post-T1 con ritmo *push & group* (spingere oltre il fiume con visione e poi scomparire in fog).
  - **ADC (`B4`):** da dietro zero side lane solitarie oltre metà mappa senza visione; assorbire wave sicure sotto T2/T3 e campi concessi dal jungler per raggiungere gli spike senza morire; in teamfight colpire il bersaglio sicuro più vicino e valorizzare utilità/sopravvivenza.
  - **Support (`B5`):** **il Support detta la wave 2v2** (corsa al liv. 2 sulle prime 2 wave, aiuto a slow push/crash); *golden rule* del recall: mai rientrare su slow push nemico verso di noi, sincronizzare i reset dopo il crash (*cheater recall* rapido quando l'ADC è sicuro). Da midgame in poi o con ADC molto indietro: **staccarsi dal solo ADC**, fare tether col membro più forte (Jungler/solo laner) e convertire il proprio kit in **peel/disengage** anziché forzare ingaggi perdenti.

---

## Dossier 28 — Glossario Controllato di Base (`A0.03` & `C0.02/08/10` cornice generale)

- **Moduli:** `A0.03`, `C0.02`, `C0.08`, `C0.10` · **Livello:** Beginner → Intermediate
- **Fonti principali:** **LoL Wiki** (`SRC-NEW-016`), **Riot Docs** (`SRC-NEW-013`), sintesi terminologia coerente con **Dossier 1–27**
- **Nucleo terminologico controllato:** *CS* (creep score), *XP* (esperienza), *Wave state* (freeze / slow push / fast push / crash / bounce), *Priority / Prio* (libertà di muoversi per primi), *Tempo* (vantaggio di ritmo/azioni prima del nemico), *Tethering* (oscillazione sul bordo del range), *Trading stance* (minaccia sui last-hit nemici), *Zoning*, *Peel*, *Front-to-back*, *Flank*, *Pick*, *Skirmish*, *Cross-map*, *Strong side / Weak side*, *Snowball*, *EHP* (salute effettiva), *Fog of war*, *True Sight*, *Power spike* (livello/oggetto), *Win condition*, *Recall* (**fare recall** / **recallare**, raramente *richiamo alla base*). Ogni termine verrà introdotto solo a partire dalla lezione che lo definisce.
- **Regola obbligatoria sui comandi (zero tasti personalizzabili imposti):** poiché i tasti in League of Legends sono configurabili da ogni giocatore, nel manuale si nomina **sempre l'azione reale di gioco**, mai il tasto predefinito come comando universale (*«fare recall» / «recallare»* e **mai** *«premere B»*; *«usare Flash / Teleport / Smite»* e **mai** *«premere F / D»*; *«piazzare la ward / attivare il trinket»* e **mai** *«premere 4»*; *«aprire il tabellone punteggi»* e **mai** *«premere Tab»*; *«aprire il negozio»* e **mai** *«premere P»*; *«ricentrare la camera sul campione»* e **mai** dare per scontato un tasto fisso). I tasti di default possono comparire solo come nota esplicativa nella sezione `A2 — Controlli`.

---

## Dossier 29 — Proxy Farming, Double Proxy & Difesa contro il Proxy (`A5`, `A6`, `B1`)

- **Moduli:** *Gestione Wave e Top Lane Avanzata* · **Livello:** Intermediate → Advanced
- **Fonti principali:** **AloisNL** (`SRC-NEW-006`), **Coach Chippys** (`SRC-WTL-002`, `SRC-NEW-007`), **Community LoL / Guide Top Lane** (verificate via ricerca web)

### Spiegazione estesa
Il **Proxy** consiste nel superare la prima torre nemica per intercettare e ripulire l’ondata avversaria *tra* la torre esterna (`T1`) e interna (`T2`), o ancora più in profondità (`T2`–`T3`). Quando eseguito con le condizioni corrette, rompe la fase di corsia tradizionale, azzera le interazioni nei matchup sfavorevoli e genera enormi finestre di *tempo* libero per rubare campi giungla, rientrare in base o aiutare il team.

### Come si esegue correttamente (Condizioni + Loop dei 30 secondi)
1. **Tre condizioni obbligatorie prima di iniziare:**
   - **Posizione del jungler nemico nota:** avvistato sul lato opposto della mappa o tracciato tramite visione profonda. Proxare alla cieca nella giungla buia equivale a regalare un’uccisione.
   - **Mid e Support nemici controllati:** non devono essere scomparsi dalla corsia pronti a chiuderti la via di fuga.
   - **Wave già crashata:** nella maggior parte dei casi si parte **dopo** un crash pulito sotto la torre avversaria, così il Top nemico è vincolato a raccogliere oro ed XP e ti concede lo spazio per entrare dietro la sua torre.
2. **Esecuzione e Ward difensiva:**
   - Intercetta i minion nello spazio tra `T2` e `T3` (o `T1` e `T2`), ripulisci rapidamente con abilità ad area e **piazza una ward su Krugs o Gromp nemico** per vedere subito l’arrivo di rinforzi o del jungler.
3. **Il ciclo dei 30 secondi (ritmo wave):**
   - Le wave nascono ogni **30 secondi** dal Nexus e impiegano circa **25–30 secondi** per raggiungere la linea delle torri esterne.
   - Dopo aver ripulito l’ondata dietro `T2`, usa subito il *tempo* libero per: *(a)* rubare Krugs/Gromp, *(b)* ruotare verso Mid o Voidgrubs/Herald, oppure *(c)* eseguire un **recall gratuito** senza perdere un singolo minion.
   - Se resti per un’ulteriore ondata mentre l’avversario ha già finito di raccogliere la sua sotto torre, rompi la finestra di sicurezza e rischi l’accerchiamento.

### Come si difende e si punisce un Proxy
1. **Regola d’oro — NON inseguire:** inseguire nella nebbia di guerra un campione sfuggente che proxa fa perdere 1–2 ondate intere sotto torre mentre il resto della mappa perde valore.
2. **Last-hit pulito sotto la propria torre:** la tua wave entra intatta senza opposizione; raccogli oro ed XP sicuri al riparo della torre (senza sacrificare mezza vita per bloccare i minion fuori portata).
3. **Trappola / collasso coordinato con il jungler:** il nemico in proxy è intrappolato tra te e la sua stessa base. Ripulisci velocemente l’ondata in arrivo e **chiudi insieme al jungler tagliandogli la strada verso la base**; una sola uccisione pulita spezza il suo ciclo di tempo.
4. **Hard-push per ristabilire l’equilibrio:** se il tuo campione ha pulizia rapida, spingi forte e fai rimbalzare la linea verso il centro/lato nemico per togliere il margine fisico che gli consente di entrare dietro la tua torre.

---

## Dossier 30 — Invasioni di Livello 1, Late Invade, Linea Difensiva & Cheese nei Cespugli (`A7`, `A8`, `B1`, `B2`, `B5`)

- **Moduli:** *Inizio Partita, Giungla e Visione* · **Livello:** Beginner → Advanced
- **Fonti principali:** **We Teach League Jungle — Nathan Mott** (`SRC-WTL-003`, `SRC-NEW-005`), **Sinerias** (`SRC-SIN-001`), **AloisNL** (`SRC-NEW-006`), **Coach Cupcake** (`SRC-CUP-001`)

### Spiegazione estesa
I primi **90 secondi** della partita decidono spesso l’intera traiettoria del jungler e la pressione iniziale delle corsie. La preparazione a livello 1 non è improvvisazione, ma posizionamento ordinato.

### 1. La Linea Difensiva (prima dello spawn campi `0:55` — Patch 26.1)
- I 5 giocatori non restano fermi sotto torre: si dispongono subito a coprire i **tre ingressi principali** della propria giungla (imbocchi di fiume, corridoi vicino al buff, accessi verso Raptor/Blast Cone).
- **Vietato il *face-check*:** per controllare cespugli ciechi usare solo abilità a distanza oppure attendere la visione sicura.
- **Nota timer Patch 26.1:** in Season 2026 la **1ª wave spawna a `0:30`**, **Buff/Wolves/Raptors a `0:55`** e **Gromp/Krugs a `1:07`** (`-35 s` rispetto alle guide pre-2026). Ogni riferimento storico a ward `1:15–1:25` o spawn `1:30` è **obsoleto**.

### 2. Early 5-Man Invade vs Late Invade (finestre adeguate a Patch 26.1)
- **Early 5-man invade (pre-`0:30`):** uscita rapida di squadra appena si aprono le barriere per cogliere un avversario isolato a wardare o distratto; più prevedibile se i nemici mantengono la linea difensiva.
- **Late invade (`0:40 – 0:50`, subito prima dello spawn buff `0:55`):** la squadra finge di difendere o andare in corsia, aspetta che i laner avversari raggiungano la 1ª wave (`0:30`), poi avanza sul buff nemico trovando il jungler isolato (Flash forzato, buff rubato o Primo Sangue).

### 3. Regola della Ward prima dello spawn (`0:40 – 0:50`)
- Non sprecare il trinket appena si esce di base senza un motivo preciso (es. trappole o salti muro).
- **Piazza il trinket poco prima dello spawn campi (`0:55`)** sui Raptor o sull’ingresso del buff nemico per scoprire il campo di partenza esatto: da lì puoi replicare il lato, anticipare il primo gank o rubare in sicurezza il quadrante opposto.

### 4. Level 1 Lane Bush Cheese & Negazione XP Wave 1 (Top / Bot)
- Se il campione domina al livello 1 e non serve aiutare il jungler, raggiungi subito il **terzo cespuglio** (quello più vicino alla torre avversaria).
- **Esecuzione:** attendi il passaggio del nemico per uno scambio iniziale potenziato, poi **rientra nel cespuglio per scaricare subito l’aggro dei minion**.
- **Conversione in vantaggio XP:** una volta ottenuta la supremazia di salute, posizionati tra i minion in morte e il nemico per spingerlo fuori dal raggio XP (`~1500` unità) sui primi 1–3 minion della wave 1. Questo gli impedisce di raggiungere il **Livello 2** insieme a te sul 7° minion totale.

---

## Dossier 31 — Lane Swap e Rimozione Anti-Lane-Swap (Season 2026 — Patch 26.1) (`A1`, `A10`)

- **Moduli:** *Strutture, Torri e Macro di Inizio Partita* · **Livello:** Intermediate → Advanced
- **Fonti verificate:** **Riot Games Patch 26.1** (`leagueoflegends.com`, `dotesports.com`, `junglediff.net`), **Official Community LoL Wiki** (`SRC-NEW-016`)

### Stato attuale in Season 2026 (Patch 26.1)
- **Il *Lane Swap Detector* introdotto nel 2025 (Patch 25.05 / 25.09) è stato UFFICIALMENTE RIMOSSO in Patch 26.1.** Non compaiono più gli avvisi *"LANE SWAP DETECTED"* né le vecchie penalità temporanee del 2025 (`-50%` oro/XP, riduzione danno torre `95%`).
- **Come Riot scoraggia oggi gli swap impropri:** tramite le **Role Quests** legate alla corsia assegnata (che premiano economicamente e strutturalmente chi resta nella propria corsia di ruolo).

### Nota storica (Archivio Season 2025 — NON attiva nel gioco 2026)
- Nel 2025 (`25.05–25.09`) il rilevatore si attivava con `2+` campioni avversari non jungler in Top/Mid nelle prime finestre (`1:30–3:30`) applicando penalità oro/XP (`-50%`) e difese torre (`95%`). **Tenere questo blocco solo come archivio storico**, mai come regola corrente di Season 2026.

---

## Dossier 32 — Morte Tattica (“Good Death”), *Baron Dance*, *Fishing* & *Death Bush* (`A11`, `A12`, `A13`, `B1`)

- **Moduli:** *Macro Avanzata e Setup degli Obiettivi* · **Livello:** Intermediate → Advanced
- **Fonti principali:** **AloisNL** (`SRC-NEW-006`), **Coach Curtis** (`SRC-NEW-004`), **Coach Kirei** (indice pubblico `EXT-07`, `SRC-KIR-003`), guide macro competitive aperte

### 1. Morte tattica / “Good Death” e ruolo dei Death Timers
- **Approccio standard (*AloisNL*):** minimizzare sempre le morti perché spezzano il *tempo* e regalano oro gratuito.
- **Quando una morte diventa accettabile (eccezione *Bausen’s Law* / Proxy avanzato):** solo **early game (Liv. 1–6)** con **death timer brevi (`10–16s`)**, se hai **appena schiantato una grossa wave sotto torre nemica** (perdita zero di minion al tuo rientro), forzato il nemico a restare basso di vita con oro non speso, e in particolare con kit che valorizzano passive post-morte o azzeramento taglia.
- **Limite assoluto:** superato il **Livello 9 (timer `30–50s+`)**, una morte imprudente quasi sempre **regala torri, inibitori o Baron**: il gioco torna obbligatoriamente sul controllo pulito di side lane e teamfight.

### 2. *Death Bush*, *Fishing* e *Baron Dance*
Sequenza completa per preparare una trappola sugli obiettivi maggiori (Baron / Drago Anziano):
1. **Pre-setup obbligatorio:** spingere le side lane oltre il fiume (*4v5 indotto* se il nemico manda qualcuno a difendere) e sincronizzare i recall con i timer di spawn degli oggetti.
2. **Negare visione prima di sparire:** ripulire fiume e accessi alla giungla nemica con *Oracle Lens* e *Control Ward* prima di nascondersi.
3. ***Death Bush* (imboscata):** posizionare 4–5 campioni in un cespuglio cieco lungo la rotta naturale del nemico **senza colpire ancora l’obiettivo** (non sprecare salute né rivelare la propria posizione).
4. ***Fishing* (esca):** 1 campione mobile/sicuro (support con disengage, tank o mago a distanza) si mostra brevemente vicino al pit o punzecchia l’obiettivo per spingere il nemico a controllare al buio ed entrare nel fuoco incrociato del *Death Bush*.
5. ***Baron Dance*:** se il nemico approccia con cautela e ripulisce la visione, si entra in stallo tattico attorno al pit. Vince chi mantiene **pazienza, poke sulla frontline nemica** (sotto ~60% HP perde il diritto di contestare), e chi preserva lo **Smite** più il burst di conferma senza forzare un lancio di moneta 50/50.

---

## Dossier 33 — Mid Lane Completa: Matchup Range/Controllo, Ruolo in Teamfight e Piano Early → Late

- **Ambito:** *Corsia Centrale (profili di distanza/controllo, accessi obiettivi, Pick/Flank/Front-to-Back, piano da inizio a fine partita)* · **Fonti principali:** **Coach Curtis** (`SRC-NEW-004`), **Shok** (`SRC-NEW-008`)

### 1. Archetipi di Matchup in Mid Lane
- **Ranged vs Ranged (Control / Poke):** deciso da controllo della wave e spacing. Chi ha raggio superiore punisce le animazioni di *last-hit* avversarie e zonna con le abilità; chi ha raggio inferiore rispetta le finestre di cooldown (scambiando solo dopo che il nemico spende il suo CC o la sua pulizia wave).
- **Ranged vs Melee (Control vs Assassin / Fighter):** il campione a distanza sfrutta la pressione al Livello 1, punisce prima del Livello 3 e accumula wave per impedire all-in gratuiti. Il corpo a corpo protegge la barra salute, evita poke gratuito e attende gli spike di Livello 3/6 o l’intervento del jungler.

### 2. Piano di Partita Early → Late
- **Inizio partita (Liv. 1–6):** priorità sulla wave (crash sulla 3ª wave, rimbalzi e rientri puliti) per aiutare il jungler su Scuttle, Voidgrubs e invasioni.
- **Fase centrale (Liv. 9–13, torri esterne cadute):** rotazione verso *side lane* sicure per i maghi di controllo, oppure caccia ai *pick* in coppia col jungler per assassini e skirmisher mobili.
- **Fine partita (Baron / Drago Anziano):** posizionamento rigoroso di squadra; un errore isolato chiude la partita.

### 3. Posizionamento in Teamfight secondo il campione
- **Front-to-Back** (maghi di controllo): dietro la propria frontline, danno continuo ad area sul bersaglio più vicino e controllo dello spazio.
- **Flank** (assassini e skirmisher mobili): ingresso laterale dalla nebbia di guerra, mai frontale dentro i CC nemici.
- **Pick** (campioni con cattura a distanza): pulizia visione e isolamento di un bersaglio in rotazione per forzare un `5v4` prima dell’obiettivo.

---

## Dossier 34 — Bot Lane Completa: Triangolo 2v2, Crisi ADC, Sinergia Support con Jungler/Mid e Piano Early → Late

- **Ambito:** *Tiratore e Supporto (crisi lane persa/support assente, recupero wave, triangolo Poke/Engage/Enchanter, prevenzione gank, piano completo ADC)* · **Fonti principali:** **xFSN Saber** (`SRC-NEW-009`), **Coach Cupcake** (`SRC-CUP-001`), **ShoDesu** (`SRC-NEW-010`)

### 1. Il Triangolo 2v2 in Bot Lane
- **Poke** batte la passività iniziale togliendo vita prima dell’ingaggio e spingendo sotto torre.
- **Engage** punisce il **Poke** se riesce a mantenere abbastanza salute ai livelli 1–2 e colpisce una posizione scoperta sul picco di Livello 2 o 3.
- **Enchanter / Sustain** neutralizza il **Poke** con cure e scudi, scalando meglio, ma deve mantenere spacing rigoroso e strumenti di *disengage* contro **Engage**.

### 2. Crisi ADC (Lane Persa o Support Assente)
- **Accettare lo svantaggio numerico (`1v2`):** mai forzare scambi o contestare ogni minion. La priorità assoluta è restare a distanza sicura di **esperienza** piuttosto che morire per un singolo *last-hit* (essere sotto di 20 CS si recupera; regalare 3 uccisioni annulla la partita).
- **Freeze avversario:** non provare a romperlo da solo al buio; spostarsi in modo sicuro verso campi concessi dal jungler o aiutare visione/mid in attesa del rimbalzo naturale.
- **Mid/Late Game:** spingere le side lane solo dove la minimappa conferma sicurezza (con ward difensiva alle spalle). In combattimento da dietro, **lasciare iniziare gli altri**, attendere i cooldown letali nemici (ultimate/CC chiave) e colpire sempre il **bersaglio sicuro più vicino**.

### 3. Prevenzione Gank e Sinergia Support con Jungler/Mid
- **Finestra di roam corretta:** muoversi verso Mid o il jungler **solo dopo aver crashato la wave** (o sul rientro dalla base), mai mentre un’ondata nemica entra sotto la propria torre lasciando l’ADC esposto al dive.
- **Lettura dei segnali di gank:** tracking dell’avvio jungler nemico dal ritardo in lane; ward profonde solo con priorità di corsia; arretrare immediatamente quando due laner inferiori improvvisamente smettono di rispettare il poke e avanzano in linea retta.

---

## Dossier 35 — Macro Adattiva: Winning vs Weak Lane, Compagni Indietro, Recupero Economico e Transizione Obiettivo → Reset

- **Ambito:** *Adattamento del piano in partita, scelte Teamfight vs Split vs Cross-map, riduzione errori non forzati, gestione di un compagno in forte svantaggio, risposta a un avversario corretto* · **Fonti principali:** **Sinerias** (`SRC-SIN-001`), **Nathan Mott** (`SRC-WTL-003`, `SRC-NEW-005`), **Broken by Concept / Coach Curtis** (`SRC-NEW-001`, `SRC-NEW-004`)

### 1. Giocare attorno alla Corsia Vincente vs Proteggere la Corsia Debole
- **Strong side (corsia vincente):** proteggere l’investimento con copertura, visione e priorità così il vantaggio si trasforma in piastre, obiettivi e pressione di mappa.
- **Weak side (corsia debole):** non stazionare in cespugli scoperti condividendo esperienza; la vera protezione è il **tracking del jungler nemico** e lo **scambio simmetrico (*cross-map*)** sul lato opposto (campi, torre o obiettivo) quando il nemico attacca il lato debole.
- **Compagno in forte svantaggio:** mai forzare salvataggi disperati o gank in una lane persa che possono produrre doppie uccisioni; riallocare risorse verso chi sostiene la reale condizione di vittoria.

### 2. Adattare il Piano & Recupero Economico/di Tempo
- **Abbandonare il piano iniziale:** se la corsia scelta come condizione di vittoria perde presto, **riscrivere immediatamente il piano** verso il membro o il lato che mantiene vantaggio reale.
- **Contro un avversario disciplinato:** evitare azioni forzate o lanci di moneta; cambiare lato, bersaglio o ritmo (spingere un’ondata, negare visione, cercare superiorità numerica altrove).
- **Transizione Obiettivo → Reset → Prossima Azione:** ogni obiettivo preso è un’ancora di tempo. Subito dopo: spendere oro senza vagare inutilmente, riprendere i timer dei campi/onde e arrivare in anticipo sulla prossima finestra.
- **Consistenza:** meno errori non forzati derivano da decisioni basate sull’informazione visibile (non su speranze o ping emotivi) e da micro-cicli puliti di revisione post-partita.

---

## Dossier 36 — Gameplan Pre-Game, Archetipi di Draft, Blind Pick vs Counterpick e Win Condition

- **Ambito:** *Pianificazione pre-partita e scelte avanzate di composizione squadra* · **Fonti principali:** **Veigarv2** (`SRC-NEW-011`), **LS** (`SRC-NEW-012`), **Coach Curtis** (`SRC-NEW-004`)

### 1. Piano Pre-Game (Prima che nascano i minion)
- Rispondere a una domanda precisa: **come vince questa squadra a 15, 25 e 35 minuti?**
- Una composizione aggressiva early (skirmish/pick) deve forzare invasioni, tempo e snowball prima del minuto 20; una composizione di scaling protegge HP, evita lanci di moneta e raccoglie risorse verso gli spike di oggetti.

### 2. I 5 Archetipi di Composizione
- **Front-to-Back:** frontline solida + danno costante dietro (vince i 5v5 ordinati attorno agli obiettivi).
- **Pick:** CC a distanza + burst + negazione visione (forza `5v4` isolando bersagli in rotazione).
- **Dive / Engage:** alta mobilità per saltare la frontline e colpire la backline.
- **Poke / Siege:** raggio lungo e pulizia wave per abbassare la vita avversaria prima ancora che inizi lo scontro.
- **Split Push (`1-3-1` / `1-4`):** forti duellanti laterali abbinati a un nucleo sicuro con waveclear/disengage al centro.

### 3. Regole di Blind Pick vs Counterpick
- **Blind pick (scelta al buio):** stabilità e versatilità (inclusi campioni *flex* giocabili su più ruoli) evitando scelte facilmente neutralizzabili.
- **Counterpick (scelta finale):** evitare la trappola del solo *counter di corsia* che rovina la squadra (es. troppo danno magico senza danno fisico, o zero frontline). Il miglior counterpick risolve l’intera struttura della mappa nemica.

---

## Dossier 37 — Timer Esatti Wave (Patch 26.1), Cheater Recall Fallito, Transizione Dopo la 4ª Wave & Recovery Recall (`A6`, `A9`, `B1`)

- **Ambito:** *Cronologia reale delle wave in Season 2026 (Patch 26.1), gestione dopo la 4ª wave, recall sbagliati e recupero di un freeze/bounce perso* · **Fonti verificate:** **Patch 26.1 (`blitz.gg`, `riftpatchnotes.com`)**, **AloisNL** (`SRC-NEW-006`), **Coach Chippys** (`SRC-NEW-007`), **Mobalytics** (`SRC-OPEN-001`)

### 1. Timer Reali delle Wave (Season 2026 — Patch 26.1)
- **Spawn 1ª wave:** **`0:30`** (anticipato da `1:05` a partire da Patch 26.1).
- **Intervallo di spawn:** ogni **`30 s`** fino al minuto `14:00` → **`25 s`** da `14:00` → **`20 s`** da `30:00`.
- **Incontro al centro corsia (1ª wave, indicativo):** **Mid `~0:48–0:52`** (`18–22 s` di marcia) · **Top / Bot `~0:58–1:02`** (`28–32 s` di marcia).
- **Crash naturale sotto torre senza interferenze:** **Mid `~1:15–1:20`** · **Top / Bot `~1:25–1:35`**.

### 2. Cosa Succede Dopo la 4ª Wave
- **Chiusura del primo ciclo (`Wave 1–4`):** dopo il *crash* della cannon/3ª–4ª wave e il rientro con componente (*Cheater Recall*), la wave avversaria rimbalza (*bounce*) naturalmente verso la propria metà corsia.
- **Fase successiva:** decidere tra **Freeze difensivo** (con vantaggio oggetti/matchup o per proteggere XP da *weakside*), **Slow push su wave cannone** (per dive, grub/drago o secondo recall pulito) o **Fast push → reset/roam** (se manca il controllo visione o il nemico ha TP/prio).

### 3. Cause di Fallimento del Cheater Recall & Recovery Immediato
- **Cause tipiche:** scarso waveclear early o abilità sprecate sul campione invece che sui minion; avversario che pareggia il push; arrivo anticipato del jungler nemico che ferma il crash; lentezza in base/negozio.
- **Cosa fare se va male:**
  1. **Non forzare il trade** con poca vita/mana e senza vantaggio oggetti.
  2. **Riconoscere il rimbalzo perso:** se il nemico ha creato uno *slow push*, assottigliare con cautela (senza tankare la wave) o far schiantare contro torre per riprendere XP in sicurezza.
  3. **Senza CS sicuri, proteggere l'XP** usando abilità a distanza; una morte qui compromette permanentemente la corsia.
  4. **Reset con il jungler:** se il nemico congela, chiedere spinta collettiva per far schiantare la wave sotto torre e resettare lo stato.

### 4. Errori Comuni di Recall (“Panic Reset”) & Recovery
- **Errore principale:** recallare per paura/scomodità (es. dopo un trade al 40% HP) mentre la wave è al centro o spinge verso il nemico → *crash* gratis avversario, perdita di piastre e freeze subito.
- **Regola base:** **`Crash → Nebbia/Sicurezza → Reset`** (piano d'acquisto chiaro prima di tornare in base).
- **Se sei già tornato in ritardo:**
  - *Wave che entra sotto torre:* **non bruciare Flash né mezzo HP per 2 caster**; proteggi XP e sopravvivi al *crash* aspettando il rimbalzo.
  - *Wave congelata dal nemico:* non avvicinarti in solo; usa abilità a raggio per sfoltire, chiama il jungler per **`Break Freeze`**, oppure sfrutta la finestra temporanea per visione/obiettivi vicini.

---

## Dossier 38 — Gank Fallito, Ricevere un Gank & Protocollo di Errore (`A8`, `B2`, `A5`)

- **Ambito:** *Recupero tattico e mentale quando un gank fallisce per errore del jungler, del laner o del supporto* · **Fonti verificate:** **Nathan Mott / WTL** (`SRC-NEW-005`), **Virkayu / coach framework open** (`r/SummonerSchool` `SRC-OPEN-003`), **Coach Cupcake** (`SRC-CUP-001`)

### 1. Prospettiva Jungler (Gank Fallito / Double Kill Regalato)
- **Errore fatale:** *forced play da tilt* (morire bot e correre subito top sottopotenziato per “pareggiare”).
- **Protocollo di recovery:**
  1. **Stop agli all-in forzati:** passare da modalità offensiva a modalità efficienza/difesa.
  2. **Reroute lontano dal lato perdente:** pulire i campi sicuri sul lato opposto o fare *cross-map* verticale solo se visivamente sicuro.
  3. **Spostare la win condition:** non insistere su una corsia ormai molto indietro (a meno di cleanup garantito); reindirizzare le risorse verso corsie stabili o in vantaggio.
  4. **Mute chat/ping tossici** per preservare il *Mental Stack* e raggiungere il proprio spike di livello/oggetto.

### 2. Prospettiva Laner (Ricevere un Gank — Quando Va Male)
- **Se sbaglia il jungler (skillshot mancato, dive anticipato, muore in 2v2):**
  1. **Non seguirlo fino alla morte:** se l'esito è perso, sganciarsi subito invece di regalare la doppia kill.
  2. **Leggere subito la wave:** se spinge verso di te → lasciala schiantare e raccogli oro/XP sotto torre; se spinge verso il nemico → **rinuncia ai CS contestati** per non morire una seconda volta.
  3. **Segnare le Summoner Spell** bruciate dal nemico (finestra di 5 minuti su Flash/Ghost) senza tentare subito una rivincita egoistica.
- **Se sbagli tu il setup/timing (inizi troppo presto, bruci CC, sei troppo basso di HP):**
  - Sopravvivere con `B` pulito (o sotto torre in attesa del rimbalzo) e assumere ruolo **weakside difensivo**: raggio XP > ultimi colpi rischiosi.
- **Se il supporto arriva tardi o brucia tutto fuori tempo:**
  - Evitare fight staggered `1v2 → 1v2`; ritirarsi sulla linea sicura della torre e ricalibrare il reset di entrambi.
- **Regola di prevenzione repeat-gank:** dopo un gank subito o fallito, **presumere che il jungler avversario possa restare in zona o tornare** (soprattutto se sei privo di Flash/ward).

---

## Dossier 39 — Top Lane Weakside, Dive Subito, Freeze Subito & Recovery (`B1`, `A6`)

- **Ambito:** *Gestione Top Lane da svantaggio, recovery dopo dive e uscita da un freeze nemico* · **Fonti verificate:** **AloisNL** (`SRC-NEW-006`), **Coach Chippys** (`SRC-NEW-007`)

- **Sequenza tipica del disastro:** perdita di controllo wave `1–3` → stack avversario → dive con jungler/mid → rimbalzo/freeze nemico davanti alla loro torre.
- **Errori tipici da evitare:**
  1. Entrare in zona minaccia per **un singolo melee** mentre la wave è congelata vicino alla loro torre.
  2. **Usare Teleport alla cieca** su una wave quasi morta o che sta già per congelarsi (perdita di tempo + rischio repeat-gank).
  3. Forzare 1v1 disperati (`50/50`) in svantaggio di oggetto/livello.
  4. Pretendere che il jungler venga subito a sbloccare la lane quando sta giocando lato opposto/obiettivi.
- **Protocollo di recovery (`Damage Control`):**
  1. **Tassa XP:** rimanere al margine del raggio XP (cespugli/retro caster) sacrificando oro se necessario (`-20 CS` è recuperabile, `-3 livelli` chiude la partita).
  2. **Non toccare la wave inutilmente:** sfoltire solo se si è sicuri di provocare un *bounce* verso di sé o con aiuto del jungler per **shove → reset**.
  3. **Tempo alternativo:** se non ci si può avvicinare affatto alla wave, usare il tempo per visione difensiva, assistenza Grubs/fiume (se sicuro) o base anticipata per componenti difensivi.

---

## Dossier 40 — Mid Lane Recovery da Svantaggio, Ego Death & Tempo (`B3`, `A9`, `A10`)

- **Ambito:** *Errori mid lane in svantaggio e transizione opportunistica al midgame* · **Fonti verificate:** **Coach Curtis** (`SRC-NEW-004`), **Broken by Concept** (`SRC-NEW-001`)

- **Errori tipici in svantaggio:**
  1. **Rage Pathing / Ego Death:** tornare subito in lane cercando la solo-kill di vendetta contro un avversario avanti di oro/oggetti.
  2. **Sanguinare XP per singoli CS:** esporsi a poke gratuito o all-in pur di ultimo-colpire un minion.
  3. **Modalità passiva AFK:** restare nascosti sotto T2 concedendo roam gratuiti al mid avversario verso bot/obiettivi.
  4. **ARAM forzato / furto di risorse:** raggrupparsi a vuoto in mid perdendo wave laterali e dividendo male l'XP con la squadra.
- **Protocollo di recovery:**
  1. **Fermare le morti** e accettare di non essere il carry temporaneo; preferire XP su oro e investire se necessario in componenti difensivi (es. armatura/MR/scarpe difensive).
  2. **Cedere pulitamente T1** se il nemico + jungler possono farti dive: perdere la torre è meglio che regalare torre + kill + piastre extra.
  3. **Opportunismo in vantaggio numerico:** evitare 1v1 e cercare schermaglie con jungler/support dove c'è superiorità numerica, utility e CC.

---

## Dossier 41 — Bot Lane 2v2 in Svantaggio, Roam Fallito del Support & Swap Difensivo (`B4`, `B5`, `A12`)

- **Ambito:** *Errori critici ADC/Support in svantaggio e prerequisiti di roam/swap* · **Fonti verificate:** **xFSN Saber** (`SRC-NEW-009`), **Coach Cupcake** (`SRC-CUP-001`), **CoreJJ** (riferimenti pubblici fundamentals support)

- **Errori tipici Bot 2v2:**
  1. **Trade attivi in svantaggio matematico** (sotto di componente o di livello, es. nemico al Lv. 6 prima).
  2. **Uscire troppo dal raggio XP** per paura dei colpi nemici (perdere 2–3 livelli rende il duo irrilevante).
  3. **Wave sotto torre gestita nel panico:** mancato *trimming* di wave enormi → dive garantito.
  4. **Trappola del Support (“Abbandono travestito da Roam”):** lasciare l'ADC mentre la wave nemica sta facendo slow push verso la propria torre o quando l'ADC non può raccogliere la prossima wave senza perdere metà HP / essere divato — *non è un roam, è abbandono*. Un support indietro che vaga senza visione regala ulteriori kill a mid/jungler.
- **Protocollo di recovery:**
  1. **Stabilizzare prima la wave** (crash/bounce/freeze sicuro) prima di ogni roam o ward profonda.
  2. **Reset sincronizzato** del duo per componenti difensivi e rientro sul rimbalzo.
  3. **Swap midgame coordinato:** se la T1 bot è caduta e c'è freeze letale, spostare l'ADC dove può raccogliere sotto T2 o scambiare con il mid se questi ha waveclear sicuro.
  4. **Cambio ruolo in squadra:** da svantaggio puntare su CC, *peel*, pulizia wave e tracciamento cooldown per abilitare il compagno in vantaggio.

---

## Dossier 42 — Errori di Visione, Stop al Facecheck & Warding Difensivo da Svantaggio (`A7`, `B5`)

- **Ambito:** *Come evitare il facecheck e spostare la visione quando la mappa è buia* · **Fonti verificate:** **Coach Cupcake** (`SRC-CUP-001`), guide aperte di visione difensiva (`baronbuff.com`, `mobatrainer.com`, `r/SummonerSchool`)

- **Errori tipici:**
  1. **Facecheck da disperazione** in cespugli/giungla buia quando `3–4+` nemici non si vedono sulla minimappa.
  2. **Control Ward sprecate da svantaggio (`75g` a ripetizione)** su zone già controllate dal nemico: diventano oro regalato e segnale di posizione.
  3. **Deep warding quando si perdono le torri esterne:** ogni ward deve rispondere a una domanda concreta (es. prevenire un dive o proteggere una side lane), non essere messa “per abitudine”.
- **Counterplay e recovery (“Linea difensiva che si ritira”):**
  1. **Mai entrare nel buio da soli** senza vedere almeno `3–4` avversari (meglio controllare con skillshot a lungo raggio, *Scryer's Bloom* o muovendosi **in ombra** dietro un tank/bruiser).
  2. **Ritirare la visione verso l'interno:** ingressi della propria giungla (muro Raptor, retro Blue, corridoio Wolves-Mid) e fianchi/retro delle T2 per individuare dive e invasioni.
  3. **Rete di sicurezza per la side lane:** piazzare visione a metà strada tra mid e side per dare `5–10 s` di margine di ritiro al laner.
  4. **Regola dei 90 secondi sugli obiettivi:** se a `-90 s` la squadra è troppo debole per contestare, **cedere l'obiettivo** invece di entrare al buio a `-30 s` e regalare un ace.

---

## Dossier 43 — Engage Fallito, Stagger Teamfight, Throw su Obiettivi & Recovery Side Lane (`A11`, `A12`, `A13`, `A14`, `E0`)

- **Ambito:** *Diagnosi errori in teamfight, chiamate Baron/Dragon sbagliate, smite contestati e catch in side lane* · **Fonti verificate:** **Nathan Mott** (`SRC-NEW-005`), **Veigarv2** (`SRC-NEW-011`), guide aperte macro/obiettivi (`mid.gg`, `mobatrainer.com`, `r/SummonerSchool`)

### 1. Engage Fallito & Mid-Fight Recovery
- **4 cause tipiche:** disallineamento composizione (5v5 front-to-back contro poke/disengage senza flank), disparità risorse/cooldown chiave (ultimates/Flash/Zhonya's), bersaglio sbagliato (tutto sul tank mentre la backline colpisce gratis), esitazione oltre la finestra di apertura (`>1,5 s`).
- **Triage immediato:** **fermare lo stagger** (non entrare uno alla volta se l'engage è morto); usare i CC rimasti per salvare il carry principale (anche sacrificando il supporto/tank) e ritirarsi (`0-per-1` tiene in piedi la partita; un ace `0-per-4` concede Baron/chiusura).

### 2. Smite Contestati, Throw su Baron & Stall Difensivo
- **Non distruggere la stealth ward nemica dentro il pit con Control Ward attiva** mentre si colpisce l'obiettivo: dare visione istantanea facilita furti con Smite/ultimates globali (conviene **girarsi e zonare il jungler nemico** al ~30% HP o abbinare combo burst + Smite).
- **Red flag per un cattivo Baron:** jungler nemico vivo con basso DPS di squadra, ultimates globali avversarie con team basso HP nel pit, oppure **wave spinte contro la propria base** dopo un pick isolato.
- **Se il nemico prende Baron/Soul:** evitare 5v5, cedere torri interne/inibitori non difendibili, **stallare pulendo wave** sotto torri Nexus e cercare **un pick su un carry nemico troppo esposto** quando i timer di morte superano i `40 s`.

### 3. Catch in Side Lane & Split Push Fallito
- **4 cause tipiche:** spingere al buio senza info, ignorare threat globali/hard CC (non solo l'avversario `1v1`), **overstay dopo il crash** (per colpire ancora T2/campi extra), desincronizzazione con l'obiettivo/squadra.
- **Regola di uscita:** dopo il crash la propria azione in quella corsia è finita per `~30 s` — **sparire subito nella fog of war** (ruotare, farmare campo sicuro o base).
- **Se già morto 2–3 volte in side:** **stop temporaneo allo splitpush solitario**; raggrupparsi per raccogliere wave sicure vicino a T2, proteggere la giungla difensiva e tornare in side solo dopo uno spike di oggetti/livelli (non oltre la linea del fiume senza visione).

---

## Dossier 44 — Controlli/Camera/Misclick, Counterpick/Champion Pool, Tilt/Autopilot & VOD Review (`A0`, `A2`, `A3`, `A15`, `A16`, `A17`, `C0`, `D0`)

- **Ambito:** *Modalità di errore trasversali, eccezioni e recovery su meccaniche base, draft/pool e apprendimento* · **Fonti verificate:** **Broken by Concept / Coach Curtis & Nathan Mott** (`SRC-NEW-001`, `SRC-NEW-002`, `SRC-NEW-004`, `SRC-NEW-005`), **guide aperte controlli/camera** (`unrankedsmurfs.com`, `r/SummonerSchool`)

### 1. Controlli, Camera & Misclick (`A2`)
- **Camera bloccata:** limita la visione di gank/skillshot fuori schermo. **Recovery:** disattivare la camera bloccata *(tasto personalizzabile; di default `Y`)*, passare a **camera sbloccata + azione *Ricentra camera sul campione*** *(di default barra spaziatrice)*, usando click/trascinamento su minimappa ogni `3–5 s`.
- **Misclick nei fight/dive:** affidarsi solo al click di movimento/attacco diretto porta il campione a camminare verso il nemico se si manca il bersaglio di `1 px`. **Recovery:** attivare **`Attack Move on Cursor`** e assegnare **`Target Champions Only`** a un tasto personalizzato comodo per dive e schermaglie tra minion. Pratica `10–15 min` in *Practice Tool* (`Attack → Move → Attack`).

### 2. Draft Perso, Trappola Counterpick & Pool Troppo Ampio (`A3`, `C0`)
- **Errore tipico:** scegliere un *counterpick teorico* su un campione giocato 3 volte invece del proprio main, o mantenere un pool di `10–20` campioni saturando la memoria mentale (*cognitive load*) con combo/bottoni invece che con wave/mappa/jungle tracking.
- **Recovery / regola BBC:** per quasi tutta la ladder mantenere **`1–2` campioni core** nel ruolo principale; imparare a **navigare i matchup difficili giocando per sopravvivenza/spike/squadra** invece di cercare counter improvvisati.

### 3. Tilt, Autopilot, Plateau & Review Sbagliata (`A0`, `A15`, `A16`, `A17`, `D0`)
- **Errori in VOD review:** guardare il replay come intrattenimento fermandosi al sintomo superficiale (*“il jungler non ha gankato”*) o provare a correggere `10` cose insieme saturando il Mental Stack. **Recovery:** cercare la **causa radice propria** (`2–3 min` prima della morte) e scegliere **un solo focus/abitudine** da allenare.
- **Autopilot e plateau:** volume eccessivo di partite di fila e attenzione fissata su LP invece che sul processo. **Recovery:** blocchi intenzionali da **`2–3` partite** con obiettivo esplicito dichiarato prima del match; se emerge tilt (anche silenzioso: esitazione, paura di perdere la win streak, rabbia/sfogo in chat), **stop obbligatorio e pausa di reset** prima della coda successiva.

---

## Sintesi dei limiti di questo Dossier (Rispetto assoluto del Mandato)

Questo documento raccoglie **44 dossier multi-fonte** costruiti interamente su fonti primarie e fonti aperte autorevoli (con *The Disciplined Jungler* isolata come sola fonte secondaria di confronto).
- **Dossier 1–36:** copertura integrale dei **394 nodi evergreen in perimetro** e strategie avanzate (*Proxy*, *Invade lv 1 / Late Invade*, *Cheese*, *Anti-Lane-Swap*, *Good Death*, *Death Bush / Fishing / Baron Dance*).
- **Dossier 37–44 (Audit critico “Cosa fare se va male” & Timer 26.1):** aggiungono **timer wave aggiornati a Patch 26.1 (`0:30` spawn)**, recovery reale dopo errori propri/dei compagni (`gank fallito`, `cheater recall fallito`, `freeze/dive top`, `mid behind`, `roam support fallito`, `facecheck`, `engage fallito`, `throw su Baron`, `catch in side lane`, `camera/misclick`, `counterpick/pool troppo ampio`, `tilt/autopilot/VOD review`) per portare **`Crisis_Handling`, `Counterplay`, `Exceptions` e `Cross_Links`** a copertura reale e verificata su tutti i 394 nodi.
- I **11 nodi legati a build fisse di patch e schede dei 173 singoli campioni** restano correttamente classificati come *metodo di verifica live* (`Dossier 22`). Restano fuori dai testi pubblici solo le registrazioni video interne dietro paywall.
