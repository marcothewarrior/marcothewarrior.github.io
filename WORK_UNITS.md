# WORK_UNITS.md — Piano di Lavoro Incrementale Multi-Agente

Questo documento suddivide la costruzione del sito `marcothewarrior.github.io` in **Unità di Lavoro (Work Units)** indipendenti e verificabili.
Ogni Work Unit può essere assegnata a un agente AI diverso (o svolta insieme a Marco in laboratorio) senza creare conflitti sui file.

---

## Grafo delle Dipendenze

```mermaid
flowchart TD
    WU00["WU-00: Setup Repo & CI/CD"] --> WU01["WU-01: Design System, Shell & Asset Offline"]
    WU01 --> WU02["WU-02: Home (index.html)"]
    WU01 --> WU03["WU-03: Chi sono (chi-sono.html)"]
    WU01 --> WU04["WU-04: Il mio percorso a scuola"]
    WU01 --> WU05["WU-05: I miei fumetti, Personaggi & Lettore"]
    WU01 --> WU06["WU-06: Il mio futuro (futuro.html)"]
    WU02 & WU03 & WU04 & WU05 & WU06 --> WU07["WU-07: Modalità Presentazione & Strumenti Accessibilità"]
    WU07 --> WU08["WU-08: QA, WCAG 2.2 AA, Pacchetto Offline & Deploy"]
```

> **Parallelismo:** completata **WU-01**, le unità **WU-02, WU-03, WU-04, WU-05 e WU-06** hanno file separati e possono essere assegnate in parallelo a 5 agenti AI diversi!

---

## Tabella di Stato

| ID | Unità di Lavoro | Dipendenze | Stato | Riferimento Stitch (`projects/18003714696272516346`) |
|---|---|---|---|---|
| **WU-00** | Setup Repository, `.gitignore`, CI/CD, Governance AI | — | ✅ Completata | Progetto globale |
| **WU-01** | Design System CSS, Shell JS condivisa & Asset locali | WU-00 | ✅ Completata | Design System `Obsidian Cyber Protocol` |
| **WU-02** | Pagina Home (`site/index.html`) | WU-01 | ✅ Completata | `Home - Mission Control Portfolio` (`5cfd16060d254f599a4d0f3968f713f8`) |
| **WU-03** | Sezione Chi sono (`site/chi-sono.html`) | WU-01 | ⏳ Pronta per assegnazione | `Chi Sono - Profilo Studente` (`8deb80642eb44fec8cb4054cc28fd5c3`) |
| **WU-04** | Sezione Il mio percorso + Come ho costruito il sito | WU-01 | ⏳ Pronta per assegnazione | `Il mio percorso a scuola` (`4acc7ed7cdb34f98b145260fb7bdfc08`) |
| **WU-05** | I miei fumetti, Personaggi, Lettore & Fumetti con l'IA | WU-01 | ⏳ Pronta per assegnazione | `I miei fumetti - Modulo 03` (`9e2f299046e146a189b3ba93929ffbfa`) |
| **WU-06** | Sezione Il mio futuro (`site/futuro.html`) | WU-01 | ⏳ Pronta per assegnazione | `Il mio futuro - Modulo 04` (`161445a6f1624009a590a72fda882182`) |
| **WU-07** | Modalità Presentazione Colloquio, Sintesi Vocale & EN | WU-02..06 | ⏳ In attesa | Master Navigation Conduit (HUD) |
| **WU-08** | Audit WCAG 2.2 AA, Test Offline USB & Deploy Live | WU-07 | ⏳ In attesa | Tutto il sito |

---

## Dettaglio delle Work Units

### WU-00 — Setup Repository & Pipeline GitHub Pages
- **Obiettivo:** predisporre la struttura del repository, `.gitignore`, pipeline GitHub Actions (`.github/workflows/deploy.yml`), regole per gli agenti (`AGENTS.md`), specifica di design (`DESIGN_SYSTEM.md`), piano incrementale (`WORK_UNITS.md`) e `README.md`.
- **File gestiti:** `.gitignore`, `.github/workflows/deploy.yml`, `AGENTS.md`, `DESIGN_SYSTEM.md`, `WORK_UNITS.md`, `README.md`, `site/.nojekyll`.
- **Criteri di accettazione:** nessun file privato nel repo; workflow GitHub Pages configurato per pubblicare solo `./site` con controlli offline automatici.

---

### WU-01 — Design System, Shell Condivisa & Asset Locali
- **Obiettivo:** costruire le fondamenta CSS/JS/immagini che tutte le pagine riutilizzeranno, traducendo `Obsidian Cyber Protocol` in CSS modulare 100% offline-first.
- **File gestiti:**
  - `site/css/tokens.css`, `site/css/base.css`, `site/css/layout.css`, `site/css/components.css`
  - `site/js/icons.js` (icone SVG inline riutilizzabili)
  - `site/js/shell.js` (header HUD, menu mobile con etichetta "Menu", modale Mappa del Sito, toggle Alto Contrasto/Lettura Facilitata, barra bottom Prev/Home/Next)
  - `site/assets/fonts/` (font locali o fallback sicuro)
  - `site/img/` (avatar exosuit di Marco scaricato da Stitch + immagini personaggi ottimizzate con **solo alias supereroe** nel nome file)
- **Criteri di accettazione:**
  - Zero dipendenze da CDN esterni (`tailwindcss`, `fonts.googleapis`, `lh3.googleusercontent.com`).
  - Toggle Alto Contrasto funzionante e persistente.
  - Menu accessibile da tastiera (`Tab`, `Esc` per chiudere modali) con area minima 44×44 px.
  - Rispetto di `prefers-reduced-motion`.

---

### WU-02 — Pagina Home (`site/index.html`)
- **Obiettivo:** implementare la Home "Mission Control Portfolio" unendo il layout Stitch con i testi Easy-to-Read in prima persona di Marco.
- **File gestiti:** `site/index.html`, `site/css/home.css`.
- **Contenuti chiave:**
  - Avatar exosuit di Marco + balloon di benvenuto in prima persona ("Ciao! Io sono Marco. Benvenuto nel mio sito!").
  - CTA primaria **"Inizia il Tour Guidato"** (avvia la scaletta del colloquio) + CTA secondaria **"Esplora Mappa del Sito"**.
  - 4 grandi card-pilastro (Chi sono, Il mio percorso a scuola, I miei fumetti, Il mio futuro) con icona + colore + breve frase chiara.
  - Sezione "Ultimo fumetto in evidenza" collegata al lettore.
  - Link rapido all'archivio/sito precedente di Marco.
  - Date allineate ad **A.S. 2026-2027**.
- **Criteri di accettazione:** funziona aprendo `site/index.html` via `file://`; leggibile su smartphone, desktop e proiettore; zero link rotti.

---

### WU-03 — Sezione "Chi sono" (`site/chi-sono.html`)
- **Obiettivo:** presentare Marco in prima persona con la Tessera del Supereroe, le passioni, i punti di forza e le persone importanti.
- **File gestiti:** `site/chi-sono.html`, `site/css/chi-sono.css`.
- **Contenuti chiave:**
  - **Tessera del Supereroe:** Marco, IIS "A. Greppi" (Monticello Brianza), 5ª Informatica.
  - **Le cose che mi piacciono:** palestra (allenamento con attrezzi), pizza speck e zola, fumetti d'azione e supereroi (a mano + IA), videogame e costruzioni LEGO.
  - **I miei superpoteri (cosa so fare bene):** creare fumetti, videogame, LEGO, recitazione ("Sono un attore fenomenale!" con il gruppo teatrale **Ikigai**), la mia cameretta come rifugio sicuro di creatività e calma.
  - **Le persone importanti:** famiglia (mamma, papà e mia sorella Amelia), insegnanti di Villa Greppi, allenatore di palestra, responsabili del gruppo teatrale Ikigai (senza dati sensibili).
- **Criteri di accettazione:** linguaggio Easy-to-Read in prima persona; ogni card ha icona/immagine + testo breve; nessuna informazione privata sensibile.

---

### WU-04 — Sezione "Il mio percorso a scuola" (`site/percorso.html` + `site/percorso/come-ho-costruito-il-sito.html`)
- **Obiettivo:** raccontare i 5 anni all'IIS Villa Greppi con linea del tempo e schede modulari uniformi per tutte le aree.
- **File gestiti:** `site/percorso.html`, `site/percorso/come-ho-costruito-il-sito.html`, `site/css/percorso.css`.
- **Contenuti chiave:**
  - **Linea del tempo 1ª → 5ª superiore** (ambiente accogliente e sereno di Villa Greppi, uso del PC per creare progetti personali e approfondire).
  - **Schede modulari** (struttura coerente: Cosa ho imparato / Il mio lavoro preferito / Riflessione / Parola chiave):
    1. **Informatica** (con link alla pagina dedicata `percorso/come-ho-costruito-il-sito.html`: come Marco ha lavorato con l'IA e GitHub).
    2. **LEGO Spike e Robotica** (iniziato in 3ª, approfondito in 4ª superiore: motori, sensori, coding a blocchi).
    3. **Il mio sito precedente** (card vetrina con anteprima, link esterno in nuova scheda e fallback sicuro offline).
    4. **FSL sul territorio:** Biblioteca della scuola media di Lesmo + Cooperativa Sociale "Millemani" di Bernareggio (a.s. 2025-2026).
    5. **Educazione all'Autonomia: il denaro e la spesa** (racconto visivo sequenziale in 4 tappe: lista → supermercato → cassa e denaro → scontrino e borsa).
    6. **Inglese** (presentazione di sé in inglese, glossario preferito, ponte con fumetto tradotto).
    7. **Italiano** (storie trasformate in fumetto, testi brevi).
    8. **Esperienze, uscite e laboratori**.
- **Criteri di accettazione:** percorsi relativi funzionanti sia da `site/percorso.html` sia dalla sottocartella `site/percorso/`; fallback offline attivo per il sito precedente.

---

### WU-05 — Sezione "I miei fumetti", Personaggi, Lettore & Fumetti con l'IA
- **Obiettivo:** valorizzare i fumetti e l'universo di personaggi di Marco con gestione basata su file dati (così Marco può aggiungere nuovi fumetti senza modificare l'HTML!).
- **File gestiti:**
  - `site/fumetti.html`
  - `site/fumetti/lettore.html`
  - `site/fumetti/fumetti.js` (`window.FUMETTI = [...]`)
  - `site/fumetti/personaggi.js` (`window.PERSONAGGI = [...]`)
  - `site/js/lettore.js`
  - `site/css/fumetti.css`
- **Contenuti chiave:**
  - **Galleria fumetti** generata automaticamente da `fumetti.js` (copertina, titolo, data, protagonisti, descrizione, pulsante "Leggi").
  - **Lettore fumetto interattivo (`lettore.html`):** una tavola alla volta, pulsanti grandi **◀ Indietro / Avanti ▶**, frecce tastiera, swipe touch, zoom, contatore "Pagina X di Y", testo alternativo e **trascrizione dialoghi** (con toggle IT/EN quando disponibile).
  - **Universo dei personaggi di Marco:** schede principali (Marcon Storm, Scarlet Diva, Royal Man) + roster completo filtrabile caricato da `personaggi.js` (**solo alias supereroi**, nessun cognome reale!).
  - **Come nasce un mio fumetto:** 4 tappe visive (idea/matita → scansione → colori/IA → pubblicazione).
  - **Sezione speciale "I miei fumetti e l'IA":** prompt per storie e dialoghi, robot/IA come personaggi, confronto bozzetto manuale vs illustrazione IA, riflessione di Marco.
- **Criteri di accettazione:** funziona via `file://` senza `fetch()`; aggiungere un oggetto in `fumetti.js` mostra subito il nuovo fumetto in galleria e nel lettore; nessun cognome reale di terzi presente.

---

### WU-06 — Sezione "Il mio futuro" (`site/futuro.html`)
- **Obiettivo:** presentare desideri, sogni e autonomie crescenti di Marco per il "dopo la scuola".
- **File gestiti:** `site/futuro.html`, `site/css/futuro.css`.
- **Contenuti chiave:**
  - **Dopo la scuola vorrei…** (lavoro pratico o al PC in ambiente accogliente come Lesmo/Millemani; palestra con l'allenatore; teatro con **Ikigai**; tempo per cameretta, videogame, LEGO e fumetti).
  - **I miei sogni** (pubblicare un albo stampato dei miei supereroi; recitare da protagonista con Ikigai; pizza speck e zola in pizzeria con gli amici; nuovi progetti con PC e IA).
  - **Le cose che sto imparando a fare da solo** (fare la spesa, preparare zaino e borsone palestra, usare PC e IA per aggiornare il sito, cura della cameretta, muoversi sul territorio).
- **Criteri di accettazione:** tono positivo, concreto, in prima persona Easy-to-Read; coerente con la grafica Obsidian Cyber Protocol (accenti verde mint).

---

### WU-07 — Modalità Presentazione Colloquio & Strumenti di Accessibilità
- **Obiettivo:** perfezionare la guida sequenziale per il colloquio di maturità e gli strumenti di supporto alla lettura.
- **File gestiti:** `site/js/presentazione.js`, `site/js/tts.js`, eventuali aggiornamenti coordinati a `site/js/shell.js`.
- **Contenuti chiave:**
  - **Percorso Presentazione in 6 tappe:**
    1. `index.html` (Home)
    2. `chi-sono.html` (Chi sono)
    3. `percorso.html` (Il mio percorso)
    4. `fumetti.html` (I miei fumetti)
    5. `percorso/come-ho-costruito-il-sito.html` (Come ho costruito il sito)
    6. `futuro.html` (Il mio futuro)
  - Indicatore visivo chiaro (`Tappa 2 di 6`) + pulsanti grandi `◀ Indietro` / `Avanti ▶` (anche tasti freccia opzionali).
  - Pulsante opzionale **🔊 Ascolta la pagina** basato su `window.speechSynthesis` (100% browser locale, nessun servizio esterno, nessun autoplay).
- **Criteri di accettazione:** Marco può percorrere tutte e 6 le tappe con un solo clic su "Avanti ▶" senza mai perdersi; nessuna lettura audio parte da sola.

---

### WU-08 — QA Finale, Audit WCAG 2.2 AA, Test Offline & Deployment
- **Obiettivo:** verificare qualità, accessibilità, privacy, compatibilità offline e completare la pubblicazione live su `https://marcothewarrior.github.io/`.
- **Checklist finale:**
  - [ ] Controllo privacy: nessun dato sensibile, nessun cognome reale di terzi.
  - [ ] Test offline: copia della cartella `site/` su percorso separato/USB e apertura con doppio clic su `index.html` (zero errori console, zero immagini rotte).
  - [ ] Audit accessibilità: navigazione completa solo da tastiera, contrasti WCAG 2.2 AA, modalità Alto Contrasto, test su schermo grande (1920×1080 / proiettore) e smartphone.
  - [ ] Configurazione GitHub: `Settings → Pages → Source: GitHub Actions`.
  - [ ] Verifica workflow verde su `main` e controllo del sito online `https://marcothewarrior.github.io/`.
