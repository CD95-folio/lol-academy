# LESSONS_DELTA_MAP.md — Mappa Unica Progressiva delle Lezioni (Fase 3)

**Ultimo aggiornamento:** 1 gennaio 2027 (`A0.07` completata — **Modulo `A0` chiuso `7/7`!** · `7 / 394` Kit)  
**Stato avanzamento Fase 3:** **`7 / 394` nodi canonici del Kit** · **`0 / 15` estensioni `EXT`** · **`7 / 409` lezioni totali in perimetro**  
**Prossima lezione da scrivere:** **`A1.01` — Panoramica della Landa degli evocatori e delle sue aree**  
**Prototipo tecnico separato (fuori avanzamento):** `LESSONS/A06_03_08_WAVE_MANAGEMENT_PRIMA_4_WAVE.md` (`PILOT-A6` — singolo prototipo di impaginazione web/PDF, **NON** è il modulo `A6`).

> **Ruolo di questo file:** questa è **l'unica mappa operativa viva** di tutta la Fase 3. Ogni altra regola tecnica resta nei file di riferimento (`KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.md` v1.0, `CORREZIONE KIT ORIGINALE.md` §10–§14, `PRIMARY_RESEARCH_DOSSIER.md`, `LESSON_SOURCE_MATRIX.csv`, `LESSON_RESOURCES.csv`). Ogni volta che viene redatta **1 lezione** (o max **3** se leggere), questo file **va aggiornato obbligatoriamente subito dopo il superamento di tutti i 7 controlli del Gate §13**.

---

## 1. Regole Operative Obbligatorie Prima di Scrivere Ogni Lezione (`§13–§14`)

1. **Ritmo tassativo:** scrivere **`1` sola lezione per volta** quando l'argomento è denso/tecnico/strategico, oppure al massimo **`3` lezioni per turno** se introduttive/leggere. **Divieto assoluto** di scrivere interi moduli in blocco.
2. **Zero compressione (Parte V integrale):** ogni lezione sviluppa **tutte** le dimensioni pertinenti delle 22 sezioni di Parte V del Kit Master, senza tetti artificiali di parole o di pagine. Niente schede riassuntive sbrigative.
3. **Contesto completo (`Capitolo + A0 → E0`):** prima di scrivere `X.YY`, leggere la riga in `LESSON_SOURCE_MATRIX.csv`, il `Dossier` corrispondente, la sezione di `KIT_MASTER` e questo `LESSONS_DELTA_MAP.md` (termini già spiegati, lezioni già chiuse, link reciproci).
4. **Prerequisiti & Lezioni collegate cliccabili con `[ID]`:** ogni lezione deve dichiarare nel sorgente `.md` e rendere cliccabili (`#lezione-<ID>`) i codici `[ID]` dei prerequisiti precedenti e dei collegamenti successivi/paralleli (base strutturale per navigazione utente, sostenibilità del manuale e futuri quiz/esercizi). Nell'app web la mappa in testa resta **espandibile chiusa di base** ed è **esclusa dalla stampa PDF A4** (`screenOnly: true`).
5. **Specificità di lezione:** trasformare sempre le baseline di modulo in `LESSON_SOURCE_MATRIX.csv` (`Counterplay`, `Crisis_Handling`) in scenari reali **specifici di quella singola lezione**, e abbinare in `LESSON_RESOURCES.csv` la risorsa puntuale verificata (video YT gratuito o fonte scritta primaria).
6. **Protocollo leggero (NO `.zip` a ogni lezione):** per la singola lezione aggiornare **solo** `.md`, `module*.ts`, questo `LESSONS_DELTA_MAP.md` e la singola riga in `LESSON_SOURCE_MATRIX.csv` / `LESSON_RESOURCES.csv` (+ Gate §13, test, build, lint). **Non** rigenerare `public/CORREZIONE_V0_TO_ALPHA.zip` e **non** riscrivere `PROJECT_STATE.md` / `CHANGELOG.md` a ogni lezione: farlo **solo a fine modulo, a traguardo chiave o su richiesta esplicita dell'utente**.
7. **Linguaggio reale da giocatore & zero autocitazioni (§14.7):** titoli e sottotitoli **brevi e chiari**; **niente** paroloni accademici/psicologici/tecnici fuori contesto (*overgeneralizzazione*, *survivorship bias*, *hindsight bias*, *albero decisionale condizionale*, *principio primo*, *euristica*, *motore di gioco* fuori contesto, *dogma* ripetuto a forza); **mai** citare *«0 to Challenger»*, *«titolo provvisorio»* o *«questo manuale»* dentro le lezioni (usare *«nelle nostre lezioni»* / *«nel corso»*).
8. **Ambivalenza linguistica EN ↔ IT (§14.8):** nota di progetto attiva — nei punti chiave ricordare la corrispondenza IT/EN (*Wave ↔ Ondata*, *Dragon Soul ↔ Anima del drago*, *Baron ↔ Barone*, ecc.). Il lettore web usa già il dizionario unico `src/data/bilingualGlossary.ts` + nuvoletta automatica (invisibile in PDF) senza dover marcare a mano i `.md`.

---

## 2. Avanzamento Reale per Modulo (`A0 → E0` — 26 Moduli Canonici)

| Modulo | Titolo canonico | Percorso | Nodi Kit in perimetro | Estensioni `EXT` | Metodo live (`§8`) | Totale da scrivere | Stato attuale |
|---|---|---|---|---|---|---|---|
| `A0` | Orientamento, metodo e lessico iniziale | Comune | 7 | 0 | 0 | **7** | **Completato (`7/7`)** |
| `A1` | Regole, mappa, obiettivi e risorse | Comune | 12 | 2 (`EXT-02`, `EXT-13`) | 0 | **14** | Da iniziare (`0/14`) |
| `A2` | Controlli, interfaccia e meccaniche di esecuzione | Comune | 14 | 0 | 0 | **14** | Da iniziare (`0/14`) |
| `A3` | Campioni, classi, identità e draft | Comune | 12 | 0 | 0 | **12** | Da iniziare (`0/12`) |
| `A4` | Micro, combattimento e interazione individuale | Comune | 15 | 0 | 1 | **15** | Da iniziare (`0/15`) |
| `A5` | Laning fundamentals comuni | Comune | 18 | 2 (`EXT-03`, `EXT-12`) | 0 | **20** | Da iniziare (`0/20`) |
| `A6` | Wave management | Comune | 20 | 0 | 0 | **20** | Da iniziare (`0/20` · solo 1 pilota tecnico) |
| `A7` | Visione, informazioni e map awareness | Comune | 12 | 0 | 0 | **12** | Da iniziare (`0/12`) |
| `A8` | Jungle e tracking come sistema di gioco comune | Comune | 14 | 0 | 0 | **14** | Da iniziare (`0/14`) |
| `A9` | Economia, recall e tempo | Comune | 14 | 1 (`EXT-06`) | 0 | **15** | Da iniziare (`0/15`) |
| `A10` | Macro, win condition e piano di partita | Comune | 20 | 0 | 0 | **20** | Da iniziare (`0/20`) |
| `A11` | Obiettivi e controllo della mappa | Comune | 14 | 3 (`EXT-05`, `EXT-07`, `EXT-15`) | 0 | **17** | Da iniziare (`0/17`) |
| `A12` | Midgame, late game e gestione delle side lane | Comune | 18 | 2 (`EXT-08`, `EXT-14`) | 0 | **20** | Da iniziare (`0/20`) |
| `A13` | Skirmish, teamfight e combattimento di squadra | Comune | 16 | 1 (`EXT-04`) | 0 | **17** | Da iniziare (`0/17`) |
| `A14` | Adattamento e gestione delle crisi | Comune | 14 | 0 | 0 | **14** | Da iniziare (`0/14`) |
| `A15` | Mentalità, psicologia e performance | Comune | 18 | 1 (`EXT-01`) | 0 | **19** | Da iniziare (`0/19`) |
| `A16` | Metodo di apprendimento, analisi e miglioramento | Comune | 14 | 0 | 0 | **14** | Da iniziare (`0/14`) |
| `A17` | Ragionamento avanzato e livello alto | Comune | 12 | 0 | 0 | **12** | Da iniziare (`0/12`) |
| `B1` | Top Lane | Top | 22 | 2 (`EXT-09`, `EXT-10`) | 0 | **24** | Da iniziare (`0/24`) |
| `B2` | Jungle | Jungle | 23 | 1 (`EXT-11`) | 1 | **24** | Da iniziare (`0/24`) |
| `B3` | Mid Lane | Mid | 19 | 0 | 1 | **19** | Da iniziare (`0/19`) |
| `B4` | ADC | ADC | 17 | 0 | 1 | **17** | Da iniziare (`0/17`) |
| `B5` | Support | Support | 19 | 0 | 1 | **19** | Da iniziare (`0/19`) |
| `C0` | Champion mastery e conoscenza approfondita dei campioni | Champion | 6 | 0 | 6 | **6** | Da iniziare (`0/6`) |
| `D0` | Mentalità e miglioramento — approfondimento trasversale | Mentalità | 14 | 0 | 0 | **14** | Da iniziare (`0/14`) |
| `E0` | Scenari integrati per verificare la teoria | Scenari | 10 | 0 | 0 | **10** | Da iniziare (`0/10`) |
| **TOTALE** | **26 moduli** | **Tutti** | **394** | **15** | **11** | **409** | **`7 / 409` (`7 / 394` Kit)** |

---

## 3. Registro Delta Lezione-per-Lezione

Ogni lezione approvata aggiunge una riga verificata qui sotto. Nessuna lezione può essere saltata o accorpata senza tracciamento esplicito.

| # | ID | File `.md` | Livello | Profondità / Sezioni Parte V | Concetti e regole fissate (Delta) | Termini introdotti | Prerequisiti `[ID]` | Collegate `[ID]` | Risorsa verificata | Asset visivi `§10.7` | Gate `§13` (7/7) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `1` | `A0.01` | `LESSONS/A0/A0_01_PERCORSO_E_STRUTTURA_CORSO.md` | `Base` *(Lv.0)* | Integrale Parte V (7 sezioni numerate + 2 fasce `OPPURE` + 4 esempi/controesempi + 4 scenari crisi + 6 FAQ + esercizio 10 min + obiettivi + glossario + 4 note/divergenze + 9 fonti) | Titolo *«0 to Challenger»* provvisorio; 5 blocchi `A–E` (`26` moduli, `394+15=409` + `11 §8`); 6 livelli padronanza senza promesse rank; *Mental Stack*, pool `1–2` campioni, *Process over Outcome*, `Regola → Condizione → Eccezione` | *Mental Stack*, *Process over Outcome*, *Champion Pool*, *Blind-safe*, *Pattern Recognition*, *Metodo live (§8)*, *Titolo provvisorio* | Nessuno *(lezione inaugurale)* | `A0.02`, `A0.03`, `A0.04`, `A0.05`, `A0.06`, `A0.07`, `A1.01`, `A15.01`, `A16.01`, `C0.01`, `D0.01`, `E0.01` | Riot *How to Play (IT)* + `@WeTeachLeague` / `@CoachCurtis` / `@NathanMott` / `@ShokLeague` | `FIG-A0-01` | **7/7 Approvata** |
| `2` | `A0.02` | `LESSONS/A0/A0_02_OBIETTIVI_APPRENDIMENTO_CONOSCERE_ESEGUIRE.md` | `Base` *(Lv.0)* | Integrale Parte V (8 sezioni numerate + 2 fasce `OPPURE` + 5 esempi/controesempi + 5 scenari crisi + 7 FAQ + esercizio 10 min + obiettivi + glossario 11 voci + 3 note/divergenze + 6 fonti) | 4 gradini (*Conoscere/Riconoscere/Decidere/Eseguire*); 4 fasi di competenza legate al *Mental Stack*; ciclo WTL in 3 fasi vs trappola *«End of Review»*; blocchi da `2–3` partite, *1-In 1-Out*, finestra `15–20` game, segnali da «luce rossa» e stop dopo `2` sconfitte con tilt | *Conoscere*, *Riconoscere*, *Decidere*, *Eseguire*, *Ciclo WTL in 3 fasi*, *Trappola «End of Review»*, *Regola «1-In, 1-Out»*, *Autopilot*, *Bias di recency*, *Segnale da «luce rossa»*, *Obiettivo binario di processo* | `A0.01` | `A0.03`, `A0.04`, `A0.05`, `A0.06`, `A0.07`, `A1.01`, `A15.01`, `A16.01`, `A16.02`, `A16.03`, `A16.04`, `C0.01`, `D0.01`, `E0.01` | `@CoachCurtis` (YouTube gratuito) + `@WeTeachLeague` / `@NathanMott` / *Broken by Concept* podcast | `FIG-A0-02` | **7/7 Approvata** |
| `3` | `A0.03` | `LESSONS/A0/A0_03_TERMINOLOGIA_GLOSSARIO_CONTROLLATO.md` | `Base` *(Lv.0)* | Integrale Parte V (9 sezioni numerate + 2 fasce `OPPURE` + 5 tabelle per famiglia + tabella convenzione azioni §11.8 + 5 esempi/controesempi + 5 scenari crisi + 7 FAQ + esercizio 10 min + obiettivi + glossario 15 gruppi + 4 note/divergenze + 7 fonti) | Glossario controllato in 5 famiglie (Risorse/Tempo, Wave/Prio, Distanza/Scambi, Visione/Mappa, Combattimenti di squadra); dizionario azioni §11.8 (zero tasti fissi fuori da `A2`) | *CS*, *XP*, *Recall*, *Tempo*, *Power spike*, *Snowball*, *Wave state*, *Freeze*, *Slow/Fast push*, *Crash*, *Bounce*, *Priority/Prio*, *Tethering*, *Trading stance*, *Zoning*, *EHP*, *Fog of war*, *True Sight*, *Strong/Weak side*, *Cross-map*, *Win condition*, *Pick*, *Skirmish*, *Teamfight*, *Front-to-back*, *Flank*, *Peel* | `A0.01`, `A0.02` | `A0.04`, `A0.05`, `A1.01`, `A2.01`, `A3.01`, `A4.01`, `A5.01`, `A6.01`, `A7.01`, `A8.01`, `A9.01`, `A10.01`, `A11.01`, `A12.01`, `A13.01`, `A14.01`, `A15.01`, `A16.01`, `D0.01`, `E0.01` | Riot *How to Play (IT/EN)* + `@WeTeachLeague` / `@CoachCurtis` / `@AloisNL` | `FIG-A0-03` | **7/7 Approvata** |
| `4` | `A0.04` | `LESSONS/A0/A0_04_STRUTTURA_PARTITA_E_FASI_GIOCO.md` | `Base` *(Lv.0)* | Integrale Parte V (8 sezioni numerate + 2 fasce `OPPURE` + 5 esempi/controesempi + 5 scenari crisi + 7 FAQ + esercizio 10 min + obiettivi + glossario 10 voci + 4 note/divergenze + 5 fonti) | 4 fasi fluide (*Primi 90 s*, *Early*, *Mid*, *Late*) ancorate a trigger fisici (`T1`, oggetti, *death timer*) e timer Patch 26.1 (`0:30`, `0:55/1:07`, `2:55`, `5:00`, `8:00`, `14:00` wave `25s`, `15:00`, `20:00`, `30:00` wave `20s`, `5` piastre × `120g` senza scadenza `14:00`); trappola *«ARAM mid»* e reset post-Baron | *Primi 90 s*, *Early/Mid/Late Game*, *Torri T1/T2/T3*, *Turret Plating*, *Dragon Soul / Elder Dragon*, *Baron Nashor*, *Death timer*, *Trappola «ARAM mid»* | `A0.01`, `A0.02`, `A0.03` | `A0.05`, `A0.06`, `A0.07`, `A1.01`, `A1.05`, `A1.06`, `A1.07`, `A1.08`, `A1.09`, `A5.01`, `A6.01`, `A9.01`, `A10.01`, `A11.01`, `A12.01`, `A13.01`, `A14.01`, `A16.01`, `D0.01`, `E0.01` | Riot *Note sulla patch 26.24 (IT)* + *How to Play (IT/EN)* + `@WeTeachLeague` / `@CoachCurtis` | `FIG-A0-04` | **7/7 Approvata** |
| `5` | `A0.05` | `LESSONS/A0/A0_05_REGOLA_CONDIZIONE_ECCEZIONE_ESEMPIO.md` | `Base` *(Lv.0)* | Integrale Parte V (7 sezioni numerate + 2 fasce `OPPURE` + 4 casi trasversali `A6/A7/A10-11/A13` + 5 esempi/controesempi + 4 scenari crisi + 7 FAQ + esercizio 10 min + obiettivi + glossario 6 voci + 4 note/divergenze + 5 fonti) | Anatomia `Regola → Condizione → Eccezione → Esempio` mappata alle schede `OPPURE`; distinzione netta tra fatti fissi del motore (Patch 26.1) ed euristiche di coaching; 4 domande filtro contro slogan clickbait e *hindsight bias* | *Regola (default)*, *Condizione*, *Eccezione*, *Euristica di coaching*, *Fatto del motore di gioco*, *Hindsight bias* | `A0.01`, `A0.02`, `A0.03`, `A0.04` | `A0.06`, `A0.07`, `A1.01`, `A5.01`, `A6.01`, `A7.01`, `A9.01`, `A10.01`, `A11.01`, `A14.01`, `A15.01`, `A16.01`, `A17.01`, `D0.01`, `E0.01` | `@WeTeachLeague` (YouTube gratuito) + `@CoachCurtis` / `@NathanMott` / *Broken by Concept* podcast | `FIG-A0-05` | **7/7 Approvata** |
| `6` | `A0.06` | `LESSONS/A0/A0_06_REGOLE_SITUAZIONALI_VS_DOGMI.md` | `Base` *(Lv.0)* | Integrale Parte V (7 sezioni brevi + 2 fasce `OPPURE` + 2 esempi veri dalle fonti + 6 frasi famose corrette + 5 esempi/controesempi + 4 scenari crisi + 7 FAQ + esercizio 10 min + obiettivi + glossario 6 voci + 3 note/divergenze + 5 fonti) | Linguaggio diretto da gamer (§14.7): come capire quando una regola non vale più; 4 errori comuni (generalizzare troppo, scorciatoia sotto pressione, ricordare solo la fortuna, confondere timer fissi e consigli); 3 domande filtro; 2 divergenze reali (*Dragon vs Voidgrubs/Herald* e *focus fisso in partita vs replay*) | *Regola situazionale*, *Regola fissa presa alla lettera*, *Generalizzare troppo*, *Ricordare solo i colpi di fortuna*, *Scopo della regola*, *Regole fisse del gioco* | `A0.01`, `A0.02`, `A0.03`, `A0.04`, `A0.05` | `A0.07`, `A1.01`, `A5.01`, `A6.01`, `A7.01`, `A8.01`, `A9.01`, `A10.01`, `A11.01`, `A13.01`, `A14.01`, `A15.01`, `A16.01`, `A17.01`, `C0.01`, `D0.01`, `E0.01` | `@NathanMott` (YouTube gratuito) + `@WeTeachLeague` / `@CoachCurtis` / *Broken by Concept* podcast / Patch 26.24 (IT) | `FIG-A0-06` | **7/7 Approvata** |
| `7` | `A0.07` | `LESSONS/A0/A0_07_RANK_ELO_MMR_E_LIVELLI_DI_PADRONANZA.md` | `Base` *(Lv.0)* | Integrale Parte V (7 sezioni brevi + 2 fasce `OPPURE` + tabella 4 concetti + 5 esempi/controesempi + 4 scenari crisi + 7 FAQ + esercizio 10 min + obiettivi + glossario 6 voci + 3 note/limiti + 5 fonti) | Italiano diretto da gamer (§14.7): differenza tra Rank/LP visibili, MMR nascosto (solo vittorie/sconfitte vs lobby, zero KDA/danni), elo (modo di dire storico) e livello di padronanza; perché gli LP salgono/scendono (`+28`/`+15`); differenze tra Solo/Duo, Flex, Normal, ARAM e Practice Tool; finestre `15–20` / `50–100` game | *Rank e LP*, *MMR (Matchmaking Rating)*, *Elo*, *KDA*, *Livello di padronanza*, *Decay* | `A0.01`, `A0.02`, `A0.03`, `A0.04`, `A0.05`, `A0.06` | `A1.01`, `A15.01`, `A15.02`, `A16.01`, `A16.02`, `A16.04`, `A17.01`, `C0.01`, `D0.01`, `D0.02`, `E0.01` | `OP.GG` (live) + `@CoachCurtis` / `@WeTeachLeague` / *Broken by Concept* / Riot *How to Play (IT)* | `FIG-A0-07` | **7/7 Approvata** |

---

## 4. Glossario Cumulativo Introdotto (Controllo Terminologia Progressiva)

Elenco dei termini ufficialmente definiti nelle lezioni già scritte. Prima di usare un termine tecnico in una nuova lezione, verificare qui se è già stato spiegato; se è nuovo o futuro, definirlo in locale oppure collegare la lezione in cui viene introdotto con codice `[ID]` cliccabile.

- **`A0.01`:** *Mental Stack*, *Process over Outcome*, *Champion Pool* (`1–2` campioni), *Blind-safe*, *Pattern Recognition*, *Metodo live (§8)*, *Titolo provvisorio («0 to Challenger»)*.
- **`A0.02`:** *Conoscere (conoscenza dichiarativa)*, *Riconoscere (lettura pattern live)*, *Decidere (scelta condizionale)*, *Eseguire (automatismo)*, *Ciclo WTL in 3 fasi*, *Trappola «End of Review»*, *Regola «1-In, 1-Out»*, *Autopilot*, *Bias di recency*, *Segnale da «luce rossa»*, *Obiettivo binario di processo*.
- **`A0.03`:** *CS*, *XP*, *Recall (fare recall)*, *Tempo*, *Power spike*, *Snowball*, *Wave state*, *Freeze*, *Slow push*, *Fast push*, *Crash*, *Bounce*, *Priority (Prio)*, *Tethering*, *Trading stance*, *Zoning*, *EHP (Salute effettiva)*, *Fog of war*, *True Sight*, *Strong side*, *Weak side*, *Cross-map*, *Win condition*, *Pick*, *Skirmish*, *Teamfight*, *Front-to-back*, *Flank*, *Peel*.
- **`A0.04`:** *Primi 90 s / Pre-partita*, *Early Game*, *Mid Game*, *Late Game*, *Torri T1/T2/T3*, *Turret Plating (Piastre `120g`)*, *Dragon Soul*, *Elder Dragon*, *Baron Nashor*, *Death timer*, *Trappola «ARAM mid»*.
- **`A0.05`:** *Regola (default)*, *Condizione*, *Eccezione*, *Euristica di coaching*, *Fatto del motore di gioco*, *Hindsight bias (illusione retrospettiva)*.
- **`A0.06`:** *Regola situazionale*, *Regola fissa presa alla lettera*, *Generalizzare troppo*, *Ricordare solo i colpi di fortuna*, *Scopo della regola*, *Regole fisse del gioco*.
- **`A0.07`:** *Rank e LP*, *MMR (Matchmaking Rating)*, *Elo*, *KDA*, *Livello di padronanza*, *Decay (perdita per inattività)*.

---

## 5. Registro Tracciabilità Collegamenti, Quiz ed Esercizi

Questa tabella traccia ogni dipendenza bidirezionale (`Prerequisito ←` / `Richiamo →`) confermata nelle lezioni scritte, così da evitare link rotti e fornire l'albero esatto di derivazione per futuri quiz ed esercizi.

| Lezione | Stato | Prerequisiti dichiarati (`←`) | Lezioni collegate / Prossimi passi dichiarati (`→`) | Verifica link |
|---|---|---|---|---|
| `A0.01` | Approvata | Nessuno (punto di ingresso `0`) | `A0.02`, `A0.03`, `A0.04`, `A0.05`, `A0.06`, `A0.07`, `A1.01`, `A15.01`, `A16.01`, `C0.01`, `D0.01`, `E0.01` | Tutti i `12` ID presenti in `MASTER_CURRICULUM.csv` (`0` rotti) |
| `A0.02` | Approvata | `A0.01` | `A0.03`, `A0.04`, `A0.05`, `A0.06`, `A0.07`, `A1.01`, `A15.01`, `A16.01`, `A16.02`, `A16.03`, `A16.04`, `C0.01`, `D0.01`, `E0.01` | Tutti i `15` ID presenti in `MASTER_CURRICULUM.csv` (`0` rotti) |
| `A0.03` | Approvata | `A0.01`, `A0.02` | `A0.04`, `A0.05`, `A1.01`, `A2.01`, `A3.01`, `A4.01`, `A5.01`, `A6.01`, `A7.01`, `A8.01`, `A9.01`, `A10.01`, `A11.01`, `A12.01`, `A13.01`, `A14.01`, `A15.01`, `A16.01`, `D0.01`, `E0.01` | Tutti i `22` ID presenti in `MASTER_CURRICULUM.csv` (`0` rotti) |
| `A0.04` | Approvata | `A0.01`, `A0.02`, `A0.03` | `A0.05`, `A0.06`, `A0.07`, `A1.01`, `A1.05`, `A1.06`, `A1.07`, `A1.08`, `A1.09`, `A5.01`, `A6.01`, `A9.01`, `A10.01`, `A11.01`, `A12.01`, `A13.01`, `A14.01`, `A16.01`, `D0.01`, `E0.01` | Tutti i `23` ID presenti in `MASTER_CURRICULUM.csv` (`0` rotti) |
| `A0.05` | Approvata | `A0.01`, `A0.02`, `A0.03`, `A0.04` | `A0.06`, `A0.07`, `A1.01`, `A5.01`, `A6.01`, `A7.01`, `A9.01`, `A10.01`, `A11.01`, `A14.01`, `A15.01`, `A16.01`, `A17.01`, `D0.01`, `E0.01` | Tutti i `19` ID presenti in `MASTER_CURRICULUM.csv` (`0` rotti) |
| `A0.06` | Approvata | `A0.01`, `A0.02`, `A0.03`, `A0.04`, `A0.05` | `A0.07`, `A1.01`, `A5.01`, `A6.01`, `A7.01`, `A8.01`, `A9.01`, `A10.01`, `A11.01`, `A13.01`, `A14.01`, `A15.01`, `A16.01`, `A17.01`, `C0.01`, `D0.01`, `E0.01` | Tutti i `22` ID presenti in `MASTER_CURRICULUM.csv` (`0` rotti) |
| `A0.07` | Approvata | `A0.01`, `A0.02`, `A0.03`, `A0.04`, `A0.05`, `A0.06` | `A1.01`, `A15.01`, `A15.02`, `A16.01`, `A16.02`, `A16.04`, `A17.01`, `C0.01`, `D0.01`, `D0.02`, `E0.01` | Tutti i `17` ID presenti in `MASTER_CURRICULUM.csv` (`0` rotti) |
