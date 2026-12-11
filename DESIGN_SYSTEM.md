# DESIGN_SYSTEM.md — Obsidian Cyber Protocol

Sistema di design ufficiale del sito `marcothewarrior.github.io`, derivato dal progetto UI/UX realizzato su **Google Stitch** (`projects/18003714696272516346`) e adattato per funzionare al **100% offline** in puro CSS/HTML/JS, nel rispetto delle linee guida **WCAG 2.2 AA** e della leggibilità su schermo grande/proiettore.

---

## 1. Identità Visiva

- **Concept:** *Project Cyber-Folio // Esame di Stato* — un ponte di comando personale in stile cyber-supereroe, chiaro, ordinato e leggibile.
- **Filo conduttore:** Marco come pilota/creatore con armatura exosuit futuristica, unito all'universo dei suoi fumetti originali e al percorso nei 5 anni all'IIS "A. Greppi".
- **Principio "Zero Cul-de-Sac":** da qualunque pagina Marco può sempre tornare alla Home, saltare a qualunque sezione dal menu sempre visibile, aprire la Mappa del Sito oppure avanzare/tornare indietro con la barra di navigazione sequenziale.

---

## 2. Token Cromatici (CSS Custom Properties)

Definiti in `site/css/tokens.css`:

| Token CSS | Valore Hex | Uso principale |
|---|---|---|
| `--bg-ground` | `#0a0d14` | Sfondo più profondo (griglia cyber di base) |
| `--surface` | `#10131a` | Sfondo principale pagina |
| `--surface-lowest` | `#0b0e15` | Barra telemetria, header pills, frame scuri |
| `--surface-low` | `#191b23` | Pannelli secondari |
| `--surface-card` | `#1d1f27` | Card principali e contenitori modulo |
| `--surface-high` | `#272a32` | Pulsanti secondari, elementi elevati |
| `--surface-highest` | `#32353d` | Hover card / badge elevati |
| `--text-primary` | `#e1e2ec` | Testo principale (contrasto > 13:1 su `--surface`) |
| `--text-muted` | `#b9cacb` | Testo secondario (contrasto > 9:1 su `--surface`) |
| `--outline` | `#849495` | Bordi ad alta visibilità |
| `--outline-subtle` | `#3b494b` | Linee divisorie e bordi card |
| `--primary` | `#dbfcff` | Titoli principali ad alta luminosità |
| `--primary-accent` | `#00f0ff` | Azione primaria (Cyan Core), focus, link attivi |
| `--on-primary-accent` | `#002022` | Testo scuro sopra pulsanti `--primary-accent` |
| `--secondary` | `#ddb7ff` | Accenti narrativi / Fumetti / Esame |
| `--secondary-container` | `#6f00be` | Badge e superfici viola |
| `--tertiary` | `#65f2b5` | Stato attivo, Robotica LEGO Spike, Futuro, conferme |
| `--on-tertiary` | `#002113` | Testo scuro sopra accenti verdi |
| `--warning` | `#f59e0b` | Evidenziazioni di attenzione |
| `--danger` | `#ffb4ab` | Stati di errore |

### Colore per sezione (sempre accompagnato da icona + testo)
- **Home:** Cyan (`--primary-accent`)
- **Chi sono:** Cyan + Viola (`--primary-accent` / `--secondary`)
- **Il mio percorso a scuola:** Cyan + Verde Mint (`--primary-accent` / `--tertiary`)
- **I miei fumetti:** Viola + Cyan (`--secondary` / `--primary-accent`)
- **Il mio futuro:** Verde Mint (`--tertiary`)

### Modalità Accessibilità / Alto Contrasto (`html[data-theme="high-contrast"]`)
Attivabile dal pulsante **Contrasto** presente nell'header (salvato in `localStorage` con fallback sicuro):
- Sfondo nero puro `#000000` o crema ad alto contrasto `#FFFDF7` (testo `#000000` / `#FFFFFF`), bordi solidi `2px`, nessun glow/sfocatura, testo base portato a `20px`, animazioni disattivate.

---

## 3. Tipografia

Font del design system (con fallback di sistema offline-safe e font locali in `site/assets/fonts/`):
- **Titoli (`--font-display`):** `'Space Grotesk', 'Segoe UI', system-ui, sans-serif`
- **Corpo testo (`--font-body`):** `'Inter', 'Verdana', system-ui, sans-serif`
- **Etichette tecniche / badge (`--font-mono`):** `'Space Mono', 'Consolas', monospace`

### Regole di leggibilità (WCAG & Proiettore)
- Testo corpo minimo: **18px** (`1.125rem`), interlinea **1.6**, allineamento sempre a **sinistra** (mai giustificato).
- Larghezza massima riga di lettura nei paragrafi: `65ch`.
- Titoli gerarchici coerenti (`h1` unico per pagina, `h2` sezioni, `h3` card).

---

## 4. Griglia, Spaziature e Forme

- Contenitore principale: `max-width: 1440px`, margini laterali `16px` (mobile), `32px` (tablet), `48px` (desktop).
- Ritmo verticale basato su multipli di **8px** (`--space-xs: 4px`, `--space-sm: 8px`, `--space-md: 16px`, `--space-lg: 24px`, `--space-xl: 40px`, `--space-2xl: 64px`).
- Raggi angolari contenuti: `4px` (`--radius-sm`), `8px` (`--radius-md`), `12px` (`--radius-lg`), `9999px` solo per pill di stato e avatar circolari.
- **Taglio smussato (Chamfer) opzionale:** angoli tagliati a 45° su card hero e pulsanti principali tramite `clip-path`, con fallback pulito.
- **Area tattile minima:** tutti i pulsanti, link di menu e controlli del lettore fumetti devono avere almeno **44 × 44 px**.

---

## 5. Architettura Condivisa (Shell)

Ogni pagina HTML in `site/` include la stessa struttura di navigazione gestita da `site/js/shell.js`:

1. **Skip link** (`Vai al contenuto principale`) visibile al focus da tastiera.
2. **Header fisso (HUD Top Bar):**
   - Logo / Titolo: `Project Cyber-Folio // Esame di Stato` + badge `Classe 5ª Informatica` e `A.S. 2026-2027`.
   - Menu principale con **icona + etichetta chiara** (e stato `aria-current="page"`):
     - Home
     - Chi sono
     - Il mio percorso
     - I miei fumetti
     - Il mio futuro
   - Pulsanti utility: **Mappa del sito**, **Contrasto / Lettura** e **Menu** testuale su mobile (mai solo icona hamburger senza scritta).
3. **Barra Breadcrumb / Telemetria:** indica sempre "Dove sei" (`HOME / SEZIONE / SOTTOSEZIONE`) e lo stato della **Modalità Presentazione** (RF-15).
4. **Contenuto principale (`<main id="main-content">`):** una sola azione primaria chiara per blocco, card modulari a 3 livelli (header con tag/stato, corpo Easy-to-Read, footer con azione).
5. **Barra di navigazione sequenziale in fondo (Zero Cul-de-Sac):**
   - `[◀ Indietro]` | `[🏠 Torna alla Home]` | `[Avanti ▶]`
   - Segue automaticamente la scaletta del colloquio di maturità (6 tappe).
6. **Footer:** nome del progetto, IIS "A. Greppi" – A.S. 2026-2027, nota licenza contenuti creativi (`CC BY-NC-ND 4.0`) e link rapidi.

---

## 6. Componenti Riutilizzabili (Catalogo CSS)

Definiti in `site/css/components.css`:
- `.btn-primary`, `.btn-secondary`, `.btn-ghost` — pulsanti ad alto contrasto con stato focus a bordo cyan `3px`.
- `.cyber-card` — card a 3 livelli (header mono + body + footer) con variante `.cyber-card--accent`, `.cyber-card--purple`, `.cyber-card--mint`.
- `.speech-balloon` — fumetto / balloon olografico per i messaggi di benvenuto e le riflessioni in prima persona di Marco.
- `.hero-id-card` — scheda "Tessera del Supereroe" per la sezione Chi sono.
- `.badge` — etichette di stato/categoria (`--cyan`, `--purple`, `--mint`, `--neutral`).
- `.timeline` — linea del tempo 1ª → 5ª superiore.
- `.steps-grid` — sequenza visiva a 4 tappe (es. Come nasce un fumetto, La spesa in 4 passi).
- `.comic-reader` — visualizzatore fumetto tavola per tavola (pulsanti grandi, zoom, swipe, tastiera, pannello trascrizione dialoghi IT/EN).
- `.modal-sitemap` — finestra accessibile con la mappa completa di tutte le pagine del sito.

---

## 7. Mappatura da Google Stitch a Codice Produzione

| Elemento in Google Stitch | Implementazione Offline-First in `site/` |
|---|---|
| `cdn.tailwindcss.com` | CSS modulare puro (`tokens.css`, `base.css`, `layout.css`, `components.css`) |
| `fonts.googleapis.com` | Font locali in `site/assets/fonts/` + fallback di sistema |
| `Material Symbols Outlined` | Icone SVG inline accessibili via `site/js/icons.js` |
| Immagini `lh3.googleusercontent.com` | File immagine ottimizzati locali in `site/img/` e `site/fumetti/` |
| Dati hardcoded in HTML | Dati strutturati in `site/fumetti/fumetti.js` e `site/fumetti/personaggi.js` |
