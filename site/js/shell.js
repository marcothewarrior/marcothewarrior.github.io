/* ============================================================================
   shell.js — Navigazione condivisa, Zero Cul-de-Sac, Mappa del Sito e
   Modalità Alto Contrasto / Lettura Facilitata.
   100% compatibile offline (file://): usa solo percorsi relativi da data-root.
   ============================================================================ */

(function () {
  "use strict";

  var THEME_KEY = "marcothewarrior_theme";

  var NAV_ITEMS = [
    { id: "home", label: "Home", href: "index.html", icon: "home" },
    { id: "chi-sono", label: "Chi sono", href: "chi-sono.html", icon: "badge" },
    { id: "percorso", label: "Il mio percorso", href: "percorso.html", icon: "school" },
    { id: "fumetti", label: "I miei fumetti", href: "fumetti.html", icon: "brush" },
    { id: "futuro", label: "Il mio futuro", href: "futuro.html", icon: "explore" }
  ];

  /* Scaletta sequenziale del colloquio di maturità (6 tappe) */
  var TOUR_STEPS = [
    { id: "home", label: "Home // Mission Control", href: "index.html" },
    { id: "chi-sono", label: "Modulo 1: Chi sono", href: "chi-sono.html" },
    { id: "percorso", label: "Modulo 2: Il mio percorso a scuola", href: "percorso.html" },
    { id: "fumetti", label: "Modulo 3: I miei fumetti", href: "fumetti.html" },
    { id: "come-ho-costruito", label: "Speciale: Come ho costruito il sito con l'IA", href: "percorso/come-ho-costruito-il-sito.html" },
    { id: "futuro", label: "Modulo 4: Il mio futuro", href: "futuro.html" }
  ];

  function joinRoot(root, relPath) {
    if (!root || root === ".") {
      return relPath;
    }
    return root.replace(/\/+$/, "") + "/" + relPath.replace(/^\/+/, "");
  }

  function icon(name) {
    return window.getCyberIcon ? window.getCyberIcon(name) : "";
  }

  /* --- Gestione Tema Alto Contrasto --- */
  function readSavedTheme() {
    try {
      return window.localStorage.getItem(THEME_KEY);
    } catch (err) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      if (theme === "high-contrast") {
        window.localStorage.setItem(THEME_KEY, "high-contrast");
      } else {
        window.localStorage.removeItem(THEME_KEY);
      }
    } catch (err) {
      /* Fallback silenzioso in modalità privata / file:// restrittiva */
    }
  }

  function applyTheme(theme) {
    var html = document.documentElement;
    var isHC = theme === "high-contrast";
    if (isHC) {
      html.setAttribute("data-theme", "high-contrast");
    } else {
      html.removeAttribute("data-theme");
    }
    var btn = document.getElementById("contrast-toggle-btn");
    if (btn) {
      btn.setAttribute("aria-pressed", isHC ? "true" : "false");
      btn.setAttribute(
        "title",
        isHC
          ? "Disattiva modalità Alto Contrasto"
          : "Attiva modalità Alto Contrasto e Lettura Facilitata"
      );
    }
  }

  /* Applica subito il tema salvato per evitare flash visivo */
  applyTheme(readSavedTheme());

  /* --- Render Header HUD --- */
  function renderHeader(root, currentPage) {
    var host = document.getElementById("site-header");
    if (!host) return;

    var desktopLinks = NAV_ITEMS.map(function (item) {
      var isCurrent = item.id === currentPage || (currentPage === "come-ho-costruito" && item.id === "percorso");
      return (
        '<a class="primary-nav__link" href="' +
        joinRoot(root, item.href) +
        '"' +
        (isCurrent ? ' aria-current="page"' : "") +
        ">" +
        icon(item.icon) +
        "<span>" +
        item.label +
        "</span></a>"
      );
    }).join("");

    var mobileLinks = NAV_ITEMS.map(function (item) {
      var isCurrent = item.id === currentPage || (currentPage === "come-ho-costruito" && item.id === "percorso");
      return (
        '<li><a class="mobile-nav__link" href="' +
        joinRoot(root, item.href) +
        '"' +
        (isCurrent ? ' aria-current="page"' : "") +
        ">" +
        icon(item.icon) +
        "<span>" +
        item.label +
        "</span></a></li>"
      );
    }).join("");

    host.className = "site-header";
    host.innerHTML =
      '<div class="container site-header__inner">' +
      '  <a class="brand-link" href="' +
      joinRoot(root, "index.html") +
      '" aria-label="Torna alla Home di Marco">' +
      '    <span class="brand-link__top">' +
      '      <span class="brand-link__title">Project Cyber-Folio</span>' +
      '      <span class="brand-link__sep" aria-hidden="true">//</span>' +
      '      <span class="brand-link__sub">Esame di Stato</span>' +
      "    </span>" +
      '    <span class="brand-link__meta">' +
      '      <span class="badge badge--purple">Classe 5ª Informatica</span>' +
      '      <span class="badge badge--mint"><span class="pulse-dot pulse-dot--mint" aria-hidden="true"></span> A.S. 2026-2027</span>' +
      "    </span>" +
      "  </a>" +
      '  <nav class="primary-nav" aria-label="Menu principale">' +
      desktopLinks +
      "  </nav>" +
      '  <div class="header-utils">' +
      '    <button type="button" class="header-util-btn" id="sitemap-open-btn" aria-haspopup="dialog" aria-controls="sitemap-modal">' +
      icon("account_tree") +
      '      <span class="header-util-btn__label">Mappa</span>' +
      "    </button>" +
      '    <button type="button" class="header-util-btn" id="contrast-toggle-btn" aria-pressed="false" title="Attiva modalità Alto Contrasto e Lettura Facilitata">' +
      icon("contrast") +
      '      <span class="header-util-btn__label">Contrasto</span>' +
      "    </button>" +
      '    <button type="button" class="header-util-btn header-menu-btn" id="mobile-menu-btn" aria-expanded="false" aria-controls="mobile-nav">' +
      icon("menu") +
      "      <span>Menu</span>" +
      "    </button>" +
      '    <img class="header-avatar" src="' +
      joinRoot(root, "img/avatar-marco-thumb.png") +
      '" alt="Avatar di Marco" width="40" height="40">' +
      "  </div>" +
      "</div>" +
      '<nav id="mobile-nav" class="mobile-nav" aria-label="Menu mobile">' +
      '  <div class="container">' +
      '    <ul class="mobile-nav__list">' +
      mobileLinks +
      "    </ul>" +
      "  </div>" +
      "</nav>";
  }

  /* --- Render Barra Zero Cul-de-Sac --- */
  function renderActionDeck(root, currentPage) {
    var host = document.getElementById("site-action-deck");
    if (!host) return;

    var idx = 0;
    for (var i = 0; i < TOUR_STEPS.length; i++) {
      if (TOUR_STEPS[i].id === currentPage) {
        idx = i;
        break;
      }
    }

    var current = TOUR_STEPS[idx];
    var prev = idx > 0 ? TOUR_STEPS[idx - 1] : null;
    var next = idx < TOUR_STEPS.length - 1 ? TOUR_STEPS[idx + 1] : null;

    var prevHtml = prev
      ? '<a class="btn btn-secondary btn--sm" href="' +
        joinRoot(root, prev.href) +
        '">' +
        icon("arrow_back") +
        "<span>Indietro</span></a>"
      : "";

    var homeHtml =
      currentPage !== "home"
        ? '<a class="btn btn-ghost btn--sm" href="' +
          joinRoot(root, "index.html") +
          '">' +
          icon("home") +
          "<span>Home</span></a>"
        : '<a class="btn btn-secondary btn--sm" href="#mappa-architettura">' +
          icon("map") +
          "<span>Consulta Mappa</span></a>";

    var nextHtml = next
      ? '<a class="btn btn-primary btn--sm" href="' +
        joinRoot(root, next.href) +
        '"><span>Avanti: ' +
        next.label +
        "</span>" +
        icon("arrow_forward") +
        "</a>"
      : '<a class="btn btn-primary btn--sm" href="' +
        joinRoot(root, "index.html") +
        '">' +
        icon("home") +
        "<span>Torna alla Home</span></a>";

    host.className = "action-deck";
    host.setAttribute("aria-label", "Navigazione rapida tra i moduli");
    host.innerHTML =
      '<div class="container action-deck__inner">' +
      '  <div class="action-deck__status">' +
      '    <div class="action-deck__icon">' +
      icon("hub") +
      "    </div>" +
      "    <div>" +
      '      <div class="action-deck__label">Percorso Esame // Tappa ' +
      (idx + 1) +
      " di " +
      TOUR_STEPS.length +
      "</div>" +
      '      <div class="action-deck__pos">Sei qui: <strong>' +
      current.label +
      "</strong></div>" +
      "    </div>" +
      "  </div>" +
      '  <div class="action-deck__buttons">' +
      prevHtml +
      homeHtml +
      nextHtml +
      "  </div>" +
      "</div>";
  }

  /* --- Render Footer --- */
  function renderFooter(root, currentPage) {
    var host = document.getElementById("site-footer");
    if (!host) return;

    var currentLabel = "Home / Mission Control Hub";
    for (var i = 0; i < TOUR_STEPS.length; i++) {
      if (TOUR_STEPS[i].id === currentPage) {
        currentLabel = TOUR_STEPS[i].label;
        break;
      }
    }

    host.className = "site-footer";
    host.innerHTML =
      '<div class="container">' +
      '  <div class="site-footer__inner">' +
      '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-family:var(--font-mono);font-size:var(--text-xs);">' +
      '      <span class="pulse-dot pulse-dot--cyan" aria-hidden="true"></span>' +
      "      <span>Posizione:</span>" +
      '      <strong style="color:var(--primary);text-transform:uppercase;">' +
      currentLabel +
      "</strong>" +
      "    </div>" +
      '    <div class="site-footer__links">' +
      '      <a href="' + joinRoot(root, "chi-sono.html") + '">01 // Chi sono</a>' +
      '      <a href="' + joinRoot(root, "percorso.html") + '">02 // Percorso</a>' +
      '      <a href="' + joinRoot(root, "fumetti.html") + '">03 // Fumetti</a>' +
      '      <a href="' + joinRoot(root, "futuro.html") + '">04 // Futuro</a>' +
      '      <a href="#top" id="back-to-top-link">' + icon("north") + " Torna su</a>" +
      "    </div>" +
      "  </div>" +
      '  <div class="site-footer__license">' +
      '    <span>Marco — Classe 5ª Informatica, IIS "A. Greppi" (Monticello Brianza) • A.S. 2026-2027</span>' +
      "    <span>Fumetti e disegni originali © Marco — Licenza CC BY-NC-ND 4.0</span>" +
      "  </div>" +
      "</div>";
  }

  /* --- Render Modale Mappa del Sito --- */
  function renderSitemapModal(root) {
    if (document.getElementById("sitemap-modal")) return;

    var backdrop = document.createElement("div");
    backdrop.id = "sitemap-modal";
    backdrop.className = "modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "sitemap-modal-title");
    backdrop.innerHTML =
      '<div class="modal-dialog">' +
      '  <div class="modal-dialog__header">' +
      "    <div>" +
      '      <div class="section-eyebrow">' + icon("account_tree") + " Navigazione Completa // Zero Cul-de-Sac</div>" +
      '      <h2 id="sitemap-modal-title" style="margin:4px 0 0;font-size:1.5rem;">Mappa del sito di Marco</h2>' +
      "    </div>" +
      '    <button type="button" class="header-util-btn" id="sitemap-close-btn" aria-label="Chiudi mappa del sito">' +
      icon("close") +
      "      <span>Chiudi</span>" +
      "    </button>" +
      "  </div>" +
      '  <div class="sitemap-grid">' +
      '    <div class="sitemap-group">' +
      '      <a class="sitemap-group__title" href="' + joinRoot(root, "chi-sono.html") + '">' + icon("badge") + " 01. Chi sono</a>" +
      '      <ul class="sitemap-group__list">' +
      '        <li><a href="' + joinRoot(root, "chi-sono.html#carta-identita") + '">' + icon("arrow_right") + " La mia carta d'identità</a></li>" +
      '        <li><a href="' + joinRoot(root, "chi-sono.html#passioni") + '">' + icon("arrow_right") + " Le cose che mi piacciono</a></li>" +
      '        <li><a href="' + joinRoot(root, "chi-sono.html#superpoteri") + '">' + icon("arrow_right") + " I miei superpoteri e il teatro Ikigai</a></li>" +
      '        <li><a href="' + joinRoot(root, "chi-sono.html#persone-importanti") + '">' + icon("arrow_right") + " Le persone importanti</a></li>" +
      "      </ul>" +
      "    </div>" +
      '    <div class="sitemap-group">' +
      '      <a class="sitemap-group__title" href="' + joinRoot(root, "percorso.html") + '">' + icon("school") + " 02. Il mio percorso a scuola</a>" +
      '      <ul class="sitemap-group__list">' +
      '        <li><a href="' + joinRoot(root, "percorso.html#timeline") + '">' + icon("arrow_right") + " Linea del tempo (1ª → 5ª)</a></li>" +
      '        <li><a href="' + joinRoot(root, "percorso.html#informatica") + '">' + icon("arrow_right") + " Informatica e LEGO Spike</a></li>" +
      '        <li><a href="' + joinRoot(root, "percorso/come-ho-costruito-il-sito.html") + '">' + icon("arrow_right") + " Come ho costruito questo sito con l'IA</a></li>" +
      '        <li><a href="' + joinRoot(root, "percorso.html#fsl") + '">' + icon("arrow_right") + " FSL: Biblioteca Lesmo e Coop Millemani</a></li>" +
      '        <li><a href="' + joinRoot(root, "percorso.html#autonomia") + '">' + icon("arrow_right") + " Autonomia: il denaro e la spesa</a></li>" +
      "      </ul>" +
      "    </div>" +
      '    <div class="sitemap-group">' +
      '      <a class="sitemap-group__title" href="' + joinRoot(root, "fumetti.html") + '">' + icon("brush") + " 03. I miei fumetti</a>" +
      '      <ul class="sitemap-group__list">' +
      '        <li><a href="' + joinRoot(root, "fumetti.html#galleria") + '">' + icon("arrow_right") + " Galleria delle mie storie</a></li>" +
      '        <li><a href="' + joinRoot(root, "fumetti/lettore.html") + '">' + icon("arrow_right") + " Lettore tavola per tavola</a></li>" +
      '        <li><a href="' + joinRoot(root, "fumetti.html#personaggi") + '">' + icon("arrow_right") + " I miei supereroi e personaggi</a></li>" +
      '        <li><a href="' + joinRoot(root, "fumetti.html#fumetti-ia") + '">' + icon("arrow_right") + " I miei fumetti e l'IA</a></li>" +
      "      </ul>" +
      "    </div>" +
      '    <div class="sitemap-group">' +
      '      <a class="sitemap-group__title" href="' + joinRoot(root, "futuro.html") + '">' + icon("explore") + " 04. Il mio futuro</a>" +
      '      <ul class="sitemap-group__list">' +
      '        <li><a href="' + joinRoot(root, "futuro.html#dopo-scuola") + '">' + icon("arrow_right") + " Cosa voglio fare dopo la scuola</a></li>" +
      '        <li><a href="' + joinRoot(root, "futuro.html#sogni") + '">' + icon("arrow_right") + " I miei sogni</a></li>" +
      '        <li><a href="' + joinRoot(root, "futuro.html#autonomie") + '">' + icon("arrow_right") + " Le cose che sto imparando a fare da solo</a></li>" +
      "      </ul>" +
      "    </div>" +
      "  </div>" +
      "</div>";

    document.body.appendChild(backdrop);
  }

  /* --- Eventi Interattivi --- */
  function bindEvents() {
    var contrastBtn = document.getElementById("contrast-toggle-btn");
    if (contrastBtn) {
      applyTheme(readSavedTheme());
      contrastBtn.addEventListener("click", function () {
        var isHC = document.documentElement.getAttribute("data-theme") === "high-contrast";
        var next = isHC ? "default" : "high-contrast";
        applyTheme(next);
        saveTheme(next);
      });
    }

    var mobileBtn = document.getElementById("mobile-menu-btn");
    var mobileNav = document.getElementById("mobile-nav");
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener("click", function () {
        var open = mobileNav.classList.toggle("is-open");
        mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    var modal = document.getElementById("sitemap-modal");
    var openBtn = document.getElementById("sitemap-open-btn");
    var closeBtn = document.getElementById("sitemap-close-btn");

    function closeModal() {
      if (!modal) return;
      modal.classList.remove("is-open");
      if (openBtn) openBtn.focus();
    }

    function openModal() {
      if (!modal) return;
      modal.classList.add("is-open");
      if (closeBtn) closeBtn.focus();
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    /* Qualunque pulsante con data-open-sitemap apre la modale */
    var extraTriggers = document.querySelectorAll("[data-open-sitemap]");
    for (var i = 0; i < extraTriggers.length; i++) {
      extraTriggers[i].addEventListener("click", function (e) {
        e.preventDefault();
        openModal();
      });
    }
  }

  function init() {
    var body = document.body;
    var root = body.getAttribute("data-root") || ".";
    var currentPage = body.getAttribute("data-page") || "home";

    renderHeader(root, currentPage);
    renderActionDeck(root, currentPage);
    renderFooter(root, currentPage);
    renderSitemapModal(root);

    if (window.renderCyberIcons) {
      window.renderCyberIcons(document);
    }

    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
