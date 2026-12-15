/* ============================================================================
   personaggi.js — Universo dei Supereroi e Personaggi creati da Marco
   100% compatibile offline (file://): nessun fetch() richiesto.
   Privacy: usa ESCLUSIVAMENTE gli alias dei supereroi (nessun cognome reale).
   ============================================================================ */

window.PERSONAGGI = [
  {
    id: "marcon-storm",
    codice: "#MS-01",
    nome: "Marcon Storm",
    gruppo: "protagonisti",
    ruolo: "Eroe Principale • Protettore dell'Umanità",
    immagine: "img/avatar-marco-exosuit.png",
    poteri: ["Volo supersonico", "Superforza", "Invulnerabilità", "Energia Mfinity"],
    descrizione:
      "Alto 1,97 m, mente lucida e armatura cibernetica indistruttibile a bio-connessione. Padroneggia il volo supersonico, la superforza e l'energia dell'infinito assoluto (Mfinity) per difendere l'umanità da ogni minaccia.",
    storie: ["L'ombra del guardiano cibernetico", "Duello all'ultimo byte: l'Orlando cibernetico"]
  },
  {
    id: "scarlet-diva",
    codice: "#SD-02",
    nome: "Scarlet Diva",
    gruppo: "protagonisti",
    ruolo: "Co-protagonista • Acrobata Telecinetica",
    immagine: "img/personaggi/scarlet-diva.jpg",
    poteri: ["Volo", "Telecinesi", "Agilità acrobatica", "Autoriparazione"],
    descrizione:
      "Occhi marroni e capelli cangianti che può cambiare di colore a piacimento. È velocissima e agilissima, governa il volo e la telecinesi e sa autoriparare i propri sistemi biomeccanici. La sua missione è salvare l'umanità.",
    storie: ["L'ombra del guardiano cibernetico"]
  },
  {
    id: "royal-man",
    codice: "#RM-03",
    nome: "Royal Man",
    gruppo: "protagonisti",
    ruolo: "Co-protagonista • Hacker & Guerriero",
    immagine: "img/personaggi/royal-man.jpg",
    poteri: ["Hacking fulmineo", "Martello da battaglia", "Ascia ad alto impatto", "Riflessi rapidi"],
    descrizione:
      "Agile e con riflessi fulminei, è un hacker geniale che ama spiazzare gli avversari con dispetti digitali e virus imprevisti. In battaglia impugna un martello e un'ascia potentissimi. Ama le atmosfere e le avventure horror.",
    storie: ["Il mistero del codice perduto"]
  },
  {
    id: "the-beastly-gorge",
    codice: "#BG-18",
    nome: "The Beastly Gorge",
    gruppo: "famiglia",
    ruolo: "Il gatto supereroe di Marcon Storm",
    immagine: "img/personaggi/the-beastly-gorge.jpg",
    poteri: ["Trasformazione titanica", "Superforza", "Colpo di zampa invincibile"],
    descrizione:
      "È il gatto di Marcon Storm! Quando è tranquillo è un tenero gattone che vuole tante coccole, ma quando si arrabbia diventa gigantesco come Hulk: più si arrabbia, più diventa grande e ferma ogni criminale con un solo colpo di zampa!",
    storie: ["L'ombra del guardiano cibernetico"]
  },
  {
    id: "nialais",
    codice: "#NL-12",
    nome: "Nialais",
    gruppo: "famiglia",
    ruolo: "Stratega • Madre di Marcon Storm",
    immagine: "img/personaggi/nialais.jpg",
    poteri: ["Tattiche esplosive", "Strategia di squadra"],
    descrizione:
      "Sguardo attento e determinato: è la madre di Marcon Storm, una guerriera brillante e stratega specializzata in tattiche esplosive di combattimento.",
    storie: ["L'ombra del guardiano cibernetico"]
  },
  {
    id: "the-innavoiger",
    codice: "#IN-13",
    nome: "The Innavoiger",
    gruppo: "famiglia",
    ruolo: "Combattente • Padre di Marcon Storm",
    immagine: "img/personaggi/the-innavoiger.jpg",
    poteri: ["Superforza", "Potenza esplosiva TNT"],
    descrizione:
      "Espressione seria e determinata: è il padre di Marcon Storm e possiede una superforza travolgente unita a una potenza esplosiva in stile TNT.",
    storie: ["L'ombra del guardiano cibernetico"]
  },
  {
    id: "the-mauve",
    codice: "#MV-14",
    nome: "The Mauve",
    gruppo: "famiglia",
    ruolo: "Guerriera del Fuoco • Sorella nel Cyber-Verse",
    immagine: "img/personaggi/the-mauve.jpg",
    poteri: ["Palle di fuoco", "Riflessi da pallavolista", "Agilità"],
    descrizione:
      "Sguardo attento e curioso: unisce i suoi grandi riflessi da pallavolista alla capacità di lanciare potenti palle di fuoco contro i nemici.",
    storie: ["Duello all'ultimo byte: l'Orlando cibernetico"]
  },
  {
    id: "aerion-moonshard",
    codice: "#AM-04",
    nome: "Aerion Moonshard",
    gruppo: "alleati",
    ruolo: "Guerriero Drago • Principe di Dracthyr",
    immagine: "img/personaggi/aerion-moonshard.jpg",
    poteri: ["Ali cremisi", "Volo direzionale", "Superforza", "Colpi di coda"],
    descrizione:
      "Nobile guerriero drago e Principe di Dracthyr con maestose ali cremisi. Domina i cieli con volo preciso e scatena in battaglia una superforza devastante e potenti colpi di coda.",
    storie: ["Il mistero del codice perduto"]
  },
  {
    id: "amazing-fox",
    codice: "#AF-05",
    nome: "Amazing Fox",
    gruppo: "alleati",
    ruolo: "Maestra delle Illusioni",
    immagine: "img/personaggi/amazing-fox.jpg",
    poteri: ["Ipnosi", "Illusione ottica", "Agilità e strategia"],
    descrizione:
      "Elegante, agile e con una mente strategica acuta. È maestra dell'ipnosi e dell'illusione ottica: riesce a confondere completamente gli avversari sul campo di battaglia.",
    storie: ["Il mistero del codice perduto"]
  },
  {
    id: "benedetta",
    codice: "#BN-06",
    nome: "Benedetta",
    gruppo: "alleati",
    ruolo: "Guerriera Elementale • Spadaccina",
    immagine: "img/personaggi/benedetta.jpg",
    poteri: ["Spada elementale", "Tecnica Alecto", "Scatto fulmineo"],
    descrizione:
      "Padroneggia una spada speciale capace di controllare gli elementi. La sua mossa suprema, Alecto, le permette di scattare in avanti e far detonare l'energia della lama.",
    storie: ["Duello all'ultimo byte: l'Orlando cibernetico"]
  },
  {
    id: "agent-erika",
    codice: "#AE-07",
    nome: "Agent Erika",
    gruppo: "alleati",
    ruolo: "Agente Tattica",
    immagine: "img/personaggi/agent-erika.jpg",
    poteri: ["Gadget tecnologici", "Lotta ravvicinata", "Leadership"],
    descrizione:
      "Portamento fiero e personalità decisa. È agilissima nel combattimento ravvicinato e usa un arsenale completo di gadget tattici ad alta tecnologia.",
    storie: ["Il mistero del codice perduto"]
  },
  {
    id: "captain-lecce",
    codice: "#CL-08",
    nome: "Captain Lecce",
    gruppo: "alleati",
    ruolo: "Super Soldato",
    immagine: "img/personaggi/captain-lecce.jpg",
    poteri: ["Superforza", "Calci potentissimi", "Balzi prodigiosi", "Velocità"],
    descrizione:
      "Possente stazza da super soldato con superforza devastante. I suoi calci sono inarrestabili ed è capace di compiere salti altissimi con velocità fulminea.",
    storie: ["L'ombra del guardiano cibernetico"]
  },
  {
    id: "hulk-maud",
    codice: "#HM-09",
    nome: "Hulk Maud",
    gruppo: "alleati",
    ruolo: "Titanide Gamma",
    immagine: "img/personaggi/hulk-maud.jpg",
    poteri: ["Forza titanica", "Resistenza estrema", "Riflessi rapidi", "Autoguarigione"],
    descrizione:
      "Pelle verde smeraldo e sguardo fiero. Ha una forza titanica, una grande resistenza fisica, riflessi fulminei e una rapidissima capacità di guarigione.",
    storie: ["L'ombra del guardiano cibernetico"]
  },
  {
    id: "iron-chiara",
    codice: "#IC-10",
    nome: "Iron Chiara",
    gruppo: "alleati",
    ruolo: "Guerriera Cibernetica Hi-Tech",
    immagine: "img/personaggi/iron-chiara.jpg",
    poteri: ["Armatura esoscheletro", "Armi cyborg", "Vista bionica", "Volo"],
    descrizione:
      "Sorriso solare e armatura esoscheletrica avanzata. Usa armi cyborg, forza robotica, vista bionica ad alta definizione per analizzare ogni pericolo e un volo rapido e preciso.",
    storie: ["Il mistero del codice perduto"]
  },
  {
    id: "metal-lioness",
    codice: "#ML-11",
    nome: "Metal Lioness",
    gruppo: "alleati",
    ruolo: "Eroina delle Fiamme Porpora",
    immagine: "img/personaggi/metal-lioness.jpg",
    poteri: ["Fiamme porpora", "Volo supersonico", "Superforza", "Invincibilità"],
    descrizione:
      "Sguardo attento ed energico. È un'eroina dotata di superforza, velocità straordinaria, volo supersonico e potentissime fiamme porpora che sprigiona dalle mani.",
    storie: ["Duello all'ultimo byte: l'Orlando cibernetico"]
  },
  {
    id: "nightwolf",
    codice: "#NW-15",
    nome: "Nightwolf",
    gruppo: "alleati",
    ruolo: "Velocista • Mente Strategica",
    immagine: "img/personaggi/nightwolf.jpg",
    poteri: ["Velocità supersonica", "Intelligenza tattica"],
    descrizione:
      "Velocista fulmineo con una mente strategica eccezionale che gli permette di prevedere in anticipo ogni mossa degli avversari.",
    storie: ["Duello all'ultimo byte: l'Orlando cibernetico"]
  },
  {
    id: "raven-spirit",
    codice: "#RS-16",
    nome: "Raven Spirit",
    gruppo: "alleati",
    ruolo: "Stratega Urbana",
    immagine: "img/personaggi/raven-spirit.jpg",
    poteri: ["Problem solving", "Combattimento da strada", "Adattabilità"],
    descrizione:
      "Capelli dai riflessi blu e viola e intelligenza acuta per risolvere ogni situazione difficile. Padroneggia tecniche di combattimento e grande adattabilità.",
    storie: ["Il mistero del codice perduto"]
  },
  {
    id: "sara",
    codice: "#SA-17",
    nome: "S.A.R.A.",
    gruppo: "alleati",
    ruolo: "Super Alpha Rapid Assassin • Maga degli Elementi",
    immagine: "img/personaggi/super-alpha-rapid-assassin-sara.jpg",
    poteri: ["Magia degli elementi", "Combattimento danzante", "Rigenerazione"],
    descrizione:
      "Unisce magia e combattimento a passo di danza, controllando gli elementi per fermare i nemici, guarire le ferite e aiutare tutta la squadra.",
    storie: ["L'ombra del guardiano cibernetico"]
  }
];
