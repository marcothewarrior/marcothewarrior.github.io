/* ============================================================================
   lettore.js — Gestione Galleria Fumetti, Roster Personaggi filtrabile e
   Lettore Interattivo Tavola per Tavola (pulsanti grandi, tastiera, swipe,
   zoom, alt-text e trascrizione dialoghi IT / EN).
   100% compatibile offline (file://): legge window.FUMETTI e window.PERSONAGGI.
   ============================================================================ */

(function () {
  "use strict";

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function joinRoot(root, relPath) {
    if (!root || root === ".") return relPath;
    return root.replace(/\/+$/, "") + "/" + relPath.replace(/^\/+/, "");
  }

  /* ==========================================================================
     1. PAGINA GALLERIA & PERSONAGGI (site/fumetti.html)
     ========================================================================== */
  function initGalleryPage(root) {
    var galleryHost = document.getElementById("comics-gallery-grid");
    var rosterHost = document.getElementById("characters-roster-grid");
    var filterButtons = document.querySelectorAll("[data-char-filter]");
    var countEl = document.getElementById("characters-count");

    /* Render Galleria Fumetti da window.FUMETTI */
    if (galleryHost && Array.isArray(window.FUMETTI)) {
      galleryHost.innerHTML = window.FUMETTI.map(function (fumetto) {
        var heroesHtml = fumetto.protagonisti
          .map(function (nome) {
            return '<span class="badge badge--purple">' + escapeHtml(nome) + "</span>";
          })
          .join("");

        return (
          '<article class="comic-card">' +
          '  <div class="comic-card__cover">' +
          '    <img src="' +
          joinRoot(root, fumetto.copertina) +
          '" alt="Copertina del fumetto ' +
          escapeHtml(fumetto.titolo) +
          '" loading="lazy">' +
          '    <span class="badge badge--amber comic-card__badge">' +
          escapeHtml(fumetto.serie) +
          " • " +
          fumetto.tavole.length +
          " tavole</span>" +
          "  </div>" +
          '  <div class="comic-card__body">' +
          '    <div class="comic-card__meta">' +
          "      <span>" +
          escapeHtml(fumetto.data) +
          "</span>" +
          '      <span aria-hidden="true">•</span>' +
          "      <span>" +
          escapeHtml(fumetto.categoria) +
          "</span>" +
          "    </div>" +
          "    <h3>" +
          escapeHtml(fumetto.titolo) +
          "</h3>" +
          '    <p style="font-size:var(--text-sm);color:var(--text-muted);">' +
          escapeHtml(fumetto.riassunto) +
          "</p>" +
          '    <p style="font-size:var(--text-xs);color:var(--text-primary);margin-top:4px;"><strong>Perché l\'ho creato:</strong> ' +
          escapeHtml(fumetto.perche) +
          "</p>" +
          '    <div class="comic-card__heroes" aria-label="Protagonisti">' +
          heroesHtml +
          "    </div>" +
          '    <div class="comic-card__foot">' +
          '      <a class="btn btn-primary" style="width:100%;" href="fumetti/lettore.html?id=' +
          encodeURIComponent(fumetto.id) +
          '">' +
          "        <span>Leggi il fumetto</span>" +
          (window.getCyberIcon ? window.getCyberIcon("arrow_forward") : "") +
          "      </a>" +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      }).join("");
    }

    /* Render Roster Personaggi da window.PERSONAGGI con filtro */
    function renderRoster(filterGroup) {
      if (!rosterHost || !Array.isArray(window.PERSONAGGI)) return;

      var items = window.PERSONAGGI.filter(function (p) {
        return filterGroup === "tutti" || p.gruppo === filterGroup;
      });

      if (countEl) {
        countEl.textContent = "Mostro " + items.length + " di " + window.PERSONAGGI.length + " personaggi";
      }

      rosterHost.innerHTML = items
        .map(function (p) {
          var isFeatured = p.gruppo === "protagonisti";
          var powersHtml = p.poteri
            .map(function (pow) {
              return '<span class="badge badge--neutral">' + escapeHtml(pow) + "</span>";
            })
            .join("");

          var storiesHtml =
            p.storie && p.storie.length
              ? '<p style="font-size:var(--text-xs);color:var(--primary-fixed-dim);margin-top:4px;"><strong>Storie:</strong> ' +
                escapeHtml(p.storie.join(" • ")) +
                "</p>"
              : "";

          return (
            '<article class="hero-char-card' +
            (isFeatured ? " hero-char-card--featured" : "") +
            '">' +
            '  <div class="hero-char-card__media">' +
            '    <img src="' +
            joinRoot(root, p.immagine) +
            '" alt="Personaggio supereroe ' +
            escapeHtml(p.nome) +
            '" loading="lazy">' +
            '    <span class="badge ' +
            (isFeatured ? "badge--purple" : "badge--cyan") +
            ' hero-char-card__code">' +
            escapeHtml(p.codice) +
            "</span>" +
            "  </div>" +
            '  <div class="hero-char-card__content">' +
            '    <span class="hero-char-card__role">' +
            escapeHtml(p.ruolo) +
            "</span>" +
            '    <h3 style="margin:0;font-size:1.3rem;">' +
            escapeHtml(p.nome) +
            "</h3>" +
            '    <p style="font-size:var(--text-sm);color:var(--text-muted);margin:0;">' +
            escapeHtml(p.descrizione) +
            "</p>" +
            storiesHtml +
            '    <div class="hero-char-card__powers" aria-label="Superpoteri">' +
            powersHtml +
            "    </div>" +
            "  </div>" +
            "</article>"
          );
        })
        .join("");
    }

    if (rosterHost) {
      renderRoster("tutti");
      for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function () {
          var selected = this.getAttribute("data-char-filter") || "tutti";
          for (var j = 0; j < filterButtons.length; j++) {
            filterButtons[j].setAttribute(
              "aria-pressed",
              filterButtons[j] === this ? "true" : "false"
            );
          }
          renderRoster(selected);
        });
      }
    }
  }

  /* ==========================================================================
     2. PAGINA LETTORE INTERATTIVO (site/fumetti/lettore.html)
     ========================================================================== */
  function getQueryParam(key) {
    var search = window.location.search || "";
    if (!search) return "";
    var pairs = search.replace(/^\?/, "").split("&");
    for (var i = 0; i < pairs.length; i++) {
      var parts = pairs[i].split("=");
      if (decodeURIComponent(parts[0] || "") === key) {
        return decodeURIComponent((parts[1] || "").replace(/\+/g, " "));
      }
    }
    return "";
  }

  function initReaderPage(root) {
    var stageEl = document.getElementById("reader-stage");
    if (!stageEl || !Array.isArray(window.FUMETTI) || window.FUMETTI.length === 0) return;

    var selectorEl = document.getElementById("reader-comic-selector");
    var titleEl = document.getElementById("reader-comic-title");
    var whyEl = document.getElementById("reader-comic-why");
    var heroesEl = document.getElementById("reader-comic-heroes");
    var counterEl = document.getElementById("reader-page-counter");
    var pageTitleEl = document.getElementById("reader-page-title");
    var imgEl = document.getElementById("reader-page-img");
    var altNoteEl = document.getElementById("reader-alt-note");
    var dialogueEl = document.getElementById("reader-dialogue-text");
    var langItBtn = document.getElementById("lang-it-btn");
    var langEnBtn = document.getElementById("lang-en-btn");
    var prevBtn = document.getElementById("reader-prev-btn");
    var nextBtn = document.getElementById("reader-next-btn");
    var zoomInBtn = document.getElementById("reader-zoom-in");
    var zoomOutBtn = document.getElementById("reader-zoom-out");
    var zoomResetBtn = document.getElementById("reader-zoom-reset");
    var liveEl = document.getElementById("reader-live-status");

    var requestedId = getQueryParam("id");
    var currentComicIndex = 0;
    for (var i = 0; i < window.FUMETTI.length; i++) {
      if (window.FUMETTI[i].id === requestedId) {
        currentComicIndex = i;
        break;
      }
    }

    var currentPageIndex = 0;
    var currentLang = "it";
    var zoomLevel = 1;

    function applyZoom() {
      if (!imgEl) return;
      imgEl.style.transform = zoomLevel === 1 ? "none" : "scale(" + zoomLevel + ")";
      if (zoomResetBtn) {
        zoomResetBtn.textContent = Math.round(zoomLevel * 100) + "%";
      }
    }

    function renderSelector() {
      if (!selectorEl) return;
      selectorEl.innerHTML = window.FUMETTI.map(function (f, idx) {
        var active = idx === currentComicIndex;
        return (
          '<button type="button" class="filter-btn" data-select-comic="' +
          idx +
          '" aria-pressed="' +
          (active ? "true" : "false") +
          '">' +
          escapeHtml(f.titolo) +
          "</button>"
        );
      }).join("");

      var btns = selectorEl.querySelectorAll("[data-select-comic]");
      for (var k = 0; k < btns.length; k++) {
        btns[k].addEventListener("click", function () {
          currentComicIndex = parseInt(this.getAttribute("data-select-comic"), 10) || 0;
          currentPageIndex = 0;
          zoomLevel = 1;
          renderSelector();
          renderPage();
        });
      }
    }

    function renderPage() {
      var comic = window.FUMETTI[currentComicIndex];
      var total = comic.tavole.length;
      if (currentPageIndex < 0) currentPageIndex = 0;
      if (currentPageIndex >= total) currentPageIndex = total - 1;
      var tavola = comic.tavole[currentPageIndex];

      if (titleEl) titleEl.textContent = comic.titolo;
      if (whyEl) whyEl.textContent = comic.perche;
      if (heroesEl) {
        heroesEl.innerHTML = comic.protagonisti
          .map(function (h) {
            return '<span class="badge badge--purple">' + escapeHtml(h) + "</span>";
          })
          .join("");
      }

      if (counterEl) {
        counterEl.textContent = "Pagina " + (currentPageIndex + 1) + " di " + total;
      }
      if (pageTitleEl) {
        pageTitleEl.textContent = tavola.titolo;
      }
      if (imgEl) {
        imgEl.src = joinRoot(root, tavola.immagine);
        imgEl.alt = tavola.alt;
      }
      if (altNoteEl) {
        altNoteEl.textContent = tavola.alt;
      }
      if (dialogueEl) {
        dialogueEl.textContent =
          currentLang === "en" && tavola.dialogo_en ? tavola.dialogo_en : tavola.dialogo_it;
        dialogueEl.setAttribute("lang", currentLang === "en" ? "en" : "it");
      }

      if (prevBtn) prevBtn.disabled = currentPageIndex === 0;
      if (nextBtn) nextBtn.disabled = currentPageIndex === total - 1;

      if (liveEl) {
        liveEl.textContent =
          comic.titolo + ", pagina " + (currentPageIndex + 1) + " di " + total + ": " + tavola.titolo;
      }

      applyZoom();
    }

    function goPrev() {
      if (currentPageIndex > 0) {
        currentPageIndex--;
        zoomLevel = 1;
        renderPage();
      }
    }

    function goNext() {
      var total = window.FUMETTI[currentComicIndex].tavole.length;
      if (currentPageIndex < total - 1) {
        currentPageIndex++;
        zoomLevel = 1;
        renderPage();
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", goPrev);
    if (nextBtn) nextBtn.addEventListener("click", goNext);

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", function () {
        zoomLevel = Math.min(1.8, Math.round((zoomLevel + 0.25) * 100) / 100);
        applyZoom();
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", function () {
        zoomLevel = Math.max(0.75, Math.round((zoomLevel - 0.25) * 100) / 100);
        applyZoom();
      });
    }
    if (zoomResetBtn) {
      zoomResetBtn.addEventListener("click", function () {
        zoomLevel = 1;
        applyZoom();
      });
    }

    if (langItBtn && langEnBtn) {
      langItBtn.addEventListener("click", function () {
        currentLang = "it";
        langItBtn.setAttribute("aria-pressed", "true");
        langEnBtn.setAttribute("aria-pressed", "false");
        renderPage();
      });
      langEnBtn.addEventListener("click", function () {
        currentLang = "en";
        langEnBtn.setAttribute("aria-pressed", "true");
        langItBtn.setAttribute("aria-pressed", "false");
        renderPage();
      });
    }

    /* Navigazione da tastiera (frecce sinistra / destra) */
    document.addEventListener("keydown", function (e) {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    });

    /* Supporto swipe su smartphone / tablet */
    var touchStartX = 0;
    stageEl.addEventListener(
      "touchstart",
      function (e) {
        if (e.changedTouches && e.changedTouches.length) {
          touchStartX = e.changedTouches[0].screenX;
        }
      },
      { passive: true }
    );
    stageEl.addEventListener(
      "touchend",
      function (e) {
        if (!e.changedTouches || !e.changedTouches.length) return;
        var diff = e.changedTouches[0].screenX - touchStartX;
        if (diff > 50) {
          goPrev();
        } else if (diff < -50) {
          goNext();
        }
      },
      { passive: true }
    );

    renderSelector();
    renderPage();
  }

  function init() {
    var root = document.body.getAttribute("data-root") || ".";
    initGalleryPage(root);
    initReaderPage(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
