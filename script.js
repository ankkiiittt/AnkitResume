(function () {
  var html = document.documentElement;
  var THEME_KEY = "theme";
  var LIGHT_BG = "#FFF9FA";
  var DARK_BG = "#050507";
  var themeMeta = document.getElementById("theme-color-meta");

  function getTheme() {
    return html.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(mode, persist) {
    var safeMode = mode === "dark" ? "dark" : "light";
    html.setAttribute("data-theme", safeMode);
    if (themeMeta) {
      themeMeta.setAttribute("content", safeMode === "dark" ? DARK_BG : LIGHT_BG);
    }
    if (persist) {
      try {
        window.localStorage.setItem(THEME_KEY, safeMode);
      } catch (e) {}
    }
  }

  applyTheme(getTheme(), false);

  if (window.addEventListener) {
    window.addEventListener("storage", function (ev) {
      if (ev && ev.key === THEME_KEY && (ev.newValue === "light" || ev.newValue === "dark")) {
        applyTheme(ev.newValue, false);
      }
    });
  }

  // Theme toggle button
  var themeBtn = document.querySelector('button[aria-label="Toggle color theme"]');
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = getTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  // Resume download links (close mobile drawer if open)
  var resumeBtns = document.querySelectorAll("[data-resume-btn]");
  for (var r = 0; r < resumeBtns.length; r++) {
    resumeBtns[r].addEventListener("click", function () {
      closeDrawer();
    });
  }

  // Mobile floating pill menu drawer
  var menuBtn = document.getElementById("pill-menu-btn");
  var drawer = document.getElementById("pill-drawer");

  function closeDrawer() {
    if (!drawer || !menuBtn) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var open = drawer.classList.contains("is-open");
      if (open) {
        closeDrawer();
      } else {
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
        menuBtn.setAttribute("aria-expanded", "true");
      }
    });

    var drawerLinks = drawer.querySelectorAll("a");
    for (var dl = 0; dl < drawerLinks.length; dl++) {
      drawerLinks[dl].addEventListener("click", closeDrawer);
    }

    document.addEventListener("click", function (ev) {
      if (
        drawer.classList.contains("is-open") &&
        !drawer.contains(ev.target) &&
        !menuBtn.contains(ev.target)
      ) {
        closeDrawer();
      }
    });
  }

  // Copy email button + toast notification
  var copyBtn = document.querySelector('button[aria-label="Copy email address"]');
  var statusRegion = document.querySelector('div[role="status"]');
  var EMAIL = "ankittkudas@gmail.com";
  var COPY_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="size-4"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
  var CHECK_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="size-4"><path stroke-linecap="round" stroke-linejoin="round" d="M20 6 9 17l-5-5"></path></svg>';

  var copyResetTimer = null;
  var prefersReducedMotion = false;
  try {
    prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  function nextFrame(cb) {
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(cb);
    } else {
      window.setTimeout(cb, 16);
    }
  }

  function showToast(message) {
    if (!statusRegion) return;
    var toast = document.createElement("div");
    toast.className = "rounded-md border border-border bg-foreground px-3 py-2 text-sm text-background";
    toast.style.pointerEvents = "auto";
    toast.style.cursor = "pointer";
    toast.textContent = message;

    var dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      if (prefersReducedMotion) {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
        return;
      }
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      window.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 180);
    }

    toast.addEventListener("click", dismiss);

    if (!prefersReducedMotion) {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition =
        "opacity 150ms cubic-bezier(0.4, 0, 0.2, 1), transform 150ms cubic-bezier(0.4, 0, 0.2, 1)";
    }

    statusRegion.appendChild(toast);

    if (!prefersReducedMotion) {
      nextFrame(function () {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
      });
    }

    window.setTimeout(dismiss, 2500);
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    if (area.setSelectionRange) {
      area.setSelectionRange(0, text.length);
    }
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function handleCopyResult(ok) {
    if (!copyBtn) return;
    if (ok) {
      copyBtn.innerHTML = CHECK_ICON;
      copyBtn.setAttribute("aria-label", "Email address copied");
      showToast("Email copied to clipboard");
      if (copyResetTimer) window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(function () {
        copyBtn.innerHTML = COPY_ICON;
        copyBtn.setAttribute("aria-label", "Copy email address");
      }, 2000);
    } else {
      showToast("Email: " + EMAIL);
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          var p = navigator.clipboard.writeText(EMAIL);
          if (p && typeof p.then === "function") {
            p.then(
              function () {
                handleCopyResult(true);
              },
              function () {
                handleCopyResult(fallbackCopy(EMAIL));
              }
            );
            return;
          }
        } catch (e) {}
      }
      handleCopyResult(fallbackCopy(EMAIL));
    });
  }

  // Experience vertical cards (click anywhere on the card header to expand/collapse)
  var expCards = document.querySelectorAll(".exp-card");
  for (var e = 0; e < expCards.length; e++) {
    (function (card) {
      var trigger = card.querySelector(".exp-trigger");
      var panel = card.querySelector(".exp-panel");
      if (!trigger || !panel) return;

      var extLinks = card.querySelectorAll(".exp-ext-link");
      for (var el = 0; el < extLinks.length; el++) {
        extLinks[el].addEventListener("click", function (ev) {
          ev.stopPropagation();
        });
      }

      trigger.addEventListener("click", function () {
        var next = !card.classList.contains("is-open");
        if (next) {
          card.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          panel.removeAttribute("inert");
          panel.setAttribute("aria-hidden", "false");
        } else {
          card.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
          panel.setAttribute("inert", "");
          panel.setAttribute("aria-hidden", "true");
        }
      });
    })(expCards[e]);
  }

  // Project detail popup modal (Image 2 split layout)
  var PROJECTS = {
    incidentiq: {
      category: "Enterprise · RAG · Event-Driven",
      title: "IncidentIQ — AI Incident Intelligence",
      subtitle: "Enterprise incident management platform with evidence-first RAG diagnostics, Kafka streaming & Keycloak OIDC.",
      overview:
        "Unifies OAuth2/OIDC security via Keycloak, high-concurrency incident lifecycle tracking, transactional outbox event streaming on Apache Kafka, authenticated real-time STOMP WebSocket alerts, and advisory-only RAG diagnostic hypotheses grounded in verified runbooks and postmortems.",
      status: "RAG · OAuth2/PKCE · Kafka",
      previewHtml: "<div class=\"pui-window\"><div class=\"pui-topbar\"><div class=\"pui-brand\"><span class=\"pui-avatar\"><svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 3.2L5 6.3V11.6C5 16.2 8 20.1 12 21.3C16 20.1 19 16.2 19 11.6V6.3L12 3.2Z\" stroke=\"currentColor\" stroke-width=\"1.6\" fill=\"var(--heading)\" fill-opacity=\"0.22\" stroke-linejoin=\"round\"/><path d=\"M7.5 12H10L11.4 8.8L13.4 14.8L14.7 12H16.5\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></span><div class=\"pui-title-wrap\"><span class=\"pui-name\">IncidentIQ</span><span class=\"pui-status\">Spring Boot · RAG</span></div></div><span class=\"pui-chip\">Java 21</span></div><div class=\"pui-query\"><div class=\"pui-query-meta\"><span>&#9679; Keycloak PKCE · STOMP WS</span></div><div class=\"pui-query-text\">Retrieving verified runbooks &amp; postmortems via pgvector.</div></div><div class=\"pui-reply\"><div class=\"pui-reply-head\">&#9679; Grounded Hypothesis</div><div class=\"pui-reply-text\">Advisory-only root-cause with SQL pre-retrieval RBAC &amp; Kafka outbox.</div><div class=\"pui-mini-tags\"><span>Kafka</span><span>Keycloak</span><span>pgvector</span></div></div></div>",
      features: [
        "Evidence-first RAG pipeline using PostgreSQL 16 + pgvector with SQL pre-retrieval role authorization (PUBLIC vs ENGINEERING)",
        "Keycloak 26 OAuth2/OIDC Authorization Code + PKCE (S256) with Spring Security JWKS validation and role mapping",
        "Transactional outbox relay streaming events to Apache Kafka KRaft with Redis 7 caching and graceful degradation",
        "Authenticated STOMP WebSocket broker routing targeted live alerts to responders, managers, and admins"
      ],
      tags: ["Java 21", "Spring Boot", "React", "TypeScript", "PostgreSQL", "pgvector", "Kafka", "Redis", "Keycloak", "Docker"],
      live: "",
      code: "https://github.com/ankkiiittt/IncidentIQ"
    },
    statementiq: {
      category: "FinTech · FastAPI · AI",
      title: "StatementIQ — Bank Statement Analyzer",
      subtitle: "AI-powered analyzer turning Indian PDF bank statements into reconciled, categorized transactions.",
      overview:
        "Converts text-based English/INR PDF bank statements across SBI, HDFC, ICICI, Union Bank, and more into verified transactions with automatic balance reconciliation, interactive inline edits, monochromatic Altair spending dashboards, and safe natural language exploration.",
      status: "Live · FastAPI · Streamlit",
      previewHtml: "<div class=\"pui-window\"><div class=\"pui-topbar\"><div class=\"pui-brand\"><span class=\"pui-avatar\"><svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"5\" y=\"3.5\" width=\"14\" height=\"17\" rx=\"2.4\" stroke=\"currentColor\" stroke-width=\"1.6\" fill=\"var(--heading)\" fill-opacity=\"0.2\"/><path d=\"M8.5 8.5H15.5M8.5 12H13.5\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><path d=\"M8.8 16.1L10.8 18L15.4 13.6\" stroke=\"#6EE7B7\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></span><div class=\"pui-title-wrap\"><span class=\"pui-name\">StatementIQ</span><span class=\"pui-status\">Reconciliation · Passed</span></div></div><span class=\"pui-chip\">FastAPI</span></div><div class=\"pui-query\"><div class=\"pui-query-meta\"><span>&#9679; PDF Parsed · 14 Categories</span></div><div class=\"pui-query-text\">Opening + Credits &minus; Debits == Closing Balance.</div></div><div class=\"pui-reply\"><div class=\"pui-reply-head\">&#9679; Balanced (&#8377;0.00 diff)</div><div class=\"pui-reply-text\">Altair insights &amp; typed QuerySpec chat across SBI, HDFC &amp; ICICI PDFs.</div><div class=\"pui-mini-tags\"><span>pdfplumber</span><span>SQLite</span><span>Streamlit</span></div></div></div>",
      features: [
        "Smart multi-layout PDF extraction via pdfplumber with cross-page overlap deduplication and zero-config heuristic parser",
        "Automatic balance reconciliation verifying Opening Balance + Credits − Debits == Closing Balance with diff badges",
        "Batched classification across 14 expense categories while preserving manual user edits and masking account numbers",
        "Conversational Ask Your Statements chat converting questions into strongly-typed QuerySpec filters (no raw SQL generation)"
      ],
      tags: ["Python", "FastAPI", "Pydantic", "Streamlit", "SQLite", "PostgreSQL", "Alembic", "pdfplumber", "Altair"],
      live: "https://statementiq.streamlit.app/",
      code: "https://github.com/ankkiiittt/StatementIQ"
    },
    stockhcla: {
      category: "Deep Learning · Quant ML",
      title: "HCLA Stock & Volatility Predictor",
      subtitle: "Hybrid CNN-LSTM Attention forecasting with VMD signal denoising and live news sentiment.",
      overview:
        "An AI-powered stock forecasting and volatility prediction dashboard combining a Hybrid CNN-LSTM Attention (HCLA) network with Variational Mode Decomposition denoising, multi-model benchmarking against Vanilla LSTM and ARIMA, and real-time Yahoo Finance news sentiment.",
      status: "Live · Deep Learning · Streamlit",
      previewHtml: "<div class=\"pui-window\"><div class=\"pui-topbar\"><div class=\"pui-brand\"><span class=\"pui-avatar\"><svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4 17.5L8.6 13L12.1 15.6L16.5 8.8L20 6.8\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4 17.5L8.6 13L12.1 15.6L16.5 8.8L20 6.8V19.5H4V17.5Z\" fill=\"var(--heading)\" fill-opacity=\"0.24\"/><circle cx=\"20\" cy=\"6.8\" r=\"2\" fill=\"#6EE7B7\"/></svg></span><div class=\"pui-title-wrap\"><span class=\"pui-name\">HCLA Predictor</span><span class=\"pui-status\">VMD · Conv1D-LSTM</span></div></div><span class=\"pui-chip\">21+ Indicators</span></div><div class=\"pui-query\"><div class=\"pui-query-meta\"><span>&#9679; 60-Day Window · Benchmark</span></div><div class=\"pui-query-text\">Comparing HCLA vs Vanilla LSTM &amp; ARIMA baseline.</div></div><div class=\"pui-reply\"><div class=\"pui-reply-head\">&#9679; 21-Day Forecast Ready</div><div class=\"pui-reply-text\">Evaluates R&sup2;, RMSE &amp; MDA with live Yahoo Finance VADER sentiment.</div><div class=\"pui-mini-tags\"><span>VMD</span><span>Plotly</span><span>VADER</span></div></div></div>",
      features: [
        "Hybrid Conv1D + LSTM + Custom Attention architecture with linear trend residual extrapolation",
        "Variational Mode Decomposition (VMD) noise filtering paired with 21+ technical indicators (SMA, EMA, RSI, MACD, Bollinger)",
        "Multi-model benchmarking comparing HCLA against Vanilla LSTM and ARIMA across R², RMSE, and Mean Directional Accuracy",
        "Interactive Plotly 21-trading-day future projection, VADER news sentiment scoring, and one-click Excel export"
      ],
      tags: ["Python", "Deep Learning", "CNN-LSTM", "VMD", "ARIMA", "yfinance", "VADER", "Plotly", "Streamlit"],
      live: "https://hcla-stock-predictor.streamlit.app",
      code: "https://github.com/ankkiiittt/StockMarketPredictorHCLA"
    },
    sortingviz: {
      category: "React · TypeScript · Algorithms",
      title: "Sorting Visualizer",
      subtitle: "Real-time interactive visualizer for classic sorting algorithms with speed control and color states.",
      overview:
        "Built with React 19, TypeScript, and Vite to demonstrate step-by-step sorting behavior with dynamic array generation, adjustable playback speed, and clear visual states highlighting active comparisons, swaps, and sorted elements.",
      status: "Live · React 19 · Netlify",
      previewHtml: "<div class=\"pui-window\"><div class=\"pui-topbar\"><div class=\"pui-brand\"><span class=\"pui-avatar\"><svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3.5\" y=\"13\" width=\"3.2\" height=\"7\" rx=\"1.1\" fill=\"var(--heading)\"/><rect x=\"8.2\" y=\"9\" width=\"3.2\" height=\"11\" rx=\"1.1\" fill=\"currentColor\" fill-opacity=\"0.88\"/><rect x=\"12.9\" y=\"11\" width=\"3.2\" height=\"9\" rx=\"1.1\" fill=\"var(--heading)\" fill-opacity=\"0.85\"/><rect x=\"17.6\" y=\"4.5\" width=\"3.2\" height=\"15.5\" rx=\"1.1\" fill=\"currentColor\"/></svg></span><div class=\"pui-title-wrap\"><span class=\"pui-name\">Sorting Visualizer</span><span class=\"pui-status\">React 19 · Vite</span></div></div><span class=\"pui-chip\">TypeScript</span></div><div class=\"pui-query\"><div class=\"pui-query-meta\"><span>&#9679; Real-Time Step Execution</span></div><div class=\"pui-query-text\">Dynamic arrays with speed slider &amp; live comparisons.</div></div><div class=\"pui-reply\"><div class=\"pui-reply-head\">&#9679; Color-Coded States</div><div class=\"pui-reply-text\">Highlights comparisons, swaps &amp; sorted positions step by step.</div><div class=\"pui-mini-tags\"><span>React</span><span>Vite</span><span>TS</span></div></div></div>",
      features: [
        "Dynamic random array bar generation scaled proportionally to integer values",
        "Adjustable visualization speed control for observing step-by-step algorithm execution",
        "Clear color-coded bar states distinguishing default, compared, swapped, and sorted elements",
        "Built with React 19, TypeScript, Vite, and deployed on Netlify"
      ],
      tags: ["React 19", "TypeScript", "Vite", "CSS3", "HTML5", "Algorithms"],
      live: "https://sorting-visualiizerr.netlify.app",
      code: "https://github.com/ankkiiittt/SortingVisualizerUpdated"
    }
  };

  var modalBackdrop = document.getElementById("proj-modal-backdrop");
  var modalClose = document.getElementById("proj-modal-close");
  var lastFocusedCard = null;

  function openProjectModal(key, triggerEl) {
    var data = PROJECTS[key];
    if (!data || !modalBackdrop) return;
    lastFocusedCard = triggerEl || null;

    document.getElementById("pm-category").textContent = data.category;
    document.getElementById("pm-title").textContent = data.title;
    document.getElementById("pm-subtitle").textContent = data.subtitle;
    document.getElementById("pm-overview").textContent = data.overview;
    var visualSlot = document.getElementById("pm-visual-slot");
    if (visualSlot) visualSlot.innerHTML = data.previewHtml;
    var statusEl = document.getElementById("pm-status");
    if (statusEl) statusEl.textContent = data.status || "";

    var featList = document.getElementById("pm-features");
    featList.innerHTML = "";
    for (var i = 0; i < data.features.length; i++) {
      var li = document.createElement("li");
      li.textContent = data.features[i];
      featList.appendChild(li);
    }

    var tagsWrap = document.getElementById("pm-tags");
    tagsWrap.innerHTML = "";
    for (var t = 0; t < data.tags.length; t++) {
      var span = document.createElement("span");
      span.className = "proj-tag";
      span.textContent = data.tags[t];
      tagsWrap.appendChild(span);
    }

    var liveBtn = document.getElementById("pm-live");
    var codeBtn = document.getElementById("pm-code");
    if (data.live) {
      liveBtn.href = data.live;
      liveBtn.style.display = "inline-flex";
    } else {
      liveBtn.style.display = "none";
    }
    if (data.code) {
      codeBtn.href = data.code;
      codeBtn.style.display = "inline-flex";
    } else {
      codeBtn.style.display = "none";
    }

    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains("is-open")) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedCard && lastFocusedCard.focus) {
      lastFocusedCard.focus();
    }
  }

  var projCards = document.querySelectorAll(".proj-card[data-project]");
  for (var p = 0; p < projCards.length; p++) {
    projCards[p].addEventListener("click", function () {
      openProjectModal(this.getAttribute("data-project"), this);
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (ev) {
      if (ev.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", function (ev) {
    var key = ev.key || ev.keyCode;
    if (key === "Escape" || key === 27) {
      closeProjectModal();
      closeDrawer();
    }
  });

  // Subtle cosmic space starfield (pure dots & circles + corner dot matrices)
  var spaceCanvas = document.getElementById("space-bg");
  if (spaceCanvas && spaceCanvas.getContext) {
    var ctx = spaceCanvas.getContext("2d");
    var stars = [];
    var width = 0;
    var height = 0;
    var rafId = null;

    function seededRandom(seed) {
      var s = seed % 2147483647;
      if (s <= 0) s += 2147483646;
      return function () {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
    }

    function buildField() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      spaceCanvas.width = Math.floor(width * dpr);
      spaceCanvas.height = Math.floor(height * dpr);
      spaceCanvas.style.width = width + "px";
      spaceCanvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var rand = seededRandom(4217);
      var count = Math.max(110, Math.min(220, Math.round((width * height) / 7200)));
      stars = [];
      for (var i = 0; i < count; i++) {
        var toneRoll = rand();
        var tone = toneRoll < 0.56 ? "white" : toneRoll < 0.8 ? "rose" : "gold";
        stars.push({
          x: rand() * width,
          y: rand() * height,
          r: 0.6 + rand() * rand() * 2.1,
          a: 0.24 + rand() * 0.58,
          phase: rand() * Math.PI * 2,
          speed: 0.45 + rand() * 0.9,
          tone: tone
        });
      }
    }

    function drawDotMatrix(startX, startY, cols, rows, gap, color, alpha) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          ctx.beginPath();
          ctx.arc(startX + c * gap, startY + r * gap, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function renderSpace(ts) {
      var t = (ts || 0) * 0.001;
      var dark = getTheme() === "dark";
      ctx.clearRect(0, 0, width, height);

      var palette = dark
        ? { white: "#FFF4EA", rose: "#C97A92", gold: "#E4C58D", matrix: "#C97A92" }
        : { white: "#8D5667", rose: "#A85D74", gold: "#9C7531", matrix: "#8D4D61" };

      var baseScale = dark ? 1 : 0.42;

      // Subtle corner dot matrices echoing the reference aesthetic
      if (width >= 768) {
        drawDotMatrix(28, 28, 5, 4, 16, palette.matrix, dark ? 0.18 : 0.12);
        drawDotMatrix(width - 28 - 4 * 16, height - 28 - 3 * 16, 5, 4, 16, palette.matrix, dark ? 0.16 : 0.11);
      }

      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var twinkle = prefersReducedMotion ? 1 : 0.62 + 0.38 * Math.sin(t * st.speed + st.phase);
        var alpha = st.a * twinkle * baseScale;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = palette[st.tone];
        ctx.globalAlpha = alpha;
        ctx.fill();

        if (dark && st.r > 1.35) {
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r * 2.8, 0, Math.PI * 2);
          ctx.globalAlpha = alpha * 0.18;
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderSpace);
      }
    }

    function startSpace() {
      buildField();
      if (rafId) window.cancelAnimationFrame(rafId);
      renderSpace(0);
    }

    startSpace();
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(startSpace, 120);
    });

    if (window.MutationObserver) {
      var obs = new MutationObserver(function () {
        if (prefersReducedMotion) renderSpace(0);
      });
      obs.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    }
  }
})();
