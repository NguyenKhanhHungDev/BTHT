(() => {
  "use strict";

  const STORAGE_KEY = "win_ad_study_v3";
  const LEGACY_KEYS = ["win_ad_study_v2", "win_ad_study_v1"];
  const SPRINT_SIZE = 10;

  const TOPICS = window.STUDY_TOPICS || [];
  const ALL_QUESTIONS = window.STUDY_QUESTIONS || [];
  const KNOWLEDGE = window.STUDY_KNOWLEDGE || { globalCheat: {}, topics: {} };
  const TOPIC_MAP = new Map(TOPICS.map(t => [t.id, t]));

  const state = {
    mode: "sprint",        // "guide" | "pairs" | "sprint" | "flashcard" | "list"
    topicId: 0,            // 0 = all topics, 1..10
    filter: "all",         // "all" | "unseen" | "learning" | "wrong" | "starred"
    search: "",
    shuffle: false,
    maskPairs: false,
    maskCheat: false,
    revealAllList: true,
    flashShowOpts: false,
    soundOn: true,
    theme: "light",
    streak: 0,

    // Sprint (10-question micro-rounds with auto re-queue)
    roundIdx: 0,
    sprintQueue: [],       // [{ q, isRequeue, result, choice }]
    sprintPos: 0,
    sprintDone: false,

    // Flashcard
    flashIdx: 0,
    flipped: false,

    // Persisted mastery: { [id]: -1 (wrong) | 1 (learning 1x) | 2 (solid 2x+) }
    mastery: {},
    starred: {},
    shuffledOrder: null
  };

  // DOM Cache
  const el = {
    topicList: document.getElementById("topicList"),
    modeTabs: document.querySelectorAll(".mode-tab"),
    stageToolbar: document.getElementById("stageToolbar"),
    filterChips: document.querySelectorAll("[data-filter]"),
    searchInput: document.getElementById("searchInput"),
    btnShuffle: document.getElementById("btnShuffle"),
    btnToggleSound: document.getElementById("btnToggleSound"),
    soundIcon: document.getElementById("soundIcon"),
    btnToggleTheme: document.getElementById("btnToggleTheme"),
    themeIcon: document.getElementById("themeIcon"),
    btnOpenMap: document.getElementById("btnOpenMap"),
    btnCloseMap: document.getElementById("btnCloseMap"),
    btnResetProgress: document.getElementById("btnResetProgress"),
    mapBackdrop: document.getElementById("mapBackdrop"),
    mapGrid: document.getElementById("mapGrid"),

    // Tri-segment Mastery Progress & Stats
    progressTrack: document.getElementById("progressTrack"),
    progressSolid: document.getElementById("progressSolid"),
    progressLearning: document.getElementById("progressLearning"),
    progressWrong: document.getElementById("progressWrong"),
    statSolid: document.getElementById("statSolid"),
    statLearn: document.getElementById("statLearn"),
    statWrong: document.getElementById("statWrong"),
    statStreak: document.getElementById("statStreak"),
    statStarInline: document.getElementById("statStarInline"),

    // Topic 30s Banner
    primeBanner: document.getElementById("primeBanner"),
    primeBadge: document.getElementById("primeBadge"),
    primeTitle: document.getElementById("primeTitle"),
    primeText: document.getElementById("primeText"),
    btnOpenTopicGuide: document.getElementById("btnOpenTopicGuide"),

    // Empty State
    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyDesc: document.getElementById("emptyDesc"),
    btnClearFilter: document.getElementById("btnClearFilter"),

    // Mode 0: Guide & Traps
    guideStage: document.getElementById("guideStage"),

    // Mode 1: Memory Pairs
    pairsStage: document.getElementById("pairsStage"),
    pairsSummary: document.getElementById("pairsSummary"),
    btnToggleMaskPairs: document.getElementById("btnToggleMaskPairs"),
    pairsGrid: document.getElementById("pairsGrid"),

    // Mode 2: Sprint 10 Questions
    sprintStage: document.getElementById("sprintStage"),
    btnPrevRound: document.getElementById("btnPrevRound"),
    btnNextRound: document.getElementById("btnNextRound"),
    sprintRoundLabel: document.getElementById("sprintRoundLabel"),
    sprintDots: document.getElementById("sprintDots"),
    quizCard: document.getElementById("quizCard"),
    quizAccentStrip: document.getElementById("quizAccentStrip"),
    quizCounter: document.getElementById("quizCounter"),
    quizTopicTag: document.getElementById("quizTopicTag"),
    quizMasteryBadge: document.getElementById("quizMasteryBadge"),
    quizRequeueBadge: document.getElementById("quizRequeueBadge"),
    btnSpeakQuiz: document.getElementById("btnSpeakQuiz"),
    quizStarBtn: document.getElementById("quizStarBtn"),
    quizQuestion: document.getElementById("quizQuestion"),
    quizOptions: document.getElementById("quizOptions"),
    quizFeedback: document.getElementById("quizFeedback"),
    feedbackStatus: document.getElementById("feedbackStatus"),
    quizFormulaCue: document.getElementById("quizFormulaCue"),
    quizFormulaAnchor: document.getElementById("quizFormulaAnchor"),
    quizTip: document.getElementById("quizTip"),
    quizExplain: document.getElementById("quizExplain"),
    btnPrevQuiz: document.getElementById("btnPrevQuiz"),
    btnPeekAnswer: document.getElementById("btnPeekAnswer"),
    btnNextQuiz: document.getElementById("btnNextQuiz"),

    sprintSummary: document.getElementById("sprintSummary"),
    summaryTitle: document.getElementById("summaryTitle"),
    summarySub: document.getElementById("summarySub"),
    sumRight: document.getElementById("sumRight"),
    sumRetry: document.getElementById("sumRetry"),
    summaryRecap: document.getElementById("summaryRecap"),
    summaryRecapList: document.getElementById("summaryRecapList"),
    btnRetryRound: document.getElementById("btnRetryRound"),
    btnGoNextRound: document.getElementById("btnGoNextRound"),

    // Mode 3: Flashcard
    flashStage: document.getElementById("flashStage"),
    flashCounter: document.getElementById("flashCounter"),
    flashTopicTag: document.getElementById("flashTopicTag"),
    flashMasteryBadge: document.getElementById("flashMasteryBadge"),
    chkFlashShowOpts: document.getElementById("chkFlashShowOpts"),
    btnSpeakFlash: document.getElementById("btnSpeakFlash"),
    flashStarBtn: document.getElementById("flashStarBtn"),
    flashCard: document.getElementById("flashCard"),
    flashQuestion: document.getElementById("flashQuestion"),
    flashChoices: document.getElementById("flashChoices"),
    flashFormulaCue: document.getElementById("flashFormulaCue"),
    flashFormulaAnchor: document.getElementById("flashFormulaAnchor"),
    flashAnswer: document.getElementById("flashAnswer"),
    flashTip: document.getElementById("flashTip"),
    flashExplain: document.getElementById("flashExplain"),
    btnPrevFlash: document.getElementById("btnPrevFlash"),
    btnNextFlash: document.getElementById("btnNextFlash"),
    btnFlashAgain: document.getElementById("btnFlashAgain"),
    btnFlashHard: document.getElementById("btnFlashHard"),
    btnFlashGood: document.getElementById("btnFlashGood"),

    // Mode 4: List
    listStage: document.getElementById("listStage"),
    listSummary: document.getElementById("listSummary"),
    btnToggleRevealAll: document.getElementById("btnToggleRevealAll"),
    studyList: document.getElementById("studyList")
  };

  // --- Persistence (seamlessly migrates v1/v2 status into 3-tier mastery) ---
  function loadState() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.mastery && typeof saved.mastery === "object") state.mastery = saved.mastery;
        if (saved.starred && typeof saved.starred === "object") state.starred = saved.starred;
        if (saved.theme === "dark" || saved.theme === "light") state.theme = saved.theme;
        if (typeof saved.streak === "number") state.streak = saved.streak;
        if (typeof saved.soundOn === "boolean") state.soundOn = saved.soundOn;
        return;
      }
      for (const k of LEGACY_KEYS) {
        raw = localStorage.getItem(k);
        if (!raw) continue;
        const old = JSON.parse(raw);
        if (old.status && typeof old.status === "object") {
          for (const [id, v] of Object.entries(old.status)) {
            if (v === "ok") state.mastery[id] = 1;
            else if (v === "wrong") state.mastery[id] = -1;
          }
        }
        if (old.starred && typeof old.starred === "object") state.starred = old.starred;
        if (old.theme === "dark" || old.theme === "light") state.theme = old.theme;
        if (typeof old.streak === "number") state.streak = old.streak;
        if (typeof old.soundOn === "boolean") state.soundOn = old.soundOn;
        break;
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mastery: state.mastery,
        starred: state.starred,
        theme: state.theme,
        streak: state.streak,
        soundOn: state.soundOn
      }));
    } catch (_) {}
  }

  function getMastery(id) {
    return state.mastery[id] || 0;
  }

  function promoteMastery(id) {
    const cur = getMastery(id);
    if (cur <= 0) state.mastery[id] = 1;
    else state.mastery[id] = 2;
  }

  function renderMasteryPill(pillEl, id) {
    const lv = getMastery(id);
    pillEl.className = "mastery-pill";
    if (lv >= 2) {
      pillEl.classList.add("lv-solid");
      pillEl.textContent = "✓ Thuộc chắc";
    } else if (lv === 1) {
      pillEl.classList.add("lv-learn");
      pillEl.textContent = "🌱 Đang nhớ (1/2)";
    } else if (lv === -1) {
      pillEl.classList.add("lv-wrong");
      pillEl.textContent = "🔁 Cần nhồi";
    } else {
      pillEl.textContent = "Mới";
    }
  }

  // --- Web Audio Gentle Chimes ---
  let audioCtx = null;
  function playTone(type) {
    if (!state.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;

      const beep = (freq, start, dur, vol = 0.075, wave = "sine") => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(vol, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      };

      if (type === "ok") {
        beep(523.25, now, 0.12, 0.07);
        beep(659.25, now + 0.08, 0.18, 0.08);
      } else if (type === "wrong") {
        beep(220, now, 0.16, 0.065, "triangle");
        beep(185, now + 0.1, 0.2, 0.055, "triangle");
      } else if (type === "win") {
        beep(523.25, now, 0.12, 0.07);
        beep(659.25, now + 0.1, 0.12, 0.07);
        beep(783.99, now + 0.2, 0.26, 0.085);
      }
    } catch (_) {}
  }

  // --- Vietnamese Voice Read-Aloud ---
  function speakText(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "vi-VN";
      utter.rate = 1.03;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function speakItem(item, includeAnswer) {
    if (!item) return;
    if (includeAnswer) {
      speakText(`${item.cue}. Chốt đáp án: ${item.anchor}. Mẹo nhớ: ${item.tip}`);
    } else {
      speakText(item.q);
    }
  }

  // --- Safe HTML + Fluorescent Cue Highlighter + Technical Keyword Pills ---
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const KW_PATTERN = new RegExp(
    [
      String.raw`(?:[A-Z]:\\[^\s,;.)]+|\\\\[^\s,;.)]+)`,
      String.raw`\b(?:lusrmgr|gpedit|secpol|compmgmt|gpmc|dsa|devmgmt|diskmgmt|services|eventvwr)\.msc\b`,
      String.raw`\b(?:lsass\.exe|Registry\.pol|NTDS\.dit|gpupdate\s+\/force|control\s+userpasswords2|net\s+share|net\s+use|dcpromo)\b`,
      String.raw`%(?:username|Systemroot)%`,
      String.raw`\[(?:Source Io Owner|Quota Used Percent)\]`,
      String.raw`\b(?:ADMIN|IPC|PRINT|BiMat|[A-Z])\$`,
      String.raw`\b(?:TCP|UDP)\s+(?:445|443|139|138|137)\b`,
      String.raw`\bSMB\s+(?:3\.1\.1|3\.0\.2|3\.0|2\.1|2\.0\.2|1\.0)\b`,
      String.raw`\b(?:NEGOTIATE|SESSION_SETUP|TREE_CONNECT|TREE_DISCONNECT|CREATE|CLOSE|LOGOFF)\b`,
      String.raw`\b(?:LSASS|LSDOU|FSMO|FSRM|ADUC|RSAT|GPMC|GPO|DACL|SACL|NTFS|FAT32|ReFS|SYSVOL|SPNEGO|Kerberos|NTLM|CIFS|SMB|SID|SAM|UNC|ABE|homeDirectory|profilePath)\b`
    ].join("|"),
    "g"
  );

  function highlightKw(str) {
    return escapeHtml(str).replace(KW_PATTERN, m => `<code class="kw">${m}</code>`);
  }

  function renderQuestionHtml(item) {
    const q = item.q;
    const hl = item.hl || "";
    if (!hl) return highlightKw(q);
    const idx = q.toLowerCase().indexOf(hl.toLowerCase());
    if (idx === -1) return highlightKw(q);
    const before = q.slice(0, idx);
    const match = q.slice(idx, idx + hl.length);
    const after = q.slice(idx + hl.length);
    return `${highlightKw(before)}<mark class="cue-mark">${escapeHtml(match)}</mark>${highlightKw(after)}`;
  }

  // --- Filtered Deck & Sprint Round Builder ---
  function getFilteredQuestions() {
    const qLower = state.search.trim().toLowerCase();
    let list = ALL_QUESTIONS.filter(item => {
      if (state.topicId !== 0 && item.topic !== state.topicId) return false;
      const lv = getMastery(item.id);
      if (state.filter === "unseen" && lv !== 0) return false;
      if (state.filter === "learning" && lv !== 1) return false;
      if (state.filter === "wrong" && lv !== -1) return false;
      if (state.filter === "starred" && !state.starred[item.id]) return false;
      if (qLower) {
        const hay = [
          String(item.id), item.q, item.cue, item.anchor,
          item.opts.A, item.opts.B, item.opts.C, item.opts.D,
          item.explain, item.tip
        ].join(" ").toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    if (state.shuffle && state.shuffledOrder) {
      const rank = new Map(state.shuffledOrder.map((id, i) => [id, i]));
      list = [...list].sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
    }
    return list;
  }

  function makeShuffledOrder() {
    const ids = ALL_QUESTIONS.map(q => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    state.shuffledOrder = ids;
  }

  function getTotalRounds(deck) {
    return Math.max(1, Math.ceil(deck.length / SPRINT_SIZE));
  }

  function buildSprintRound(deck, roundIdx, startAtQuestionId = null) {
    const totalRounds = getTotalRounds(deck);
    state.roundIdx = Math.max(0, Math.min(totalRounds - 1, roundIdx));
    const slice = deck.slice(state.roundIdx * SPRINT_SIZE, (state.roundIdx + 1) * SPRINT_SIZE);
    state.sprintQueue = slice.map(q => ({ q, isRequeue: false, result: null, choice: null }));
    state.sprintDone = false;
    if (startAtQuestionId !== null) {
      const pos = state.sprintQueue.findIndex(e => e.q.id === startAtQuestionId);
      state.sprintPos = pos >= 0 ? pos : 0;
    } else {
      state.sprintPos = 0;
    }
  }

  // --- Theme & Sound ---
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    el.themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
    const metaTheme = document.getElementById("metaThemeColor");
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#1b1f27" : "#faf6ee");
  }

  function applySoundUI() {
    el.soundIcon.textContent = state.soundOn ? "🔔" : "🔕";
    el.btnToggleSound.classList.toggle("is-on", state.soundOn);
  }

  // --- Stats, Progress Bar & Topic Rail ---
  function renderStats() {
    let solid = 0, learn = 0, wrong = 0, star = 0;
    for (const q of ALL_QUESTIONS) {
      const lv = getMastery(q.id);
      if (lv >= 2) solid++;
      else if (lv === 1) learn++;
      else if (lv === -1) wrong++;
      if (state.starred[q.id]) star++;
    }

    el.statSolid.textContent = solid;
    el.statLearn.textContent = learn;
    el.statWrong.textContent = wrong;
    el.statStreak.textContent = state.streak;
    el.statStarInline.textContent = `${star} ★`;

    const total = ALL_QUESTIONS.length || 1;
    el.progressSolid.style.width = `${(solid / total) * 100}%`;
    el.progressLearning.style.width = `${(learn / total) * 100}%`;
    el.progressWrong.style.width = `${(wrong / total) * 100}%`;
    el.progressTrack.setAttribute("aria-valuenow", String(solid + learn));
  }

  function renderTopics() {
    const frag = document.createDocumentFragment();
    const allDone = ALL_QUESTIONS.filter(q => getMastery(q.id) >= 1).length;

    const allBtn = document.createElement("button");
    allBtn.className = `topic-item${state.topicId === 0 ? " is-active" : ""}${allDone === ALL_QUESTIONS.length ? " is-done" : ""}`;
    allBtn.innerHTML = `
      <span class="topic-icon">📚</span>
      <span class="topic-item-text">
        <span class="topic-item-title">Tất cả 10 chủ đề</span>
        <span class="topic-item-sub">250 câu · Bảng tổng hợp</span>
      </span>
      <span class="topic-item-count">${allDone}/${ALL_QUESTIONS.length}</span>
    `;
    allBtn.addEventListener("click", () => selectTopic(0));
    frag.appendChild(allBtn);

    for (const t of TOPICS) {
      const qs = ALL_QUESTIONS.filter(q => q.topic === t.id);
      const done = qs.filter(q => getMastery(q.id) >= 1).length;
      const btn = document.createElement("button");
      btn.className = `topic-item accent-${t.accent}${state.topicId === t.id ? " is-active" : ""}${done === qs.length ? " is-done" : ""}`;
      btn.innerHTML = `
        <span class="topic-icon">${t.icon}</span>
        <span class="topic-item-text">
          <span class="topic-item-title">${t.id}. ${escapeHtml(t.short)}</span>
          <span class="topic-item-sub">Câu ${t.range}</span>
        </span>
        <span class="topic-item-count">${done}/${qs.length}</span>
      `;
      btn.addEventListener("click", () => selectTopic(t.id));
      frag.appendChild(btn);
    }

    el.topicList.innerHTML = "";
    el.topicList.appendChild(frag);
  }

  function renderPrimeBanner() {
    if (state.topicId === 0 || state.mode === "guide") {
      el.primeBanner.hidden = true;
      return;
    }
    const t = TOPIC_MAP.get(state.topicId);
    if (!t) return;
    el.primeBanner.hidden = false;
    el.primeBanner.className = `prime-banner accent-${t.accent}`;
    el.primeBadge.textContent = `${t.icon} Neo 30s`;
    el.primeTitle.textContent = `${t.name} (Câu ${t.range})`;
    el.primeText.innerHTML = highlightKw(t.summary);
  }

  // --- Main Render Coordinator ---
  function render() {
    renderStats();
    renderTopics();
    renderPrimeBanner();

    el.modeTabs.forEach(tab => {
      const active = tab.dataset.mode === state.mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    el.filterChips.forEach(chip => {
      chip.classList.toggle("is-active", chip.dataset.filter === state.filter);
    });
    el.btnShuffle.classList.toggle("is-active", state.shuffle);

    // Guide mode doesn't need filter/search bar or empty state
    const isGuide = state.mode === "guide";
    el.stageToolbar.hidden = isGuide;

    if (isGuide) {
      el.emptyState.hidden = true;
      el.guideStage.hidden = false;
      el.pairsStage.hidden = true;
      el.sprintStage.hidden = true;
      el.flashStage.hidden = true;
      el.listStage.hidden = true;
      renderGuide();
      return;
    }

    el.guideStage.hidden = true;
    const deck = getFilteredQuestions();

    if (deck.length === 0) {
      el.emptyState.hidden = false;
      el.pairsStage.hidden = true;
      el.sprintStage.hidden = true;
      el.flashStage.hidden = true;
      el.listStage.hidden = true;

      if (state.filter === "wrong") {
        el.emptyTitle.textContent = "Tuyệt vời! Bạn không có câu nào cần nhồi.";
        el.emptyDesc.textContent = "Chuyển về 'Tất cả' hoặc 'Chưa học' để chinh phục các chặng mới.";
      } else if (state.filter === "learning") {
        el.emptyTitle.textContent = "Chưa có câu nào ở mức 'Đang nhớ (1/2)'.";
        el.emptyDesc.textContent = "Mỗi câu làm đúng lần đầu sẽ vào đây để bạn ôn thêm 1 lần thành 'Thuộc chắc'.";
      } else if (state.filter === "starred") {
        el.emptyTitle.textContent = "Chưa có câu nào được đánh dấu sao ★";
        el.emptyDesc.textContent = "Bấm ☆ (hoặc phím S) ở câu hay nhầm để gom vào đây ôn riêng.";
      } else if (state.filter === "unseen") {
        el.emptyTitle.textContent = "Bạn đã chạm qua toàn bộ câu trong mục này!";
        el.emptyDesc.textContent = "Chọn chủ đề khác hoặc chuyển sang 'Tất cả' để ôn chốt điểm 10.";
      } else {
        el.emptyTitle.textContent = "Không tìm thấy câu hỏi phù hợp";
        el.emptyDesc.textContent = "Thử từ khóa ngắn hơn: 445, FSMO, SID, SAM, SYSVOL.";
      }
      return;
    }

    el.emptyState.hidden = true;
    el.pairsStage.hidden = state.mode !== "pairs";
    el.sprintStage.hidden = state.mode !== "sprint";
    el.flashStage.hidden = state.mode !== "flashcard";
    el.listStage.hidden = state.mode !== "list";

    if (state.mode === "pairs") renderPairs(deck);
    else if (state.mode === "sprint") renderSprint(deck);
    else if (state.mode === "flashcard") renderFlashcard(deck);
    else renderList(deck);
  }

  // ==========================================
  // MODE 0: SỔ TAY & BẪY HAY SAI (GUIDE)
  // ==========================================
  function renderGuide() {
    if (state.topicId === 0) {
      const gc = KNOWLEDGE.globalCheat || {};
      const trapsHtml = (gc.traps || []).map(tr => `
        <div class="contrast-card">
          <div class="contrast-title">⚠️ ${escapeHtml(tr.title)}</div>
          <div class="contrast-split">
            <div class="contrast-side side-a">
              <strong>${highlightKw(tr.leftLabel)}</strong>
              <span>${highlightKw(tr.leftText)}</span>
            </div>
            <div class="contrast-vs">≠</div>
            <div class="contrast-side side-b">
              <strong>${highlightKw(tr.rightLabel)}</strong>
              <span>${highlightKw(tr.rightText)}</span>
            </div>
          </div>
        </div>
      `).join("");

      const numbersHtml = (gc.goldenNumbers || []).map(n => `
        <div class="num-tile" role="button" tabindex="0" title="Chạm để che/hiện khi tự dò">
          <div class="num-val">${escapeHtml(n.value)}</div>
          <div class="num-label">${escapeHtml(n.label)}</div>
          <div class="num-sub">${highlightKw(n.sub)}</div>
        </div>
      `).join("");

      const cmdsHtml = (gc.commands || []).map(c => `
        <div class="cmd-row" role="button" tabindex="0" title="Chạm để che/hiện công dụng">
          <code class="cmd-code">${escapeHtml(c.cmd)}</code>
          <span class="cmd-desc">${highlightKw(c.desc)}</span>
        </div>
      `).join("");

      const pathsHtml = (gc.paths || []).map(p => `
        <div class="fact-row">
          <span class="fact-k">${escapeHtml(p.name)}</span>
          <span class="fact-v">${highlightKw(p.path)} — ${highlightKw(p.note)}</span>
        </div>
      `).join("");

      el.guideStage.innerHTML = `
        <div class="guide-hero">
          <div class="guide-hero-text">
            <span class="guide-eyebrow">🗺️ BẢN ĐỒ GHI NHỚ TỔNG HỢP · 250 CÂU</span>
            <h2>8 Cặp bẫy hay nhầm, 9 Con số vàng &amp; 11 Lệnh phải thuộc</h2>
            <p>Đọc lướt bảng đối chiếu này trước khi luyện trắc nghiệm giúp não gắn "mỏ neo" — gặp câu hỏi là bật ra ngay đáp án. Chọn từng chủ đề (1–10) ở cột trái để xem sơ đồ riêng của từng bài.</p>
          </div>
          <div class="guide-hero-actions">
            <button class="secondary-btn" id="btnMaskCheat">${state.maskCheat ? "👁 Hiện toàn bộ số & lệnh" : "🙈 Che số & lệnh để tự dò"}</button>
            <button class="primary-btn" id="btnGuideToSprint">⚡ Vào luyện 10 câu →</button>
          </div>
        </div>

        <section class="guide-card">
          <div class="guide-card-head">
            <h3>⚔️ 8 Cặp bẫy kinh điển cực dễ nhầm (A ≠ B)</h3>
          </div>
          <div class="contrast-grid">${trapsHtml}</div>
        </section>

        <section class="guide-card${state.maskCheat ? " is-cheat-masked" : ""}" id="cheatNumbersCard">
          <div class="guide-card-head">
            <h3>🔢 9 Con số &amp; Cổng mạng "Vàng"</h3>
          </div>
          <div class="numbers-grid">${numbersHtml}</div>
        </section>

        <section class="guide-card${state.maskCheat ? " is-cheat-masked" : ""}" id="cheatCmdsCard">
          <div class="guide-card-head">
            <h3>⌨️ 11 Lệnh Run / CMD xuất hiện liên tục trong đề</h3>
          </div>
          <div class="cmd-list">${cmdsHtml}</div>
        </section>

        <section class="guide-card">
          <div class="guide-card-head">
            <h3>📁 4 Đường dẫn hệ thống sống còn</h3>
          </div>
          <div class="facts-grid">${pathsHtml}</div>
        </section>
      `;

      el.guideStage.querySelector("#btnMaskCheat").addEventListener("click", () => {
        state.maskCheat = !state.maskCheat;
        renderGuide();
      });
      el.guideStage.querySelector("#btnGuideToSprint").addEventListener("click", () => {
        state.mode = "sprint";
        render();
      });
      el.guideStage.querySelectorAll(".cmd-row, .num-tile").forEach(node => {
        node.addEventListener("click", () => node.classList.toggle("is-revealed"));
      });
      return;
    }

    // Specific topic guide (1..10)
    const t = TOPIC_MAP.get(state.topicId);
    const tk = KNOWLEDGE.topics?.[state.topicId];
    if (!t || !tk) return;

    const analogyHtml = (tk.analogyBullets || []).map(b => `
      <div class="analogy-item">
        <span class="analogy-key">${escapeHtml(b.key)}</span>
        <p>${highlightKw(b.text)}</p>
      </div>
    `).join("");

    const flowHtml = (tk.flowSteps || []).map((step, i) => `
      <div class="flow-step">${highlightKw(step)}</div>
      ${i < tk.flowSteps.length - 1 ? '<span class="flow-arrow" aria-hidden="true">➔</span>' : ""}
    `).join("");

    const factsHtml = (tk.facts || []).map(f => `
      <div class="fact-row">
        <span class="fact-k">${escapeHtml(f.k)}</span>
        <span class="fact-v">${highlightKw(f.v)}</span>
      </div>
    `).join("");

    const trapsHtml = (tk.traps || []).map(tr => `<li>${highlightKw(tr)}</li>`).join("");

    el.guideStage.innerHTML = `
      <div class="guide-hero accent-${t.accent}">
        <div class="guide-hero-text">
          <span class="guide-eyebrow">${t.icon} CHỦ ĐỀ ${t.id} · CÂU ${t.range}</span>
          <h2>${escapeHtml(t.name)}</h2>
          <p>${highlightKw(t.summary)}</p>
        </div>
        <div class="guide-hero-actions">
          <button class="secondary-btn" id="btnTopicToPairs">🧠 Nạp Khóa nhớ</button>
          <button class="primary-btn" id="btnTopicToSprint">⚡ Luyện 10 câu chủ đề này →</button>
        </div>
      </div>

      <section class="guide-card accent-${t.accent}">
        <h3>💡 ${escapeHtml(tk.analogyTitle)}</h3>
        <div class="analogy-list">${analogyHtml}</div>
      </section>

      <section class="guide-card accent-${t.accent}">
        <h3>🧭 ${escapeHtml(tk.flowTitle)}</h3>
        <div class="flow-track">${flowHtml}</div>
      </section>

      <section class="guide-card accent-${t.accent}">
        <h3>📌 Kiến thức chốt điểm nhanh</h3>
        <div class="facts-grid">${factsHtml}</div>
      </section>

      <section class="trap-box">
        <h3>🚨 Bẫy hay sai trong Chủ đề ${t.id}</h3>
        <ul class="trap-list">${trapsHtml}</ul>
      </section>
    `;

    el.guideStage.querySelector("#btnTopicToPairs").addEventListener("click", () => {
      state.mode = "pairs";
      render();
    });
    el.guideStage.querySelector("#btnTopicToSprint").addEventListener("click", () => {
      state.mode = "sprint";
      buildSprintRound(getFilteredQuestions(), 0);
      render();
    });
  }

  // ==========================================
  // MODE 1: KHÓA NHỚ SIÊU TỐC (CUE ➔ ANCHOR)
  // ==========================================
  function renderPairs(deck) {
    el.pairsSummary.textContent = `${deck.length} cặp Khóa Nhớ (Hỏi gì ➔ Chốt ngay)`;
    el.btnToggleMaskPairs.textContent = state.maskPairs
      ? "👁 Hiện toàn bộ vế phải"
      : "🙈 Che vế phải để tự nhẩm";
    el.pairsGrid.classList.toggle("pairs-masked", state.maskPairs);

    const frag = document.createDocumentFragment();
    for (let i = 0; i < deck.length; i++) {
      if (i % SPRINT_SIZE === 0) {
        const end = Math.min(deck.length, i + SPRINT_SIZE);
        const head = document.createElement("div");
        head.className = "pair-chunk-head";
        head.textContent = `Cụm ${Math.floor(i / SPRINT_SIZE) + 1} · ${i + 1}–${end} / ${deck.length}`;
        frag.appendChild(head);
      }

      const item = deck[i];
      const topic = TOPIC_MAP.get(item.topic);
      const lv = getMastery(item.id);

      const card = document.createElement("article");
      card.className = `pair-card accent-${topic.accent}`;
      card.innerHTML = `
        <span class="pair-id">#${item.id}</span>
        <div class="pair-cue">${highlightKw(item.cue)}</div>
        <span class="pair-arrow" aria-hidden="true">➔</span>
        <div class="pair-anchor-wrap" role="button" tabindex="0" title="Chạm để che/hiện đáp án">
          <span class="pair-anchor-text">${highlightKw(item.anchor)}</span>
          <span class="pair-anchor-sub">⚡ ${highlightKw(item.tip)}</span>
        </div>
        <div class="pair-actions">
          <button class="pair-check-btn${lv >= 2 ? " is-solid" : lv === 1 ? " is-learn" : ""}" data-check-id="${item.id}" title="Đánh dấu mức độ thuộc">
            ${lv >= 2 ? "✓✓" : lv === 1 ? "✓" : "○"}
          </button>
          <button class="mini-action" data-speak-id="${item.id}" title="Đọc to">🔊</button>
          <button class="star-btn${state.starred[item.id] ? " is-starred" : ""}" data-star-id="${item.id}" title="Lưu sao">
            ${state.starred[item.id] ? "★" : "☆"}
          </button>
        </div>
      `;

      const anchorWrap = card.querySelector(".pair-anchor-wrap");
      anchorWrap.addEventListener("click", () => card.classList.toggle("is-unmasked"));
      anchorWrap.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.code === "Space") {
          e.preventDefault();
          card.classList.toggle("is-unmasked");
        }
      });

      card.querySelector("[data-check-id]").addEventListener("click", () => {
        const cur = getMastery(item.id);
        state.mastery[item.id] = cur >= 2 ? 0 : cur === 1 ? 2 : 1;
        if (state.mastery[item.id] >= 1) playTone("ok");
        saveState();
        render();
      });
      card.querySelector("[data-speak-id]").addEventListener("click", () => speakItem(item, true));
      card.querySelector("[data-star-id]").addEventListener("click", () => toggleStar(item.id));
      frag.appendChild(card);
    }

    el.pairsGrid.innerHTML = "";
    el.pairsGrid.appendChild(frag);
  }

  // ==========================================
  // MODE 2: LUYỆN 10 CÂU + AUTO RE-QUEUE
  // ==========================================
  function renderSprint(deck) {
    const totalRounds = getTotalRounds(deck);
    if (!state.sprintQueue.length) {
      buildSprintRound(deck, state.roundIdx);
    }

    el.sprintRoundLabel.textContent = `Chặng ${state.roundIdx + 1} / ${totalRounds}`;
    el.btnPrevRound.disabled = state.roundIdx === 0;
    el.btnNextRound.disabled = state.roundIdx >= totalRounds - 1;

    el.sprintDots.innerHTML = state.sprintQueue.map((entry, idx) => {
      const cls = ["s-dot"];
      if (!state.sprintDone && idx === state.sprintPos) cls.push("is-current");
      else if (entry.result === "ok") cls.push("is-ok");
      else if (entry.result === "wrong") cls.push("is-wrong");
      else if (entry.isRequeue) cls.push("is-requeue");
      return `<span class="${cls.join(" ")}" title="Câu #${entry.q.id}"></span>`;
    }).join("");

    if (state.sprintDone) {
      el.quizCard.hidden = true;
      el.sprintSummary.hidden = false;

      const originals = state.sprintQueue.filter(e => !e.isRequeue);
      const firstRight = originals.filter(e => e.result === "ok").length;
      const missedItems = originals.filter(e => e.result !== "ok").map(e => e.q);

      el.summaryTitle.textContent = `Hoàn thành Chặng ${state.roundIdx + 1}!`;
      el.summarySub.textContent = missedItems.length === 0
        ? "Quá đỉnh! Bạn đúng sạch 100% chặng này ngay từ lần đầu tiên."
        : `Bạn đã tự nhồi lại ${missedItems.length} câu khó ngay trong chặng. Nhìn lướt khóa nhớ bên dưới 5 giây để đóng đinh vào trí nhớ!`;
      el.sumRight.textContent = firstRight;
      el.sumRetry.textContent = missedItems.length;

      if (missedItems.length > 0) {
        el.summaryRecap.hidden = false;
        el.summaryRecapList.innerHTML = missedItems.map(q => `
          <div class="recap-item">
            <span><strong>#${q.id}</strong> ${highlightKw(q.cue)}</span>
            <span class="recap-anchor">➔ ${highlightKw(q.anchor)}</span>
          </div>
        `).join("");
      } else {
        el.summaryRecap.hidden = true;
      }

      el.btnGoNextRound.hidden = state.roundIdx >= totalRounds - 1;
      return;
    }

    el.quizCard.hidden = false;
    el.sprintSummary.hidden = true;

    const entry = state.sprintQueue[state.sprintPos];
    const item = entry.q;
    const topic = TOPIC_MAP.get(item.topic);

    el.quizAccentStrip.className = `card-accent-strip accent-${topic.accent}`;
    el.quizCounter.textContent = `#${item.id} · (${state.sprintPos + 1}/${state.sprintQueue.length})`;
    el.quizTopicTag.textContent = `${topic.icon} ${topic.short}`;
    el.quizTopicTag.className = `topic-pill accent-${topic.accent}`;
    renderMasteryPill(el.quizMasteryBadge, item.id);
    el.quizRequeueBadge.hidden = !entry.isRequeue;
    updateStarBtn(el.quizStarBtn, item.id);

    el.quizQuestion.innerHTML = renderQuestionHtml(item);

    const answered = entry.choice !== null;
    el.quizOptions.innerHTML = "";
    ["A", "B", "C", "D"].forEach(letter => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.disabled = answered;

      let badge = "";
      if (answered) {
        if (letter === item.ans) {
          btn.classList.add("is-correct");
          badge = "✓ Đúng";
        } else if (letter === entry.choice) {
          btn.classList.add("is-wrong");
          badge = "✗ Sai";
        } else {
          btn.classList.add("is-dimmed");
        }
      }

      btn.innerHTML = `
        <span class="option-letter">${letter}</span>
        <span class="option-body">${highlightKw(item.opts[letter])}</span>
        <span class="option-badge">${badge}</span>
      `;
      btn.addEventListener("click", () => handleSprintAnswer(letter));
      el.quizOptions.appendChild(btn);
    });

    if (answered) {
      el.quizFeedback.hidden = false;
      el.btnPeekAnswer.hidden = true;
      if (entry.choice === item.ans) {
        el.feedbackStatus.className = "stamp-status is-ok";
        el.feedbackStatus.textContent = entry.isRequeue
          ? `✓ Chốt gọn câu nhồi lại! Đáp án là ${item.ans}.`
          : `✓ Chính xác! Đáp án ${item.ans} — Nhìn khung khóa nhớ 3 giây nhé.`;
      } else if (entry.choice === "PEEK") {
        el.feedbackStatus.className = "stamp-status is-peek";
        el.feedbackStatus.textContent = `👁 Đáp án là ${item.ans} — 🔁 Đã xếp hỏi lại sau 3 câu!`;
      } else {
        el.feedbackStatus.className = "stamp-status is-err";
        el.feedbackStatus.textContent = `✗ Bạn chọn ${entry.choice}, đúng là ${item.ans} — 🔁 Tự hỏi lại sau 3 câu!`;
      }
      el.quizFormulaCue.innerHTML = highlightKw(item.cue);
      el.quizFormulaAnchor.innerHTML = highlightKw(item.anchor);
      el.quizTip.innerHTML = highlightKw(item.tip);
      el.quizExplain.innerHTML = highlightKw(item.explain);
    } else {
      el.quizFeedback.hidden = true;
      el.btnPeekAnswer.hidden = false;
    }

    el.btnPrevQuiz.disabled = state.sprintPos === 0;
    el.btnNextQuiz.textContent = state.sprintPos === state.sprintQueue.length - 1
      ? "Chốt chặng 🏆"
      : "Câu tiếp →";
  }

  function requeueMissedEntry(item) {
    const alreadyPending = state.sprintQueue
      .slice(state.sprintPos + 1)
      .some(e => e.q.id === item.id);
    if (alreadyPending) return;
    const insertAt = Math.min(state.sprintQueue.length, state.sprintPos + 4);
    state.sprintQueue.splice(insertAt, 0, {
      q: item,
      isRequeue: true,
      result: null,
      choice: null
    });
  }

  function handleSprintAnswer(letter) {
    const entry = state.sprintQueue[state.sprintPos];
    if (!entry || entry.choice !== null) return;

    entry.choice = letter;
    if (letter === entry.q.ans) {
      entry.result = "ok";
      promoteMastery(entry.q.id);
      state.streak += 1;
      playTone("ok");
    } else {
      entry.result = "wrong";
      state.mastery[entry.q.id] = -1;
      state.streak = 0;
      requeueMissedEntry(entry.q);
      playTone("wrong");
    }
    saveState();
    render();
  }

  function peekSprintAnswer() {
    const entry = state.sprintQueue[state.sprintPos];
    if (!entry || entry.choice !== null) return;
    entry.choice = "PEEK";
    entry.result = "wrong";
    state.mastery[entry.q.id] = -1;
    state.streak = 0;
    requeueMissedEntry(entry.q);
    saveState();
    render();
  }

  function stepSprint(delta) {
    if (state.sprintDone) return;
    if (delta > 0) {
      if (state.sprintPos >= state.sprintQueue.length - 1) {
        state.sprintDone = true;
        playTone("win");
      } else {
        state.sprintPos += 1;
      }
    } else {
      state.sprintPos = Math.max(0, state.sprintPos - 1);
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==========================================
  // MODE 3: LẬT THẺ FLASHCARD (3-TIER RATING)
  // ==========================================
  function renderFlashcard(deck) {
    if (state.flashIdx >= deck.length) state.flashIdx = Math.max(0, deck.length - 1);
    const item = deck[state.flashIdx];
    const topic = TOPIC_MAP.get(item.topic);

    el.flashCounter.textContent = `#${item.id} · (${state.flashIdx + 1}/${deck.length})`;
    el.flashTopicTag.textContent = `${topic.icon} ${topic.short}`;
    el.flashTopicTag.className = `topic-pill accent-${topic.accent}`;
    renderMasteryPill(el.flashMasteryBadge, item.id);
    el.chkFlashShowOpts.checked = state.flashShowOpts;
    updateStarBtn(el.flashStarBtn, item.id);

    el.flashCard.className = `flashcard accent-${topic.accent}${state.flipped ? " is-flipped" : ""}`;
    el.flashQuestion.innerHTML = renderQuestionHtml(item);
    el.flashChoices.hidden = !state.flashShowOpts;
    if (state.flashShowOpts) {
      el.flashChoices.innerHTML = ["A", "B", "C", "D"]
        .map(l => `<li><strong>${l}.</strong> ${highlightKw(item.opts[l])}</li>`)
        .join("");
    }

    el.flashFormulaCue.innerHTML = highlightKw(item.cue);
    el.flashFormulaAnchor.innerHTML = highlightKw(item.anchor);
    el.flashAnswer.innerHTML = `Đáp án ${item.ans}: ${highlightKw(item.opts[item.ans])}`;
    el.flashTip.innerHTML = highlightKw(item.tip);
    el.flashExplain.innerHTML = highlightKw(item.explain);

    el.btnPrevFlash.disabled = state.flashIdx === 0;
  }

  function stepFlash(delta) {
    const deck = getFilteredQuestions();
    if (!deck.length) return;
    if (delta > 0 && state.flashIdx >= deck.length - 1) state.flashIdx = 0;
    else state.flashIdx = Math.max(0, Math.min(deck.length - 1, state.flashIdx + delta));
    state.flipped = false;
    render();
  }

  function rateFlashcard(level) {
    const deck = getFilteredQuestions();
    if (!deck.length) return;
    const item = deck[state.flashIdx];
    state.mastery[item.id] = level;
    if (level >= 1) {
      state.streak += 1;
      playTone("ok");
    } else {
      state.streak = 0;
      playTone("wrong");
    }
    saveState();
    stepFlash(1);
  }

  // ==========================================
  // MODE 4: TRA CỨU NHANH
  // ==========================================
  function renderList(deck) {
    el.listSummary.textContent = `Hiển thị ${deck.length} câu hỏi`;
    el.btnToggleRevealAll.textContent = state.revealAllList
      ? "🙈 Ẩn đáp án để tự dò"
      : "👁 Hiện toàn bộ đáp án";

    const frag = document.createDocumentFragment();
    for (const item of deck) {
      const topic = TOPIC_MAP.get(item.topic);
      const lv = getMastery(item.id);
      const lvText = lv >= 2 ? " · ✓ Thuộc chắc" : lv === 1 ? " · 🌱 Đang nhớ" : lv === -1 ? " · 🔁 Cần nhồi" : "";

      const card = document.createElement("article");
      card.className = `list-card accent-${topic.accent}${state.revealAllList ? "" : " is-hidden-ans"}`;
      card.innerHTML = `
        <div class="list-card-head">
          <div class="meta-left">
            <span class="q-num">#${item.id}${lvText}</span>
            <span class="topic-pill accent-${topic.accent}">${topic.icon} ${escapeHtml(topic.short)}</span>
          </div>
          <div class="meta-right">
            <button class="mini-action" data-speak-id="${item.id}" title="Đọc to">🔊</button>
            <button class="star-btn${state.starred[item.id] ? " is-starred" : ""}" data-star-id="${item.id}">
              ${state.starred[item.id] ? "★" : "☆"}
            </button>
          </div>
        </div>
        <div class="list-card-q">${renderQuestionHtml(item)}</div>
        <div class="list-ans-wrap">
          <div class="list-formula-mini">🔑 ${highlightKw(item.cue)} <strong>➔</strong> ${highlightKw(item.anchor)}</div>
          <div class="list-ans-pill"><strong>${item.ans}.</strong> ${highlightKw(item.opts[item.ans])}</div>
          <div class="list-tip-line">⚡ ${highlightKw(item.tip)}</div>
          <p class="list-explain-line">💡 ${highlightKw(item.explain)}</p>
        </div>
      `;

      if (!state.revealAllList) {
        const revealBtn = document.createElement("button");
        revealBtn.className = "list-reveal-btn";
        revealBtn.textContent = "Xem khóa nhớ & đáp án";
        revealBtn.addEventListener("click", () => {
          card.classList.toggle("is-hidden-ans");
          revealBtn.textContent = card.classList.contains("is-hidden-ans")
            ? "Xem khóa nhớ & đáp án"
            : "Ẩn đáp án";
        });
        card.appendChild(revealBtn);
      }

      card.querySelector("[data-speak-id]").addEventListener("click", () => speakItem(item, true));
      card.querySelector("[data-star-id]").addEventListener("click", () => toggleStar(item.id));
      frag.appendChild(card);
    }

    el.studyList.innerHTML = "";
    el.studyList.appendChild(frag);
  }

  // --- 250-Question Map Drawer ---
  function openMap() {
    const deck = getFilteredQuestions();
    const currentId = state.mode === "sprint"
      ? state.sprintQueue[state.sprintPos]?.q.id
      : deck[state.flashIdx]?.id;

    const frag = document.createDocumentFragment();
    for (let i = 0; i < deck.length; i++) {
      const q = deck[i];
      const lv = getMastery(q.id);
      const cell = document.createElement("button");
      const cls = ["map-cell"];
      if (lv >= 2) cls.push("is-solid");
      else if (lv === 1) cls.push("is-learn");
      else if (lv === -1) cls.push("is-wrong");
      if (state.starred[q.id]) cls.push("is-starred");
      if (q.id === currentId) cls.push("is-current");
      cell.className = cls.join(" ");
      cell.textContent = String(q.id);
      cell.title = `#${q.id}: ${q.cue} → ${q.anchor}`;
      cell.addEventListener("click", () => {
        if (state.mode === "flashcard") {
          state.flashIdx = i;
          state.flipped = false;
        } else {
          state.mode = "sprint";
          buildSprintRound(deck, Math.floor(i / SPRINT_SIZE), q.id);
        }
        closeMap();
        render();
      });
      frag.appendChild(cell);
    }

    el.mapGrid.innerHTML = "";
    el.mapGrid.appendChild(frag);
    el.mapBackdrop.hidden = false;
  }

  function closeMap() {
    el.mapBackdrop.hidden = true;
  }

  // --- Shared Helpers ---
  function updateStarBtn(btn, id) {
    const starred = !!state.starred[id];
    btn.classList.toggle("is-starred", starred);
    btn.textContent = starred ? "★" : "☆";
  }

  function toggleStar(id) {
    if (state.starred[id]) delete state.starred[id];
    else state.starred[id] = true;
    saveState();
    render();
  }

  function resetDeckPosition() {
    const deck = getFilteredQuestions();
    state.roundIdx = 0;
    state.flashIdx = 0;
    state.flipped = false;
    buildSprintRound(deck, 0);
    render();
  }

  function selectTopic(topicId) {
    state.topicId = topicId;
    resetDeckPosition();
  }

  // --- Event Wiring ---
  el.modeTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      state.mode = tab.dataset.mode;
      if (state.mode === "sprint" && !state.sprintQueue.length) {
        buildSprintRound(getFilteredQuestions(), state.roundIdx);
      }
      render();
    });
  });

  el.filterChips.forEach(chip => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      resetDeckPosition();
    });
  });

  el.searchInput.addEventListener("input", () => {
    state.search = el.searchInput.value;
    resetDeckPosition();
  });

  el.btnShuffle.addEventListener("click", () => {
    state.shuffle = !state.shuffle;
    if (state.shuffle) makeShuffledOrder();
    resetDeckPosition();
  });

  el.btnToggleSound.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    applySoundUI();
    saveState();
    if (state.soundOn) playTone("ok");
  });

  el.btnToggleTheme.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  });

  el.btnOpenMap.addEventListener("click", openMap);
  el.btnCloseMap.addEventListener("click", closeMap);
  el.mapBackdrop.addEventListener("click", e => {
    if (e.target === el.mapBackdrop) closeMap();
  });

  el.btnResetProgress.addEventListener("click", () => {
    if (!confirm("Xóa toàn bộ tiến độ (Thuộc chắc / Đang nhớ / Cần nhồi) để học lại từ đầu?")) return;
    state.mastery = {};
    state.streak = 0;
    saveState();
    resetDeckPosition();
  });

  el.btnClearFilter.addEventListener("click", () => {
    state.filter = "all";
    state.search = "";
    el.searchInput.value = "";
    resetDeckPosition();
  });

  el.btnOpenTopicGuide.addEventListener("click", () => {
    state.mode = "guide";
    render();
  });

  // Sprint events
  el.btnPrevRound.addEventListener("click", () => {
    buildSprintRound(getFilteredQuestions(), state.roundIdx - 1);
    render();
  });
  el.btnNextRound.addEventListener("click", () => {
    buildSprintRound(getFilteredQuestions(), state.roundIdx + 1);
    render();
  });
  el.btnPrevQuiz.addEventListener("click", () => stepSprint(-1));
  el.btnNextQuiz.addEventListener("click", () => stepSprint(1));
  el.btnPeekAnswer.addEventListener("click", peekSprintAnswer);
  el.btnSpeakQuiz.addEventListener("click", () => {
    const entry = state.sprintQueue[state.sprintPos];
    if (entry) speakItem(entry.q, entry.choice !== null);
  });
  el.quizStarBtn.addEventListener("click", () => {
    const entry = state.sprintQueue[state.sprintPos];
    if (entry) toggleStar(entry.q.id);
  });
  el.btnRetryRound.addEventListener("click", () => {
    buildSprintRound(getFilteredQuestions(), state.roundIdx);
    render();
  });
  el.btnGoNextRound.addEventListener("click", () => {
    buildSprintRound(getFilteredQuestions(), state.roundIdx + 1);
    render();
  });

  // Pairs events
  el.btnToggleMaskPairs.addEventListener("click", () => {
    state.maskPairs = !state.maskPairs;
    render();
  });

  // Flashcard events
  el.flashCard.addEventListener("click", () => {
    state.flipped = !state.flipped;
    render();
  });
  el.chkFlashShowOpts.addEventListener("change", () => {
    state.flashShowOpts = el.chkFlashShowOpts.checked;
    render();
  });
  el.btnSpeakFlash.addEventListener("click", () => {
    const deck = getFilteredQuestions();
    if (deck[state.flashIdx]) speakItem(deck[state.flashIdx], state.flipped);
  });
  el.flashStarBtn.addEventListener("click", () => {
    const deck = getFilteredQuestions();
    if (deck[state.flashIdx]) toggleStar(deck[state.flashIdx].id);
  });
  el.btnPrevFlash.addEventListener("click", () => stepFlash(-1));
  el.btnNextFlash.addEventListener("click", () => stepFlash(1));
  el.btnFlashAgain.addEventListener("click", () => rateFlashcard(-1));
  el.btnFlashHard.addEventListener("click", () => rateFlashcard(1));
  el.btnFlashGood.addEventListener("click", () => rateFlashcard(2));

  // List events
  el.btnToggleRevealAll.addEventListener("click", () => {
    state.revealAllList = !state.revealAllList;
    render();
  });

  // Touch Swipe Left/Right
  function attachSwipe(targetEl, onLeft, onRight) {
    if (!targetEl) return;
    let sx = 0, sy = 0, active = false;
    targetEl.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      active = true;
    }, { passive: true });
    targetEl.addEventListener("touchend", e => {
      if (!active || !e.changedTouches.length) return;
      active = false;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) >= 58 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) onLeft();
        else onRight();
      }
    }, { passive: true });
  }

  attachSwipe(el.quizCard, () => stepSprint(1), () => stepSprint(-1));
  attachSwipe(el.flashCard, () => stepFlash(1), () => stepFlash(-1));

  // Keyboard Shortcuts
  document.addEventListener("keydown", e => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (!el.mapBackdrop.hidden) {
      if (e.key === "Escape") closeMap();
      return;
    }

    const key = e.key.toLowerCase();

    if (state.mode === "sprint" && !state.sprintDone) {
      const entry = state.sprintQueue[state.sprintPos];
      if (!entry) return;
      if (key === "s") { e.preventDefault(); toggleStar(entry.q.id); return; }
      if (key === "v") { e.preventDefault(); speakItem(entry.q, entry.choice !== null); return; }
      const pickMap = { "1": "A", "2": "B", "3": "C", "4": "D", a: "A", b: "B", c: "C", d: "D" };
      if (pickMap[key] && entry.choice === null) {
        e.preventDefault();
        handleSprintAnswer(pickMap[key]);
      } else if (e.key === "ArrowRight" || (e.key === "Enter" && entry.choice !== null)) {
        e.preventDefault();
        stepSprint(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepSprint(-1);
      }
    } else if (state.mode === "flashcard") {
      const deck = getFilteredQuestions();
      const item = deck[state.flashIdx];
      if (!item) return;
      if (key === "s") { e.preventDefault(); toggleStar(item.id); return; }
      if (key === "v") { e.preventDefault(); speakItem(item, state.flipped); return; }
      if (e.code === "Space") { e.preventDefault(); state.flipped = !state.flipped; render(); }
      else if (e.key === "1") { e.preventDefault(); rateFlashcard(-1); }
      else if (e.key === "2") { e.preventDefault(); rateFlashcard(1); }
      else if (e.key === "3") { e.preventDefault(); rateFlashcard(2); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepFlash(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stepFlash(-1); }
    }
  });

  // Service Worker registration
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // Init
  loadState();
  applyTheme();
  applySoundUI();
  buildSprintRound(getFilteredQuestions(), 0);
  render();
})();
