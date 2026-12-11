# Project Cyber-Folio — `marcothewarrior.github.io`

Sito web personale e portfolio di **Marco** — Classe 5ª Informatica, IIS "A. Greppi" di Monticello Brianza (A.S. 2026-2027).

Il sito racconta chi sono, il mio percorso nei cinque anni di scuola superiore (Informatica, robotica LEGO Spike, esperienze sul territorio, autonomie), il mio universo di fumetti originali e i miei progetti per il futuro.

---

## Struttura del repository

```text
/
├── site/                         ← Unica cartella pubblicata online su GitHub Pages
│   ├── index.html                ← Home (Mission Control Portfolio)
│   ├── chi-sono.html             ← Chi sono, passioni, superpoteri, persone importanti
│   ├── percorso.html             ← Linea del tempo 1ª–5ª, LEGO Spike, FSL, Autonomia, Materie
│   ├── percorso/
│   │   └── come-ho-costruito-il-sito.html
│   ├── fumetti.html              ← Galleria fumetti, universo personaggi, Fumetti & IA
│   ├── fumetti/
│   │   ├── lettore.html          ← Lettore fumetto tavola per tavola
│   │   ├── fumetti.js            ← Catalogo dati dei fumetti (offline-safe)
│   │   └── personaggi.js         ← Schede personaggi (offline-safe)
│   ├── futuro.html               ← Desideri, sogni e autonomie future
│   ├── css/                      ← Design System modulare (Obsidian Cyber Protocol)
│   ├── js/                       ← Navigazione, lettore fumetti, modalità presentazione
│   ├── img/                      ← Immagini ottimizzate locali
│   └── assets/fonts/             ← Font locali per il funzionamento offline
├── .github/workflows/deploy.yml  ← Pubblicazione automatica su GitHub Pages
├── AGENTS.md                     ← Regole per gli agenti AI che collaborano al progetto
├── DESIGN_SYSTEM.md              ← Specifiche UI/UX (da Google Stitch)
├── WORK_UNITS.md                 ← Piano incrementale delle unità di lavoro
└── README.md
```

---

## Anteprima locale (anche senza Internet)

Il sito è progettato per funzionare **100% offline**:

1. Apri la cartella `site/`.
2. Fai doppio clic su `index.html` per aprirlo nel browser.

*(Opzionale: puoi anche avviare un piccolo server locale nella cartella `site/`, ad esempio con Live Server di VS Code).*

---

## Pubblicazione automatica (GitHub Pages)

Ogni `push` sul branch `main` attiva automaticamente il workflow `.github/workflows/deploy.yml`, che esegue i controlli di qualità e pubblica la cartella `site/` su:

**https://marcothewarrior.github.io/**

> **Nota configurazione iniziale:** nelle impostazioni del repository su GitHub (`Settings → Pages → Build and deployment`), selezionare **GitHub Actions** come sorgente (*Source*).

---

## Licenza

- **Codice del sito (HTML, CSS, JavaScript):** rilasciato con licenza [MIT](LICENSE).
- **Fumetti, personaggi, disegni e testi originali di Marco:** tutti i diritti d'autore sono di Marco — condivisi con licenza **Creative Commons Attribuzione - Non commerciale - Non opere derivate 4.0 Internazionale (CC BY-NC-ND 4.0)**.
