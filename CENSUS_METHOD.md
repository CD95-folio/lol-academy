# CENSUS_METHOD.md — Metodo di censimento delle singole lezioni e delle fonti

**Riferimento:** Kit Master v1.0, §3, §4.6, §6 e Parte III  
**Principio guida:** censire solo ciò che è direttamente osservato sulla fonte primaria; separare sempre i metadati pubblici verificati dal contenuto protetto da paywall o non accessibile.

## 1. Unità di censimento

Ogni voce di `SOURCE_CURRICULUM_CATALOG.csv` corrisponde a **una singola unità didattica originale** (una lezione video, un capitolo/volume PDF, una guida web autonoma o un episodio podcast), identificata da uno stabile `Catalog_ID` (`CAT-001`, `CAT-002`, ...) e collegata al relativo `Source_ID` (`SRC-*`).

## 2. Campi obbligatori per ogni riga (`SOURCE_CURRICULUM_CATALOG.csv`)

1. `Catalog_ID` — ID progressivo stabile (mai riutilizzato né eliminato).
2. `Source_ID` — ID della fonte nel `SOURCE_REGISTER.csv`.
3. `Course_Name` — nome ufficiale del corso, biblioteca o serie.
4. `Author` — coach, autore o organizzazione verificata.
5. `Edition_Date` — versione/edizione o data di consultazione della pagina live.
6. `Declared_Level` — livello dichiarato dal fornitore (se assente: `Non dichiarato`).
7. `Target_Roles` — ruoli dichiarati dal fornitore.
8. `Order` — posizione originale nella sezione/corso.
9. `Section_Module` — nome originale del modulo o serie.
10. `Original_Title` — titolo esatto della singola lezione/volume (solo come metadato identificativo).
11. `Duration` — durata esatta se pubblica (altrimenti formato o `Non pubblica`).
12. `Access_Status` — distinzione esplicita tra pubblica gratuita, registrazione gratuita, indice pubblico con video a pagamento, login richiesto o inaccessibile.
13. `Verification_Status` — esito tecnico reale della verifica (`Indice verificato (HTTP 200)`, `Contenuto letto`, `Scheda e meta description verificate`, `Non accessibile`, ecc.).
14. `Description_Verified` — descrizione/obiettivo riscritti con parole originali sulla base di quanto realmente osservato (mai dedotti dal solo titolo).
15. `Non_Visible_Parts` — porzioni riservate, non aperte o non ancora lette.
16. `Source_URL` — URL diretto dell'unità o della pagina ufficiale del corso.
17. `Crosswalk_Lesson_IDs` — ID canonici del `MASTER_CURRICULUM` cui l'unità punta (oppure motivazione esplicita di esclusione).

## 3. Tassonomia degli stati di verifica nel `SOURCE_REGISTER.csv`

- **Verificata (contenuto letto):** la pagina o il documento è stato aperto e letto direttamente in sessione; il contenuto è usabile per redazione con citazione puntuale.
- **Indice pubblico verificato (video a pagamento):** l'elenco completo di sezioni, titoli e durate è stato estratto direttamente dalla pagina ufficiale HTTP 200, ma il contenuto video/worksheet interno è dietro paywall e **non** è stato consultato.
- **Parzialmente verificata:** la pagina risponde HTTP 200 ma espone solo shell JS/SPA, metadata limitati o una porzione del catalogo; non è lecito dedurre lezioni mancanti.
- **A pagamento / Login richiesto:** la risorsa richiede account, abbonamento o acquisto prima di mostrare l'indice delle lezioni (es. LearnWorlds gate su `summonerschool.com`).
- **Inaccessibile:** blocco tecnico/rete (es. HTTP 403 Cloudflare/anti-bot su `weteachleague.com`) o errore HTTP; nessuna informazione di syllabus può essere dichiarata verificata finché la pagina non viene aperta manualmente o fornita dall'utente.

## 4. Divieti operativi durante il censimento

- **Mai copiare liste non ufficiali** (es. thread Reddit o riassunti di ricerca) dentro `SOURCE_CURRICULUM_CATALOG.csv` come se fossero l'indice ufficiale della fonte. Eventuali piste secondarie vanno registrate come `Livello E` in `CONFLICTS_AND_OPEN_QUESTIONS.csv` finché non confermate sulla fonte primaria.
- **Mai trasformare un titolo di lezione in regole inventate**: sapere che esiste una lezione intitolata "Hyper Track (8:08)" consente di registrare che quel tema esiste nel corso di Kirei, **non** consente di inventare il metodo insegnato da Kirei in quel video.
- **Mai cancellare discrepanze** tra URL slug, titoli live e ricognizioni precedenti: documentarle sempre in `CONFLICTS_AND_OPEN_QUESTIONS.csv`.

## 5. Regola di passaggio al Crosswalk (Fase 2)

Una voce del catalogo entra nella Fase 2 (Crosswalk) solo se:
1. è verificata su fonte primaria (almeno a livello di titolo ufficiale/indice);
2. ogni nodo candidato di `Parte II` ha una verifica esplicita di presenza/assenza nelle fonti;
3. gli argomenti presenti nei corsi ma assenti nella griglia candidata vengono **aggiunti** al curriculum;
4. le eventuali esclusioni riportano la causa (duplicazione reale, obsolescenza dimostrata, fuori ambito, non verificabile).
