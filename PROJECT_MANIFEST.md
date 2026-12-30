# PROJECT_MANIFEST.md — Progetto Corso e Manuale League of Legends 0 to Challenger

**Versione manifest:** 1.0  
**Data apertura:** 2026-12-29  
**Documento vincolante:** `KIT_MASTER_LEAGUE_OF_LEGENDS_0_TO_CHALLENGER.md` (v1.0)  
**Lingua di lavoro:** italiano, con terminologia tecnica inglese mantenuta quando è quella usata dalla community e dai coach.

## 1. Mandato

Progettare, ricercare, censire, verificare, redigere e consegnare un corso teorico completo di League of Legends dal livello zero alla padronanza Challenger, corredato da:

- curriculum comune a tutti i ruoli (`A0–A17`);
- cinque percorsi completi e distinti: Top (`B1`), Jungle (`B2`), Mid (`B3`), ADC (`B4`), Support (`B5`);
- mentalità, psicologia della performance, disciplina e metodo di miglioramento (`D0` e collegamenti trasversali);
- meccaniche, champion mastery, draft, matchup e composizioni (`C0`);
- macro, obiettivi, midgame, late game, teamfight, alternative, risposte avversarie e gestione delle crisi (`A10–A14`, `E0`);
- repertorio visivo didattico tracciato e attribuito secondo policy Riot (`VISUAL_ASSET_REGISTER`);
- tracciabilità integrale fonti → lezioni (`SOURCE_REGISTER`, `SOURCE_CURRICULUM_CATALOG`, `MASTER_CURRICULUM`, `LESSON_SOURCE_MATRIX`, `CONFLICTS_AND_OPEN_QUESTIONS`).

## 2. Regole non negoziabili (divieti assoluti)

1. **NON INVENTARE** regole, principi, numeri, soglie, eccezioni, formule, priorità, procedure, teorie dei coach, nomi di tecniche, interazioni o consigli non sostenuti da fonti verificabili.
2. **Distinzione obbligatoria in 4 categorie** (§2.1):
   - Contenuto esplicito di una fonte;
   - Sintesi fra fonti (senza introdurre regole nuove non documentate);
   - Contesto/definizione verificata;
   - Lacuna o ipotesi non confermata (non prescrittiva).
3. **Nessun uso di snippet come verifica sufficiente**: dichiarare sempre la differenza tra fonte aperta/verificata, indice pubblico verificato, pagina parzialmente verificata (shell JS), contenuto a pagamento/login e fonte inaccessibile (es. HTTP 403).
4. **Rielaborazione originale e copyright**: niente copie/trascrizioni integrali di corsi protetti; niente aggiramento di paywall, DRM o login privati.
5. **Ordine tassativo delle fasi**:
   1. Fase 0 — Mandato, manifest, stato, metodo e criteri di chiusura (questo documento);
   2. Fase 1 — Censimento e verifica delle fonti (`SOURCE_REGISTER` + `SOURCE_CURRICULUM_CATALOG` + nuove fonti);
   3. Fase 2 — Verifica del crosswalk e chiusura del `MASTER_CURRICULUM` + `LESSON_SOURCE_MATRIX`;
   4. Fase 3 — Redazione del manuale **solo dopo** il superamento del gate di Fase 2;
   5. Fase 4 — Revisione incrociata, audit visivo, `GLOSSARY` e `FINAL_QA_AND_COMPLETENESS_REPORT`.
6. **Fuori ambito attuale**: casi studio off-meta specifici (§12), revisore replay e Coach AI autonomo (§13).
7. **Onestà sui limiti tecnici**: nessuna AI lavora in background a chat inattiva. Il lavoro avanza nelle sessioni attive salvando stato verificabile nei file del repository.

## 3. Criteri oggettivi per dichiarare concluso il censimento (Gate Fase 1 → Fase 2)

Il censimento delle fonti **NON** può essere dichiarato concluso finché tutti i seguenti criteri oggettivi non risultano soddisfatti o esplicitamente documentati come limite invalicabile:

1. **Copertura degli URL iniziali**: il 100% dei 30 ID iniziali `SRC-*` e delle 7 piattaforme statistiche ha uno stato HTTP/accesso registrato con data di consultazione esplicita (`2026-12-29` o successiva).
2. **Stato esplicito di accessibilità per ciascuna fonte**: ogni fonte è classificata in modo univoco tra:
   - `Verificata (contenuto letto)`;
   - `Indice pubblico verificato (contenuto a pagamento)`;
   - `Parzialmente verificata` (es. SPA JS non renderizzata o estratto parziale);
   - `A pagamento / Login richiesto`;
   - `Inaccessibile` (es. HTTP 403, errore di rete, paywall chiuso).
3. **Catalogazione a granularità di singola lezione/volume**: per ogni corso/biblioteca pubblicamente leggibile, ogni sezione e singola lezione/volume nell'ordine originale è inserita in `SOURCE_CURRICULUM_CATALOG.csv` con ID `CAT-*`, durata (se pubblica) e stato delle parti non visibili.
4. **Ricerca fonti supplementari e regionali**: individuazione documentata di ulteriori fonti affidabili per i ruoli oggi meno coperti dal fetch diretto (Top, Mid, ADC, Support, Draft, Mentalità, fonti regionali KR/CN) per compensare i blocchi HTTP 403 o SPA.
5. **Crosswalk iniziale**: ogni riga verificata in `SOURCE_CURRICULUM_CATALOG.csv` è collegata ad almeno un ID di `CURRICULUM_MASTER` oppure esclusa con motivazione esplicita (duplicazione, obsolescenza dimostrata, fuori ambito, non verificabile).
6. **Registro divergenze e lacune aggiornato**: ogni contrasto osservato (es. numerazione patch vs Data Dragon, discrepanze titolo/slug, blocchi HTTP 403, paywall) è registrato in `CONFLICTS_AND_OPEN_QUESTIONS.csv`.
7. **Divieto di chiusura fittizia**: se fonti primarie fondamentali (es. We Teach League, Coach Rogue, Sinerias, AloisNL) restano bloccate o dietro paywall, il censimento viene dichiarato **"concluso rispetto alle fonti pubbliche accessibili; restano non consultati i seguenti elementi"**, mai "completo al 100%".

## 4. File di lavoro e continuità

- `PROJECT_MANIFEST.md` — mandato, regole, criteri di chiusura e perimetro.
- `PROJECT_STATE.md` — checkpoint corrente, avanzamento reale, blocchi e prossimo passo esatto.
- `CENSUS_METHOD.md` — metodo operativo di censimento delle singole lezioni.
- `SOURCE_REGISTER.csv` — registro stabile delle fonti (`SRC-*`, `STAT-*`).
- `SOURCE_CURRICULUM_CATALOG.csv` — catalogo delle sezioni/lezioni/volumi verificati (`CAT-*`).
- `CONFLICTS_AND_OPEN_QUESTIONS.csv` — divergenze, discrepanze e lacune aperte (`OQ-*`).
- `CHANGELOG.md` — cronologia verificabile delle modifiche e dei checkpoint.

## 5. Struttura finale attesa (§17 del Kit)

1. `00_MASTER_INDEX_AND_STUDY_PATH.docx`
2. `01_CORE_FOUNDATIONS_AND_MECHANICS.docx`
3. `02_LANING_WAVES_VISION_AND_ECONOMY.docx`
4. `03_MACRO_OBJECTIVES_MID_LATE_AND_TEAMFIGHT.docx`
5. `04_MENTALITY_AND_IMPROVEMENT.docx`
6. `05_TOP_LANE_CURRICULUM.docx`
7. `06_JUNGLE_CURRICULUM.docx`
8. `07_MID_LANE_CURRICULUM.docx`
9. `08_ADC_CURRICULUM.docx`
10. `09_SUPPORT_CURRICULUM.docx`
11. `10_CHAMPION_MASTERY_AND_DRAFT.docx`
12. `11_ADVANCED_CHALLENGER_LEVEL_AND_INTEGRATED_SCENARIOS.docx`
13. `SOURCE_REGISTER.csv`
14. `SOURCE_CURRICULUM_CATALOG.csv`
15. `MASTER_CURRICULUM.csv`
16. `LESSON_SOURCE_MATRIX.csv`
17. `CONFLICTS_AND_OPEN_QUESTIONS.csv`
18. `VISUAL_ASSET_REGISTER.csv`
19. `GLOSSARY.docx`
20. `FINAL_QA_AND_COMPLETENESS_REPORT.docx`

## 6. Conservazione della vista "Master"

L'applicazione web costruita inizialmente sull'indice del Kit Master resta integralmente accessibile nella sezione **"Master"** della navigazione, mentre le sezioni di primo livello tracciano l'esecuzione effettiva delle fasi operative (`Manifest e Metodo`, `Stato Progetto`, `Registro Fonti`, `Catalogo Lezioni`, `Questioni Aperte`).
