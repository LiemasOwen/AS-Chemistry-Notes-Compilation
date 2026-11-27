(function () {
  "use strict";

  const data = window.CHEM_DATA || {
    meta: {
      courseTitle: "Cambridge AS Level Chemistry",
      syllabusCode: "9701",
      studentName: "Owen",
      subtitle: "Notes & Past Paper Compilation",
      spotifyEmbedUrl: ""
    },
    chapters: [],
    pastPapers: [],
    aiLogs: [],
    youtubeResources: [],
    dataBooklet: {
      elements: [],
      constants: [],
      bondEnergies: [],
      irPeaks: [],
      qualitativeAnalysis: { cations: [], anions: [], gases: [] }
    },
    molecules: []
  };

  const STORAGE_KEYS = {
    theme: "chem9701_theme",
    scratchpad: "chem9701_scratchpad",
    streakCount: "chem9701_streak_count",
    streakDate: "chem9701_streak_date"
  };

  const state = {
    activeTab: "notes",
    activeStrand: "All",
    searchQuery: "",
    activePaperFilter: "All",
    activeYoutubeFilter: "All",
    activeBookletTab: "periodic",
    moleculeIndex: 0,
    moleculeViewMode: 0,
    timer: {
      durationSeconds: 1500,
      remainingSeconds: 1500,
      running: false,
      intervalId: null
    },
    noise: {
      ctx: null,
      source: null,
      gainNode: null,
      playing: false,
      mode: "white",
      volume: 0.35
    },
    modal: {
      isOpen: false,
      mode: null,
      title: "",
      pages: [],
      pageIndex: 0,
      lastFocusedEl: null
    }
  };

  const dom = {
    courseTitle: document.getElementById("course-title"),
    courseSubtitle: document.getElementById("course-subtitle"),
    syllabusBadge: document.getElementById("syllabus-badge"),
    studentPill: document.getElementById("student-pill"),
    statusStreakPill: document.getElementById("status-streak-pill"),
    footerStudent: document.getElementById("footer-student"),
    statChapters: document.getElementById("stat-chapters"),
    statPapers: document.getElementById("stat-papers"),
    spotifyIframe: document.getElementById("spotify-iframe"),

    tabButtons: Array.from(document.querySelectorAll(".tab-btn")),
    tabPanels: {
      notes: document.getElementById("panel-notes"),
      papers: document.getElementById("panel-papers"),
      ailogs: document.getElementById("panel-ailogs"),
      youtube: document.getElementById("panel-youtube")
    },

    strandFilters: document.getElementById("strand-filters"),
    notesSearch: document.getElementById("notes-search"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    notesCount: document.getElementById("notes-count"),
    notesGrid: document.getElementById("notes-grid"),
    notesEmpty: document.getElementById("notes-empty"),

    papersFilters: document.getElementById("papers-filters"),
    papersCount: document.getElementById("papers-count"),
    papersGrid: document.getElementById("papers-grid"),

    ailogGrid: document.getElementById("ailog-grid"),
    copyPromptBtn: document.getElementById("copy-prompt-btn"),
    aiCustomPrompt: document.getElementById("ai-custom-prompt"),

    youtubeFilters: document.getElementById("youtube-filters"),
    youtubeCount: document.getElementById("youtube-count"),
    youtubeGrid: document.getElementById("youtube-grid"),

    /* Left Study Desk Drawer */
    studyDeskToggle: document.getElementById("study-desk-toggle"),
    studyDeskDrawer: document.getElementById("study-desk-drawer"),
    studyDeskClose: document.getElementById("study-desk-close"),
    tintButtons: document.getElementById("tint-buttons"),
    timerDisplay: document.getElementById("timer-display"),
    timerPresets: document.getElementById("timer-presets"),
    timerStartBtn: document.getElementById("timer-start-btn"),
    timerResetBtn: document.getElementById("timer-reset-btn"),
    noiseModes: document.getElementById("noise-modes"),
    noiseToggleBtn: document.getElementById("noise-toggle-btn"),
    noiseVolume: document.getElementById("noise-volume"),
    studyScratchpad: document.getElementById("study-scratchpad"),
    padCopyBtn: document.getElementById("pad-copy-btn"),
    padClearBtn: document.getElementById("pad-clear-btn"),
    padSavedHint: document.getElementById("pad-saved-hint"),

    /* Right 9701 Data Booklet Drawer */
    dataBookletToggle: document.getElementById("data-booklet-toggle"),
    dataBookletDrawer: document.getElementById("data-booklet-drawer"),
    dataBookletClose: document.getElementById("data-booklet-close"),
    bookletTabs: document.getElementById("booklet-tabs"),
    bookletPanels: {
      periodic: document.getElementById("booklet-panel-periodic"),
      constants: document.getElementById("booklet-panel-constants"),
      ir: document.getElementById("booklet-panel-ir"),
      qual: document.getElementById("booklet-panel-qual")
    },
    inspectorSymbol: document.getElementById("inspector-symbol"),
    inspectorName: document.getElementById("inspector-name"),
    inspectorAr: document.getElementById("inspector-ar"),
    periodicGrid: document.getElementById("periodic-grid"),
    heavyElementsRow: document.getElementById("heavy-elements-row"),

    /* Footer Molecule Widget */
    moleculeWidget: document.getElementById("molecule-widget"),
    moleculeModeHint: document.getElementById("molecule-mode-hint"),
    shuffleMoleculeBtn: document.getElementById("shuffle-molecule-btn"),
    moleculeSvgWrap: document.getElementById("molecule-svg-wrap"),
    moleculePrimary: document.getElementById("molecule-primary"),
    moleculeSecondary: document.getElementById("molecule-secondary"),

    /* Resource Viewer Modal */
    modalOverlay: document.getElementById("resource-modal"),
    modalDialog: document.getElementById("modal-dialog"),
    modalTitle: document.getElementById("modal-title"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalOpenTab: document.getElementById("modal-open-tab"),
    modalCloseBtn: document.getElementById("modal-close-btn"),

    pdfViewerWrap: document.getElementById("pdf-viewer-wrap"),
    pdfIframe: document.getElementById("pdf-iframe"),

    imageReaderWrap: document.getElementById("image-reader-wrap"),
    imgPrevBtn: document.getElementById("img-prev-btn"),
    imgNextBtn: document.getElementById("img-next-btn"),
    imgPageCounter: document.getElementById("img-page-counter"),
    imgPageSelect: document.getElementById("img-page-select"),
    imageStage: document.getElementById("image-stage"),
    imageLoadingNote: document.getElementById("image-loading-note"),
    readerImage: document.getElementById("reader-image"),
    imageErrorBox: document.getElementById("image-error-box"),
    imageErrorDetail: document.getElementById("image-error-detail"),
    imageErrorLink: document.getElementById("image-error-link")
  };

  function safeReadStorage(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage errors under restricted privacy modes or file://
    }
  }

  function createEl(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (typeof textContent === "string") {
      el.textContent = textContent;
    }
    return el;
  }

  function createExternalLink(className, label, url) {
    const link = createEl("a", className, label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function setActivePill(container, selector, activeBtn) {
    Array.from(container.querySelectorAll(selector)).forEach(function (pill) {
      const active = pill === activeBtn;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function formatDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function getTimeSessionLabel(hour) {
    if (hour >= 5 && hour < 12) {
      return "Morning revision session";
    }
    if (hour >= 12 && hour < 17) {
      return "Afternoon study block";
    }
    if (hour >= 17 && hour < 21) {
      return "Evening consolidation";
    }
    return "Late-night revision mode";
  }

  function updateStreakAndStatus() {
    const now = new Date();
    const todayKey = formatDateKey(now);
    const yesterday = new Date(now.getTime() - 86400000);
    const yesterdayKey = formatDateKey(yesterday);

    const lastDate = safeReadStorage(STORAGE_KEYS.streakDate, "");
    let streak = parseInt(safeReadStorage(STORAGE_KEYS.streakCount, "0"), 10);
    if (isNaN(streak) || streak < 0) {
      streak = 0;
    }

    if (lastDate === todayKey) {
      if (streak === 0) {
        streak = 1;
      }
    } else if (lastDate === yesterdayKey) {
      streak += 1;
    } else {
      streak = 1;
    }

    safeWriteStorage(STORAGE_KEYS.streakDate, todayKey);
    safeWriteStorage(STORAGE_KEYS.streakCount, String(streak));

    const statusMsg = getTimeSessionLabel(now.getHours());
    const dayUnit = streak === 1 ? "day" : "days";
    if (dom.statusStreakPill) {
      dom.statusStreakPill.textContent = statusMsg + " \u2022 Study Streak: " + streak + " " + dayUnit;
    }
  }

  function hydrateHeader() {
    const meta = data.meta || {};
    if (meta.courseTitle) {
      dom.courseTitle.textContent = meta.courseTitle;
    }
    if (meta.subtitle) {
      dom.courseSubtitle.textContent = meta.subtitle;
    }
    if (meta.syllabusCode) {
      dom.syllabusBadge.textContent = "Syllabus " + meta.syllabusCode;
    }
    if (meta.studentName) {
      dom.studentPill.textContent = "Student: " + meta.studentName;
      dom.footerStudent.textContent = meta.studentName;
    }
    if (meta.spotifyEmbedUrl && dom.spotifyIframe) {
      dom.spotifyIframe.src = meta.spotifyEmbedUrl;
    }
    dom.statChapters.textContent = String((data.chapters || []).length);
    dom.statPapers.textContent = String((data.pastPapers || []).length);
    updateStreakAndStatus();
  }

  function switchTab(tabKey) {
    if (!dom.tabPanels[tabKey]) {
      return;
    }
    state.activeTab = tabKey;

    dom.tabButtons.forEach(function (btn) {
      const isSelected = btn.dataset.tab === tabKey;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", isSelected ? "true" : "false");
    });

    Object.keys(dom.tabPanels).forEach(function (key) {
      const panel = dom.tabPanels[key];
      const isVisible = key === tabKey;
      panel.hidden = !isVisible;
      panel.classList.toggle("is-active", isVisible);
    });
  }

  function getSortedChapters() {
    return (data.chapters || []).slice().sort(function (a, b) {
      return Number(a.topicNumber) - Number(b.topicNumber);
    });
  }

  function chapterMatches(chapter, strand, query) {
    if (strand !== "All" && chapter.strand !== strand) {
      return false;
    }
    if (!query) {
      return true;
    }
    const q = query.toLowerCase();
    const haystack = [
      chapter.topicNumber,
      "topic " + chapter.topicNumber,
      chapter.title,
      chapter.strand,
      chapter.summary,
      chapter.fileName || "",
      Array.isArray(chapter.keywords) ? chapter.keywords.join(" ") : ""
    ]
      .join(" ")
      .toLowerCase();

    return haystack.indexOf(q) !== -1;
  }

  function buildChapterCard(chapter) {
    const card = createEl("article", "resource-card");

    const top = createEl("div", "card-top");
    const metaRow = createEl("div", "card-meta-row");
    metaRow.appendChild(createEl("span", "topic-badge", "Topic " + chapter.topicNumber));
    metaRow.appendChild(createEl("span", "strand-label", chapter.strand));
    top.appendChild(metaRow);

    top.appendChild(createEl("h3", "card-title", chapter.title));
    top.appendChild(createEl("p", "card-summary", chapter.summary));

    if (chapter.type === "image-series" && Array.isArray(chapter.pages) && chapter.pages.length > 0) {
      const firstPage = chapter.pages[0].fileName;
      const lastPage = chapter.pages[chapter.pages.length - 1].fileName;
      const fileLabel = chapter.pages.length === 1 ? firstPage : firstPage + " \u2013 " + lastPage;
      top.appendChild(createEl("p", "card-file-ref", fileLabel));
    } else if (chapter.fileName) {
      top.appendChild(createEl("p", "card-file-ref", chapter.fileName));
    }

    const actions = createEl("div", "card-actions");

    if (chapter.type === "image-series") {
      const pageCount = Array.isArray(chapter.pages) ? chapter.pages.length : 0;
      const viewBtn = createEl(
        "button",
        "btn btn-primary",
        "View Notes (" + pageCount + (pageCount === 1 ? " Page)" : " Pages)")
      );
      viewBtn.type = "button";
      viewBtn.addEventListener("click", function () {
        openImageSeriesModal(
          "Topic " + chapter.topicNumber + ": " + chapter.title,
          chapter.strand + " \u2022 Handwritten Notes",
          chapter.pages || []
        );
      });
      actions.appendChild(viewBtn);
    } else if (Array.isArray(chapter.resources) && chapter.resources.length > 0) {
      chapter.resources.forEach(function (res) {
        const viewBtn = createEl("button", "btn btn-primary", res.label || "View Notes (PDF)");
        viewBtn.type = "button";
        viewBtn.addEventListener("click", function () {
          openPdfModal(
            "Topic " + chapter.topicNumber + ": " + chapter.title,
            res.fileName || chapter.strand,
            res.previewUrl,
            res.openUrl
          );
        });
        actions.appendChild(viewBtn);
      });
    } else {
      const viewBtn = createEl("button", "btn btn-primary", "View Notes (PDF)");
      viewBtn.type = "button";
      viewBtn.addEventListener("click", function () {
        openPdfModal(
          "Topic " + chapter.topicNumber + ": " + chapter.title,
          chapter.fileName || chapter.strand,
          chapter.previewUrl,
          chapter.openUrl
        );
      });
      actions.appendChild(viewBtn);
    }

    card.appendChild(top);
    card.appendChild(actions);
    return card;
  }

  function renderChapters() {
    const allChapters = getSortedChapters();
    const filtered = allChapters.filter(function (ch) {
      return chapterMatches(ch, state.activeStrand, state.searchQuery.trim());
    });

    dom.notesGrid.innerHTML = "";
    filtered.forEach(function (chapter) {
      dom.notesGrid.appendChild(buildChapterCard(chapter));
    });

    const total = allChapters.length;
    const shown = filtered.length;
    dom.notesCount.textContent = "Showing " + shown + " of " + total + " chapters";
    dom.notesEmpty.hidden = shown > 0;
    dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
  }

  function renderPastPapers() {
    const allPapers = data.pastPapers || [];
    const filtered = allPapers.filter(function (paper) {
      if (state.activePaperFilter === "All") {
        return true;
      }
      return paper.category === state.activePaperFilter;
    });

    dom.papersGrid.innerHTML = "";
    dom.papersCount.textContent = "Showing " + filtered.length + " of " + allPapers.length + " papers";

    filtered.forEach(function (paper) {
      const card = createEl("article", "resource-card");
      const top = createEl("div", "card-top");

      const metaRow = createEl("div", "card-meta-row");
      if (paper.isPrelim) {
        metaRow.appendChild(createEl("span", "prelim-badge", "Prelim"));
      } else {
        metaRow.appendChild(createEl("span", "topic-badge", paper.code));
      }
      metaRow.appendChild(createEl("span", "session-label", paper.session));
      top.appendChild(metaRow);

      top.appendChild(createEl("h3", "card-title", paper.title));
      const details = paper.variant ? paper.session + " \u2022 " + paper.variant : paper.session;
      top.appendChild(createEl("p", "card-subline", details));

      if (paper.note) {
        top.appendChild(createEl("p", "card-summary", paper.note));
      }
      if (paper.fileName) {
        top.appendChild(createEl("p", "card-file-ref", paper.fileName));
      }

      const actions = createEl("div", "card-actions");
      const viewBtn = createEl("button", "btn btn-primary", "View Paper (PDF)");
      viewBtn.type = "button";
      viewBtn.addEventListener("click", function () {
        openPdfModal(
          paper.isPrelim ? paper.title : paper.code + " \u2014 " + paper.title,
          paper.fileName || paper.session,
          paper.previewUrl,
          paper.openUrl
        );
      });

      const openLink = createExternalLink("btn btn-secondary", "Open in New Tab \u2197", paper.openUrl);
      actions.appendChild(viewBtn);
      actions.appendChild(openLink);

      card.appendChild(top);
      card.appendChild(actions);
      dom.papersGrid.appendChild(card);
    });
  }

  function renderAiLogs() {
    const logs = data.aiLogs || [];
    dom.ailogGrid.innerHTML = "";

    logs.forEach(function (group) {
      const card = createEl("article", "resource-card ailog-card");
      card.appendChild(createEl("h3", "ailog-title", group.title));

      const linksList = createEl("div", "ailog-links-list");
      (group.links || []).forEach(function (item) {
        const btnClass =
          group.links.length > 1
            ? "btn btn-secondary btn-sm ailog-link-item"
            : "btn btn-primary btn-sm ailog-link-item";
        linksList.appendChild(createExternalLink(btnClass, item.label + " \u2197", item.url));
      });

      card.appendChild(linksList);
      dom.ailogGrid.appendChild(card);
    });
  }

  function renderYoutubeResources() {
    const allVideos = data.youtubeResources || [];
    const filtered = allVideos.filter(function (video) {
      if (state.activeYoutubeFilter === "All") {
        return true;
      }
      return video.category === state.activeYoutubeFilter;
    });

    dom.youtubeGrid.innerHTML = "";
    dom.youtubeCount.textContent = "Showing " + filtered.length + " of " + allVideos.length + " videos";

    filtered.forEach(function (video) {
      const card = createEl("article", "resource-card");
      const top = createEl("div", "card-top");

      const metaRow = createEl("div", "card-meta-row");
      metaRow.appendChild(createEl("span", "topic-badge", video.topicBadge));
      if (video.category) {
        metaRow.appendChild(createEl("span", "category-badge", video.category));
      }
      top.appendChild(metaRow);

      top.appendChild(createEl("h3", "card-title", video.title));
      top.appendChild(createEl("p", "card-subline", "Channel: " + video.channel));

      const actions = createEl("div", "card-actions");
      actions.appendChild(createExternalLink("btn btn-primary", "Open on YouTube \u2197", video.url));

      card.appendChild(top);
      card.appendChild(actions);
      dom.youtubeGrid.appendChild(card);
    });
  }

  /* ================= Study Desk: Theme, Timer, Web Audio Noise, Scratchpad ================= */
  function applyTheme(themeName) {
    const valid = themeName === "sepia" || themeName === "slate" ? themeName : "cream";
    if (valid === "cream") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", valid);
    }
    safeWriteStorage(STORAGE_KEYS.theme, valid);

    if (dom.tintButtons) {
      Array.from(dom.tintButtons.querySelectorAll(".tint-btn")).forEach(function (btn) {
        const active = btn.dataset.theme === valid;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }
  }

  function formatTimer(totalSeconds) {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    const mm = String(mins).padStart(2, "0");
    const ss = String(secs).padStart(2, "0");
    if (hrs > 0) {
      return hrs + ":" + mm + ":" + ss;
    }
    return mm + ":" + ss;
  }

  function updateTimerDisplay() {
    if (dom.timerDisplay) {
      dom.timerDisplay.textContent = formatTimer(state.timer.remainingSeconds);
    }
  }

  function ensureAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }
    if (!state.noise.ctx) {
      state.noise.ctx = new AudioCtx();
    }
    if (state.noise.ctx.state === "suspended") {
      state.noise.ctx.resume();
    }
    return state.noise.ctx;
  }

  function playBellChime() {
    const ctx = ensureAudioContext();
    if (!ctx) {
      return;
    }
    const now = ctx.currentTime;
    const partials = [
      { freq: 523.25, gain: 0.22, dur: 1.6 },
      { freq: 659.25, gain: 0.16, dur: 1.8 },
      { freq: 1046.5, gain: 0.1, dur: 1.4 }
    ];
    partials.forEach(function (p, idx) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.freq, now + idx * 0.12);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(p.gain, now + idx * 0.12 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + p.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + p.dur + 0.05);
    });
  }

  function stopTimer() {
    if (state.timer.intervalId !== null) {
      window.clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.running = false;
    dom.timerStartBtn.textContent = "Start";
  }

  function toggleTimer() {
    if (state.timer.running) {
      stopTimer();
      return;
    }
    ensureAudioContext();
    if (state.timer.remainingSeconds <= 0) {
      state.timer.remainingSeconds = state.timer.durationSeconds;
    }
    state.timer.running = true;
    dom.timerStartBtn.textContent = "Pause";
    state.timer.intervalId = window.setInterval(function () {
      if (state.timer.remainingSeconds > 0) {
        state.timer.remainingSeconds -= 1;
        updateTimerDisplay();
      }
      if (state.timer.remainingSeconds <= 0) {
        stopTimer();
        playBellChime();
      }
    }, 1000);
  }

  function resetTimer() {
    stopTimer();
    state.timer.remainingSeconds = state.timer.durationSeconds;
    updateTimerDisplay();
  }

  function buildNoiseBuffer(ctx, mode) {
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const channel = buffer.getChannelData(0);

    if (mode === "brown") {
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        channel[i] = lastOut * 3.2;
      }
    } else if (mode === "rain") {
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let j = 0; j < length; j++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.95 * b2 + w * 0.048;
        const patter = Math.random() < 0.0025 ? (Math.random() - 0.5) * 0.45 : 0;
        channel[j] = (b0 + b1 + b2) * 0.42 + patter;
      }
    } else {
      for (let k = 0; k < length; k++) {
        channel[k] = (Math.random() * 2 - 1) * 0.35;
      }
    }
    return buffer;
  }

  function stopAmbientNoise() {
    if (state.noise.source) {
      try {
        state.noise.source.stop();
      } catch (e) {
        // Already stopped
      }
      state.noise.source.disconnect();
      state.noise.source = null;
    }
    state.noise.playing = false;
    dom.noiseToggleBtn.textContent = "Play Sound";
  }

  function startAmbientNoise() {
    const ctx = ensureAudioContext();
    if (!ctx) {
      return;
    }
    stopAmbientNoise();

    const source = ctx.createBufferSource();
    source.buffer = buildNoiseBuffer(ctx, state.noise.mode);
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    if (state.noise.mode === "brown") {
      filter.type = "lowpass";
      filter.frequency.value = 420;
    } else if (state.noise.mode === "rain") {
      filter.type = "bandpass";
      filter.frequency.value = 1200;
      filter.Q.value = 0.55;
    } else {
      filter.type = "lowpass";
      filter.frequency.value = 3200;
    }

    const gainNode = ctx.createGain();
    gainNode.gain.value = state.noise.volume * 0.35;

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    source.start();

    state.noise.source = source;
    state.noise.gainNode = gainNode;
    state.noise.playing = true;
    dom.noiseToggleBtn.textContent = "Stop Sound";
  }

  function initScratchpad() {
    const saved = safeReadStorage(STORAGE_KEYS.scratchpad, "");
    if (dom.studyScratchpad) {
      dom.studyScratchpad.value = saved;
    }
  }

  /* ================= Floating Drawers ================= */
  function toggleDrawer(drawerName, forceState) {
    const isLeft = drawerName === "left";
    const drawer = isLeft ? dom.studyDeskDrawer : dom.dataBookletDrawer;
    const toggleBtn = isLeft ? dom.studyDeskToggle : dom.dataBookletToggle;
    const shouldOpen = typeof forceState === "boolean" ? forceState : drawer.hidden;

    if (shouldOpen) {
      const otherDrawer = isLeft ? dom.dataBookletDrawer : dom.studyDeskDrawer;
      const otherBtn = isLeft ? dom.dataBookletToggle : dom.studyDeskToggle;
      otherDrawer.hidden = true;
      otherBtn.setAttribute("aria-expanded", "false");
    }

    drawer.hidden = !shouldOpen;
    toggleBtn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
  }

  /* ================= 9701 Data Booklet Drawer ================= */
  function selectPeriodicElement(elObj, allButtons) {
    dom.inspectorSymbol.textContent = elObj.sym;
    dom.inspectorName.textContent = elObj.z + " \u00b7 " + elObj.name;
    dom.inspectorAr.innerHTML = "Relative atomic mass A<sub>r</sub> = " + elObj.ar;
    allButtons.forEach(function (btn) {
      btn.classList.toggle("is-selected", Number(btn.dataset.z) === elObj.z);
    });
  }

  function renderDataBooklet() {
    const booklet = data.dataBooklet || {};
    const elements = booklet.elements || [];
    const mainElements = elements.filter(function (el) {
      return !el.heavy;
    });
    const heavyElements = elements.filter(function (el) {
      return el.heavy;
    });

    const allPtButtons = [];
    dom.periodicGrid.innerHTML = "";
    dom.heavyElementsRow.innerHTML = "";

    function makePtCell(elObj, useGridPos) {
      const btn = createEl("button", "pt-cell");
      btn.type = "button";
      btn.dataset.z = String(elObj.z);
      btn.title = elObj.name + " (Ar = " + elObj.ar + ")";
      if (useGridPos) {
        btn.style.gridColumn = String(elObj.col);
        btn.style.gridRow = String(elObj.row);
      }
      btn.appendChild(createEl("span", "pt-num", String(elObj.z)));
      btn.appendChild(createEl("span", "pt-sym", elObj.sym));
      btn.appendChild(createEl("span", "pt-ar", elObj.ar));
      btn.addEventListener("click", function () {
        selectPeriodicElement(elObj, allPtButtons);
      });
      allPtButtons.push(btn);
      return btn;
    }

    mainElements.forEach(function (elObj) {
      dom.periodicGrid.appendChild(makePtCell(elObj, true));
    });
    heavyElements.forEach(function (elObj) {
      dom.heavyElementsRow.appendChild(makePtCell(elObj, false));
    });

    const carbon = elements.find(function (el) {
      return el.z === 6;
    });
    if (carbon) {
      selectPeriodicElement(carbon, allPtButtons);
    }

    /* Constants & Bond Energies */
    const constPanel = dom.bookletPanels.constants;
    constPanel.innerHTML = "";
    const constCard = createEl("div", "booklet-card");
    constCard.appendChild(createEl("h3", "", "Important Constants (9701)"));
    const constTable = createEl("table", "booklet-table");
    constTable.innerHTML = "<thead><tr><th>Constant</th><th>Value</th></tr></thead><tbody></tbody>";
    const constBody = constTable.querySelector("tbody");
    (booklet.constants || []).forEach(function (item) {
      const tr = document.createElement("tr");
      tr.appendChild(createEl("td", "", item.name));
      tr.appendChild(createEl("td", "", item.value));
      constBody.appendChild(tr);
    });
    constCard.appendChild(constTable);
    constPanel.appendChild(constCard);

    const bondCard = createEl("div", "booklet-card");
    bondCard.appendChild(createEl("h3", "", "Average Bond Energies (kJ mol\u207b\u00b9)"));
    const bondTable = createEl("table", "booklet-table");
    bondTable.innerHTML = "<thead><tr><th>Bond</th><th>E / kJ mol\u207b\u00b9</th><th>Context</th></tr></thead><tbody></tbody>";
    const bondBody = bondTable.querySelector("tbody");
    (booklet.bondEnergies || []).forEach(function (b) {
      const tr = document.createElement("tr");
      tr.appendChild(createEl("td", "", b.bond));
      tr.appendChild(createEl("td", "", b.energy));
      tr.appendChild(createEl("td", "", b.note));
      bondBody.appendChild(tr);
    });
    bondCard.appendChild(bondTable);
    constPanel.appendChild(bondCard);

    /* IR Peaks */
    const irPanel = dom.bookletPanels.ir;
    irPanel.innerHTML = "";
    const irCard = createEl("div", "booklet-card");
    irCard.appendChild(createEl("h3", "", "Characteristic Infrared Absorptions"));
    const irTable = createEl("table", "booklet-table");
    irTable.innerHTML =
      "<thead><tr><th>Bond</th><th>Functional Groups</th><th>Wavenumber (cm\u207b\u00b9)</th><th>Appearance</th></tr></thead><tbody></tbody>";
    const irBody = irTable.querySelector("tbody");
    (booklet.irPeaks || []).forEach(function (peak) {
      const tr = document.createElement("tr");
      tr.appendChild(createEl("td", "", peak.bond));
      tr.appendChild(createEl("td", "", peak.group));
      tr.appendChild(createEl("td", "", peak.range));
      tr.appendChild(createEl("td", "", peak.appearance));
      irBody.appendChild(tr);
    });
    irCard.appendChild(irTable);
    irPanel.appendChild(irCard);

    /* Qualitative Analysis (Paper 3) */
    const qualPanel = dom.bookletPanels.qual;
    qualPanel.innerHTML = "";
    const qa = booklet.qualitativeAnalysis || {};

    const catCard = createEl("div", "booklet-card");
    catCard.appendChild(createEl("h3", "", "Cation Tests (Paper 3)"));
    const catTable = createEl("table", "booklet-table");
    catTable.innerHTML = "<thead><tr><th>Ion</th><th>With NaOH(aq)</th><th>With NH\u2083(aq)</th></tr></thead><tbody></tbody>";
    const catBody = catTable.querySelector("tbody");
    (qa.cations || []).forEach(function (row) {
      const tr = document.createElement("tr");
      tr.appendChild(createEl("td", "", row.ion));
      tr.appendChild(createEl("td", "", row.naoh));
      tr.appendChild(createEl("td", "", row.nh3));
      catBody.appendChild(tr);
    });
    catCard.appendChild(catTable);
    qualPanel.appendChild(catCard);

    const anCard = createEl("div", "booklet-card");
    anCard.appendChild(createEl("h3", "", "Anion Tests"));
    const anTable = createEl("table", "booklet-table");
    anTable.innerHTML = "<thead><tr><th>Ion</th><th>Test</th><th>Observation</th></tr></thead><tbody></tbody>";
    const anBody = anTable.querySelector("tbody");
    (qa.anions || []).forEach(function (row) {
      const tr = document.createElement("tr");
      tr.appendChild(createEl("td", "", row.ion));
      tr.appendChild(createEl("td", "", row.test));
      tr.appendChild(createEl("td", "", row.observation));
      anBody.appendChild(tr);
    });
    anCard.appendChild(anTable);
    qualPanel.appendChild(anCard);

    const gasCard = createEl("div", "booklet-card");
    gasCard.appendChild(createEl("h3", "", "Gas Tests"));
    const gasTable = createEl("table", "booklet-table");
    gasTable.innerHTML = "<thead><tr><th>Gas</th><th>Test</th><th>Observation</th></tr></thead><tbody></tbody>";
    const gasBody = gasTable.querySelector("tbody");
    (qa.gases || []).forEach(function (row) {
      const tr = document.createElement("tr");
      tr.appendChild(createEl("td", "", row.gas));
      tr.appendChild(createEl("td", "", row.test));
      tr.appendChild(createEl("td", "", row.observation));
      gasBody.appendChild(tr);
    });
    gasCard.appendChild(gasTable);
    qualPanel.appendChild(gasCard);
  }

  function switchBookletTab(tabName) {
    if (!dom.bookletPanels[tabName]) {
      return;
    }
    state.activeBookletTab = tabName;
    Array.from(dom.bookletTabs.querySelectorAll(".booklet-tab-btn")).forEach(function (btn) {
      const active = btn.dataset.bookletTab === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    Object.keys(dom.bookletPanels).forEach(function (key) {
      dom.bookletPanels[key].hidden = key !== tabName;
    });
  }

  /* ================= Footer Molecule of the Day (SVG Renderer) ================= */
  function renderMoleculeSvg(molecule) {
    const svgNS = "http://www.w3.org/2000/svg";
    dom.moleculeSvgWrap.innerHTML = "";
    if (!molecule || !Array.isArray(molecule.atoms) || molecule.atoms.length === 0) {
      return;
    }

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    molecule.atoms.forEach(function (a) {
      if (a.x < minX) minX = a.x;
      if (a.x > maxX) maxX = a.x;
      if (a.y < minY) minY = a.y;
      if (a.y > maxY) maxY = a.y;
    });

    const pad = 16;
    const vbX = minX - pad;
    const vbY = minY - pad;
    const vbW = Math.max(40, maxX - minX + pad * 2);
    const vbH = Math.max(30, maxY - minY + pad * 2);

    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "molecule-svg");
    svg.setAttribute("viewBox", vbX + " " + vbY + " " + vbW + " " + vbH);
    svg.setAttribute("aria-hidden", "true");

    function svgLine(x1, y1, x2, y2) {
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", x1.toFixed(1));
      line.setAttribute("y1", y1.toFixed(1));
      line.setAttribute("x2", x2.toFixed(1));
      line.setAttribute("y2", y2.toFixed(1));
      line.setAttribute("stroke", "var(--primary)");
      line.setAttribute("stroke-width", "1.7");
      line.setAttribute("stroke-linecap", "round");
      return line;
    }

    (molecule.bonds || []).forEach(function (b) {
      const a = molecule.atoms[b.from];
      const c = molecule.atoms[b.to];
      if (!a || !c) {
        return;
      }
      const dx = c.x - a.x;
      const dy = c.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;

      if (b.type === "double") {
        const off = 2.1;
        svg.appendChild(svgLine(a.x + nx * off, a.y + ny * off, c.x + nx * off, c.y + ny * off));
        svg.appendChild(svgLine(a.x - nx * off, a.y - ny * off, c.x - nx * off, c.y - ny * off));
      } else if (b.type === "triple") {
        const off3 = 2.6;
        svg.appendChild(svgLine(a.x, a.y, c.x, c.y));
        svg.appendChild(svgLine(a.x + nx * off3, a.y + ny * off3, c.x + nx * off3, c.y + ny * off3));
        svg.appendChild(svgLine(a.x - nx * off3, a.y - ny * off3, c.x - nx * off3, c.y - ny * off3));
      } else {
        svg.appendChild(svgLine(a.x, a.y, c.x, c.y));
      }
    });

    (molecule.rings || []).forEach(function (ring) {
      const circle = document.createElementNS(svgNS, "circle");
      circle.setAttribute("cx", ring.cx.toFixed(1));
      circle.setAttribute("cy", ring.cy.toFixed(1));
      circle.setAttribute("r", ring.r.toFixed(1));
      circle.setAttribute("fill", "none");
      circle.setAttribute("stroke", "var(--primary)");
      circle.setAttribute("stroke-width", "1.4");
      svg.appendChild(circle);
    });

    molecule.atoms.forEach(function (atom) {
      if (!atom.label) {
        return;
      }
      const bg = document.createElementNS(svgNS, "circle");
      bg.setAttribute("cx", atom.x.toFixed(1));
      bg.setAttribute("cy", atom.y.toFixed(1));
      bg.setAttribute("r", atom.label.length > 2 ? "7.2" : "5.6");
      bg.setAttribute("fill", "var(--bg-surface)");
      svg.appendChild(bg);

      const text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", atom.x.toFixed(1));
      text.setAttribute("y", (atom.y + 3.2).toFixed(1));
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("font-size", atom.label.length > 2 ? "7.8" : "9");
      text.setAttribute("font-weight", "700");
      text.setAttribute("font-family", "-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif");
      text.setAttribute("fill", "var(--text-body)");
      text.textContent = atom.label;
      svg.appendChild(text);
    });

    dom.moleculeSvgWrap.appendChild(svg);
  }

  function renderMoleculeWidget() {
    const pool = data.molecules || [];
    if (!pool.length) {
      return;
    }
    const molObj = pool[state.moleculeIndex % pool.length];
    renderMoleculeSvg(molObj);

    if (state.moleculeViewMode === 0) {
      dom.moleculeModeHint.textContent = "1/3 \u2022 Skeletal Formula & Common Name (Click to toggle)";
      dom.moleculePrimary.textContent = molObj.name;
      dom.moleculeSecondary.textContent = "Formula: " + molObj.formula + " \u2022 Click card for IUPAC name";
    } else if (state.moleculeViewMode === 1) {
      dom.moleculeModeHint.textContent = "2/3 \u2022 IUPAC Name & Formula (Click to toggle)";
      dom.moleculePrimary.textContent = molObj.iupac;
      dom.moleculeSecondary.textContent = "Molecular Formula: " + molObj.formula + " (" + molObj.name + ")";
    } else {
      dom.moleculeModeHint.textContent = "3/3 \u2022 AS Chemistry Note (Click to toggle)";
      dom.moleculePrimary.textContent = molObj.name + " (" + molObj.formula + ")";
      dom.moleculeSecondary.textContent = molObj.note;
    }
  }

  function initMoleculeOfTheDay() {
    const pool = data.molecules || [];
    if (!pool.length) {
      return;
    }
    const now = new Date();
    const seed = now.getFullYear() * 366 + (now.getMonth() + 1) * 31 + now.getDate();
    state.moleculeIndex = seed % pool.length;
    state.moleculeViewMode = 0;
    renderMoleculeWidget();
  }

  /* ================= Resource Viewer Modal ================= */
  function openModalBase(title, subtitle) {
    state.modal.lastFocusedEl = document.activeElement;
    state.modal.isOpen = true;
    state.modal.title = title;

    dom.modalTitle.textContent = title;
    dom.modalSubtitle.textContent = subtitle || "";
    dom.modalSubtitle.hidden = !subtitle;

    document.body.classList.add("modal-open");
    dom.modalOverlay.hidden = false;
    dom.modalCloseBtn.focus();
  }

  function openPdfModal(title, subtitle, previewUrl, openUrl) {
    state.modal.mode = "pdf";
    state.modal.pages = [];
    state.modal.pageIndex = 0;

    dom.imageReaderWrap.hidden = true;
    dom.pdfViewerWrap.hidden = false;
    dom.pdfIframe.src = previewUrl;
    dom.modalOpenTab.href = openUrl;
    dom.modalOpenTab.textContent = "Open in New Tab \u2197";

    openModalBase(title, subtitle);
  }

  function openImageSeriesModal(title, subtitle, pages) {
    if (!Array.isArray(pages) || pages.length === 0) {
      return;
    }

    state.modal.mode = "image-series";
    state.modal.pages = pages;
    state.modal.pageIndex = 0;

    dom.pdfViewerWrap.hidden = true;
    dom.pdfIframe.src = "about:blank";
    dom.imageReaderWrap.hidden = false;
    dom.modalOpenTab.textContent = "Open Current Page in New Tab \u2197";

    dom.imgPageSelect.innerHTML = "";
    pages.forEach(function (pageObj, index) {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = pageObj.label || "Page " + (index + 1);
      dom.imgPageSelect.appendChild(option);
    });

    openModalBase(title, subtitle);
    renderImagePage(0);
  }

  function renderImagePage(index) {
    const pages = state.modal.pages;
    if (!pages.length) {
      return;
    }

    const clampedIndex = Math.max(0, Math.min(index, pages.length - 1));
    state.modal.pageIndex = clampedIndex;
    const currentPage = pages[clampedIndex];

    dom.imgPageCounter.textContent = "Page " + (clampedIndex + 1) + " of " + pages.length;
    dom.imgPrevBtn.disabled = clampedIndex === 0;
    dom.imgNextBtn.disabled = clampedIndex === pages.length - 1;
    dom.imgPageSelect.value = String(clampedIndex);

    dom.modalOpenTab.href = currentPage.openUrl;
    dom.modalSubtitle.textContent =
      (currentPage.label ? currentPage.label + " \u2022 " : "") + (currentPage.fileName || "");
    dom.modalSubtitle.hidden = !dom.modalSubtitle.textContent;

    dom.imageErrorBox.hidden = true;
    dom.imageLoadingNote.hidden = false;
    dom.readerImage.hidden = false;
    dom.readerImage.alt = state.modal.title + " \u2014 Page " + (clampedIndex + 1);
    dom.readerImage.src = currentPage.previewUrl;
    dom.imageStage.scrollTop = 0;
  }

  function closeModal() {
    if (!state.modal.isOpen) {
      return;
    }
    state.modal.isOpen = false;
    state.modal.mode = null;
    state.modal.pages = [];
    state.modal.pageIndex = 0;

    dom.modalOverlay.hidden = true;
    dom.pdfIframe.src = "about:blank";
    dom.readerImage.removeAttribute("src");
    document.body.classList.remove("modal-open");

    if (state.modal.lastFocusedEl && typeof state.modal.lastFocusedEl.focus === "function") {
      state.modal.lastFocusedEl.focus();
    }
  }

  function copyTextWithFeedback(text, buttonEl, defaultLabel) {
    if (!text) {
      return;
    }

    function showFeedback() {
      buttonEl.textContent = "Copied!";
      window.setTimeout(function () {
        buttonEl.textContent = defaultLabel;
      }, 1800);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(showFeedback).catch(function () {
        fallbackCopyText(text);
        showFeedback();
      });
    } else {
      fallbackCopyText(text);
      showFeedback();
    }
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  function bindEvents() {
    dom.tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.dataset.tab);
      });
    });

    dom.strandFilters.addEventListener("click", function (event) {
      const btn = event.target.closest(".filter-pill");
      if (!btn) {
        return;
      }
      state.activeStrand = btn.dataset.strand;
      setActivePill(dom.strandFilters, ".filter-pill", btn);
      renderChapters();
    });

    dom.papersFilters.addEventListener("click", function (event) {
      const btn = event.target.closest(".filter-pill");
      if (!btn) {
        return;
      }
      state.activePaperFilter = btn.dataset.paperFilter;
      setActivePill(dom.papersFilters, ".filter-pill", btn);
      renderPastPapers();
    });

    dom.youtubeFilters.addEventListener("click", function (event) {
      const btn = event.target.closest(".filter-pill");
      if (!btn) {
        return;
      }
      state.activeYoutubeFilter = btn.dataset.ytFilter;
      setActivePill(dom.youtubeFilters, ".filter-pill", btn);
      renderYoutubeResources();
    });

    dom.notesSearch.addEventListener("input", function () {
      state.searchQuery = dom.notesSearch.value;
      renderChapters();
    });

    dom.clearSearchBtn.addEventListener("click", function () {
      state.searchQuery = "";
      dom.notesSearch.value = "";
      renderChapters();
      dom.notesSearch.focus();
    });

    dom.resetFiltersBtn.addEventListener("click", function () {
      state.activeStrand = "All";
      state.searchQuery = "";
      dom.notesSearch.value = "";
      const allPill = dom.strandFilters.querySelector('[data-strand="All"]');
      if (allPill) {
        setActivePill(dom.strandFilters, ".filter-pill", allPill);
      }
      renderChapters();
    });

    if (dom.copyPromptBtn && dom.aiCustomPrompt) {
      dom.copyPromptBtn.addEventListener("click", function () {
        copyTextWithFeedback(dom.aiCustomPrompt.textContent.trim(), dom.copyPromptBtn, "Copy Prompt");
      });
    }

    /* Study Desk Drawer & Tools */
    dom.studyDeskToggle.addEventListener("click", function () {
      toggleDrawer("left");
    });
    dom.studyDeskClose.addEventListener("click", function () {
      toggleDrawer("left", false);
    });

    dom.tintButtons.addEventListener("click", function (event) {
      const btn = event.target.closest(".tint-btn");
      if (!btn) {
        return;
      }
      applyTheme(btn.dataset.theme);
    });

    dom.timerPresets.addEventListener("click", function (event) {
      const btn = event.target.closest(".filter-pill");
      if (!btn) {
        return;
      }
      const secs = parseInt(btn.dataset.seconds, 10);
      if (!isNaN(secs)) {
        stopTimer();
        state.timer.durationSeconds = secs;
        state.timer.remainingSeconds = secs;
        updateTimerDisplay();
        setActivePill(dom.timerPresets, ".filter-pill", btn);
      }
    });

    dom.timerStartBtn.addEventListener("click", toggleTimer);
    dom.timerResetBtn.addEventListener("click", resetTimer);

    dom.noiseModes.addEventListener("click", function (event) {
      const btn = event.target.closest(".filter-pill");
      if (!btn) {
        return;
      }
      state.noise.mode = btn.dataset.noise;
      setActivePill(dom.noiseModes, ".filter-pill", btn);
      if (state.noise.playing) {
        startAmbientNoise();
      }
    });

    dom.noiseToggleBtn.addEventListener("click", function () {
      if (state.noise.playing) {
        stopAmbientNoise();
      } else {
        startAmbientNoise();
      }
    });

    dom.noiseVolume.addEventListener("input", function () {
      state.noise.volume = Number(dom.noiseVolume.value) / 100;
      if (state.noise.gainNode && state.noise.ctx) {
        state.noise.gainNode.gain.setValueAtTime(state.noise.volume * 0.35, state.noise.ctx.currentTime);
      }
    });

    dom.studyScratchpad.addEventListener("input", function () {
      safeWriteStorage(STORAGE_KEYS.scratchpad, dom.studyScratchpad.value);
      dom.padSavedHint.textContent = "Saved";
    });

    dom.padCopyBtn.addEventListener("click", function () {
      copyTextWithFeedback(dom.studyScratchpad.value, dom.padCopyBtn, "Copy Notes");
    });

    dom.padClearBtn.addEventListener("click", function () {
      dom.studyScratchpad.value = "";
      safeWriteStorage(STORAGE_KEYS.scratchpad, "");
      dom.padSavedHint.textContent = "Cleared";
    });

    /* Right 9701 Data Booklet Drawer */
    dom.dataBookletToggle.addEventListener("click", function () {
      toggleDrawer("right");
    });
    dom.dataBookletClose.addEventListener("click", function () {
      toggleDrawer("right", false);
    });

    dom.bookletTabs.addEventListener("click", function (event) {
      const btn = event.target.closest(".booklet-tab-btn");
      if (!btn) {
        return;
      }
      switchBookletTab(btn.dataset.bookletTab);
    });

    /* Molecule of the Day */
    dom.moleculeWidget.addEventListener("click", function () {
      state.moleculeViewMode = (state.moleculeViewMode + 1) % 3;
      renderMoleculeWidget();
    });

    dom.moleculeWidget.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        state.moleculeViewMode = (state.moleculeViewMode + 1) % 3;
        renderMoleculeWidget();
      }
    });

    dom.shuffleMoleculeBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      const pool = data.molecules || [];
      if (pool.length <= 1) {
        return;
      }
      let nextIdx = state.moleculeIndex;
      while (nextIdx === state.moleculeIndex) {
        nextIdx = Math.floor(Math.random() * pool.length);
      }
      state.moleculeIndex = nextIdx;
      renderMoleculeWidget();
    });

    /* Resource Modal */
    dom.modalCloseBtn.addEventListener("click", closeModal);

    dom.modalOverlay.addEventListener("click", function (event) {
      if (event.target === dom.modalOverlay) {
        closeModal();
      }
    });

    dom.imgPrevBtn.addEventListener("click", function () {
      renderImagePage(state.modal.pageIndex - 1);
    });

    dom.imgNextBtn.addEventListener("click", function () {
      renderImagePage(state.modal.pageIndex + 1);
    });

    dom.imgPageSelect.addEventListener("change", function () {
      renderImagePage(Number(dom.imgPageSelect.value));
    });

    dom.readerImage.addEventListener("load", function () {
      dom.imageLoadingNote.hidden = true;
      dom.imageErrorBox.hidden = true;
      dom.readerImage.hidden = false;
    });

    dom.readerImage.addEventListener("error", function () {
      dom.imageLoadingNote.hidden = true;
      dom.readerImage.hidden = true;
      const currentPage = state.modal.pages[state.modal.pageIndex];
      const fileName = currentPage && currentPage.fileName ? currentPage.fileName : "this page";
      dom.imageErrorDetail.textContent =
        "Ensure the Google Drive file for " +
        fileName +
        " is shared as \"Anyone with the link can view\", or open it directly in a new tab.";
      dom.imageErrorLink.href = currentPage ? currentPage.openUrl : "#";
      dom.imageErrorBox.hidden = false;
    });

    document.addEventListener("keydown", function (event) {
      if (state.modal.isOpen) {
        if (event.key === "Escape") {
          event.preventDefault();
          closeModal();
          return;
        }
        if (state.modal.mode === "image-series") {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            renderImagePage(state.modal.pageIndex - 1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            renderImagePage(state.modal.pageIndex + 1);
          }
        }
        return;
      }

      if (event.key === "Escape") {
        if (!dom.studyDeskDrawer.hidden) {
          toggleDrawer("left", false);
        }
        if (!dom.dataBookletDrawer.hidden) {
          toggleDrawer("right", false);
        }
      }
    });
  }

  function init() {
    applyTheme(safeReadStorage(STORAGE_KEYS.theme, "cream"));
    hydrateHeader();
    renderChapters();
    renderPastPapers();
    renderAiLogs();
    renderYoutubeResources();
    renderDataBooklet();
    initScratchpad();
    updateTimerDisplay();
    initMoleculeOfTheDay();
    bindEvents();
  }

  init();
})();
