/* ============================================================================
   fumetti.js — Catalogo dei fumetti di Marco (100% compatibile offline file://)

   COME AGGIUNGERE UN NUOVO FUMETTO SENZA TOCCARE L'HTML:
   1. Salva le tavole scansionate in: site/fumetti/<nome-fumetto>/pagina-01.webp
   2. Copia uno dei blocchi qui sotto dentro window.FUMETTI = [ ... ]
   3. Aggiorna id, titolo, data, copertina, protagonisti e l'elenco delle tavole.
   4. Apri site/fumetti.html nel browser: il nuovo fumetto appare subito!
   ============================================================================ */

window.FUMETTI = [
  {
    id: "ombra-guardiano-cibernetico",
    serie: "Serie 01",
    titolo: "L'ombra del guardiano cibernetico",
    data: "A.S. 2026-2027",
    categoria: "Azione Cyber",
    stato: "Anteprima interattiva",
    copertina: "img/avatar-marco-exosuit.png",
    protagonisti: ["Marcon Storm", "Scarlet Diva", "The Beastly Gorge"],
    perche:
      "Ho creato questa storia per presentare Marcon Storm, la sua armatura cyber con il potere Mfinity e il suo gatto supereroe The Beastly Gorge!",
    riassunto:
      "Di notte, tra i grattacieli illuminati al neon, Marcon Storm e i suoi alleati difendono la città da una banda di hacker misteriosi.",
    tavole: [
      {
        numero: 1,
        titolo: "Tavola 1 — L'arrivo di Marcon Storm",
        immagine: "img/avatar-marco-exosuit.png",
        alt: "Marcon Storm nella sua armatura nera con linee luminose arcobaleno pronto a decollare per la missione notturna.",
        dialogo_it:
          "MARCON STORM: «Il segnale d'allarme viene dal centro città! Attivo l'energia Mfinity. Nessuno resterà indietro stanotte!»",
        dialogo_en:
          "MARCON STORM: \"The alarm signal is coming from downtown! Activating Mfinity energy. No one will be left behind tonight!\""
      },
      {
        numero: 2,
        titolo: "Tavola 2 — Scarlet Diva in volo",
        immagine: "img/personaggi/scarlet-diva.jpg",
        alt: "Scarlet Diva pronta all'azione con il suo costume da supereroina e i poteri telecinetici.",
        dialogo_it:
          "SCARLET DIVA: «Ho bloccato le porte con la telecinesi, Marcon! Gli hacker sono sul tetto della torre principale!»",
        dialogo_en:
          "SCARLET DIVA: \"I locked the doors with telekinesis, Marcon! The hackers are on the roof of the main tower!\""
      },
      {
        numero: 3,
        titolo: "Tavola 3 — Il colpo finale di The Beastly Gorge",
        immagine: "img/personaggi/the-beastly-gorge.jpg",
        alt: "The Beastly Gorge, il gatto di Marcon Storm, trasformato in un gigante muscoloso pronto a fermare i criminali.",
        dialogo_it:
          "THE BEASTLY GORGE: «ROAAAR!! Nessuno tocca la mia città... né le mie crocchette!» — MARCON STORM: «Grande Gorge, missione compiuta!»",
        dialogo_en:
          "THE BEASTLY GORGE: \"ROAAAR!! Nobody touches my city... or my treats!\" — MARCON STORM: \"Great job Gorge, mission accomplished!\""
      }
    ]
  },
  {
    id: "mistero-codice-perduto",
    serie: "Serie 02",
    titolo: "Il mistero del codice perduto",
    data: "A.S. 2026-2027",
    categoria: "Mistero & Tech",
    stato: "Anteprima interattiva",
    copertina: "img/personaggi/royal-man.jpg",
    protagonisti: ["Royal Man", "Iron Chiara", "Aerion Moonshard"],
    perche:
      "Volevo unire la mia passione per l'informatica e gli enigmi con i superpoteri di Royal Man, Iron Chiara e Aerion Moonshard.",
    riassunto:
      "In un laboratorio sotterraneo sparisce una chiave segreta del computer centrale. Solo il lavoro di squadra può recuperarla!",
    tavole: [
      {
        numero: 1,
        titolo: "Tavola 1 — Royal Man scopre la traccia",
        immagine: "img/personaggi/royal-man.jpg",
        alt: "Royal Man pronto a indagare con i suoi poteri da hacker e le sue armi speciali.",
        dialogo_it:
          "ROYAL MAN: «Hanno lasciato una firma nel codice! Adesso gli mando un piccolo virus simpatico per scoprire dove si nascondono.»",
        dialogo_en:
          "ROYAL MAN: \"They left a signature in the code! Now I will send a clever bug to track where they are hiding.\""
      },
      {
        numero: 2,
        titolo: "Tavola 2 — La scansione di Iron Chiara",
        immagine: "img/personaggi/iron-chiara.jpg",
        alt: "Iron Chiara nella sua armatura tecnologica mentre usa la vista bionica.",
        dialogo_it:
          "IRON CHIARA: «Vista bionica attiva! Vedo il segnale digitale dietro la porta blindata del livello 3. Arrivo subito!»",
        dialogo_en:
          "IRON CHIARA: \"Bionic vision online! I can see the digital signal behind the vault door on level 3. On my way!\""
      },
      {
        numero: 3,
        titolo: "Tavola 3 — Aerion Moonshard dall'alto",
        immagine: "img/personaggi/aerion-moonshard.jpg",
        alt: "Aerion Moonshard, guerriero drago con grandi ali cremisi, che sorveglia l'uscita dall'alto.",
        dialogo_it:
          "AERION MOONSHARD: «Dai cieli di Dracthyr non sfugge nessuno! La chiave è al sicuro: possiamo riportarla al laboratorio.»",
        dialogo_en:
          "AERION MOONSHARD: \"Nobody escapes from the skies of Dracthyr! The key is safe: we can bring it back to the lab.\""
      }
    ]
  },
  {
    id: "orlando-cibernetico",
    serie: "Serie 03",
    titolo: "Duello all'ultimo byte: l'Orlando cibernetico",
    data: "A.S. 2026-2027",
    categoria: "Epica & Supereroi",
    stato: "Anteprima interattiva",
    copertina: "img/personaggi/benedetta.jpg",
    protagonisti: ["Marcon Storm", "Benedetta", "Nightwolf"],
    perche:
      "Questa storia nasce in classe di Italiano: mi è piaciuto unire l'Orlando Furioso di Ariosto ai miei supereroi futuristici!",
    riassunto:
      "Un'armatura antica e futuristica allo stesso tempo impazzisce come Orlando. Servono coraggio, velocità e la spada elementale per calmarla.",
    tavole: [
      {
        numero: 1,
        titolo: "Tavola 1 — La sfida dell'armatura",
        immagine: "img/emblema-marco.png",
        alt: "Emblema luminoso di Marcon Storm sullo sfondo di una tempesta azzurra.",
        dialogo_it:
          "VOCE NARRANTE: «Come nell'Orlando Furioso, quando la rabbia prende il controllo serve un vero eroe per ritrovare la calma e il senno.»",
        dialogo_en:
          "NARRATOR: \"Just like in Orlando Furioso, when anger takes over, a true hero is needed to bring back calm and wisdom.\""
      },
      {
        numero: 2,
        titolo: "Tavola 2 — La spada elementale di Benedetta",
        immagine: "img/personaggi/benedetta.jpg",
        alt: "Benedetta impugna la sua spada elementale pronta a usare la mossa speciale Alecto.",
        dialogo_it:
          "BENEDETTA: «Pronta alla tecnica Alecto! Non voglio distruggere l'armatura, ma spegnere il suo sovraccarico di energia!»",
        dialogo_en:
          "BENEDETTA: \"Ready for the Alecto technique! I do not want to destroy the armor, just turn off its energy overload!\""
      },
      {
        numero: 3,
        titolo: "Tavola 3 — La strategia di Nightwolf",
        immagine: "img/personaggi/nightwolf.jpg",
        alt: "Nightwolf, velocista strategico, pronto a scattare alla velocità della luce.",
        dialogo_it:
          "NIGHTWOLF: «Ho calcolato la traiettoria esatta: un secondo e tutto torna in equilibrio. La squadra ha vinto ancora!»",
        dialogo_en:
          "NIGHTWOLF: \"I calculated the exact path: one second and everything returns to balance. The team won again!\""
      }
    ]
  }
];
