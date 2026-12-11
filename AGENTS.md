# AGENTS.md — Regole di collaborazione per gli Agenti AI

Questo file contiene le regole obbligatorie per qualsiasi agente AI (o collaboratore) che lavora al sito personale di **Marco** (`marcothewarrior.github.io`).
Leggi sempre questo file insieme a `DESIGN_SYSTEM.md` e `WORK_UNITS.md` prima di fare modifiche.

---

## 1. Come comunicare con Marco

- Scrivi sempre in **italiano**, con **frasi brevi** e **parole semplici** (stile Easy-to-Read).
- Procedi **un passo alla volta**: fai solo la modifica richiesta, senza cambiare altre parti del sito di tua iniziativa.
- Quando serve scegliere qualcosa (es. un colore, un testo o una disposizione), proponi **al massimo 2 o 3 opzioni chiare**.
- Prima di fare modifiche grandi (es. creare nuove pagine o cambiare la struttura), **chiedi conferma**.
- Dopo ogni modifica, spiega in 2–4 righe semplici **che cosa hai cambiato** e **dove guardare** per verificarlo nel browser.

---

## 2. Regole tecniche fondamentali (OBBLIGATORIE)

1. **Solo cartella `site/` per i contenuti pubblicati:** tutto il sito web vive dentro `site/`. GitHub Actions pubblica esclusivamente `./site`.
2. **Stack semplice senza build:** usa solo **HTML5 semantico, CSS3 modulare e JavaScript vanilla** comprensibili e leggibili. Non introdurre framework JS, bundler o librerie esterne senza approvazione esplicita.
3. **100% compatibile offline (`file://`):** il sito deve aprirsi e funzionare perfettamente anche facendo doppio clic su `site/index.html` da una chiavetta USB senza Internet. Per questo:
   - Usa **solo percorsi relativi** (`css/tokens.css`, `img/avatar.webp`, `../index.html`), **mai** percorsi assoluti che iniziano con `/` (es. `/img/avatar.webp`).
   - **Non usare `fetch()` su file locali** (`.json`, `.html`, ecc.): i browser bloccano `fetch()` su `file://`. Inserisci i dati strutturati in file JavaScript caricati con `<script>` (es. `site/fumetti/fumetti.js` con `window.FUMETTI = [...]`).
   - **Nessun CDN obbligatorio:** non dipendere da `cdn.tailwindcss.com`, `fonts.googleapis.com`, `Material Symbols` remoti o URL `lh3.googleusercontent.com`. Usa gli stili locali in `site/css/`, le icone SVG inline in `site/js/icons.js` e le immagini salvate localmente in `site/img/` o `site/fumetti/`.
4. **Immagini leggere e ordinate:** usa formati web ottimizzati (`.webp`, `.jpg`, `.png`), nomi file in minuscolo con trattini (`pagina-01.webp`, `marcon-storm.webp`), senza spazi né caratteri speciali.

---

## 3. Stile, Accessibilità e Linguaggio

- **Design System unico:** segui rigorosamente `DESIGN_SYSTEM.md` (**Obsidian Cyber Protocol**). Non inventare palette, font o componenti alternativi.
- **WCAG 2.2 livello AA:**
  - Contrasto testo/sfondo sempre adeguato (≥ 4.5:1 per testo normale, ≥ 3:1 per testo grande e componenti UI).
  - Navigazione completa da tastiera con `:focus-visible` ben visibile.
  - Ogni `<img>` informativa deve avere un `alt` chiaro e descrittivo (le immagini puramente decorative usano `alt=""`).
  - Pulsanti e link interattivi con area cliccabile minima **44 × 44 px**.
  - Rispetto di `@media (prefers-reduced-motion: reduce)`.
  - Supporto alla **Modalità Alto Contrasto / Lettura Facilitata** attivabile dal pulsante nell'header.
- **Stile dei testi del sito:**
  - Prima persona ("Ciao! Io sono Marco...", "Mi piace...", "Ho imparato...").
  - Frasi brevi, una sola informazione per frase, parole chiare.
  - Niente blocchi di testo troppo lunghi, niente giustificato, niente maiuscolo su paragrafi interi.
  - Ogni concetto importante è accompagnato da un'icona o immagine (doppio canale).
- **Coerenza temporale:** l'anno scolastico di riferimento è **A.S. 2026-2027** (Esame di Stato **2027**, IIS "A. Greppi" di Monticello Brianza, classe 5ª Informatica).

---

## 4. Privacy e Diritti (CRITICO — Repository Pubblico)

- Questo repository è **pubblico** e indicizzabile dai motori di ricerca.
- **Non inserire mai** indirizzi di casa, numeri di telefono, email private o dati sensibili.
- **Non inserire nomi completi (nome + cognome) di compagni, amici o altre persone** né nei testi HTML, né negli attributi `alt`, né nei nomi dei file immagine (per i personaggi dei fumetti usa **solo il nome d'arte / alias del supereroe**, es. `Marcon Storm`, `Scarlet Diva`, `Royal Man`, `Aerion Moonshard`).
- **Nessun tracciamento:** non aggiungere Google Analytics, cookie di profilazione o script di terze parti.
- **Diritti sui fumetti:** indica chiaramente Marco come autore delle storie e dei disegni (licenza `CC BY-NC-ND 4.0` sui contenuti creativi originali).

---

## 5. Lavoro Incrementale Multi-Agente

Questo progetto è diviso in **Unità di Lavoro (Work Units)** elencate in `WORK_UNITS.md`, così agenti AI diversi possono lavorare in parallelo o in momenti diversi senza conflitti:

1. Prima di iniziare, leggi la scheda della tua Work Unit in `WORK_UNITS.md`.
2. **Modifica solo i file assegnati** alla tua Work Unit. Se ti serve cambiare un file condiviso (es. `site/css/components.css` o `site/js/shell.js`), segnalalo chiaramente prima di intervenire.
3. Non modificare mai il workflow `.github/workflows/deploy.yml` salvo incarico specifico su WU-00 o WU-08.
4. Prima di concludere la tua Work Unit:
   - Verifica la pagina aprendola sia da server locale sia direttamente via `file://`.
   - Controlla assenza di errori in console, contrasto, navigazione da tastiera (`Tab`), visualizzazione mobile/tablet/desktop/proiettore.
   - Aggiorna lo stato della tua Work Unit in `WORK_UNITS.md`.
