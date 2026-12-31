# PWA_ARCHITECTURE_GUIDE.md — Guida Architetturale Viva della Futura Web App / PWA

> **REGOLA TASSATIVA:** questo documento **NON autorizza a costruire la PWA adesso**. La realizzazione tecnica dell'app (Fase 4) inizierà **solo dopo** che tutte le lezioni del manuale (Fase 3) saranno state scritte, verificate e corrette.  
> **Documento vivo:** da aggiornare costantemente ogni volta che cambia un requisito, una pagina, una funzione, una dipendenza esterna o la struttura dati delle lezioni.

**Versione documento:** `0.8 (Pre-build Blueprint — Aggiornato)`  
**Ultimo aggiornamento:** 31 dicembre 2026  
**Stato progetto collegato:** Fase 2 completata (Alpha v1.0) → Fase 3 (Stesura manuale — *in attesa del Via*) → **Fase 4 (PWA — non iniziata)**  
**Identità brand (Nome, Logo, Tagline, Diciture finali):** **DA DEFINIRE** con brainstorming dedicato solo al termine della scrittura delle lezioni. Usare provvisoriamente il segnaposto `LoL Academy`.

---

## 1. Obiettivo e Principi Non Negoziabili

1. **Manuale prima dell'app:** la PWA è il contenitore di lettura, studio, ricerca e stampa delle lezioni già pronte e verificate (mai un prototipo costruito mentre i contenuti sono ancora incompleti).
2. **Coerenza visiva massima con League of Legends:** tipografia, palette Hextech, cornici, spazi negativi, tavole tattiche fedeli (`Blu #2B9BFF` vs `Rosso #E84057`), adattate perfettamente a **PC, Tablet, Smartphone e PDF A4 stampabile**.
3. **Zero tracciamento proprio:** l'applicazione v1 non usa cookie di profilazione, analytics, pixel o telemetry proprietaria.
4. **Zero dipendenze esterne non dichiarate:** font e risorse di interfaccia vengono **ospitati localmente nel codice**. Le uniche eccezioni ammesse sono:
   - player **YouTube** (riproducibile direttamente nel sito su azione dell'utente);
   - **link esterni espliciti** (con finestra/avviso di uscita, tranne YouTube);
   - hosting statico **Cloudflare Pages Free** (o GitHub Pages in fallback, dichiarato in Privacy).
5. **Architettura modulare, espandibile e portabile di hosting:** parte statica e gratuita su **Cloudflare Pages Free** con repository privata, ma resta migrabile (es. backend proprio) per aggiungere in futuro **Login Google**, sincronizzazione cloud e **contenuti realmente protetti a pagamento / per tier**.
6. **Conformità Riot Games:** presenza stabile della dicitura *Legal Jibber Jabber* e attribuzione chiara di tutti gli asset di proprietà Riot Games.

---

## 2. Architettura Modulare e Portabilità (Statica oggi → Account/Tier domani)

Per evitare di dover riscrivere il sito quando cambierà l'hosting o verranno introdotti account e livelli di accesso, il codice dovrà separare nettamente UI e servizi tramite **3 adapter sostituibili**:

| Adapter | Fase 4 v1 (Statico — Cloudflare Pages Free) | Evoluzione futura (Post-migrazione) |
|---|---|---|
| **`contentProvider`** | Carica **su richiesta (lazy)** lezioni `.md`/`.json`, cross-match, parole chiave e asset statici inclusi nel build, **senza salvare i testi nella memoria del browser di default**. | Serve lezioni pubbliche dal bundle statico e lezioni *tier/premium* esclusivamente da backend autenticato (mai file privati nascosti solo via CSS/JS client!). |
| **`storageProvider`** | **`localStorage` leggero** nel browser utente (solo preferenze e stati: *Preferiti*, *Riprendi*, *Da ripassare*, checklist, tema, lingua `IT/EN`, scritto solo quando l'utente interagisce — **zero corpi lezione salvati**). | Sincronizzazione bidirezionale con database cloud autenticato, con migrazione automatica dai dati locali. |
| **`authProvider`** | Disattivato (`guest` locale, nessun login richiesto). | **Google Login** / OAuth reale + verifica server-side di ruolo/abbonamento (`free`, `supporter`, `pro`, ecc.). |

> **Nota di sicurezza essenziale:** su hosting solo statico (**GitHub Pages** o **Cloudflare Pages** senza backend autenticato) **NON** è possibile proteggere davvero contenuti a pagamento (chiunque può aprire il codice del browser). Le parti a accesso riservato andranno attivate **solo dopo** aver spostato autenticazione e consegna contenuti su un backend reale (con verifica server-side dei permessi).

### Stack previsto (confermato compatibile con Cloudflare Pages Free)
- **TypeScript + React + Vite + Tailwind** (con `base` configurabile): le dipendenze `npm` vengono compilate in **normali file statici HTML/CSS/JS**, quindi **non danno alcun problema** su Cloudflare Pages Free (vedi §11.1b).
- **Pre-rendering HTML statico** delle sezioni principali in build (`vite.config.ts`), sullo stesso modello dei siti dell'autore (`docs-privati/`), così motori di ricerca e browser leggono la struttura anche senza eseguire JS.
- **Web App Manifest (PWA installabile)** per icona/apertura rapida; **niente caching persistente dei corpi lezione** nel Service Worker di default (vedi §10).
- Routing statico pulito (compatibile Cloudflare Pages / GitHub Pages).

---

## 3. Dipendenze Esterne, Font Auto-Ospitati e Video YouTube

### 3.1 Font 100% auto-ospitati (ZERO Google Fonts CDN)
I file `.woff2` (con relative licenze OFL) saranno salvati dentro `/public/fonts/` o `/src/assets/fonts/` e dichiarati con `@font-face` locale:
- **`Cinzel`** (`500, 600, 700`) — titoli e intestazioni.
- **`Source Sans 3`** (`400, 500, 600, 700`, corsivo) — testo delle lezioni.
- **`IBM Plex Mono`** (`400, 500`) — timer, soglie XP, oro, codici e versioni.

### 3.2 Link esterni con avviso (eccezione: YouTube)
- Ogni link verso siti esterni (Riot Patch Notes, LoL Wiki, OP.GG, Lolalytics, U.GG, GitHub, ecc.) apre un **avviso chiaro** prima del reindirizzamento: nome sito, URL di destinazione, nota *"Stai lasciando il sito verso una risorsa esterna"* + pulsanti *Annulla* / *Apri*.
- **Eccezione YouTube:** il video didattico gratuito della lezione deve essere **avviabile direttamente dentro il sito**.
  - Usare sempre il dominio **`https://www.youtube-nocookie.com/embed/...`** con **facciata *click-to-load*** (anteprima/pulsante Play locale o dichiarata, così nessun dato viene inviato a Google/YouTube finché l'utente non clicca esplicitamente Play).
  - Indicare chiaramente sotto il player la nota sintetica: *"Riproducendo il video vengono caricati contenuti esterni da YouTube (Google)."*

### 3.3 Asset ufficiali League of Legends & Layer Sostituibile
- Immagini di mappa, campioni, incantesimi, oggetti e icone minimappa gestite tramite **manifest centrale di ID logici** (`assetId → path`), mentre le lezioni memorizzano solo **coordinate e ritagli**: così in futuro si potranno **sostituire gli asset in blocco** (es. con illustrazioni originali/private) aggiornando automaticamente tutte le lezioni.
- Per le immagini Riot presenti, mantenere attribuzione coerente con le **Riot General Policies** nel footer e nella pagina Legale.
- Fonti citate in fondo a ogni lezione sempre **cliccabili con URL reale** (`<a href="...">`), soggette ad avviso uscita link esterno (eccezione YouTube).

---

## 4. Schema Unico delle Lezioni & Integrazione Video YouTube (Web + PDF)

Ogni lezione finale (Fase 3 → Fase 4) dovrà esporre **metadati strutturati coerenti** per alimentare ricerca, cross-match tra lezioni, suggerimenti *"Ripassa"* e stampa PDF:

```yaml
id: A06.03-08
slug: "wave-management-prime-4-wave" # Alimenta canonical URL e link cliccabile nel PDF A4
title: "Gestione delle Wave e Prime 4 Wave"
track: "Comune"            # Comune | Top | Jungle | Mid | ADC | Support | Champion | Mentalità | Scenari
level: "Base-Intermedio"   # Base | Base-Intermedio | Intermedio | Intermedio-Avanzato | Avanzato
elo_usage: "Tutti i rank (da Ferro a Challenger; nessuna soglia Elo rigida dichiarata dalle fonti)"
applicability:             # Scheda obbligatoria 2 fasce separate (§11.9: via principale vs piano alternativo)
  primary_path:
    purpose: "..."
    when_applies: "..."
  alternative_path:        # Strategia opposta ma valida (NON «errore»!)
    when_not: "..."
    fallback_instead: "..."
updated_at: "2026-12-30"   # Aggiorna live intestazioni e piè di pagina PDF
brand_seal_slot: "placeholder" # Slot per futuro marchio / logo / bollino centrale
access_tier: "free"        # Predisposizione futura: free | gated (attivo solo con backend!)
prerequisites: ["..."]
related_lessons: ["..."]   # Cross-match automatico bidirezionale (taggati per livello)
keywords: ["Slow push", "Crash", "Bounce", "Freeze", "Cheater recall"]
visual_boards: ["..."]     # Riferimenti a tavole tattiche assemblate
youtube_video:
  url: "https://www.youtube.com/watch?v=..."
  channel: "AloisNL"
  title: "..."
  timestamp_start: "04:10" # Facoltativo: se il video copre più argomenti
  timestamp_end: "12:35"   # Facoltativo
  other_topics_note: "Nel resto del video: trade al liv. 3 e gestione del dive."
sources_footer: ["..."]    # Fonti SOLO in fondo alla lezione
patch_verified: "Season 2026 · Patch 26.1 (nota 26.24)" # MAI placeholder tipo "26.x"!
patch_note: "Evergreen · base numerica Season 2026: spawn 1ª wave 0:30, 5 piastre da 120g su T1/T2/T3 senza scadenza 14:00"
```

### Regole per la Risorsa di Riferimento in ogni lezione (Video → Fonte scritta)
1. **Priorità 1 — Un video YouTube gratuito:** cercare prima il video gratuito più pertinente e aggiornato tra i canali primari aperti (inclusi i video usati come fonte per scrivere la lezione). Se copre più argomenti, indicare **minutaggio esatto** o **nota sintetica** degli altri temi.
2. **Priorità 2 — Fallback a guida scritta primaria:** se per un argomento specifico non esiste un video gratuito autorevole, collegare direttamente la **fonte principale scritta** usata per redigere la lezione (es. LoL Wiki, Riot Patch Notes, guida coach aperta), mantenendo autorevolezza senza forzare video mediocri o fuori tema.
3. **Sul sito/PWA:** se è un video YouTube, usare player embedded `youtube-nocookie.com` avviabile in pagina (click-to-load) + bottone *"Apri su YouTube"*. Se è una fonte scritta esterna, mostrare il normale **avviso di uscita link esterno**.
4. **Nella stampa PDF A4:** il player iframe viene nascosto in `@media print` e sostituito automaticamente da un **riquadro pulito con link ipertestuale cliccabile** (`<a href="...">`), tipo risorsa (Video / Guida scritta), titolo, autore/canale, minutaggio/nota e **URL testuale leggibile** per chi stampa su carta (più eventuale QR code generato localmente senza servizi esterni in Fase 4).

---

## 5. Funzionalità e Mappa Pagine della Futura PWA

| Pagina / Sezione | Funzione principale | Dati salvati in locale (`v1`) |
|---|---|---|
| **Home / Riprendi** | Ripresa rapida dall'ultima lezione aperta, accessi veloci ai percorsi (`0 → Challenger`), ripasso rapido, stato progresso locale. | Ultima lezione letta, posizione scroll |
| **Percorsi & Indice (`A0 → E0`)** | Navigazione fedele all'ordine del Kit Master, filtri per ruolo, livello, stato lettura e parole chiave. | Completamenti checklist |
| **Lettore Lezione** | Struttura completa a 22 sezioni Parte V, placche concetti chiave interattive, tavole tattiche responsive, player YouTube integrato, **cross-match lezioni collegate**, bottone *Preferita*, *Segna da ripassare*, *Stampa / Salva PDF A4*, fonti solo in fondo. | Preferita, Da ripassare, Completata, Note personali opzionali |
| **Libreria Personale** | Schede **Lezioni Preferite**, **Riprendi**, **Da Ripassare** + **Esporta / Importa backup JSON** + **Cancella dati locali**. | Tutto in `localStorage`/`IndexedDB` |
| **Ricerca & Glossario** | Ricerca istantanea offline per termine, ruolo, lezione, parole chiave e definizioni condivise. | Cronologia ricerche (opzionale, solo locale) |
| **Verifica Live / Risorse** | Guida all'uso corretto di `OP.GG`, `Lolalytics`, `U.GG`, note patch ufficiali (con avviso link esterno). | Nessuno |
| **Privacy, Dati & Servizi Esterni** | Informativa trasparente (sezione §6 qui sotto) + gestione consenso caricamento video YouTube + reset dati locali. | Preferenza reset / consenso embed |
| **Note Legali & Diritti Riot** | Dicitura *Legal Jibber Jabber* completa, attribuzione Riot Data Dragon / CommunityDragon e canali video linkati. | Nessuno |
| **Portfolio & Contatti** | Richiamo chiaro e diretto alla pagina **Portfolio** dell'autore per informazioni, segnalazioni errori e contatti. | Nessuno |
| ***(Futura Fase 5 — opzionale)*** **Account** | Login Google, sincronizzazione cloud cross-dispositivo e accesso a eventuali sezioni per tier/abbonamento. | Gestito da backend reale |

---

## 6. Specifica Pagina Privacy, Dipendenze Esterne, Riot Legal & Portfolio

La pagina Privacy dovrà essere scritta in italiano semplice e dichiarare onestamente:

1. **Noi non tracciamo nulla:** nessuno strumento di analytics, profilazione, pubblicità o vendita dati gestito dal sito.
2. **Dati salvati solo nel tuo browser (`localStorage` leggero):** elenco esatto (*Preferite*, *Riprendi*, *Da ripassare*, stato completamento, tema chiaro/scuro, lingua `IT/EN`, eventuale scelta *Ricorda consenso embed YouTube*) — **senza salvare i testi completi delle lezioni nella memoria del browser di default** — con **pulsante unico per cancellarli tutti** ed esportarli.
3. **Hosting — Cloudflare Pages (oppure GitHub Pages in fallback):** dichiarare il provider attivo con **link diretto alla relativa Privacy Policy** (Cloudflare Privacy Policy / GitHub Privacy Statement) tramite avviso link esterno o `<dialog>` informativo. Il sito statico può comportare log tecnici di rete lato hosting (es. indirizzo IP per sicurezza/DDoS).
4. **Video e anteprime — YouTube (Google):** riproducendo un video embedded o caricando un'anteprima remota di YouTube, il browser invia dati tecnici a Google/YouTube secondo la **Google Privacy Policy** (`https://policies.google.com/privacy`). La modalità *click-to-load* + `youtube-nocookie.com` impedisce l'invio prima della pressione del tasto Play (e le eventuali anteprime statiche/placeholder locali evitano anche chiamate anticipate).
5. **Link esterni:** elencare Riot Games, Data Dragon, CommunityDragon, OP.GG, Lolalytics, U.GG, LoL Wiki — aperti solo su azione esplicita dell'utente con finestra di conferma.
6. **Diritti Riot Games (*Legal Jibber Jabber*):** riportare fedelmente la dicitura richiesta da Riot (es. progetto creato secondo la policy *Legal Jibber Jabber* usando asset di proprietà Riot Games; Riot Games non approva né sponsorizza il progetto; tutti i marchi appartengono ai rispettivi proprietari). *Nota: in caso di futura monetizzazione/tier a pagamento, verificare in anticipo i limiti commerciali delle Riot Developer/General Policies.*
7. **Contatti — Pagina Portfolio:** link ben visibile alla pagina **Portfolio** dell'autore per domande, correzioni didattiche o richieste relative al progetto.

---

## 7. Checklist Universale PC · Tablet · Smartphone · PDF A4 (per TUTTE le lezioni)

Questa guida si coordina direttamente con **`CORREZIONE KIT ORIGINALE.md` §10** (unica fonte di verità grafica):

- **Smartphone (`< 640px`):** colonna singola fluida, nessuna tabella che allarga la pagina (`overflow-x-auto` interno con indicazione di scorrimento o layout a schede), font corpo `≥ 15px`, tavole tattiche `2:1` a tutta larghezza così minion/cannoni/campioni restano nitidi, pulsanti touch `≥ 44px`, indice sezioni richiudibile.
- **Tablet (`640–1024px`):** griglie `2` colonne solo dove lo spazio garantisce leggibilità (`glossario`, `esempio/controesempio`), tavola tattica a tutta larghezza, menu laterale a comparsa.
- **PC (`> 1024px`):** colonna lettura controllata (`max-width: 72–78ch` per il testo lungo), indice/sommario laterale *sticky*, tavole tattiche ampie con pannello lettura affiancato o sottostante.
- **PDF A4 verticale (`210×297mm`) centralizzato e auto-impaginato:** un solo file di configurazione (`src/config/printConfig.ts`) controlla **nome brand, logo/monogramma, dominio/URL, contatti, copyright, testo/opacità watermark e margini A4**. Il componente riutilizzabile `PrintableLesson.tsx` + `printPagination.ts` misura fuori schermo ogni blocco alla larghezza utile (`188 mm`), li distribuisce su fogli A4 espliciti **`.print-sheet`** (senza `<table>` wrapper né antenati `display: flex`, compatibile Firefox/Chrome/Edge), imposta `@page { size: A4 portrait; margin: 0; }` (con nota trasparente per disattivare *«Intestazioni e piè di pagina»* su Firefox), stampa **header/footer brandizzati live**, **link cliccabile alla pagina della lezione**, `PAG. X / N` automatico, **watermark vettoriale SVG diagonale** su ogni foglio (visibile anche senza «Grafica di sfondo»), tutte le sezioni interattive (tab/FAQ) espanse e link YouTube cliccabile + URL visibile.

---

## 8. Aggiornamenti tra Season e Archivio Storico (Predisposizione 2026 → 2027+)

Il manuale nasce a fine **Season 2026** e deve sopravvivere alle grandi mutazioni future (nuovi obiettivi, timer, draghi/Barone, sistemi mappa, piastre, oggetti) senza dover essere riscritto da zero.

### 8.1 Separazione tra "Nucleo Evergreen" e "Modulo Season"
Ogni lezione dovrà distinguere nei dati due blocchi separati:
- **`evergreen_core`:** principi che restano validi tra le stagioni (wave management, tempo, spacing, priorità, review mentale).
- **`season_module`:** numeri, timer, obiettivi specifici e regole dipendenti dalla stagione (`season_id: "S2026"`, `patch_verified: "26.1"` — sempre valore reale verificato, **mai** segnaposti come `26.x` o `Season XXXX`).

### 8.2 Ciclo di vita e sezione "Archivio Storico / Non più in uso"
- Stati previsti per ogni lezione/sezione:
  - **`current`** — attiva per la stagione corrente (mostra badge sobrio es. `Season 2026 · Patch 26.1`).
  - **`updated`** — aggiornata alla nuova stagione con mini-box *"Cosa è cambiato rispetto alla stagione precedente"*.
  - **`archived`** — **non più in uso** (es. vecchie meccaniche come *Atakhan*, *Blood Roses*, *Feats of Strength*, *Baron 25:00*, *Lane Swap Detector 2025*). Non viene cancellata brutalmente (così non si rompono link/preferiti/cronologia), ma spostata nella sezione dedicata **Archivio Season Precedenti** con:
    1. banner evidente *«Contenuto archiviato — riferito alla Season 2025, non più attivo nella stagione corrente»* (usare sempre la vera stagione della voce archiviata, mai placeholder);
    2. pulsante diretto alla **versione aggiornata** della lezione (quando presente);
    3. esclusione automatica dalle ricerche standard (attivabile con filtro *"Includi archivio storico"*).

---

## 9. Strategia Multilingua Italiano / Inglese (`IT` | `EN`)

- **Predisposizione tecnica subito in Fase 4 (obbligatoria):**
  - Tutte le stringhe di interfaccia (menu, pulsanti, avvisi privacy, tooltip, glossario rapido, badge season) in file di dizionario separati (`i18n/it.json`, `i18n/en.json`).
  - **Selettore lingua `IT | EN`** nell'header e nelle impostazioni, salvato solo in `localStorage`.
  - Struttura rotte/file pronta per entrambe le lingue (`lessons/it/...`, `lessons/en/...`), mantenendo i termini ufficiali inglesi di League of Legends coerenti col client.
- **Strategia editoriale consigliata (convenienza reale):**
  - **Non tradurre in parallelo le 394 lezioni durante la Fase 3:** raddoppierebbe il lavoro e creerebbe disallineamenti a ogni correzione.
  - **Flusso pulito:** scrivere e validare prima tutte le lezioni in **Italiano (fonte di verità)** → solo quando un modulo è bloccato e approvato, generare la versione **Inglese** corrispondente.
  - Finché una singola lezione non è ancora tradotta in `en`, l'app mostra con trasparenza il testo italiano con un piccolo avviso (*"English version coming soon — showing Italian edition"*).

---

## 10. Caricamento Lazy delle Lezioni (Default: ZERO Cache Testi nel Browser)

Su scelta esplicita dell'autore (**30 dic 2026**), per **non riempire la memoria del browser dei gamer** (che hanno già una connessione adeguata) e sfruttando la banda statica illimitata di **Cloudflare Pages Free**:

1. **Caricamento su richiesta (*Lazy Loading* puro):**
   - All'apertura il browser scarica **solo l'app shell + un indice leggero** (titoli, percorsi, tag, parole chiave, hash versioni).
   - Il corpo della lezione e le relative tavole tattiche vengono **scaricati solo quando l'utente apre quella specifica lezione** (chunk JSON/asset separati per singola lezione, *zero precaricamento* delle altre 393 lezioni al boot).
2. **Nessun salvataggio persistente dei testi nel browser (default v1):**
   - **I corpi delle lezioni e le tavole pesanti NON vengono salvati in `IndexedDB` / `Cache API` di default.**
   - In `localStorage` finiscono **solo dati minuscoli di preferenza** (*Preferiti*, *Riprendi*, *Da ripassare*, completamenti, tema, lingua `IT/EN`, consenso embed YouTube), **scritti solo quando l'utente li modifica attivamente** (coerentemente con il metodo dell'autore in `cd95-folio`).
   - *Trade-off onesto:* lato positivo **zero spazio disco occupato** e aggiornamenti immediati senza vecchie copie in cache; unico lato negativo **serve connessione internet per aprire una lezione** (niente lettura offline finché non si decide diversamente).
   - **Eventuale opzione futura (disattivata in v1):** un pulsante esplicito *«Scarica modulo per uso offline»* potrà essere valutato solo in seguito se gli utenti lo richiederanno.
3. **Messaggio trasparente per l'utente (in Privacy / Impostazioni):**
   > *«Le lezioni si caricano una alla volta solo quando le apri e non vengono salvate nella memoria del tuo browser, così non occupano spazio sul dispositivo. Nel browser restano soltanto i tuoi segnalibri leggeri (Preferiti, Riprendi, Da ripassare, tema e lingua), cancellabili con un clic.»*

---

## 11. Hosting Gratuito (Cloudflare Pages vs Firebase Spark), Anti-Bot & Tutela dei Diritti

**Verità tecnica fondamentale:** se il codice sorgente sta in una **repository GitHub pubblica**, **chiunque può clonare/scaricare in 1 secondo tutte le lezioni e gli asset in chiaro**, indipendentemente dalle protezioni lato sito.

### 11.1 Confronto aggiornato a fine dicembre 2026: Cloudflare Pages Free vs Firebase Hosting Spark Free

| Parametro | **Cloudflare Pages (Free)** | **Firebase Hosting (Spark — Free)** |
|---|---|---|
| **Traffico / banda mensile** | **Illimitata** per asset statici (HTML, CSS, JS, JSON, immagini) — nessun tetto in GB. | **~10 GB/mese** (`360 MB/giorno`; se sfori, il sito viene **sospeso temporaneamente** fino al reset!). |
| **Spazio archiviazione** | Fino a **20.000 file** per deploy (max **25 MiB** a file). | **10 GB** totali (blocco nuovi deploy se superati). |
| **Build / CI/CD** | **500 build/mese**, 1 alla volta, timeout 20 min. | Build in locale o via GitHub Actions (nessun limite build Pages). |
| **Richieste dinamiche (backend leggero)** | *Pages Functions* / Workers Free: **100.000 richieste/giorno** (10 ms CPU/req). | Cloud Functions **non** incluse gratis su Spark (richiede piano Blaze a consumo). |
| **Difese anti-bot / WAF incluse gratis** | **Sì:** **Bot Fight Mode** gratuito (blocca bot semplici e scraper noti con browser challenge; *limite Free*: non permette regole di eccezione/allowlist finché resti Free), **WAF Custom Rules base**, **DDoS protection** automatica, **Hotlink Protection** base sulle immagini, header di sicurezza personalizzati (`_headers`). | **No** WAF/Bot Fight Mode nativo per hosting statico (protezione DDoS base Google, nessuna difesa anti-scraper dedicata inclusa). |
| **Autenticazione futura (Google Login)** | Richiede integrazione esterna (es. Supabase Auth, Clerk, Auth0 o Firebase Auth separato). | **Punto forte di Firebase:** Firebase Auth + Firestore sono integrati nativamente sullo stesso ecosistema (ma attenzione ai limiti `360 MB/giorno` dell'Hosting!). |

> **Scelta approvata (0 €):** tutte le protezioni **gratuite** (Repo privata + Cloudflare Pages Free, Bot Fight Mode, WAF base, `_headers` CSP anti-iframe, `sourcemap: false`, `noai/noimageai`, diritti separati Riot/Autore, filigrana/metadati PDF, `rel="canonical"` e Turnstile opzionale su azioni sensibili) sono confermate per la Fase 4.

### 11.1b Costi nascosti, carta di credito, mancata cache e colli di bottiglia reali (fine dic 2026)

- **React e dipendenze (`TypeScript`, `Tailwind`, icone, font `.woff2` locali):** **nessun problema su Cloudflare Pages Free.** Vite compila tutto in normali file statici HTML/CSS/JS serviti direttamente dalla CDN (ben sotto i **`20.000` file** e **`25 MiB`/file**; nessuna RAM/CPU server usata per l'app statica). L'unica buona pratica è **non lasciare librerie inutilizzate o allegati temporanei** nel bundle, così il primo caricamento resta rapido anche su mobile.
- **Se le lezioni NON restano salvate nella cache del browser:** su **Cloudflare Pages Free** **non paghi nulla comunque** e il sito **non si blocca**, perché **banda e richieste statiche sono illimitate**. L'unico effetto è dover ricaricare qualche KB/MB dalla rete quando riapri una lezione (e non poterla leggere offline senza connessione).
- **Carta di credito richiesta?** **No** per il piano Free di Cloudflare Pages (puoi pubblicare il sito statico senza collegare nessuna carta). La carta serve solo se decidi volontariamente di attivare piani a consumo come *Workers Paid* (`$5/mese` base) o add-on extra.
- **Uso commerciale consentito sul piano Free?** **Sì** (a differenza di altri host gratuiti).
- **Dove possono nascere costi nascosti o limiti (solo se aggiungi backend/funzioni dinamiche):**
  - **Pages Functions / Workers Free:** max `100.000` richieste/giorno e **`10 ms` di CPU per richiesta** (se superi la CPU o il volume scatta un errore `1102` / blocco finché non passi al piano `$5/mese`).
  - **Database / Storage Cloudflare (D1, KV, R2):** prodotti separati con quote gratuite proprie; oltre le soglie gratuite scattano tariffe a consumo.
  - **Build e file:** max **`500` build/mese**, **`1` build alla volta**, timeout **`20` minuti**, **`20.000` file** per deploy e **`25 MiB`** per singolo file.
  - **Bot Fight Mode (Free):** funziona subito ma **non permette regole di eccezione/allowlist** sul piano Free (o è acceso o è spento).
  - **Add-on extra opzionali** (*Cache Reserve*, *Log Explorer*, regole bot avanzate) sono a pagamento: **restano spenti** nel nostro piano v1.

### 11.2 Strategia di difesa a livelli (senza rovinare l'esperienza degli utenti reali)

| Livello | Soluzione consigliata | Cosa protegge davvero | Costo |
|---|---|---|---|
| **1. Repo privata + Cloudflare Pages Free** | Tenere la **repository GitHub PRIVATA** e fare deploy su **Cloudflare Pages** (mai lasciare i file sorgenti `.md`/JSON delle lezioni in una repo pubblica). | Impedisce il furto diretto dei sorgenti, delle bozze e della cronologia commit. | **0 €** |
| **2. Difesa di rete (Cloudflare Free)** | **Bot Fight Mode**, regole **WAF base**, **DDoS automatico**, **Hotlink Protection** sulle immagini + file `_headers` (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` / `CSP frame-ancestors 'self'` così nessuno può incorniciare il tuo sito dentro un altro!). | Ferma gran parte di scraper automatici, embed abusivi e hotlinking di asset. | **0 €** |
| **3. Igiene di build & blocco crawler AI** | `sourcemap: false` in produzione, **chunk lazy per singola lezione**, `robots.txt` + meta/header **`noai, noimageai`** per scoraggiare i crawler AI rispettosi. | Rende scomodo scaricare tutto in blocco e impedisce la lettura comoda del sorgente. | **0 €** |
| **4. Diritti d'autore separati (Riot vs Autore)** | Nella pagina Legale e nel piè di pagina dichiarare chiaramente **la distinzione dei diritti**: (a) mappe, icone, splash e marchi appartengono a **Riot Games** (uso secondo *Legal Jibber Jabber*); (b) **testi originali, spiegazioni, struttura didattica, tavole assemblate, impaginazione e codice sono proprietà dell'autore (`© Tutti i diritti riservati — All Rights Reserved`, vietata riproduzione/ridistribuzione senza permesso)**; (c) le fonti esterne restano dei rispettivi autori/canali. | Protegge legalmente **il tuo lavoro originale** senza rivendicare mai ciò che appartiene a Riot o alle fonti terze. | **0 €** |
| **5. Filigrana discreta PDF + protezione copia non invasiva** | Su stampa PDF A4: piè di pagina e/o filigrana leggera (*«Uso personale — © LoL Academy · Testo originale protetto; asset Riot Games»*). Sul web: **non bloccare la selezione testo o il tasto destro** (peggiora accessibilità e usability), ma mantenere un **avviso chiaro di copyright** e un **attributo `data-copyright` / metadati PDF (`Author`, `Copyright`)**. | Deterrenza pulita e professionale senza infastidire lo studente legittimo. | **0 €** |
| **6. Controllo opzionale Cloudflare Turnstile (solo azioni sensibili)** | In futuro, aggiungere **Turnstile** (alternativa privacy-friendly ai CAPTCHA, gratuita) **solo** su form di contatto, login o eventuale download massivo — **mai** sulle normali pagine di lettura delle lezioni. | Blocca bot automatici su punti sensibili senza rallentare chi legge. | **0 €** |
| **7. Protezione reale contenuti a pagamento (solo futuro)** | Spostare le lezioni *tier/premium* dietro **autenticazione server-side** (Cloudflare Workers / backend + token verificato). | Unico modo serio per proteggere davvero contenuti a pagamento. | Variabile (solo Fase 5+) |

> **Ulteriore difesa leggera (senza plugin pesanti):** inserire **un piccolo link di verifica canonica (`rel="canonical"`)** verso il tuo dominio ufficiale e **1–2 frasi/riferimenti editoriali unici di firma** in ogni modulo: se un sito clone dovesse ricopiare tutto, hai la prova immediata della data di pubblicazione e dell'originalità del testo (utile per richieste di rimozione **DMCA** o segnalazione al provider di hosting/Google Search).

### 11.3 Interruttori Configurabili, Anti-DevTools (Parcheggiato) & Nota Patreon
- **Interruttori per funzione (`featureFlags`):** predisporre flag separati e centralizzati per **`canPrintPdf`**, **`canCopyText`**, **`canSaveOffline`**, **`showWatermark`**. Per renderli non modificabili dall'utente finale serve **verifica lato server** collegata all'account autenticato (es. Google Login + stato supporter). Su utenti *free* la filigrana resta sempre visibile (e con ID/email account se loggato per dissuadere screenshot/condivisioni non autorizzate).
- **Anti-DevTools / blocco F12 — NON APPLICARE SENZA AUTORIZZAZIONE ESPLICITA:** idea tenuta solo in archivio (`blockDevTools: false` di default). Nota tecnica onesta: può fungere da forte deterrente medio, **non** è invalicabile contro utenti esperti o screenshot di sistema/telefono, e va tarato con cura su desktop per evitare falsi positivi (es. barre laterali di Edge/Firefox/Opera).
- **Nota Riot *Legal Jibber Jabber* su Patreon:** la policy ufficiale vieta di mettere **IP/asset Riot** dietro paywall (*Patreon*, abbonamenti) senza accordo scritto. La consultazione base gratuita con donazioni volontarie resta sicura; prima di bloccare funzioni con asset Riot dietro donazione/abbonamento, valutare la sostituzione con asset privati (§3.3) o una verifica legale/Riot.

---

## 12. Allineamento al Metodo dell'Autore (`docs-privati`) e Riferimenti UX

### 12.1 Regole riprese dai blueprint pubblici dell'autore (`CD95-folio/cd95-folio.github.io/docs-privati`)
Verificati direttamente tutti i 7 file di metodo del repository pubblico (`BLUEPRINT_STILE_E_UI.md`, `CHECKLIST_QUALITA_E_RILASCIO.md`, `MAPPA_TECNICA_E_PIPELINE.md`, `MAPPA_FILE_E_CONFINI.md`, `PROTOCOLLO_AI_E_INCIDENTI.md`, `ROADMAP_E_INTEGRAZIONI.md` + struttura governance):

- **Pre-rendering HTML statico (`vite.config.ts`):** generare nell'HTML finale i titoli e le sezioni principali così motori di ricerca e browser senza JS li leggono subito, senza mai esporre email o chiavi in chiaro.
- **Modale di conferma uscita centralizzata (`<dialog>` compatto):** stile `height: fit-content; max-height: calc(100dvh - 2rem)` in tema del sito con pulsanti *Annulla* + azione primaria; eccezione soli link informativi ufficiali privacy dentro `<dialog id="privacy-dlg">` (`target="_blank" rel="noopener noreferrer"`).
- **Precaricamento silenzioso font & zero CDN:** `<link rel="preload">` per i `.woff2` locali (con licenza OFL in repository) + attesa `document.fonts.ready`.
- **Verifica multi-risoluzione obbligatoria:** testare `375`, `390`, `960`, `1280`, **`1280×640` (portatili bassi / scaling DPI 150%)**, `1440` e `1920`, con soglia **`min-height: 500px`** sulle media query desktop a stage fisso, **`hyphens: none`** (zero parole spezzate) e zero overflow orizzontale.
- **Fluidità nativa senza salti:** preferire **`position: sticky; top: 0`** + `overflow-anchor: none` al posto di pin JS (`position: fixed`), evitare `will-change` permanenti e filtri pesanti (`<feDropShadow>`) su blocchi grandi, isolare `scrollbar-width`/`scrollbar-color` dentro `@supports (-moz-appearance: none)` per Firefox e rispettare sempre `prefers-reduced-motion`.
- **Igiene del repository e confini netti:** nessuna libreria inutilizzata, zero file fallback morti, nessun allegato temporaneo (`assets/aistudio/`, `.playwright-cli/`, ecc.) nel build `dist/`; tenere i documenti interni di progetto (`docs-privati/` / note operative) **solo nel repository privato** e fuori dalla cartella pubblicata.
- **Scrittura in `localStorage` solo su azione utente:** mai popolare chiavi inutili all'avvio; eventuali email di contatto offuscate a runtime (o rimando pulito al Portfolio).
- **Governance viva in Fase 4:** adottare la stessa struttura snella di documenti interni dell'autore (`BLUEPRINT_STILE_E_UI`, `CHECKLIST_QUALITA_E_RILASCIO`, `MAPPA_FILE_E_CONFINI`, `MAPPA_TECNICA_E_PIPELINE`, `PROTOCOLLO_AI_E_INCIDENTI`, `CHANGELOG`).

### 12.2 Appunti UX dagli screenshot WeTeachLeague (solo dato opzionale, ZERO copia grafica)
Dagli 4 screenshot condivisi dall'autore (riferimento secondario a bassa priorità):
- **Spunti strutturali utili (adattabili in stile nostro):**
  1. **5 card di ingresso per ruolo** (`Top`, `Jungle`, `Mid`, `ADC`, `Support`) con stemma ufficiale di ruolo + splash art del campione (ottime come accesso rapido al manuale oltre all'indice `A0 → E0`);
  2. **Blocco FAQ a fisarmonica** pulito per rispondere subito a domande pratiche (*come si usa il manuale*, *stagione di riferimento*, *fonti e video*, *privacy/copyright*);
  3. **Footer a 2 colonne ordinate** (*Percorsi* + *Link utili / Privacy / Note legali Riot / Portfolio*).
- **Elementi da scartare esplicitamente:**
  - **Palette blu elettrico neon di WeTeachLeague** (la nostra PWA manterrà **al 100% la nostra skin Hextech coerente con League of Legends e con le grafiche delle lezioni**: `#010A13`, `#091428`, `#C89B3C`, `#F0E6D2`, `Cinzel`, `Source Sans 3`, `IBM Plex Mono`);
  - Blocchi commerciali aggressivi, prezzi (`$39/mese`), testimonianze/recensioni Trustpilot, foto/schede coach e CTA *"Join Now"*.

---

## 13. Registro Modifiche di Questo Documento

| Data | Versione | Modifica |
|---|---|---|
| 30 dic 2026 | `0.1` | Creazione blueprint iniziale su richiesta utente (pre-build: Fase 4 non iniziata). |
| 30 dic 2026 | `0.2` | Aggiunti: fallback risorsa **Video → Guida scritta primaria** (§4), gestione **Season future e Archivio Storico** (§8), piano **Multilingua IT/EN** (§9), **Lazy Loading + Cache codificata + messaggio utente** (§10), **Anti-Bot / Anti-Scraper + Repo Privata su Cloudflare Pages** (§11). |
| 30 dic 2026 | `0.3` | Confronto completo **Cloudflare Pages Free vs Firebase Hosting Spark Free** (fine dic 2026: banda illimitata vs 360 MB/giorno, Bot Fight Mode con nota limite Free, WAF, Functions); distinzione esplicita diritti **Riot Games vs Testo/Lavoro originale dell'autore**; aggiunti header CSP/anti-iframe, metadati PDF, `rel="canonical"` e Cloudflare Turnstile opzionale. |
| 30 dic 2026 | `0.4` | Chiariti assenza di carta di credito e costi nascosti su Cloudflare Pages Free, effetto della mancata cache locale, uso commerciale consentito e colli di bottiglia reali (Functions 10 ms CPU, 500 build/mese, 20k file, Bot Fight Mode senza allowlist); approvate tutte le difese gratuite. |
| 30 dic 2026 | `0.5` | Impostato default **ZERO cache dei testi lezione nel browser** (lazy puro su richiesta + `localStorage` solo per preferenze scritte dall'utente); confermata compatibilità **React/dipendenze su Cloudflare Pages Free**; aggiunta §12 con allineamento ai blueprint pubblici **`CD95-folio/cd95-folio.github.io/docs-privati`** e spunti strutturali (non grafici) dagli screenshot **WeTeachLeague** mantenendo la **skin Hextech LoL**. |
| 30 dic 2026 | `0.6` | Aggiunti: **layer asset sostituibile** (`assetId → path`, §3.3), **fonti cliccabili con URL reale**, **§11.3** con interruttori configurabili (`canPrintPdf`, `canCopyText`, `canSaveOffline`, `showWatermark` lato server), **Anti-DevTools parcheggiato (NON applicare senza autorizzazione esplicita)** e nota verificata *Legal Jibber Jabber* su Patreon. |
| 30 dic 2026 | `0.7` | Estesi metadati YAML (`slug`, `updated_at`, `brand_seal_slot`, `applicability` in due fasce distinte `primary_path` / `alternative_path`) e protocollata la **stampa PDF A4 dinamica live** con header/footer automatici, spazio logo/bollino placeholder e link cliccabile alla pagina della lezione (§7). |
| 31 dic 2026 | `0.8` | **Promosso il motore di stampa A4 centralizzato e auto-impaginato (§7):** configurazione unica `src/config/printConfig.ts` (logo, dominio, contatti, watermark, margini A4), paginatore puro `src/utils/printPagination.ts` (testato via `node:test`) + `PrintableLesson.tsx` con fogli `.print-sheet` espliciti (zero wrapper tabellari, zero antenati `flex`, `@page { margin: 0 }`, nota Firefox), griglie `.print-grid-*` e watermark vettoriale SVG ripetuto su ogni pagina. |
| 31 dic 2026 | `0.8` | **Promosso il motore di stampa A4 centralizzato e auto-impaginato (§7):** configurazione unica `src/config/printConfig.ts` (logo, dominio, contatti, watermark, margini A4), paginatore puro `src/utils/printPagination.ts` (testato via `node:test`) + `PrintableLesson.tsx` con fogli `.print-sheet` espliciti (zero wrapper tabellari, zero antenati `flex`, `@page { margin: 0 }`, nota Firefox), griglie `.print-grid-*` e watermark vettoriale SVG ripetuto su ogni pagina. |
