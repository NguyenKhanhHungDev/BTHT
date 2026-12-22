(() => {
  "use strict";

  const STORAGE_KEY = "win_ad_study_v3";
  const STORAGE_KEY_EXAM = "win_ad_exam_active_v1";
  const LEGACY_KEYS = ["win_ad_study_v2", "win_ad_study_v1"];
  const SPRINT_SIZE = 10;
  const EXAM_TOTAL_QS = 50;
  const EXAM_DURATION_SEC = 60 * 60;

  const TOPICS = window.STUDY_TOPICS || [];
  const ALL_QUESTIONS = window.STUDY_QUESTIONS || [];
  const KNOWLEDGE = window.STUDY_KNOWLEDGE || { globalCheat: {}, topics: {} };
  const TOPIC_MAP = new Map(TOPICS.map(t => [t.id, t]));
  const QUESTION_MAP = new Map(ALL_QUESTIONS.map(q => [q.id, q]));

  const state = {
    mode: "sprint",           // "sprint" | "memory" | "guide" | "exam"
    memorySub: "pairs",       // "pairs" | "flashcard"
    guideSub: "cheatsheet",   // "cheatsheet" | "list"

    topicId: 0,
    filter: "all",            // "all" | "unseen" | "learning" | "wrong" | "starred"
    search: "",
    shuffle: false,
    shuffledOrder: null,

    maskPairs: false,
    maskCheat: false,
    revealAllList: true,
    flashShowOpts: false,
    soundOn: true,
    theme: "light",
    streak: 0,

    // Sprint ("chapter" = học 1 mạch trọn 1 chương | "chunk10" = chia nhỏ 10 câu)
    sprintMode: "chapter",
    roundIdx: 0,
    sprintQueue: [],          // [{ q, isRequeue, result, choice }]
    sprintPos: 0,
    sprintDone: false,

    // Flashcard
    flashIdx: 0,
    flipped: false,
    flashShuffle: { id: null, displayOpts: null, correctLetter: null },

    // Persisted mastery: { [id]: -1 (wrong) | 1 (learning 1x) | 2 (solid 2x+) }
    mastery: {},
    masteryTs: {},
    starred: {},
    starredTs: {},
    examHistory: [],
    speedHistory: [],
    lastSavedAt: 0,

    // Mock Exam (50 questions / 60 min closed-book paper)
    exam: {
      examType: "mock",       // "mock" (50 câu / 60p) | "speed" (Thử thách tốc độ 20p)
      phase: "idle",          // "idle" | "active" | "finished"
      pool: "base",           // "base" (250 câu gốc) | "all" (500 câu)
      topics: TOPICS.map(t => t.id), // selected chapter IDs (e.g. [1..5] or [1..10])
      sampling: "stratified", // "stratified" | "pure"
      shuffleOpts: true,
      view: "paper",          // "paper" | "single"
      reviewFilter: "all",
      code: 101,
      items: [],
      answers: {},
      flagged: {},
      currentIdx: 0,
      startedAt: 0,
      endsAt: 0,
      remainingSec: EXAM_DURATION_SEC,
      elapsedSec: 0,
      timerId: null,
      omrOpen: false
    },

    // Speed Challenge (e.g. 20 minutes — how many questions can you answer?)
    speed: {
      phase: "idle",          // "idle" | "active" | "finished"
      durationMin: 20,
      autoAdvance: true,
      startedAt: 0,
      endsAt: 0,
      remainingSec: 20 * 60,
      elapsedSec: 0,
      timerId: null,
      advanceTimerId: null,
      queue: [],
      current: null,
      log: [],
      rightCount: 0,
      streak: 0,
      maxStreak: 0,
      isNewRecord: false,
      reviewFilter: "wrong",
      scopeLabel: ""
    }
  };

  // DOM Cache
  const el = {
    workspace: document.getElementById("workspace"),
    modeTabs: document.querySelectorAll(".mode-tab"),
    btnOpenMap: document.getElementById("btnOpenMap"),
    btnCloseMap: document.getElementById("btnCloseMap"),
    btnToggleSound: document.getElementById("btnToggleSound"),
    soundIcon: document.getElementById("soundIcon"),
    btnToggleTheme: document.getElementById("btnToggleTheme"),
    themeIcon: document.getElementById("themeIcon"),
    mapBackdrop: document.getElementById("mapBackdrop"),
    mapGrid: document.getElementById("mapGrid"),

    progressTrack: document.getElementById("progressTrack"),
    progressSolid: document.getElementById("progressSolid"),
    progressLearning: document.getElementById("progressLearning"),
    progressWrong: document.getElementById("progressWrong"),
    progressSummary: document.getElementById("progressSummary"),

    contextBar: document.getElementById("contextBar"),
    topicSelect: document.getElementById("topicSelect"),
    filterSelectWrap: document.getElementById("filterSelectWrap"),
    filterSelect: document.getElementById("filterSelect"),
    btnShuffle: document.getElementById("btnShuffle"),
    searchWrap: document.getElementById("searchWrap"),
    searchInput: document.getElementById("searchInput"),
    btnResetProgress: document.getElementById("btnResetProgress"),

    subviewBar: document.getElementById("subviewBar"),
    subviewSegmented: document.getElementById("subviewSegmented"),
    subviewRight: document.getElementById("subviewRight"),

    primeBanner: document.getElementById("primeBanner"),
    primeTitle: document.getElementById("primeTitle"),
    primeText: document.getElementById("primeText"),
    btnOpenTopicGuide: document.getElementById("btnOpenTopicGuide"),

    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyDesc: document.getElementById("emptyDesc"),
    btnClearFilter: document.getElementById("btnClearFilter"),

    // Sprint
    sprintStage: document.getElementById("sprintStage"),
    btnPrevRound: document.getElementById("btnPrevRound"),
    btnNextRound: document.getElementById("btnNextRound"),
    sprintRoundLabel: document.getElementById("sprintRoundLabel"),
    sprintDots: document.getElementById("sprintDots"),
    btnToggleSprintMode: document.getElementById("btnToggleSprintMode"),
    quizCard: document.getElementById("quizCard"),
    quizCounter: document.getElementById("quizCounter"),
    quizTopicTag: document.getElementById("quizTopicTag"),
    quizMasteryBadge: document.getElementById("quizMasteryBadge"),
    quizNewBadge: document.getElementById("quizNewBadge"),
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

    // Memory: Pairs & Flashcard
    pairsStage: document.getElementById("pairsStage"),
    pairsGrid: document.getElementById("pairsGrid"),
    flashStage: document.getElementById("flashStage"),
    flashCounter: document.getElementById("flashCounter"),
    flashTopicTag: document.getElementById("flashTopicTag"),
    flashMasteryBadge: document.getElementById("flashMasteryBadge"),
    flashNewBadge: document.getElementById("flashNewBadge"),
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

    // Guide & List
    guideStage: document.getElementById("guideStage"),
    listStage: document.getElementById("listStage"),
    studyList: document.getElementById("studyList"),

    // Exam
    examStage: document.getElementById("examStage"),

    // Progress & Backup Modal
    btnOpenProgress: document.getElementById("btnOpenProgress"),
    progressBackdrop: document.getElementById("progressBackdrop"),
    btnCloseProgress: document.getElementById("btnCloseProgress"),
    savedStatusText: document.getElementById("savedStatusText"),
    pmSolid: document.getElementById("pmSolid"),
    pmLearn: document.getElementById("pmLearn"),
    pmWrong: document.getElementById("pmWrong"),
    pmStar: document.getElementById("pmStar"),
    pmResumeNote: document.getElementById("pmResumeNote"),
    btnExportProgress: document.getElementById("btnExportProgress"),
    btnImportProgress: document.getElementById("btnImportProgress"),
    pmSyncMsg: document.getElementById("pmSyncMsg")
  };

  // ==========================================
  // PERSISTENCE (MASTERY + EXACT RESUME POSITION)
  // ==========================================
  // Track previous mastery/starred to stamp exact per-question timestamps on every change
  let prevMasterySnap = {};
  let prevStarredSnap = {};

  function syncPrevSnaps() {
    prevMasterySnap = { ...state.mastery };
    prevStarredSnap = { ...state.starred };
  }

  function loadState() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.mastery && typeof saved.mastery === "object") state.mastery = saved.mastery;
        if (saved.masteryTs && typeof saved.masteryTs === "object") state.masteryTs = saved.masteryTs;
        if (saved.starred && typeof saved.starred === "object") state.starred = saved.starred;
        if (saved.starredTs && typeof saved.starredTs === "object") state.starredTs = saved.starredTs;
        if (saved.theme === "dark" || saved.theme === "light") state.theme = saved.theme;
        if (typeof saved.streak === "number") state.streak = saved.streak;
        if (typeof saved.soundOn === "boolean") state.soundOn = saved.soundOn;
        if (Array.isArray(saved.examHistory)) state.examHistory = saved.examHistory.slice(0, 10);
        if (Array.isArray(saved.speedHistory)) state.speedHistory = saved.speedHistory.slice(0, 10);
        if (typeof saved.lastSavedAt === "number") state.lastSavedAt = saved.lastSavedAt;

        // Restore exact study position so reloading lands right where you stopped
        if (["sprint", "memory", "guide", "exam"].includes(saved.mode)) state.mode = saved.mode;
        if (saved.memorySub === "pairs" || saved.memorySub === "flashcard") state.memorySub = saved.memorySub;
        if (saved.guideSub === "cheatsheet" || saved.guideSub === "list") state.guideSub = saved.guideSub;
        if (typeof saved.topicId === "number" && saved.topicId >= 0 && saved.topicId <= 10) state.topicId = saved.topicId;
        if (["all", "base", "added", "added_p1", "added_p2", "added_p3", "unseen", "learning", "wrong", "starred"].includes(saved.filter)) state.filter = saved.filter;
        if (typeof saved.shuffle === "boolean") state.shuffle = saved.shuffle;
        if (Array.isArray(saved.shuffledOrder) && saved.shuffledOrder.length === ALL_QUESTIONS.length) {
          state.shuffledOrder = saved.shuffledOrder;
        }
        if (typeof saved.roundIdx === "number" && saved.roundIdx >= 0) state.roundIdx = saved.roundIdx;
        if (saved.sprintMode === "chapter" || saved.sprintMode === "chunk10") state.sprintMode = saved.sprintMode;
        if (typeof saved.sprintPos === "number" && saved.sprintPos >= 0) state.sprintPos = saved.sprintPos;
        if (typeof saved.flashIdx === "number" && saved.flashIdx >= 0) state.flashIdx = saved.flashIdx;
        syncPrevSnaps();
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
        saveState(true);
        break;
      }
    } catch (_) {}
  }

  function saveState(skipCloudNotify = false) {
    try {
      const now = Date.now();
      let studyDataChanged = false;

      if (!skipCloudNotify) {
        const allMKeys = new Set([...Object.keys(prevMasterySnap), ...Object.keys(state.mastery)]);
        for (const k of allMKeys) {
          if ((prevMasterySnap[k] || 0) !== (state.mastery[k] || 0)) {
            state.masteryTs[k] = now;
            studyDataChanged = true;
          }
        }
        const allSKeys = new Set([...Object.keys(prevStarredSnap), ...Object.keys(state.starred)]);
        for (const k of allSKeys) {
          if (Boolean(prevStarredSnap[k]) !== Boolean(state.starred[k])) {
            state.starredTs[k] = now;
            studyDataChanged = true;
          }
        }
      }

      syncPrevSnaps();
      state.lastSavedAt = now;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mastery: state.mastery,
        masteryTs: state.masteryTs,
        starred: state.starred,
        starredTs: state.starredTs,
        theme: state.theme,
        streak: state.streak,
        soundOn: state.soundOn,
        examHistory: state.examHistory.slice(0, 10),
        speedHistory: state.speedHistory.slice(0, 10),
        lastSavedAt: state.lastSavedAt,
        mode: state.mode,
        memorySub: state.memorySub,
        guideSub: state.guideSub,
        topicId: state.topicId,
        filter: state.filter,
        shuffle: state.shuffle,
        shuffledOrder: state.shuffle ? state.shuffledOrder : null,
        sprintMode: state.sprintMode,
        roundIdx: state.roundIdx,
        sprintPos: state.sprintPos,
        flashIdx: state.flashIdx
      }));

      if (!skipCloudNotify && window.BTHTSync && typeof window.BTHTSync.notifyLocalChange === "function") {
        window.BTHTSync.notifyLocalChange(studyDataChanged);
      }
    } catch (_) {}
  }

  function getMastery(id) {
    return state.mastery[id] || 0;
  }

  function promoteMastery(id) {
    const cur = getMastery(id);
    state.mastery[id] = cur >= 1 ? 2 : 1;
  }

  function renderMasteryText(node, id) {
    const lv = getMastery(id);
    node.className = "meta-state";
    if (lv >= 2) { node.classList.add("lv-solid"); node.textContent = "Thuộc chắc"; }
    else if (lv === 1) { node.classList.add("lv-learn"); node.textContent = "Đang nhớ 1/2"; }
    else if (lv === -1) { node.classList.add("lv-wrong"); node.textContent = "Cần nhồi"; }
    else { node.textContent = "Mới"; }
  }

  // ==========================================
  // AUDIO & VIETNAMESE VOICE
  // ==========================================
  let audioCtx = null;

  function playTone(type) {
    if (!state.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const note = (freq, start, dur, vol, wave = "sine") => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(vol, start + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      };
      if (type === "ok") { note(587.33, now, 0.12, 0.07); note(880, now + 0.07, 0.16, 0.08); }
      else if (type === "wrong") { note(220, now, 0.15, 0.07, "triangle"); note(185, now + 0.08, 0.18, 0.06, "triangle"); }
      else if (type === "win") { note(523.25, now, 0.12, 0.07); note(659.25, now + 0.09, 0.12, 0.07); note(783.99, now + 0.18, 0.24, 0.09); }
    } catch (_) {}
  }

  function speakItem(item, includeAnswer) {
    if (!item || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const text = includeAnswer
        ? `${item.cue}. Đáp án: ${item.anchor}. Mẹo nhớ: ${item.tip}`
        : `Câu ${item.id}. ${item.q}`;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "vi-VN";
      u.rate = 1.02;
      const vi = window.speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("vi"));
      if (vi) u.voice = vi;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  // ==========================================
  // SAFE TEXT & SUBTLE HIGHLIGHTING
  // ==========================================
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
    const raw = String(item.q || "");
    const hl = String(item.hl || "").trim();
    if (!hl) return escapeHtml(raw);
    const idx = raw.toLowerCase().indexOf(hl.toLowerCase());
    if (idx === -1) return escapeHtml(raw);
    const before = raw.slice(0, idx);
    const match = raw.slice(idx, idx + hl.length);
    const after = raw.slice(idx + hl.length);
    return `${escapeHtml(before)}<mark class="cue-mark">${escapeHtml(match)}</mark>${escapeHtml(after)}`;
  }

  // ==========================================
  // DECK FILTERING & SPRINT QUEUE
  // ==========================================
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function makeShuffledOrder() {
    state.shuffledOrder = shuffleArray(ALL_QUESTIONS.map(q => q.id));
  }

  function getFilteredQuestions() {
    const qLower = state.search.trim().toLowerCase();
    let list = ALL_QUESTIONS.filter(item => {
      if (state.topicId !== 0 && item.topic !== state.topicId) return false;
      const lv = getMastery(item.id);
      if (state.filter === "base" && item.isNew) return false;
      if (state.filter === "added" && !item.isNew) return false;
      if (state.filter === "added_p1" && item.batch !== "p1") return false;
      if (state.filter === "added_p2" && item.batch !== "p2") return false;
      if (state.filter === "added_p3" && item.batch !== "p3") return false;
      if (state.filter === "unseen" && lv !== 0) return false;
      if (state.filter === "learning" && lv !== 1) return false;
      if (state.filter === "wrong" && lv !== -1) return false;
      if (state.filter === "starred" && !state.starred[item.id]) return false;
      if (qLower) {
        const hay = [
          String(item.id), item.q, item.cue || "", item.anchor || "",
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

  // Build ordered list of rounds:
  // - In "chapter" mode: 1 round = 1 full chapter (từ đầu đến cuối chương không bị ngắt!)
  // - In "chunk10" mode: 1 round = 10 questions
  function getSprintRounds(deck) {
    if (!deck.length) return [];
    if (state.sprintMode === "chapter") {
      if (state.topicId !== 0) {
        const t = TOPIC_MAP.get(state.topicId);
        return [{
          label: `Chương ${t.id} · 1 mạch (${deck.length} câu)`,
          shortTitle: `Chương ${t.id}: ${t.short}`,
          topicId: t.id,
          items: deck
        }];
      }
      // All topics selected: group by chapter 1..10 so each round is 1 full chapter
      const groups = [];
      for (const t of TOPICS) {
        const items = deck.filter(q => q.topic === t.id);
        if (items.length) {
          groups.push({
            label: `Chương ${t.id} / ${TOPICS.length} · ${items.length} câu`,
            shortTitle: `Chương ${t.id}: ${t.short}`,
            topicId: t.id,
            items
          });
        }
      }
      return groups.length ? groups : [{ label: `1 mạch (${deck.length} câu)`, shortTitle: "Toàn bộ", topicId: 0, items: deck }];
    }
    const rounds = [];
    const total = Math.max(1, Math.ceil(deck.length / SPRINT_SIZE));
    for (let r = 0; r < total; r++) {
      const items = deck.slice(r * SPRINT_SIZE, (r + 1) * SPRINT_SIZE);
      rounds.push({
        label: `Chặng ${r + 1} / ${total}`,
        shortTitle: `Chặng ${r + 1}`,
        topicId: state.topicId,
        items
      });
    }
    return rounds;
  }

  function getTotalRounds(deck) {
    return Math.max(1, getSprintRounds(deck).length);
  }

  function shuffleQuestionOptions(q, avoidLetter = null) {
    const letters = ["A", "B", "C", "D"];
    let order = shuffleArray(letters);
    if (avoidLetter) {
      const targetPos = letters.indexOf(avoidLetter);
      if (order[targetPos] === q.ans) {
        // Swap correct answer to a different slot so re-queued questions never stay on the same letter
        const alt = (targetPos + 1 + Math.floor(Math.random() * 3)) % 4;
        [order[targetPos], order[alt]] = [order[alt], order[targetPos]];
      }
    }
    const displayOpts = {};
    let correctLetter = q.ans;
    order.forEach((orig, idx) => {
      const nl = letters[idx];
      displayOpts[nl] = q.opts[orig];
      if (orig === q.ans) correctLetter = nl;
    });
    return { displayOpts, correctLetter };
  }

  function buildSprintRound(deck, roundIdx) {
    const rounds = getSprintRounds(deck);
    const totalRounds = Math.max(1, rounds.length);
    state.roundIdx = Math.max(0, Math.min(totalRounds - 1, roundIdx));
    const slice = rounds[state.roundIdx] ? rounds[state.roundIdx].items : [];
    state.sprintQueue = slice.map(q => ({
      q,
      isRequeue: false,
      result: null,
      choice: null,
      ...shuffleQuestionOptions(q)
    }));
    state.sprintPos = 0;
    state.sprintDone = false;
  }

  // ==========================================
  // THEME, SOUND & TOP PROGRESS
  // ==========================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    el.themeIcon.textContent = state.theme === "dark" ? "☀" : "☾";
    const metaTheme = document.getElementById("metaThemeColor");
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#0f172a" : "#f1f5fb");
  }

  function applySoundUI() {
    el.soundIcon.textContent = state.soundOn ? "♪" : "✕";
    el.btnToggleSound.classList.toggle("is-on", state.soundOn);
  }

  function renderTopStats() {
    const isBaseOnly = state.filter === "base";
    const scopeQs = isBaseOnly ? ALL_QUESTIONS.filter(q => !q.isNew) : ALL_QUESTIONS;
    let solid = 0, learn = 0, wrong = 0, star = 0;
    for (const q of scopeQs) {
      const lv = getMastery(q.id);
      if (lv >= 2) solid++;
      else if (lv === 1) learn++;
      else if (lv === -1) wrong++;
      if (state.starred[q.id]) star++;
    }
    const scopeTotal = scopeQs.length || 1;
    el.progressSolid.style.width = `${(solid / scopeTotal) * 100}%`;
    el.progressLearning.style.width = `${(learn / scopeTotal) * 100}%`;
    el.progressWrong.style.width = `${(wrong / scopeTotal) * 100}%`;
    el.progressTrack.setAttribute("aria-valuemax", String(scopeTotal));
    el.progressTrack.setAttribute("aria-valuenow", String(solid + learn));

    const scopeLabel = isBaseOnly ? " (gốc)" : "";
    el.progressSummary.textContent = wrong > 0
      ? `${solid + learn}/${scopeTotal}${scopeLabel} · ${wrong} sai`
      : `${solid + learn}/${scopeTotal}${scopeLabel}`;

    // Full-bank counts for filter options
    let allSolid = 0, allLearn = 0, allWrong = 0, allStar = 0;
    for (const q of ALL_QUESTIONS) {
      const lv = getMastery(q.id);
      if (lv >= 2) allSolid++;
      else if (lv === 1) allLearn++;
      else if (lv === -1) allWrong++;
      if (state.starred[q.id]) allStar++;
    }
    const total = ALL_QUESTIONS.length || 1;
    const totalBase = ALL_QUESTIONS.filter(q => !q.isNew).length;
    const totalNew = total - totalBase;

    // Populate clean Topic Dropdown options
    const curTopic = String(state.topicId);
    const opts = [
      isBaseOnly
        ? `<option value="0">📘 Tất cả 10 chủ đề · Bộ gốc (${solid + learn}/${scopeTotal})</option>`
        : `<option value="0">Tất cả 10 chủ đề (${allSolid + allLearn}/${total} · +${totalNew} mới)</option>`
    ];
    for (const t of TOPICS) {
      const qs = scopeQs.filter(q => q.topic === t.id);
      const done = qs.filter(q => getMastery(q.id) >= 1).length;
      const nc = isBaseOnly ? 0 : qs.filter(q => q.isNew).length;
      const newPart = nc > 0 ? ` · +${nc} mới` : "";
      opts.push(`<option value="${t.id}">CĐ ${t.id}: ${escapeHtml(t.short)} (${done}/${qs.length}${newPart})</option>`);
    }
    el.topicSelect.innerHTML = opts.join("");
    el.topicSelect.value = curTopic;

    // Update filter labels with live counts
    const unseen = total - allSolid - allLearn - allWrong;
    const totalP1 = ALL_QUESTIONS.filter(q => q.batch === "p1").length;
    const totalP2 = ALL_QUESTIONS.filter(q => q.batch === "p2").length;
    const totalP3 = ALL_QUESTIONS.filter(q => q.batch === "p3").length;
    el.filterSelect.innerHTML = `
      <option value="all">Tất cả (${total})</option>
      <option value="base">📘 Bộ gốc (${totalBase})</option>
      <option value="added_p3">✨ Mới Thực hành P3 (${totalP3})</option>
      <option value="added_p2">✨ Mới Ảnh P2 (${totalP2})</option>
      <option value="added_p1">✨ Mới Bảo mật P1 (${totalP1})</option>
      <option value="added">✨ Tất cả câu mới (${totalNew})</option>
      <option value="unseen">Chưa học (${unseen})</option>
      <option value="learning">Đang nhớ (${allLearn})</option>
      <option value="wrong">Cần nhồi (${allWrong})</option>
      <option value="starred">Đã lưu ★ (${allStar})</option>
    `;
    el.filterSelect.value = state.filter;
  }

  function renderPrimeBanner() {
    const show = state.topicId !== 0 && state.mode !== "exam" && !(state.mode === "guide" && state.guideSub === "cheatsheet");
    if (!show) {
      el.primeBanner.hidden = true;
      return;
    }
    const t = TOPIC_MAP.get(state.topicId);
    if (!t) return;
    el.primeBanner.hidden = false;
    el.primeTitle.textContent = `Tóm tắt 30s · CĐ ${t.id}: ${t.name}`;
    el.primeText.innerHTML = highlightKw(t.summary);
  }

  function renderSubviewBar() {
    if (state.mode === "memory") {
      el.subviewBar.hidden = false;
      el.subviewSegmented.innerHTML = `
        <button type="button" class="seg-btn${state.memorySub === "pairs" ? " is-active" : ""}" data-sub="pairs">Khóa nhớ (Hỏi → Chốt)</button>
        <button type="button" class="seg-btn${state.memorySub === "flashcard" ? " is-active" : ""}" data-sub="flashcard">Lật thẻ Flashcard</button>
      `;
      el.subviewRight.innerHTML = state.memorySub === "pairs"
        ? `<button type="button" class="quiet-btn" id="btnToggleMaskPairs">${state.maskPairs ? "Hiện vế phải" : "Che vế phải để tự nhẩm"}</button>`
        : "";

      el.subviewSegmented.querySelectorAll("[data-sub]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.memorySub = btn.dataset.sub;
          state.flipped = false;
          render();
        });
      });
      const btnMask = document.getElementById("btnToggleMaskPairs");
      if (btnMask) btnMask.addEventListener("click", () => { state.maskPairs = !state.maskPairs; render(); });
    } else if (state.mode === "guide") {
      el.subviewBar.hidden = false;
      el.subviewSegmented.innerHTML = `
        <button type="button" class="seg-btn${state.guideSub === "cheatsheet" ? " is-active" : ""}" data-sub="cheatsheet">Tóm tắt &amp; Bẫy hay sai</button>
        <button type="button" class="seg-btn${state.guideSub === "list" ? " is-active" : ""}" data-sub="list">Tra cứu ${ALL_QUESTIONS.length} câu</button>
      `;
      el.subviewRight.innerHTML = state.guideSub === "cheatsheet" && state.topicId === 0
        ? `<button type="button" class="quiet-btn" id="btnMaskCheat">${state.maskCheat ? "Hiện lại số & lệnh" : "Che số & lệnh để tự dò"}</button>`
        : state.guideSub === "list"
          ? `<button type="button" class="quiet-btn" id="btnToggleRevealAll">${state.revealAllList ? "Ẩn đáp án để tự dò" : "Hiện toàn bộ đáp án"}</button>`
          : "";

      el.subviewSegmented.querySelectorAll("[data-sub]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.guideSub = btn.dataset.sub;
          render();
        });
      });
      const btnCheat = document.getElementById("btnMaskCheat");
      if (btnCheat) btnCheat.addEventListener("click", () => { state.maskCheat = !state.maskCheat; render(); });
      const btnRev = document.getElementById("btnToggleRevealAll");
      if (btnRev) btnRev.addEventListener("click", () => { state.revealAllList = !state.revealAllList; render(); });
    } else {
      el.subviewBar.hidden = true;
    }
  }

  // ==========================================
  // MASTER RENDER COORDINATOR
  // ==========================================
  function render() {
    renderTopStats();
    renderPrimeBanner();
    renderSubviewBar();

    el.modeTabs.forEach(tab => {
      const active = tab.dataset.mode === state.mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    el.btnShuffle.classList.toggle("is-active", state.shuffle);

    const isExam = state.mode === "exam";
    const isExamActive = isExam && (state.exam.phase === "active" || state.speed.phase === "active");
    const isCheatsheet = state.mode === "guide" && state.guideSub === "cheatsheet";

    el.workspace.classList.toggle("is-exam-desk", isExam);
    if (document.body && document.body.classList) {
      document.body.classList.toggle("is-exam-active", isExamActive);
    }
    el.contextBar.hidden = isExam;
    el.btnOpenMap.hidden = isExamActive;
    el.filterSelectWrap.hidden = isCheatsheet;
    el.btnShuffle.hidden = isCheatsheet;
    el.searchWrap.hidden = isCheatsheet;

    el.emptyState.hidden = true;
    el.sprintStage.hidden = true;
    el.pairsStage.hidden = true;
    el.flashStage.hidden = true;
    el.guideStage.hidden = true;
    el.listStage.hidden = true;
    el.examStage.hidden = true;

    if (isExam) {
      el.examStage.hidden = false;
      renderExam();
      return;
    }

    if (isCheatsheet) {
      el.guideStage.hidden = false;
      renderGuide();
      return;
    }

    const deck = getFilteredQuestions();
    if (!deck.length) {
      el.emptyState.hidden = false;
      if (state.filter === "wrong") {
        el.emptyTitle.textContent = "Không còn câu nào cần nhồi lại";
        el.emptyDesc.textContent = "Chuyển sang 'Đang nhớ' hoặc 'Tất cả' để tiếp tục.";
      } else if (state.filter === "starred") {
        el.emptyTitle.textContent = "Chưa có câu nào được lưu sao ★";
        el.emptyDesc.textContent = "Bấm ☆ ở những câu hay nhầm để gom vào đây ôn riêng.";
      } else {
        el.emptyTitle.textContent = "Không tìm thấy câu hỏi phù hợp";
        el.emptyDesc.textContent = "Thử bỏ lọc hoặc nhập từ khóa ngắn hơn (445, FSMO, SAM, SYSVOL).";
      }
      return;
    }

    if (state.mode === "sprint") {
      el.sprintStage.hidden = false;
      renderSprint(deck);
    } else if (state.mode === "memory") {
      if (state.memorySub === "pairs") {
        el.pairsStage.hidden = false;
        renderPairs(deck);
      } else {
        el.flashStage.hidden = false;
        renderFlashcard(deck);
      }
    } else {
      el.listStage.hidden = false;
      renderList(deck);
    }
  }

  // ==========================================
  // MODE 1: LUYỆN TẬP (10-CÂU + AUTO RE-QUEUE)
  // ==========================================
  function renderSprint(deck) {
    const rounds = getSprintRounds(deck);
    const totalRounds = Math.max(1, rounds.length);
    if (!state.sprintQueue.length) buildSprintRound(deck, state.roundIdx);
    const curRound = rounds[state.roundIdx] || { label: `Chặng 1 / 1`, shortTitle: "Chặng 1" };

    el.sprintRoundLabel.textContent = curRound.label;
    const isSingleTopicChapter = state.sprintMode === "chapter" && state.topicId !== 0;
    el.btnPrevRound.disabled = isSingleTopicChapter ? state.topicId <= 1 : state.roundIdx === 0;
    el.btnNextRound.disabled = isSingleTopicChapter ? state.topicId >= TOPICS.length : state.roundIdx >= totalRounds - 1;
    if (el.btnToggleSprintMode) {
      el.btnToggleSprintMode.textContent = state.sprintMode === "chapter" ? "1 mạch" : "10 câu";
      el.btnToggleSprintMode.title = state.sprintMode === "chapter"
        ? "Đang học 1 mạch cả chương — bấm để chia nhỏ 10 câu/chặng"
        : "Đang chia 10 câu/chặng — bấm để học 1 mạch trọn cả chương";
    }

    el.sprintDots.classList.toggle("is-dense", state.sprintQueue.length > 15);
    el.sprintDots.innerHTML = state.sprintQueue.map((entry, idx) => {
      const cls = ["sprint-dot"];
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
      const missed = originals.filter(e => e.result !== "ok").map(e => e.q);

      el.summaryTitle.textContent = state.sprintMode === "chapter"
        ? `Hoàn thành trọn ${curRound.shortTitle}!`
        : `Xong ${curRound.shortTitle}`;
      el.summarySub.textContent = missed.length === 0
        ? `Xuất sắc! Bạn đúng trọn ${originals.length}/${originals.length} câu ngay lần đầu.`
        : `Đã nhồi lại ${missed.length} câu nhầm ngay trong lượt học. Lướt lại nhanh bên dưới để chốt nhớ.`;
      el.sumRight.textContent = String(firstRight);
      el.sumRetry.textContent = String(missed.length);

      if (missed.length > 0) {
        el.summaryRecap.hidden = false;
        el.summaryRecapList.innerHTML = missed.map(q => `
          <div class="recap-item">
            <span>#${q.id} · ${escapeHtml(q.cue)}</span>
            <span class="recap-anchor">→ ${escapeHtml(q.anchor)}</span>
          </div>
        `).join("");
      } else {
        el.summaryRecap.hidden = true;
      }

      const hasNext = isSingleTopicChapter
        ? state.topicId < TOPICS.length
        : state.roundIdx < totalRounds - 1;
      el.btnGoNextRound.hidden = !hasNext;
      el.btnGoNextRound.textContent = state.sprintMode === "chapter"
        ? (isSingleTopicChapter ? `Sang Chương ${state.topicId + 1} →` : `Sang chương tiếp theo →`)
        : "Sang chặng tiếp theo →";
      return;
    }

    el.quizCard.hidden = false;
    el.sprintSummary.hidden = true;

    const entry = state.sprintQueue[state.sprintPos];
    const item = entry.q;
    const topic = TOPIC_MAP.get(item.topic);

    el.quizCounter.textContent = `Câu #${item.id} (${state.sprintPos + 1}/${state.sprintQueue.length})`;
    el.quizTopicTag.textContent = `CĐ ${topic.id}: ${topic.short}`;
    renderMasteryText(el.quizMasteryBadge, item.id);
    if (el.quizNewBadge) {
      el.quizNewBadge.hidden = !item.isNew;
      if (item.isNew) el.quizNewBadge.textContent = `✨ ${item.sourceTag || "Mới thêm"}`;
    }
    el.quizRequeueBadge.hidden = !entry.isRequeue;
    updateStarBtn(el.quizStarBtn, item.id);

    el.quizQuestion.innerHTML = renderQuestionHtml(item);

    const answered = entry.choice !== null;
    const opts = entry.displayOpts || item.opts;
    const correctAns = entry.correctLetter || item.ans;
    el.quizOptions.innerHTML = "";
    ["A", "B", "C", "D"].forEach(letter => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.disabled = answered;

      let badge = "";
      if (answered) {
        if (letter === correctAns) { btn.classList.add("is-correct"); badge = "✓"; }
        else if (letter === entry.choice) { btn.classList.add("is-wrong"); badge = "✗"; }
        else { btn.classList.add("is-dimmed"); }
      }

      btn.innerHTML = `
        <span class="option-letter">${letter}</span>
        <span>${escapeHtml(opts[letter])}</span>
        <span class="option-badge">${badge}</span>
      `;
      btn.addEventListener("click", () => handleSprintAnswer(entry, letter));
      el.quizOptions.appendChild(btn);
    });

    if (answered) {
      el.quizFeedback.hidden = false;
      el.btnPeekAnswer.hidden = true;
      if (entry.choice === correctAns) {
        const solid = getMastery(item.id) >= 2;
        el.feedbackStatus.className = "reveal-status is-ok";
        el.feedbackStatus.textContent = solid
          ? `✓ Chính xác (${correctAns}) · Đã lên Thuộc chắc`
          : `✓ Chính xác (${correctAns}) · Đang nhớ 1/2`;
      } else if (entry.choice === "PEEK") {
        el.feedbackStatus.className = "reveal-status is-peek";
        el.feedbackStatus.textContent = `Đáp án đúng: ${correctAns} · Sẽ hỏi lại sau 3 câu (đã đảo vị trí)`;
      } else {
        el.feedbackStatus.className = "reveal-status is-err";
        el.feedbackStatus.textContent = `✗ Bạn chọn ${entry.choice}, đáp án đúng là ${correctAns} · Sẽ hỏi lại sau 3 câu (đã đảo vị trí)`;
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
    el.btnNextQuiz.textContent = state.sprintPos >= state.sprintQueue.length - 1
      ? (state.sprintMode === "chapter" ? "Chốt chương" : "Chốt chặng")
      : "Câu tiếp →";
  }

  function scheduleRequeue(item, avoidLetter = null) {
    const alreadyQueued = state.sprintQueue.slice(state.sprintPos + 1).some(e => e.q.id === item.id);
    if (alreadyQueued) return;
    const insertAt = Math.min(state.sprintPos + 4, state.sprintQueue.length);
    state.sprintQueue.splice(insertAt, 0, {
      q: item,
      isRequeue: true,
      result: null,
      choice: null,
      ...shuffleQuestionOptions(item, avoidLetter)
    });
  }

  function handleSprintAnswer(entry, letter) {
    if (entry.choice !== null) return;
    const correctAns = entry.correctLetter || entry.q.ans;
    entry.choice = letter;
    if (letter === correctAns) {
      entry.result = "ok";
      promoteMastery(entry.q.id);
      state.streak += 1;
      playTone("ok");
    } else {
      entry.result = "wrong";
      state.mastery[entry.q.id] = -1;
      state.streak = 0;
      scheduleRequeue(entry.q, correctAns);
      playTone("wrong");
    }
    saveState();
    render();
  }

  function peekSprintAnswer() {
    if (state.sprintDone) return;
    const entry = state.sprintQueue[state.sprintPos];
    if (!entry || entry.choice !== null) return;
    const correctAns = entry.correctLetter || entry.q.ans;
    entry.choice = "PEEK";
    entry.result = "wrong";
    state.mastery[entry.q.id] = -1;
    state.streak = 0;
    scheduleRequeue(entry.q, correctAns);
    playTone("wrong");
    saveState();
    render();
  }

  function stepSprint(delta) {
    if (state.sprintDone) return;
    const next = state.sprintPos + delta;
    if (next < 0) return;
    if (next >= state.sprintQueue.length) {
      state.sprintDone = true;
      playTone("win");
      render();
      return;
    }
    state.sprintPos = next;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==========================================
  // MODE 2: THẺ NHỚ (KHÓA NHỚ & FLASHCARD)
  // ==========================================
  function renderPairs(deck) {
    el.pairsGrid.classList.toggle("pairs-masked", state.maskPairs);
    const frag = document.createDocumentFragment();

    for (let i = 0; i < deck.length; i++) {
      if (i % 10 === 0) {
        const head = document.createElement("div");
        head.className = "pair-chunk-head";
        head.textContent = `Nhóm ${Math.floor(i / 10) + 1} · Mục ${i + 1}–${Math.min(i + 10, deck.length)}`;
        frag.appendChild(head);
      }

      const item = deck[i];
      const lv = getMastery(item.id);
      const row = document.createElement("div");
      row.className = "pair-row";
      const bLabel = item.batch === "p3" ? "Thực hành P3" : (item.batch === "p2" ? "Ảnh P2" : "P1");
      const newBadge = item.isNew ? ` <span class="meta-new-badge">✨ ${bLabel} #${String(item.origId || "").padStart(3, "0")}</span>` : "";
      row.innerHTML = `
        <span class="pair-id">#${item.id}</span>
        <div class="pair-cue">${highlightKw(item.cue)}${newBadge}</div>
        <span class="pair-arrow" aria-hidden="true">→</span>
        <div class="pair-anchor-wrap" role="button" tabindex="0">
          <span class="pair-anchor-text">${highlightKw(item.anchor)}</span>
          <span class="pair-anchor-sub">${highlightKw(item.tip)}</span>
        </div>
        <button type="button" class="pair-check-btn${lv >= 2 ? " is-solid" : lv === 1 ? " is-learn" : ""}" data-pair-check="${item.id}" title="Đánh dấu mức nhớ">
          ${lv >= 2 ? "✓✓" : lv === 1 ? "✓" : "○"}
        </button>
      `;

      const wrap = row.querySelector(".pair-anchor-wrap");
      wrap.addEventListener("click", () => row.classList.toggle("is-unmasked"));
      wrap.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.code === "Space") { e.preventDefault(); row.classList.toggle("is-unmasked"); }
      });

      row.querySelector("[data-pair-check]").addEventListener("click", () => {
        const cur = getMastery(item.id);
        state.mastery[item.id] = cur >= 2 ? 0 : cur === 1 ? 2 : 1;
        if (state.mastery[item.id] >= 1) playTone("ok");
        saveState();
        render();
      });
      frag.appendChild(row);
    }

    el.pairsGrid.innerHTML = "";
    el.pairsGrid.appendChild(frag);
  }

  function renderFlashcard(deck) {
    if (state.flashIdx >= deck.length) state.flashIdx = 0;
    const item = deck[state.flashIdx];
    const topic = TOPIC_MAP.get(item.topic);

    el.flashCounter.textContent = `Thẻ #${item.id} (${state.flashIdx + 1}/${deck.length})`;
    el.flashTopicTag.textContent = `CĐ ${topic.id}: ${topic.short}`;
    renderMasteryText(el.flashMasteryBadge, item.id);
    if (el.flashNewBadge) {
      el.flashNewBadge.hidden = !item.isNew;
      if (item.isNew) el.flashNewBadge.textContent = `✨ ${item.sourceTag || "Mới thêm"}`;
    }
    updateStarBtn(el.flashStarBtn, item.id);

    if (state.flashShuffle.id !== item.id) {
      state.flashShuffle = { id: item.id, ...shuffleQuestionOptions(item) };
    }
    const fOpts = state.flashShuffle.displayOpts || item.opts;
    const fAns = state.flashShuffle.correctLetter || item.ans;

    el.flashCard.classList.toggle("is-flipped", state.flipped);
    el.flashQuestion.innerHTML = renderQuestionHtml(item);
    el.chkFlashShowOpts.checked = state.flashShowOpts;
    el.flashChoices.hidden = !state.flashShowOpts;
    el.flashChoices.innerHTML = ["A", "B", "C", "D"]
      .map(l => `<li><strong>${l}.</strong> ${escapeHtml(fOpts[l])}</li>`).join("");

    el.flashFormulaCue.innerHTML = highlightKw(item.cue);
    el.flashFormulaAnchor.innerHTML = highlightKw(item.anchor);
    el.flashAnswer.textContent = state.flashShowOpts
      ? `Đáp án ${fAns}: ${fOpts[fAns]}`
      : `Đáp án đúng: ${item.opts[item.ans]}`;
    el.flashTip.innerHTML = highlightKw(item.tip);
    el.flashExplain.innerHTML = highlightKw(item.explain);
    el.btnPrevFlash.disabled = state.flashIdx === 0;
  }

  function rateFlashcard(levelVal) {
    const deck = getFilteredQuestions();
    if (!deck.length) return;
    const item = deck[state.flashIdx];
    state.mastery[item.id] = levelVal;
    if (levelVal >= 1) { state.streak += 1; playTone("ok"); }
    else { state.streak = 0; playTone("wrong"); }
    saveState();
    stepFlash(1);
  }

  function stepFlash(delta) {
    const deck = getFilteredQuestions();
    if (!deck.length) return;
    if (delta > 0 && state.flashIdx >= deck.length - 1) state.flashIdx = 0;
    else state.flashIdx = Math.max(0, Math.min(deck.length - 1, state.flashIdx + delta));
    state.flipped = false;
    state.flashShuffle = { id: null, displayOpts: null, correctLetter: null };
    saveState();
    render();
  }

  // ==========================================
  // MODE 3: SỔ TAY & TRA CỨU
  // ==========================================
  function renderGuide() {
    el.guideStage.classList.toggle("is-cheat-masked", state.maskCheat);

    if (state.topicId === 0) {
      const gc = KNOWLEDGE.globalCheat || {};
      el.guideStage.innerHTML = `
        <section class="guide-section">
          <h2>Sổ tay tổng hợp &amp; 8 cặp dễ nhầm</h2>
          <p class="guide-lead">Đọc lướt các cặp A ≠ B, con số vàng và 11 lệnh hệ thống trước khi vào luyện tập hoặc thi thử.</p>
          <div class="guide-cta-row">
            <button type="button" class="primary-btn" id="btnGuideGoSprint">Vào luyện tập →</button>
            <button type="button" class="secondary-btn" id="btnGuideGoExam">Thi thử 50 câu</button>
          </div>
        </section>

        <section class="guide-section">
          <h3>8 cặp khái niệm dễ nhầm (A ≠ B)</h3>
          <div class="trap-table">
            ${(gc.traps || []).map(tr => `
              <div class="trap-row">
                <div class="trap-row-title">${escapeHtml(tr.title)}</div>
                <div class="trap-pair">
                  <span><strong>${highlightKw(tr.leftLabel)}:</strong> ${highlightKw(tr.leftText)}</span>
                  <span class="trap-vs">≠</span>
                  <span><strong>${highlightKw(tr.rightLabel)}:</strong> ${highlightKw(tr.rightText)}</span>
                </div>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="guide-section">
          <h3>9 con số &amp; cổng mạng cần thuộc</h3>
          <div class="clean-list">
            ${(gc.goldenNumbers || []).map(n => `
              <div class="clean-row" data-reveal-row>
                <span class="clean-row-k">${escapeHtml(n.label)}</span>
                <span class="clean-row-v"><strong>${escapeHtml(n.value)}</strong> — ${highlightKw(n.sub)}</span>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="guide-section">
          <h3>11 lệnh Run / CMD</h3>
          <div class="clean-list">
            ${(gc.commands || []).map(c => `
              <div class="clean-row" data-reveal-row>
                <span class="clean-row-k"><code class="kw">${escapeHtml(c.cmd)}</code></span>
                <span class="clean-row-v">${highlightKw(c.desc)}</span>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="guide-section">
          <h3>4 đường dẫn &amp; file hệ thống</h3>
          <div class="clean-list">
            ${(gc.paths || []).map(p => `
              <div class="clean-row">
                <span class="clean-row-k">${escapeHtml(p.name)}</span>
                <span class="clean-row-v"><code class="kw">${escapeHtml(p.path)}</code> — ${highlightKw(p.note)}</span>
              </div>
            `).join("")}
          </div>
        </section>
      `;

      const b1 = document.getElementById("btnGuideGoSprint");
      const b2 = document.getElementById("btnGuideGoExam");
      if (b1) b1.addEventListener("click", () => { state.mode = "sprint"; render(); });
      if (b2) b2.addEventListener("click", () => { state.mode = "exam"; render(); });
      el.guideStage.querySelectorAll("[data-reveal-row]").forEach(r => {
        r.addEventListener("click", () => r.classList.toggle("is-revealed"));
      });
      return;
    }

    const t = TOPIC_MAP.get(state.topicId);
    const tk = KNOWLEDGE.topics[state.topicId];
    if (!t || !tk) return;

    el.guideStage.innerHTML = `
      <section class="guide-section">
        <span class="eyebrow">CHỦ ĐỀ ${t.id} · CÂU ${t.range}</span>
        <h2>${escapeHtml(t.name)}</h2>
        <p class="guide-lead">${highlightKw(t.summary)}</p>
        <div class="guide-cta-row">
          <button type="button" class="primary-btn" id="btnGuideTopicSprint">Luyện CĐ ${t.id} ngay →</button>
          <button type="button" class="secondary-btn" id="btnGuideTopicPairs">Nạp khóa nhớ CĐ ${t.id}</button>
        </div>
      </section>

      <section class="guide-section">
        <h3>${escapeHtml(tk.analogyTitle)}</h3>
        <div class="clean-list">
          ${tk.analogyBullets.map(b => `
            <div class="clean-row">
              <span class="clean-row-k">${escapeHtml(b.key)}</span>
              <span class="clean-row-v">${highlightKw(b.text)}</span>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="guide-section">
        <h3>${escapeHtml(tk.flowTitle)}</h3>
        <div class="flow-line">
          ${tk.flowSteps.map((s, i) => `
            <span class="flow-node">${highlightKw(s)}</span>
            ${i < tk.flowSteps.length - 1 ? '<span class="flow-sep">→</span>' : ""}
          `).join("")}
        </div>
      </section>

      <section class="guide-section">
        <h3>Điểm mấu chốt hay ra đề</h3>
        <div class="clean-list">
          ${tk.facts.map(f => `
            <div class="clean-row">
              <span class="clean-row-k">${escapeHtml(f.k)}</span>
              <span class="clean-row-v">${highlightKw(f.v)}</span>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="guide-section guide-section-warn">
        <h3>Bẫy hay sai ở Chủ đề ${t.id}</h3>
        <ul class="trap-note-list">
          ${tk.traps.map(tr => `<li>${highlightKw(tr)}</li>`).join("")}
        </ul>
      </section>
    `;

    const bs = document.getElementById("btnGuideTopicSprint");
    const bp = document.getElementById("btnGuideTopicPairs");
    if (bs) bs.addEventListener("click", () => { state.mode = "sprint"; render(); });
    if (bp) bp.addEventListener("click", () => { state.mode = "memory"; state.memorySub = "pairs"; render(); });
  }

  function renderList(deck) {
    const frag = document.createDocumentFragment();
    for (const item of deck) {
      const topic = TOPIC_MAP.get(item.topic);
      const card = document.createElement("article");
      card.className = `list-card${state.revealAllList ? "" : " is-hidden-ans"}`;
      card.innerHTML = `
        <div class="card-head">
          <div class="card-meta-text">
            <span class="meta-id">#${item.id}</span>
            <span class="meta-sep">·</span>
            <span>CĐ ${topic.id}: ${escapeHtml(topic.short)}</span>
            ${item.isNew ? `<span class="meta-new-badge">✨ ${escapeHtml(item.sourceTag || "Mới thêm")}</span>` : ""}
          </div>
          <button type="button" class="ghost-ic${state.starred[item.id] ? " is-starred" : ""}" data-star-id="${item.id}">
            ${state.starred[item.id] ? "★" : "☆"}
          </button>
        </div>
        <div class="list-card-q">${renderQuestionHtml(item)}</div>
        <div class="list-ans-wrap">
          <div class="reveal-formula">
            <span class="rf-cue">${highlightKw(item.cue)}</span>
            <span class="rf-arrow">→</span>
            <strong class="rf-anchor">${highlightKw(item.anchor)}</strong>
          </div>
          <p class="reveal-tip"><strong>Đáp án ${item.ans}:</strong> ${escapeHtml(item.opts[item.ans])}</p>
          <p class="reveal-explain"><strong>Mẹo:</strong> ${highlightKw(item.tip)} — ${highlightKw(item.explain)}</p>
        </div>
      `;

      if (!state.revealAllList) {
        const rev = document.createElement("button");
        rev.type = "button";
        rev.className = "quiet-link";
        rev.textContent = "Xem đáp án";
        rev.addEventListener("click", () => {
          card.classList.toggle("is-hidden-ans");
          rev.textContent = card.classList.contains("is-hidden-ans") ? "Xem đáp án" : "Ẩn đáp án";
        });
        card.appendChild(rev);
      }

      card.querySelector("[data-star-id]").addEventListener("click", () => toggleStar(item.id));
      frag.appendChild(card);
    }

    el.studyList.innerHTML = "";
    el.studyList.appendChild(frag);
  }

  // ==========================================
  // MODE 4: THI THỬ 50 CÂU / 60 PHÚT (ĐỀ GIẤY THẬT)
  // ==========================================
  function formatExamClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function formatDurationVi(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)} phút ${String(s % 60).padStart(2, "0")} giây`;
  }

  function stopExamTimer() {
    if (state.exam.timerId !== null) {
      clearInterval(state.exam.timerId);
      state.exam.timerId = null;
    }
  }

  function saveActiveExam() {
    if (state.exam.phase !== "active") return;
    try {
      localStorage.setItem(STORAGE_KEY_EXAM, JSON.stringify({
        code: state.exam.code,
        sampling: state.exam.sampling,
        shuffleOpts: state.exam.shuffleOpts,
        view: state.exam.view,
        startedAt: state.exam.startedAt,
        endsAt: state.exam.endsAt,
        answers: state.exam.answers,
        flagged: state.exam.flagged,
        currentIdx: state.exam.currentIdx,
        items: state.exam.items.map(it => ({
          id: it.q.id,
          displayOpts: it.displayOpts,
          correctLetter: it.correctLetter
        }))
      }));
    } catch (_) {}
  }

  function clearSavedExam() {
    try { localStorage.removeItem(STORAGE_KEY_EXAM); } catch (_) {}
  }

  function updateExamClockDom() {
    const formatted = formatExamClock(state.exam.remainingSec);
    const isWarn = state.exam.remainingSec <= 600 && state.exam.remainingSec > 300;
    const isDanger = state.exam.remainingSec <= 300;

    const timeEl = document.getElementById("examClockTime");
    const boxEl = document.getElementById("examClockBox");
    if (timeEl && boxEl) {
      timeEl.textContent = formatted;
      boxEl.classList.toggle("is-warn", isWarn);
      boxEl.classList.toggle("is-danger", isDanger);
    }

    const mobTime = document.getElementById("mobExamClock");
    const mobBox = document.getElementById("mobExamClockPill");
    if (mobTime && mobBox) {
      mobTime.textContent = formatted;
      mobBox.classList.toggle("is-warn", isWarn);
      mobBox.classList.toggle("is-danger", isDanger);
    }
  }

  function syncExamClock() {
    if (state.exam.phase !== "active" || !state.exam.endsAt) return;
    const now = Date.now();
    state.exam.remainingSec = Math.max(0, Math.ceil((state.exam.endsAt - now) / 1000));
    state.exam.elapsedSec = Math.min(EXAM_DURATION_SEC, Math.max(0, Math.floor((now - state.exam.startedAt) / 1000)));
    updateExamClockDom();
    if (state.exam.remainingSec === 0) submitExam(true);
  }

  function startExamTicker() {
    stopExamTimer();
    state.exam.timerId = setInterval(syncExamClock, 1000);
  }

  function restoreActiveExam() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_EXAM);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.items) || !saved.items.length || !saved.endsAt) return false;

      const items = [];
      for (let i = 0; i < saved.items.length; i++) {
        const s = saved.items[i];
        const q = QUESTION_MAP.get(s.id);
        if (!q) return false;
        items.push({ num: i + 1, q, displayOpts: s.displayOpts, correctLetter: s.correctLetter });
      }

      state.exam.phase = "active";
      state.exam.code = saved.code || 101;
      state.exam.sampling = saved.sampling === "pure" ? "pure" : "stratified";
      state.exam.shuffleOpts = saved.shuffleOpts !== false;
      state.exam.view = saved.view === "single" ? "single" : "paper";
      state.exam.startedAt = saved.startedAt || (saved.endsAt - EXAM_DURATION_SEC * 1000);
      state.exam.endsAt = saved.endsAt;
      state.exam.items = items;
      state.exam.answers = saved.answers && typeof saved.answers === "object" ? saved.answers : {};
      state.exam.flagged = saved.flagged && typeof saved.flagged === "object" ? saved.flagged : {};
      state.exam.currentIdx = Math.max(0, Math.min(items.length - 1, saved.currentIdx || 0));
      state.exam.omrOpen = false;
      state.mode = "exam";

      syncExamClock();
      if (state.exam.phase === "active") startExamTicker();
      return true;
    } catch (_) {
      clearSavedExam();
      return false;
    }
  }

  const FOCUS_50_IDS = [
    21, 22, 25, 27, 32,
    36, 43, 48, 51, 52,
    66, 70, 73, 75, 77,
    84, 86, 89, 104, 293,
    109, 110, 115, 122, 124,
    132, 140, 152, 153, 304,
    157, 166, 168, 172, 174,
    184, 191, 192, 195, 198,
    207, 209, 218, 223, 226,
    235, 238, 239, 242, 245
  ];
  const FOCUS_50_SET = new Set(FOCUS_50_IDS);

  const TRAP_50_IDS = [
    21, 262, 27, 28, 34, 260,
    48, 53, 265, 268, 272, 274,
    66, 70, 73, 74, 75, 77, 280, 281,
    86, 89, 101, 293, 294, 295,
    110, 115, 122, 123,
    140, 152, 301, 302, 305, 307, 308, 309,
    320, 323, 335, 337, 339, 341,
    352, 359, 363, 364, 353, 242
  ];
  const TRAP_50_SET = new Set(TRAP_50_IDS);

  function getExamCandidatePool(poolMode, topicIds) {
    const allowed = new Set(Array.isArray(topicIds) && topicIds.length ? topicIds : TOPICS.map(t => t.id));
    return ALL_QUESTIONS.filter(q => {
      if (poolMode === "focus50" && !FOCUS_50_SET.has(q.id)) return false;
      if (poolMode === "trap50" && !TRAP_50_SET.has(q.id)) return false;
      if (poolMode === "base" && q.isNew) return false;
      return allowed.has(q.topic);
    });
  }

  function formatExamScopeLabel(topicIds, poolMode) {
    const ids = [...new Set(topicIds)].sort((a, b) => a - b);
    const poolTag = poolMode === "focus50"
      ? "Đề Trọng tâm 50"
      : (poolMode === "trap50" ? "Đề Bẫy 50" : (poolMode === "base" ? "250 gốc" : `${ALL_QUESTIONS.length} câu`));
    if (!ids.length || ids.length === TOPICS.length) return `10 chương · ${poolTag}`;
    if (ids.length === 5 && ids[0] === 1 && ids[4] === 5) return `5 chương đầu (CĐ 1–5) · ${poolTag}`;
    if (ids.length === 5 && ids[0] === 6 && ids[4] === 10) return `5 chương sau (CĐ 6–10) · ${poolTag}`;
    return `CĐ ${ids.join(", ")} · ${poolTag}`;
  }

  function pickExamQuestions(sampling, poolMode, topicIds) {
    const sourcePool = getExamCandidatePool(poolMode, topicIds);
    const target = Math.min(EXAM_TOTAL_QS, sourcePool.length);
    const activeTopics = TOPICS.filter(t => sourcePool.some(q => q.topic === t.id));
    if (sampling === "pure" || !activeTopics.length) return shuffleArray(sourcePool).slice(0, target);

    const totalPool = sourcePool.length;
    const buckets = activeTopics.map(t => {
      const pool = shuffleArray(sourcePool.filter(q => q.topic === t.id));
      const exact = (pool.length / totalPool) * target;
      const base = Math.min(pool.length, Math.floor(exact));
      return { pool, count: base, frac: exact - base };
    });

    let picked = buckets.reduce((acc, b) => acc + b.count, 0);
    for (const b of [...buckets].sort((a, b) => b.frac - a.frac)) {
      if (picked >= target) break;
      if (b.count < b.pool.length) { b.count += 1; picked += 1; }
    }
    return shuffleArray(buckets.flatMap(b => b.pool.slice(0, b.count)));
  }

  function startNewExam() {
    if (!state.exam.topics.length) return;
    stopExamTimer();
    const chosen = pickExamQuestions(state.exam.sampling, state.exam.pool, state.exam.topics);
    if (!chosen.length) return;
    const letters = ["A", "B", "C", "D"];
    const items = chosen.map((q, idx) => {
      const order = state.exam.shuffleOpts ? shuffleArray(letters) : letters;
      const displayOpts = {};
      let correctLetter = q.ans;
      order.forEach((orig, pos) => {
        const nl = letters[pos];
        displayOpts[nl] = q.opts[orig];
        if (orig === q.ans) correctLetter = nl;
      });
      return { num: idx + 1, q, displayOpts, correctLetter };
    });

    const now = Date.now();
    state.exam.phase = "active";
    state.exam.code = 100 + Math.floor(Math.random() * 900);
    state.exam.items = items;
    state.exam.answers = {};
    state.exam.flagged = {};
    state.exam.currentIdx = 0;
    state.exam.startedAt = now;
    state.exam.endsAt = now + EXAM_DURATION_SEC * 1000;
    state.exam.remainingSec = EXAM_DURATION_SEC;
    state.exam.elapsedSec = 0;
    state.exam.reviewFilter = "all";
    state.exam.omrOpen = false;

    saveActiveExam();
    startExamTicker();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitExam(autoTimeout = false) {
    const total = state.exam.items.length;
    const answeredCount = Object.keys(state.exam.answers).length;
    if (!autoTimeout && answeredCount < total) {
      if (!confirm(`Còn ${total - answeredCount} câu chưa tô đáp án. Bạn vẫn muốn nộp bài?`)) return;
    }

    stopExamTimer();
    clearSavedExam();
    state.exam.omrOpen = false;
    if (state.exam.startedAt) {
      state.exam.elapsedSec = Math.min(EXAM_DURATION_SEC, Math.max(1, Math.floor((Date.now() - state.exam.startedAt) / 1000)));
    }
    state.exam.phase = "finished";

    let right = 0;
    state.exam.items.forEach((it, idx) => {
      if (state.exam.answers[idx] === it.correctLetter) right += 1;
    });
    const score = Number(((right / (total || 1)) * 10).toFixed(1));
    const d = new Date();
    const dateStr = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;

    state.examHistory.unshift({
      date: dateStr,
      code: state.exam.code,
      scope: formatExamScopeLabel(state.exam.topics, state.exam.pool),
      score,
      right,
      total,
      elapsedSec: state.exam.elapsedSec
    });
    state.examHistory = state.examHistory.slice(0, 10);
    saveState();

    playTone(score >= 5 ? "win" : "wrong");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelActiveExam() {
    if (!confirm("Hủy bài thi thử hiện tại?")) return;
    stopExamTimer();
    clearSavedExam();
    state.exam.omrOpen = false;
    state.exam.phase = "idle";
    render();
  }

  function setMobileOmrOpen(open) {
    state.exam.omrOpen = !!open;
    const panel = document.getElementById("examOmrPanel");
    const bd = document.getElementById("omrMobileBackdrop");
    if (panel) panel.classList.toggle("is-mobile-open", state.exam.omrOpen);
    if (bd) bd.hidden = !state.exam.omrOpen;
  }

  function updateExamDomSelection(idx) {
    const picked = state.exam.answers[idx] || null;
    const isFlagged = !!state.exam.flagged[idx];

    const cell = el.examStage.querySelector(`[data-omr-idx="${idx}"]`);
    if (cell) {
      cell.classList.toggle("is-answered", !!picked);
      cell.classList.toggle("is-flagged", isFlagged);
      cell.textContent = picked ? `${idx + 1}·${picked}` : String(idx + 1);
    }

    const qBox = el.examStage.querySelector(`[data-exam-q="${idx}"]`);
    if (qBox) {
      qBox.querySelectorAll("[data-opt-letter]").forEach(btn => {
        btn.classList.toggle("is-picked", btn.dataset.optLetter === picked);
      });
      const fb = qBox.querySelector("[data-flag-idx]");
      if (fb) {
        fb.classList.toggle("is-flagged", isFlagged);
        fb.textContent = isFlagged ? "Đã đánh dấu" : "Phân vân";
      }
    }

    const ansText = `${Object.keys(state.exam.answers).length}/${state.exam.items.length}`;
    const flagText = String(Object.keys(state.exam.flagged).filter(k => state.exam.flagged[k]).length);
    const aEl = document.getElementById("omrAnsweredCount");
    const fEl = document.getElementById("omrFlaggedCount");
    const mEl = document.getElementById("mobExamAnswered");
    if (aEl) aEl.textContent = ansText;
    if (fEl) fEl.textContent = flagText;
    if (mEl) mEl.textContent = ansText;
    saveActiveExam();
  }

  // ==========================================
  // SPEED CHALLENGE (20-MINUTE BLITZ)
  // ==========================================
  function stopSpeedTimers() {
    if (state.speed.timerId) {
      clearInterval(state.speed.timerId);
      state.speed.timerId = null;
    }
    if (state.speed.advanceTimerId) {
      clearTimeout(state.speed.advanceTimerId);
      state.speed.advanceTimerId = null;
    }
  }

  function nextSpeedCard() {
    if (state.speed.advanceTimerId) {
      clearTimeout(state.speed.advanceTimerId);
      state.speed.advanceTimerId = null;
    }
    if (!state.speed.queue.length) {
      const pool = getExamCandidatePool(state.exam.pool, state.exam.topics);
      state.speed.queue = shuffleArray(pool);
    }
    const q = state.speed.queue.shift();
    if (!q) return;
    const shuf = state.exam.shuffleOpts
      ? shuffleQuestionOptions(q)
      : { displayOpts: { ...q.opts }, correctLetter: q.ans };
    state.speed.current = {
      q,
      displayOpts: shuf.displayOpts,
      correctLetter: shuf.correctLetter,
      choice: null,
      isRight: false
    };
  }

  function updateSpeedClockDom() {
    const valEl = document.getElementById("speedClockVal");
    const boxEl = document.getElementById("speedClockBox");
    const rateEl = document.getElementById("speedRateVal");
    if (valEl && boxEl) {
      valEl.textContent = formatExamClock(state.speed.remainingSec);
      const isWarn = state.speed.remainingSec <= 180 && state.speed.remainingSec > 60;
      const isDanger = state.speed.remainingSec <= 60;
      boxEl.classList.toggle("is-warn", isWarn);
      boxEl.classList.toggle("is-danger", isDanger);
    }
    if (rateEl) {
      const mins = Math.max(1 / 60, state.speed.elapsedSec / 60);
      const rate = state.speed.log.length ? (state.speed.log.length / mins).toFixed(1) : "0.0";
      rateEl.textContent = `${rate}/p`;
    }
  }

  function syncSpeedClock() {
    if (state.speed.phase !== "active" || !state.speed.endsAt) return;
    const now = Date.now();
    const totalSec = state.speed.durationMin * 60;
    state.speed.remainingSec = Math.max(0, Math.ceil((state.speed.endsAt - now) / 1000));
    state.speed.elapsedSec = Math.min(totalSec, Math.max(1, Math.floor((now - state.speed.startedAt) / 1000)));
    updateSpeedClockDom();
    if (state.speed.remainingSec === 0) finishSpeedChallenge(true);
  }

  function startSpeedChallenge() {
    const pool = getExamCandidatePool(state.exam.pool, state.exam.topics);
    if (!pool.length) return;
    stopExamTimer();
    stopSpeedTimers();

    const now = Date.now();
    const durSec = state.speed.durationMin * 60;
    state.speed.phase = "active";
    state.speed.startedAt = now;
    state.speed.endsAt = now + durSec * 1000;
    state.speed.remainingSec = durSec;
    state.speed.elapsedSec = 0;
    state.speed.queue = shuffleArray(pool);
    state.speed.log = [];
    state.speed.rightCount = 0;
    state.speed.streak = 0;
    state.speed.maxStreak = 0;
    state.speed.isNewRecord = false;
    state.speed.reviewFilter = "wrong";
    state.speed.scopeLabel = formatExamScopeLabel(state.exam.topics, state.exam.pool);

    nextSpeedCard();
    state.speed.timerId = setInterval(syncSpeedClock, 1000);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSpeedAnswer(letter) {
    const cur = state.speed.current;
    if (!cur || cur.choice !== null || state.speed.phase !== "active") return;
    cur.choice = letter;
    cur.isRight = letter === cur.correctLetter;

    state.speed.log.push({ ...cur });
    if (cur.isRight) {
      state.speed.rightCount += 1;
      state.speed.streak += 1;
      if (state.speed.streak > state.speed.maxStreak) state.speed.maxStreak = state.speed.streak;
      promoteMastery(cur.q.id);
      playTone("ok");
    } else {
      state.speed.streak = 0;
      state.mastery[cur.q.id] = -1;
      playTone("wrong");
    }
    saveState();
    renderSpeedActive();

    if (state.speed.autoAdvance) {
      const delay = cur.isRight ? 260 : 1050;
      state.speed.advanceTimerId = setTimeout(() => {
        if (state.speed.phase !== "active") return;
        nextSpeedCard();
        renderSpeedActive();
      }, delay);
    }
  }

  function advanceSpeedNow() {
    if (state.speed.phase !== "active") return;
    if (!state.speed.current || state.speed.current.choice === null) return;
    nextSpeedCard();
    renderSpeedActive();
  }

  function finishSpeedChallenge(autoTimeout = false) {
    if (state.speed.phase !== "active") return;
    if (!autoTimeout && !confirm(`Dừng thử thách sớm sau ${state.speed.log.length} câu và xem tổng kết?`)) return;
    stopSpeedTimers();
    const totalSec = state.speed.durationMin * 60;
    if (state.speed.startedAt) {
      state.speed.elapsedSec = autoTimeout
        ? totalSec
        : Math.min(totalSec, Math.max(1, Math.floor((Date.now() - state.speed.startedAt) / 1000)));
    }
    state.speed.phase = "finished";

    const done = state.speed.log.length;
    const right = state.speed.rightCount;
    const pct = done ? Math.round((right / done) * 100) : 0;
    const rate = Number((done / Math.max(1 / 60, state.speed.elapsedSec / 60)).toFixed(1));
    const prevBest = state.speedHistory
      .filter(h => h.durationMin === state.speed.durationMin)
      .reduce((mx, h) => Math.max(mx, h.right || 0), 0);
    state.speed.isNewRecord = right > 0 && right > prevBest;

    if (done > 0) {
      const d = new Date();
      const dateStr = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
      state.speedHistory.unshift({
        date: dateStr,
        durationMin: state.speed.durationMin,
        scope: state.speed.scopeLabel,
        done,
        right,
        pct,
        rate,
        maxStreak: state.speed.maxStreak,
        elapsedSec: state.speed.elapsedSec
      });
      state.speedHistory = state.speedHistory.slice(0, 10);
      saveState();
    }

    playTone("win");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSpeedActive() {
    const cur = state.speed.current;
    if (!cur) return;
    const done = state.speed.log.length;
    const right = state.speed.rightCount;
    const pct = done ? Math.round((right / done) * 100) : 100;
    const mins = Math.max(1 / 60, state.speed.elapsedSec / 60);
    const rate = done ? (done / mins).toFixed(1) : "0.0";
    const t = TOPIC_MAP.get(cur.q.topic);
    const isWarn = state.speed.remainingSec <= 180 && state.speed.remainingSec > 60;
    const isDanger = state.speed.remainingSec <= 60;

    const optsHtml = ["A", "B", "C", "D"].map(letter => {
      const cls = ["option-btn"];
      let badge = "";
      if (cur.choice !== null) {
        if (letter === cur.correctLetter) { cls.push("is-correct"); badge = "Đúng"; }
        else if (letter === cur.choice) { cls.push("is-wrong"); badge = "Sai"; }
      }
      return `
        <button type="button" class="${cls.join(" ")}" data-speed-opt="${letter}" ${cur.choice !== null ? "disabled" : ""}>
          <span class="option-letter">${letter}</span>
          <span>${escapeHtml(cur.displayOpts[letter])}</span>
          <span class="option-badge">${badge}</span>
        </button>
      `;
    }).join("");

    const feedbackHtml = cur.choice !== null
      ? `
        <div class="speed-feedback-bar ${cur.isRight ? "is-ok" : "is-err"}">
          <span>${cur.isRight
            ? `✓ Chính xác! ${cur.q.anchor ? `· ${escapeHtml(cur.q.anchor)}` : ""}`
            : `✕ Sai — Đáp án đúng: ${cur.correctLetter}. ${escapeHtml(cur.displayOpts[cur.correctLetter])}`
          }</span>
          <button type="button" class="quiet-btn" id="btnSpeedNextNow">Câu tiếp →</button>
        </div>
      `
      : "";

    el.examStage.innerHTML = `
      <div class="speed-stage">
        <div class="speed-hud">
          <div class="speed-clock${isWarn ? " is-warn" : ""}${isDanger ? " is-danger" : ""}" id="speedClockBox">
            <span class="speed-clock-val" id="speedClockVal">${formatExamClock(state.speed.remainingSec)}</span>
          </div>
          <div class="speed-stat">
            <strong>${done}</strong>
            <span>Đã làm</span>
          </div>
          <div class="speed-stat">
            <strong>${right} (${pct}%)</strong>
            <span>Đúng</span>
          </div>
          <div class="speed-stat">
            <strong>🔥 ${state.speed.streak}</strong>
            <span>Chuỗi đúng</span>
          </div>
          <div class="speed-stat">
            <strong id="speedRateVal">${rate}/p</strong>
            <span>Tốc độ</span>
          </div>
          <button type="button" class="quiet-btn speed-stop-btn" id="btnSpeedStop">Dừng &amp; Chốt</button>
        </div>

        <article class="speed-card">
          <div class="speed-card-head">
            <span><span class="speed-q-num">Câu #${done + (cur.choice === null ? 1 : 0)}</span> · Mã #${cur.q.id} · CĐ ${cur.q.topic}: ${escapeHtml(t ? t.short : "")}</span>
            <span>${escapeHtml(state.speed.scopeLabel)} · Phím 1–4</span>
          </div>
          <h2 class="speed-q-text">${escapeHtml(cur.q.q)}</h2>
          <div class="options-list">${optsHtml}</div>
          ${feedbackHtml}
        </article>
      </div>
    `;

    el.examStage.querySelectorAll("[data-speed-opt]").forEach(btn => {
      btn.addEventListener("click", () => handleSpeedAnswer(btn.dataset.speedOpt));
    });
    const nextBtn = document.getElementById("btnSpeedNextNow");
    if (nextBtn) nextBtn.addEventListener("click", advanceSpeedNow);
    const stopBtn = document.getElementById("btnSpeedStop");
    if (stopBtn) stopBtn.addEventListener("click", () => finishSpeedChallenge(false));
  }

  function renderSpeedFinished() {
    const done = state.speed.log.length;
    const right = state.speed.rightCount;
    const wrongList = state.speed.log.filter(x => !x.isRight);
    const pct = done ? Math.round((right / done) * 100) : 0;
    const rate = done ? (done / Math.max(1 / 60, state.speed.elapsedSec / 60)).toFixed(1) : "0.0";
    const rf = state.speed.reviewFilter;
    const shown = rf === "wrong" ? wrongList : state.speed.log;

    const reviewHtml = shown.length
      ? shown.map((it, idx) => `
          <div class="review-item ${it.isRight ? "is-right" : "is-wrong"}">
            <div class="review-head">
              <strong>#${it.q.id} · CĐ ${it.q.topic}</strong>
              <span class="review-pill ${it.isRight ? "is-ok" : "is-err"}">${it.isRight ? "Đúng" : `Chọn ${it.choice} · Đúng ${it.correctLetter}`}</span>
            </div>
            <p class="review-q">${escapeHtml(it.q.q)}</p>
            <p class="review-ans"><strong>Đáp án đúng (${it.correctLetter}):</strong> ${escapeHtml(it.displayOpts[it.correctLetter])}</p>
            ${it.q.explain ? `<p class="review-exp">${escapeHtml(it.q.explain)}</p>` : ""}
          </div>
        `).join("")
      : `<p class="exam-scope-meta" style="text-align:center;padding:12px 0;">${rf === "wrong" ? "🎉 Quá đỉnh! Bạn không làm sai câu nào!" : "Chưa có câu hỏi nào được trả lời."}</p>`;

    el.examStage.innerHTML = `
      <div class="exam-cover">
        <div class="exam-cover-hero" style="text-align:center">
          ${state.speed.isNewRecord ? `<div style="margin-bottom:8px"><span class="speed-record-pill">🏆 KỶ LỤC MỚI (${state.speed.durationMin} PHÚT)!</span></div>` : ""}
          <h2>Tổng kết Thử thách ${state.speed.durationMin} phút</h2>
          <p>Phạm vi: <strong>${escapeHtml(state.speed.scopeLabel)}</strong> · Thời gian làm: <strong>${formatDurationVi(state.speed.elapsedSec)}</strong></p>
        </div>

        <div class="speed-summary-grid">
          <div class="speed-summary-tile">
            <strong>${done}</strong>
            <span>Tổng câu đã làm</span>
          </div>
          <div class="speed-summary-tile">
            <strong>${right} (${pct}%)</strong>
            <span>Câu trả lời đúng</span>
          </div>
          <div class="speed-summary-tile">
            <strong>${rate}</strong>
            <span>Câu / phút</span>
          </div>
          <div class="speed-summary-tile">
            <strong>🔥 ${state.speed.maxStreak}</strong>
            <span>Chuỗi đúng dài nhất</span>
          </div>
        </div>

        <div class="exam-cover-cta" style="gap:10px;flex-wrap:wrap">
          <button type="button" class="primary-btn" id="btnSpeedRestart">⚡ Thử thách lại ${state.speed.durationMin} phút</button>
          <button type="button" class="quiet-btn" id="btnSpeedBackCover">Đổi cấu hình / Thi 50 câu</button>
        </div>

        <div class="exam-history">
          <div class="exam-scope-head">
            <h3>Xem lại bài làm</h3>
            <div class="exam-scope-presets">
              <button type="button" class="exam-preset-btn${rf === "wrong" ? " is-active" : ""}" data-speed-rf="wrong">Câu sai (${wrongList.length})</button>
              <button type="button" class="exam-preset-btn${rf === "all" ? " is-active" : ""}" data-speed-rf="all">Tất cả (${done})</button>
            </div>
          </div>
          <div class="review-list">${reviewHtml}</div>
        </div>
      </div>
    `;

    const btnRe = document.getElementById("btnSpeedRestart");
    if (btnRe) btnRe.addEventListener("click", startSpeedChallenge);
    const btnBack = document.getElementById("btnSpeedBackCover");
    if (btnBack) btnBack.addEventListener("click", () => { state.speed.phase = "idle"; render(); });
    el.examStage.querySelectorAll("[data-speed-rf]").forEach(b => {
      b.addEventListener("click", () => { state.speed.reviewFilter = b.dataset.speedRf; renderSpeedFinished(); });
    });
  }

  function renderExam() {
    if (state.speed.phase === "active") renderSpeedActive();
    else if (state.speed.phase === "finished") renderSpeedFinished();
    else if (state.exam.phase === "active") renderExamActive();
    else if (state.exam.phase === "finished") renderExamFinished();
    else renderExamCover();
  }

  function renderExamCover() {
    const isSpeed = state.exam.examType === "speed";
    const selectedSet = new Set(state.exam.topics);
    const poolBaseList = state.exam.pool === "focus50"
      ? ALL_QUESTIONS.filter(q => FOCUS_50_SET.has(q.id))
      : (state.exam.pool === "trap50"
          ? ALL_QUESTIONS.filter(q => TRAP_50_SET.has(q.id))
          : (state.exam.pool === "base" ? ALL_QUESTIONS.filter(q => !q.isNew) : ALL_QUESTIONS));
    const candidatePool = poolBaseList.filter(q => selectedSet.has(q.topic));
    const examTargetCount = Math.min(EXAM_TOTAL_QS, candidatePool.length);
    const allIds = TOPICS.map(t => t.id);
    const isAll10 = selectedSet.size === allIds.length;
    const isFirst5 = selectedSet.size === 5 && [1, 2, 3, 4, 5].every(id => selectedSet.has(id));
    const isLast5 = selectedSet.size === 5 && [6, 7, 8, 9, 10].every(id => selectedSet.has(id));

    const topicChipsHtml = TOPICS.map(t => {
      const cnt = poolBaseList.filter(q => q.topic === t.id).length;
      const active = selectedSet.has(t.id);
      return `<button type="button" class="exam-topic-chip${active ? " is-selected" : ""}" data-exam-topic="${t.id}" title="CĐ ${t.id}: ${escapeHtml(t.name)}">CĐ ${t.id}: ${escapeHtml(t.short)} (${cnt})</button>`;
    }).join("");

    const bestSpeed = state.speedHistory
      .filter(h => h.durationMin === state.speed.durationMin)
      .reduce((best, h) => (!best || h.right > best.right ? h : best), null);

    const speedHistHtml = state.speedHistory.length
      ? `
        <div class="exam-history">
          <h3>Lịch sử Thử thách tốc độ gần đây</h3>
          ${state.speedHistory.map((h, i) => `
            <div class="history-row">
              <span>Lần ${state.speedHistory.length - i} · ${h.durationMin}p · ${escapeHtml(h.scope || "")} · ${escapeHtml(h.date)}</span>
              <span class="history-score ${h.pct >= 70 ? "is-pass" : "is-fail"}">${h.done} câu (đúng ${h.right} · ${h.pct}% · ${h.rate}/p)</span>
            </div>
          `).join("")}
        </div>
      `
      : "";

    const histHtml = state.examHistory.length
      ? `
        <div class="exam-history">
          <h3>Lịch sử thi thử gần đây</h3>
          ${state.examHistory.map((h, i) => `
            <div class="history-row">
              <span>Lần ${state.examHistory.length - i} · Mã đề ${h.code}${h.scope ? ` · ${escapeHtml(h.scope)}` : ""} · ${escapeHtml(h.date)} · ${formatDurationVi(h.elapsedSec)}</span>
              <span class="history-score ${h.score >= 5 ? "is-pass" : "is-fail"}">${h.score.toFixed(1)}/10 (${h.right}/${h.total})</span>
            </div>
          `).join("")}
        </div>
      `
      : "";

    el.examStage.innerHTML = `
      <div class="exam-cover">
        <div class="exam-radio-row">
          <label class="exam-radio-card${!isSpeed ? " is-selected" : ""}">
            <input type="radio" name="examType" value="mock" ${!isSpeed ? "checked" : ""} />
            <span>
              <strong>📝 Thi thử 50 câu (60 phút)</strong>
              <span>Đề giấy đóng sách, nộp bài xong mới chấm điểm.</span>
            </span>
          </label>
          <label class="exam-radio-card${isSpeed ? " is-selected" : ""}">
            <input type="radio" name="examType" value="speed" ${isSpeed ? "checked" : ""} />
            <span>
              <strong>⚡ Thử thách tốc độ (${state.speed.durationMin} phút)</strong>
              <span>Xem trong ${state.speed.durationMin} phút làm được tối đa bao nhiêu câu!</span>
            </span>
          </label>
        </div>

        ${isSpeed ? `
          <div class="exam-cover-hero">
            <h2>⚡ Thử thách tốc độ ${state.speed.durationMin} phút</h2>
            <p>Bốc câu liên tục không giới hạn, đảo thứ tự đáp án mỗi câu, chấm ngay và tính tốc độ câu/phút.${bestSpeed ? ` <strong>Kỷ lục ${state.speed.durationMin}p hiện tại: ${bestSpeed.done} câu (đúng ${bestSpeed.right} · ${bestSpeed.rate} câu/p).</strong>` : ""}</p>
          </div>

          <div class="exam-scope-box">
            <div class="exam-scope-head">
              <span class="exam-scope-title">Thời gian thử thách</span>
              <div class="exam-scope-presets">
                ${[5, 10, 20, 30].map(m => `<button type="button" class="exam-preset-btn${state.speed.durationMin === m ? " is-active" : ""}" data-speed-min="${m}">${m} phút</button>`).join("")}
              </div>
            </div>
          </div>
        ` : `
          <div class="paper-masthead">
            <div class="masthead-col">
              <span class="masthead-org">Bảo Trì Hệ Thống</span>
              <span class="masthead-title">Windows Server &amp; Active Directory</span>
              <span class="masthead-sub">${examTargetCount} câu trắc nghiệm · Thang điểm 10</span>
            </div>
            <div class="masthead-col">
              <span class="masthead-title">Đề thi thử kết thúc học phần</span>
              <span class="masthead-sub">Thời gian: 60 phút · Không sử dụng tài liệu</span>
              <span class="exam-code-box">MÃ ĐỀ: NGẪU NHIÊN</span>
            </div>
          </div>

          <div class="exam-cover-hero">
            <h2>Thi thử ${examTargetCount} câu trong 60 phút</h2>
            <p>Ẩn toàn bộ gợi ý, mẹo nhớ và tra cứu giống đề thi giấy thật. Tự lưu tiến độ bài làm ngay cả khi bạn khóa màn hình điện thoại.</p>
          </div>
        `}

        <div class="exam-radio-row">
          <label class="exam-radio-card${state.exam.pool === "focus50" ? " is-selected" : ""}">
            <input type="radio" name="examPool" value="focus50" ${state.exam.pool === "focus50" ? "checked" : ""} />
            <span>
              <strong>🎯 Đề 50 câu Trọng tâm</strong>
              <span>5 câu đinh xác suất ra thi cao nhất / mỗi chương (10 CĐ).</span>
            </span>
          </label>
          <label class="exam-radio-card${state.exam.pool === "trap50" ? " is-selected" : ""}">
            <input type="radio" name="examPool" value="trap50" ${state.exam.pool === "trap50" ? "checked" : ""} />
            <span>
              <strong>⚠️ Đề 50 câu Bẫy dễ nhầm</strong>
              <span>Lọc từ 375 câu những câu hay đánh lừa, dễ mất điểm oan nhất.</span>
            </span>
          </label>
          <label class="exam-radio-card${state.exam.pool === "base" ? " is-selected" : ""}">
            <input type="radio" name="examPool" value="base" ${state.exam.pool === "base" ? "checked" : ""} />
            <span>
              <strong>📘 Chỉ 250 câu gốc</strong>
              <span>Tập trung ôn đúng ngân hàng 250 câu gốc trước.</span>
            </span>
          </label>
          <label class="exam-radio-card${state.exam.pool === "all" ? " is-selected" : ""}">
            <input type="radio" name="examPool" value="all" ${state.exam.pool === "all" ? "checked" : ""} />
            <span>
              <strong>Tất cả ${ALL_QUESTIONS.length} câu</strong>
              <span>Gồm 250 câu gốc + ${ALL_QUESTIONS.length - 250} câu mới thêm (P1, P2 &amp; P3).</span>
            </span>
          </label>
        </div>

        <div class="exam-scope-box">
          <div class="exam-scope-head">
            <span class="exam-scope-title">Chọn phạm vi chương (${selectedSet.size}/${TOPICS.length} chương)</span>
            <div class="exam-scope-presets">
              <button type="button" class="exam-preset-btn${isFirst5 ? " is-active" : ""}" data-exam-preset="first5">5 chương đầu (1–5)</button>
              <button type="button" class="exam-preset-btn${isLast5 ? " is-active" : ""}" data-exam-preset="last5">5 chương sau (6–10)</button>
              <button type="button" class="exam-preset-btn${isAll10 ? " is-active" : ""}" data-exam-preset="all">Tất cả 10 chương</button>
            </div>
          </div>
          <div class="exam-topic-chips">${topicChipsHtml}</div>
          <div class="exam-scope-meta">${
            candidatePool.length
              ? (isSpeed
                  ? `Ngân hàng thử thách: <strong>${candidatePool.length} câu</strong> (làm hết vòng tự trộn vòng mới nối tiếp không gián đoạn).`
                  : `Đề thi sẽ bốc <strong>${examTargetCount} câu</strong> từ <strong>${candidatePool.length} câu</strong> trong các chương đã chọn.`)
              : `<strong style="color:var(--color-err)">Hãy chọn ít nhất 1 chương để bắt đầu.</strong>`
          }</div>
        </div>

        ${isSpeed ? `
          <label class="exam-check-line">
            <input type="checkbox" id="chkSpeedAutoAdvance" ${state.speed.autoAdvance ? "checked" : ""} />
            <span>Tự động nhảy sang câu mới ngay sau khi chọn (đúng 0.25s · sai 1s để liếc đáp án)</span>
          </label>
        ` : `
          <div class="exam-radio-row">
            <label class="exam-radio-card${state.exam.sampling === "stratified" ? " is-selected" : ""}">
              <input type="radio" name="examSampling" value="stratified" ${state.exam.sampling === "stratified" ? "checked" : ""} />
              <span>
                <strong>Phân bổ đều các chương đã chọn</strong>
                <span>Bốc theo tỷ lệ số câu của ${selectedSet.size || 0} chương đang chọn.</span>
              </span>
            </label>
            <label class="exam-radio-card${state.exam.sampling === "pure" ? " is-selected" : ""}">
              <input type="radio" name="examSampling" value="pure" ${state.exam.sampling === "pure" ? "checked" : ""} />
              <span>
                <strong>Ngẫu nhiên hoàn toàn</strong>
                <span>Bốc bất kỳ ${examTargetCount}/${candidatePool.length} câu không ràng buộc tỷ lệ.</span>
              </span>
            </label>
          </div>
        `}

        <label class="exam-check-line">
          <input type="checkbox" id="chkExamShuffleOpts" ${state.exam.shuffleOpts ? "checked" : ""} />
          <span>Trộn luôn thứ tự đáp án A / B / C / D</span>
        </label>

        <div class="exam-cover-cta">
          ${isSpeed
            ? `<button type="button" class="primary-btn" id="btnStartSpeed" ${candidatePool.length ? "" : "disabled"}>⚡ Bắt đầu Thử thách ${state.speed.durationMin}:00</button>`
            : `<button type="button" class="primary-btn" id="btnStartExam" ${candidatePool.length ? "" : "disabled"}>Bắt đầu làm bài ${examTargetCount} câu (60:00)</button>`
          }
        </div>

        ${isSpeed ? speedHistHtml : histHtml}
      </div>
    `;

    el.examStage.querySelectorAll('input[name="examType"]').forEach(r => {
      r.addEventListener("change", () => { state.exam.examType = r.value; renderExamCover(); });
    });
    el.examStage.querySelectorAll("[data-speed-min]").forEach(b => {
      b.addEventListener("click", () => {
        state.speed.durationMin = Number(b.dataset.speedMin);
        renderExamCover();
      });
    });
    el.examStage.querySelectorAll('input[name="examPool"]').forEach(r => {
      r.addEventListener("change", () => { state.exam.pool = r.value; renderExamCover(); });
    });
    el.examStage.querySelectorAll("[data-exam-preset]").forEach(btnPreset => {
      btnPreset.addEventListener("click", () => {
        const p = btnPreset.dataset.examPreset;
        if (p === "first5") state.exam.topics = [1, 2, 3, 4, 5];
        else if (p === "last5") state.exam.topics = [6, 7, 8, 9, 10];
        else state.exam.topics = TOPICS.map(t => t.id);
        renderExamCover();
      });
    });
    el.examStage.querySelectorAll("[data-exam-topic]").forEach(chip => {
      chip.addEventListener("click", () => {
        const tid = Number(chip.dataset.examTopic);
        const set = new Set(state.exam.topics);
        if (set.has(tid)) set.delete(tid);
        else set.add(tid);
        state.exam.topics = [...set].sort((a, b) => a - b);
        renderExamCover();
      });
    });
    el.examStage.querySelectorAll('input[name="examSampling"]').forEach(r => {
      r.addEventListener("change", () => { state.exam.sampling = r.value; renderExamCover(); });
    });
    const chkAuto = document.getElementById("chkSpeedAutoAdvance");
    if (chkAuto) chkAuto.addEventListener("change", () => { state.speed.autoAdvance = chkAuto.checked; });
    const chk = document.getElementById("chkExamShuffleOpts");
    if (chk) chk.addEventListener("change", () => { state.exam.shuffleOpts = chk.checked; });
    const btn = document.getElementById("btnStartExam");
    if (btn) btn.addEventListener("click", startNewExam);
    const btnSpd = document.getElementById("btnStartSpeed");
    if (btnSpd) btnSpd.addEventListener("click", startSpeedChallenge);
  }

  function renderPaperQuestionBlock(it, idx, showPageBreaks) {
    const picked = state.exam.answers[idx] || null;
    const isFlagged = !!state.exam.flagged[idx];
    const totalPages = Math.ceil(state.exam.items.length / 10);
    const pageNum = Math.floor(idx / 10) + 1;
    const isPageEnd = showPageBreaks && (idx + 1) % 10 === 0 && idx < state.exam.items.length - 1;
    const pageBreakHtml = isPageEnd
      ? `<div class="a4-page-break"><span>Mã đề thi: ${state.exam.code}</span><span>Trang ${pageNum}/${totalPages}</span></div>`
      : "";

    return `
      <article class="paper-q-item" id="examQ_${idx}" data-exam-q="${idx}">
        <div class="paper-q-head">
          <div class="paper-q-stem"><span class="paper-q-num">Câu ${it.num}:</span> ${escapeHtml(it.q.q)}</div>
          <button type="button" class="flag-btn${isFlagged ? " is-flagged" : ""}" data-flag-idx="${idx}">${isFlagged ? "Đã đánh dấu" : "Phân vân"}</button>
        </div>
        <div class="paper-opts">
          ${["A", "B", "C", "D"].map(letter => `
            <button type="button" class="paper-opt${picked === letter ? " is-picked" : ""}" data-opt-idx="${idx}" data-opt-letter="${letter}">
              <span class="omr-bubble">${letter}</span>
              <span>${escapeHtml(it.displayOpts[letter])}</span>
            </button>
          `).join("")}
        </div>
      </article>
      ${pageBreakHtml}
    `;
  }

  function renderExamActive() {
    const items = state.exam.items;
    const answeredCount = Object.keys(state.exam.answers).length;
    const flaggedCount = Object.keys(state.exam.flagged).filter(k => state.exam.flagged[k]).length;
    const isSingle = state.exam.view === "single";
    const totalPages = Math.ceil(items.length / 10);
    const clockCls = state.exam.remainingSec <= 300 ? " is-danger" : state.exam.remainingSec <= 600 ? " is-warn" : "";

    const questionsHtml = isSingle
      ? renderPaperQuestionBlock(items[state.exam.currentIdx], state.exam.currentIdx, false)
      : items.map((it, idx) => renderPaperQuestionBlock(it, idx, true)).join("");

    const endOfPaperHtml = !isSingle
      ? `
        <div class="a4-exam-end">
          <span class="a4-end-mark">---------- HẾT ----------</span>
          <span class="a4-end-note">(Thí sinh không được sử dụng tài liệu. Cán bộ coi thi không giải thích gì thêm.)</span>
          <span class="a4-end-note">Trang ${totalPages}/${totalPages} — Mã đề thi: ${state.exam.code}</span>
        </div>
      `
      : "";

    const singleNavHtml = isSingle
      ? `
        <div class="exam-single-nav">
          <button type="button" class="secondary-btn" id="btnExamPrevQ" ${state.exam.currentIdx === 0 ? "disabled" : ""}>← Câu trước</button>
          <span class="round-label">Câu ${state.exam.currentIdx + 1} / ${items.length}</span>
          <button type="button" class="primary-btn" id="btnExamNextQ" ${state.exam.currentIdx >= items.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
        </div>
      `
      : "";

    const omrCellsHtml = items.map((it, idx) => {
      const picked = state.exam.answers[idx] || null;
      const cls = ["omr-cell"];
      if (picked) cls.push("is-answered");
      if (state.exam.flagged[idx]) cls.push("is-flagged");
      if (isSingle && idx === state.exam.currentIdx) cls.push("is-current");
      return `<button type="button" class="${cls.join(" ")}" data-omr-idx="${idx}">${picked ? `${it.num}·${picked}` : it.num}</button>`;
    }).join("");

    el.examStage.innerHTML = `
      <div class="mobile-exam-hud" id="mobileExamHud">
        <div class="mob-hud-left">
          <span class="mob-clock-pill${clockCls}" id="mobExamClockPill"><span id="mobExamClock">${formatExamClock(state.exam.remainingSec)}</span></span>
          <span class="mob-count-pill">Tô <strong id="mobExamAnswered">${answeredCount}/${items.length}</strong></span>
        </div>
        <div class="mob-hud-right">
          <button type="button" class="secondary-btn mob-hud-btn" id="btnMobOpenOmr">Phiếu 1–50</button>
          <button type="button" class="primary-btn mob-hud-btn" id="btnMobSubmitExam">Nộp bài</button>
        </div>
      </div>

      <div class="omr-mobile-backdrop" id="omrMobileBackdrop" ${state.exam.omrOpen ? "" : "hidden"}></div>

      <div class="exam-desk">
        <div class="exam-paper" id="examPaperSheet">
          <div class="exam-paper-bar">
            <span class="closed-book-tag">Đề giấy A4 · Không sử dụng tài liệu</span>
            <div class="paper-bar-right">
              <div class="segmented">
                <button type="button" class="seg-btn${!isSingle ? " is-active" : ""}" data-exam-view="paper">Tờ đề A4</button>
                <button type="button" class="seg-btn${isSingle ? " is-active" : ""}" data-exam-view="single">Từng câu 1</button>
              </div>
              <button type="button" class="quiet-btn" id="btnPrintA4" title="In hoặc lưu PDF đúng khổ giấy A4">In A4</button>
            </div>
          </div>

          <div class="paper-masthead">
            <div class="masthead-col">
              <span class="masthead-org">KHOA CÔNG NGHỆ THÔNG TIN</span>
              <span class="masthead-title">BỘ MÔN BẢO TRÌ HỆ THỐNG</span>
              <span class="masthead-rule" aria-hidden="true"></span>
              <span class="masthead-title">ĐỀ THI THỬ CHÍNH THỨC</span>
              <span class="masthead-sub">(Đề thi gồm ${items.length} câu / 0${totalPages} trang)</span>
            </div>
            <div class="masthead-col">
              <span class="masthead-title">ĐỀ THI KẾT THÚC HỌC PHẦN</span>
              <span class="masthead-title">Môn: Windows Server &amp; Active Directory</span>
              <span class="masthead-sub">Thời gian làm bài: 60 phút (không kể thời gian phát đề)</span>
              <span class="masthead-sub">(Thí sinh không được sử dụng tài liệu)</span>
              <span class="exam-code-box">Mã đề thi: ${state.exam.code}</span>
            </div>
          </div>

          <div class="a4-candidate-row">
            <div class="a4-field"><span>Họ và tên thí sinh:</span><span class="a4-dots"></span></div>
            <div class="a4-field a4-field-short"><span>MSSV / SBD:</span><span class="a4-dots"></span></div>
          </div>

          <div class="paper-questions">${questionsHtml}</div>
          ${endOfPaperHtml}
          ${singleNavHtml}
        </div>

        <aside class="omr-panel${state.exam.omrOpen ? " is-mobile-open" : ""}" id="examOmrPanel" aria-label="Phiếu tô đáp án">
          <div class="omr-mobile-head">
            <strong>Phiếu tô đáp án (1–50)</strong>
            <button type="button" class="icon-btn" id="btnMobCloseOmr" aria-label="Đóng">✕</button>
          </div>

          <div class="exam-clock-box${clockCls}" id="examClockBox">
            <span class="exam-clock-label">Thời gian còn lại</span>
            <span class="exam-clock-time" id="examClockTime">${formatExamClock(state.exam.remainingSec)}</span>
          </div>

          <div class="omr-meta">
            <span>Đã tô: <strong id="omrAnsweredCount">${answeredCount}/${items.length}</strong></span>
            <span>Phân vân: <strong id="omrFlaggedCount">${flaggedCount}</strong></span>
          </div>

          <div class="omr-grid">${omrCellsHtml}</div>

          <div class="omr-actions">
            <button type="button" class="primary-btn" id="btnSubmitExam">Nộp bài &amp; Chấm điểm</button>
            <button type="button" class="secondary-btn" id="btnCancelExam">Hủy bài thi</button>
          </div>
        </aside>
      </div>
    `;

    el.examStage.querySelectorAll("[data-opt-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.optIdx);
        state.exam.answers[idx] = btn.dataset.optLetter;
        state.exam.currentIdx = idx;
        updateExamDomSelection(idx);
      });
    });

    el.examStage.querySelectorAll("[data-flag-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.flagIdx);
        if (state.exam.flagged[idx]) delete state.exam.flagged[idx];
        else state.exam.flagged[idx] = true;
        updateExamDomSelection(idx);
      });
    });

    el.examStage.querySelectorAll("[data-omr-idx]").forEach(cell => {
      cell.addEventListener("click", () => {
        const idx = Number(cell.dataset.omrIdx);
        state.exam.currentIdx = idx;
        setMobileOmrOpen(false);
        saveActiveExam();
        if (state.exam.view === "single") renderExamActive();
        else {
          const target = document.getElementById(`examQ_${idx}`);
          if (target && typeof target.scrollIntoView === "function") target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    el.examStage.querySelectorAll("[data-exam-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.exam.view = btn.dataset.examView;
        saveActiveExam();
        renderExamActive();
      });
    });

    const pBtn = document.getElementById("btnExamPrevQ");
    const nBtn = document.getElementById("btnExamNextQ");
    if (pBtn) pBtn.addEventListener("click", () => { state.exam.currentIdx = Math.max(0, state.exam.currentIdx - 1); saveActiveExam(); renderExamActive(); });
    if (nBtn) nBtn.addEventListener("click", () => { state.exam.currentIdx = Math.min(items.length - 1, state.exam.currentIdx + 1); saveActiveExam(); renderExamActive(); });

    const oBtn = document.getElementById("btnMobOpenOmr");
    const cBtn = document.getElementById("btnMobCloseOmr");
    const bd = document.getElementById("omrMobileBackdrop");
    const mSub = document.getElementById("btnMobSubmitExam");
    if (oBtn) oBtn.addEventListener("click", () => setMobileOmrOpen(true));
    if (cBtn) cBtn.addEventListener("click", () => setMobileOmrOpen(false));
    if (bd) bd.addEventListener("click", () => setMobileOmrOpen(false));
    if (mSub) mSub.addEventListener("click", () => submitExam(false));

    const paper = document.getElementById("examPaperSheet");
    if (isSingle && paper) {
      attachSwipe(
        paper,
        () => { if (state.exam.currentIdx < items.length - 1) { state.exam.currentIdx++; saveActiveExam(); renderExamActive(); } },
        () => { if (state.exam.currentIdx > 0) { state.exam.currentIdx--; saveActiveExam(); renderExamActive(); } }
      );
    }

    const sub = document.getElementById("btnSubmitExam");
    const can = document.getElementById("btnCancelExam");
    const prt = document.getElementById("btnPrintA4");
    if (sub) sub.addEventListener("click", () => submitExam(false));
    if (can) can.addEventListener("click", cancelActiveExam);
    if (prt) prt.addEventListener("click", () => window.print());
  }

  function renderExamFinished() {
    const items = state.exam.items;
    const total = items.length || 1;
    let right = 0, blank = 0;
    const missedIds = [];
    const topicStats = new Map();

    items.forEach((it, idx) => {
      const picked = state.exam.answers[idx] || null;
      const isRight = picked === it.correctLetter;
      if (isRight) right += 1;
      else { if (!picked) blank += 1; missedIds.push(it.q.id); }

      const tid = it.q.topic;
      if (!topicStats.has(tid)) topicStats.set(tid, { topic: TOPIC_MAP.get(tid), right: 0, total: 0 });
      const ts = topicStats.get(tid);
      ts.total += 1;
      if (isRight) ts.right += 1;
    });

    const wrongCount = total - right;
    const score = Number(((right / total) * 10).toFixed(1));
    const isPass = score >= 5.0;
    const grade = score >= 9 ? "Xuất sắc" : score >= 8 ? "Giỏi" : score >= 7 ? "Khá" : score >= 5 ? "Đạt" : "Chưa đạt";

    const sortedDiag = [...topicStats.values()].sort((a, b) => (a.right / a.total) - (b.right / b.total));
    const diagHtml = sortedDiag.map(d => {
      const pct = Math.round((d.right / d.total) * 100);
      const cls = pct < 60 ? "is-weak" : pct < 80 ? "is-mid" : "";
      return `
        <div class="diag-item">
          <div class="diag-head">
            <span>CĐ ${d.topic.id}: ${escapeHtml(d.topic.short)}</span>
            <span>${d.right}/${d.total} (${pct}%)</span>
          </div>
          <div class="diag-bar"><div class="diag-fill ${cls}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");

    const rf = state.exam.reviewFilter;
    const reviewed = items
      .map((it, idx) => ({
        it,
        picked: state.exam.answers[idx] || null,
        isRight: state.exam.answers[idx] === it.correctLetter,
        isFlagged: !!state.exam.flagged[idx]
      }))
      .filter(r => rf === "wrong" ? !r.isRight : rf === "ok" ? r.isRight : rf === "flagged" ? r.isFlagged : true);

    el.examStage.innerHTML = `
      <div class="result-sheet">
        <div class="result-top">
          <div class="score-stamp${isPass ? " is-pass" : ""}">
            <div class="score-stamp-num">${score.toFixed(1)} / 10</div>
            <div class="score-stamp-grade">${grade}</div>
          </div>
          <div class="result-summary-text">
            <span class="eyebrow">KẾT QUẢ · MÃ ĐỀ ${state.exam.code}</span>
            <h2>${isPass ? "Đạt yêu cầu bài thi thử" : "Chưa đạt 5.0 — Ôn lại các chương yếu bên dưới"}</h2>
            <p class="result-kpis">Đúng ${right}/${total} · Sai ${wrongCount - blank} · Bỏ trống ${blank} · Thời gian ${formatDurationVi(state.exam.elapsedSec)}</p>
          </div>
        </div>

        <div class="result-actions">
          ${wrongCount > 0 ? `<button type="button" class="primary-btn" id="btnSyncExamWrong">Đưa ${wrongCount} câu sai vào Cần nhồi &amp; Luyện ngay →</button>` : ""}
          <button type="button" class="secondary-btn" id="btnNewExamPaper">Tạo đề mới 50 câu</button>
          <button type="button" class="quiet-btn" id="btnBackExamCover">Về phiếu thi</button>
        </div>

        <div class="diag-grid">${diagHtml}</div>
      </div>

      <div class="segmented">
        <button type="button" class="seg-btn${rf === "all" ? " is-active" : ""}" data-rf="all">Tất cả (${total})</button>
        <button type="button" class="seg-btn${rf === "wrong" ? " is-active" : ""}" data-rf="wrong">Sai / Trống (${wrongCount})</button>
        <button type="button" class="seg-btn${rf === "ok" ? " is-active" : ""}" data-rf="ok">Đúng (${right})</button>
        <button type="button" class="seg-btn${rf === "flagged" ? " is-active" : ""}" data-rf="flagged">Phân vân</button>
      </div>

      <div class="study-list">
        ${reviewed.map(r => {
          const topic = TOPIC_MAP.get(r.it.q.topic);
          const st = r.isRight ? `✓ Đúng (${r.picked})` : r.picked ? `✗ Chọn ${r.picked} · Đúng: ${r.it.correctLetter}` : `✗ Bỏ trống · Đúng: ${r.it.correctLetter}`;
          return `
            <article class="review-card${r.isRight ? "" : " is-wrong"}">
              <div class="card-meta-text">
                <span class="meta-id">Câu ${r.it.num} (#${r.it.q.id})</span>
                <span class="meta-sep">·</span>
                <span>CĐ ${topic.id}: ${escapeHtml(topic.short)}</span>
                <span class="meta-sep">·</span>
                <span class="meta-state ${r.isRight ? "lv-solid" : "lv-wrong"}">${st}</span>
              </div>
              <div class="list-card-q">${renderQuestionHtml(r.it.q)}</div>
              <div class="review-opt-list">
                ${["A", "B", "C", "D"].map(l => {
                  const cls = ["review-opt"];
                  if (l === r.it.correctLetter) cls.push("is-correct");
                  else if (l === r.picked && !r.isRight) cls.push("is-picked-wrong");
                  return `<div class="${cls.join(" ")}"><strong>${l}.</strong> ${escapeHtml(r.it.displayOpts[l])}</div>`;
                }).join("")}
              </div>
              <div class="reveal-formula">
                <span class="rf-cue">${highlightKw(r.it.q.cue)}</span>
                <span class="rf-arrow">→</span>
                <strong class="rf-anchor">${highlightKw(r.it.q.anchor)}</strong>
              </div>
              <p class="reveal-tip"><strong>Mẹo:</strong> ${highlightKw(r.it.q.tip)}</p>
              <p class="reveal-explain">${highlightKw(r.it.q.explain)}</p>
            </article>
          `;
        }).join("")}
      </div>
    `;

    el.examStage.querySelectorAll("[data-rf]").forEach(btn => {
      btn.addEventListener("click", () => { state.exam.reviewFilter = btn.dataset.rf; renderExamFinished(); });
    });
    const bSync = document.getElementById("btnSyncExamWrong");
    if (bSync) {
      bSync.addEventListener("click", () => {
        missedIds.forEach(id => { state.mastery[id] = -1; });
        saveState();
        state.topicId = 0;
        state.filter = "wrong";
        state.mode = "sprint";
        resetDeckPosition();
      });
    }
    const bNew = document.getElementById("btnNewExamPaper");
    const bCov = document.getElementById("btnBackExamCover");
    if (bNew) bNew.addEventListener("click", startNewExam);
    if (bCov) bCov.addEventListener("click", () => { state.exam.phase = "idle"; render(); });
  }

  // ==========================================
  // 250-QUESTION MAP DRAWER
  // ==========================================
  function openMap() {
    const deck = getFilteredQuestions();
    const list = deck.length ? deck : ALL_QUESTIONS;
    const curId = state.mode === "sprint" && state.sprintQueue[state.sprintPos]
      ? state.sprintQueue[state.sprintPos].q.id
      : state.mode === "memory" && state.memorySub === "flashcard" && deck[state.flashIdx]
        ? deck[state.flashIdx].id
        : null;

    const frag = document.createDocumentFragment();
    list.forEach((q, i) => {
      const lv = getMastery(q.id);
      const cell = document.createElement("button");
      cell.type = "button";
      const cls = ["map-cell"];
      if (lv >= 2) cls.push("is-solid");
      else if (lv === 1) cls.push("is-learn");
      else if (lv === -1) cls.push("is-wrong");
      if (state.starred[q.id]) cls.push("is-starred");
      if (q.isNew) cls.push("is-new");
      if (q.id === curId) cls.push("is-current");
      cell.className = cls.join(" ");
      cell.textContent = String(q.id);
      cell.title = q.isNew
        ? `Câu #${q.id} [✨ ${q.sourceTag}]: ${q.cue}`
        : `Câu #${q.id}: ${q.cue}`;
      cell.addEventListener("click", () => {
        if (state.mode !== "sprint" && !(state.mode === "memory" && state.memorySub === "flashcard")) {
          state.mode = "sprint";
        }
        if (state.mode === "sprint") {
          const rounds = getSprintRounds(list);
          let foundR = 0, foundPos = 0;
          for (let r = 0; r < rounds.length; r++) {
            const p = rounds[r].items.findIndex(item => item.id === q.id);
            if (p !== -1) { foundR = r; foundPos = p; break; }
          }
          buildSprintRound(list, foundR);
          state.sprintPos = foundPos;
        } else {
          state.flashIdx = i;
          state.flipped = false;
        }
        closeMap();
        saveState();
        render();
      });
      frag.appendChild(cell);
    });

    const mapTitleEl = document.getElementById("mapTitle");
    if (mapTitleEl) {
      mapTitleEl.textContent = state.filter === "base"
        ? `Bản đồ Bộ gốc (${list.length} câu)`
        : `Bản đồ câu hỏi (${list.length}/${ALL_QUESTIONS.length} câu)`;
    }
    el.mapGrid.innerHTML = "";
    el.mapGrid.appendChild(frag);
    el.mapBackdrop.hidden = false;
  }

  function closeMap() {
    el.mapBackdrop.hidden = true;
  }

  // ==========================================
  // PROGRESS MODAL & CROSS-DEVICE BACKUP CODE
  // ==========================================
  function formatTimeHHMM(ts) {
    if (!ts) return "vừa xong";
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function openProgressModal() {
    let solid = 0, learn = 0, wrong = 0, star = 0;
    for (const q of ALL_QUESTIONS) {
      const lv = getMastery(q.id);
      if (lv >= 2) solid++;
      else if (lv === 1) learn++;
      else if (lv === -1) wrong++;
      if (state.starred[q.id]) star++;
    }
    el.pmSolid.textContent = String(solid);
    el.pmLearn.textContent = String(learn);
    el.pmWrong.textContent = String(wrong);
    el.pmStar.textContent = String(star);

    el.savedStatusText.textContent = state.lastSavedAt
      ? `✓ Đã tự động lưu trên máy này lúc ${formatTimeHHMM(state.lastSavedAt)}`
      : "✓ Tự động lưu trực tiếp trên trình duyệt này";

    const topicName = state.topicId === 0
      ? "Tất cả 10 chủ đề"
      : `CĐ ${state.topicId}: ${TOPIC_MAP.get(state.topicId)?.short || ""}`;
    const curQ = state.sprintQueue[state.sprintPos]?.q?.id;
    el.pmResumeNote.textContent = curQ
      ? `Vị trí đang học: ${topicName} · Chặng ${state.roundIdx + 1} · Câu #${curQ} (tự mở lại đúng chỗ này khi vào lại web).`
      : `Đang chọn: ${topicName}. Mọi câu bạn làm đều được tự động ghi nhớ.`;

    el.pmSyncMsg.hidden = true;
    el.progressBackdrop.hidden = false;
  }

  function closeProgressModal() {
    el.progressBackdrop.hidden = true;
  }

  function encodeProgressCode() {
    const payload = {
      v: 3,
      mastery: state.mastery,
      starred: state.starred,
      streak: state.streak,
      examHistory: state.examHistory.slice(0, 10),
      topicId: state.topicId,
      roundIdx: state.roundIdx,
      sprintPos: state.sprintPos,
      flashIdx: state.flashIdx
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return "BTHT3:" + btoa(bin);
  }

  function decodeProgressCode(rawInput) {
    const clean = String(rawInput || "").trim();
    if (!clean) throw new Error("Empty");
    let jsonStr = clean;
    if (clean.startsWith("BTHT3:")) {
      const bin = atob(clean.slice(6));
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      jsonStr = new TextDecoder().decode(bytes);
    }
    const obj = JSON.parse(jsonStr);
    if (!obj || typeof obj !== "object" || !obj.mastery || typeof obj.mastery !== "object") {
      throw new Error("Invalid");
    }
    return obj;
  }

  function exportProgress() {
    const code = encodeProgressCode();
    const showDone = msg => {
      el.pmSyncMsg.hidden = false;
      el.pmSyncMsg.textContent = msg;
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(code)
        .then(() => showDone("✓ Đã sao chép mã tiến độ! Hãy dán gửi sang thiết bị khác."))
        .catch(() => {
          window.prompt("Sao chép đoạn mã tiến độ bên dưới:", code);
          showDone("✓ Đã tạo mã tiến độ.");
        });
    } else {
      window.prompt("Sao chép đoạn mã tiến độ bên dưới:", code);
      showDone("✓ Đã tạo mã tiến độ.");
    }
  }

  function importProgress() {
    const raw = window.prompt("Dán mã tiến độ (bắt đầu bằng BTHT3:...) vào đây:");
    if (!raw) return;
    try {
      const data = decodeProgressCode(raw);
      state.mastery = data.mastery;
      state.starred = data.starred && typeof data.starred === "object" ? data.starred : {};
      state.streak = typeof data.streak === "number" ? data.streak : 0;
      state.examHistory = Array.isArray(data.examHistory) ? data.examHistory.slice(0, 10) : [];
      if (typeof data.topicId === "number") state.topicId = data.topicId;
      if (typeof data.roundIdx === "number") state.roundIdx = data.roundIdx;
      if (typeof data.sprintPos === "number") state.sprintPos = data.sprintPos;
      if (typeof data.flashIdx === "number") state.flashIdx = data.flashIdx;
      saveState();
      const deck = getFilteredQuestions();
      const savedPos = state.sprintPos;
      buildSprintRound(deck, state.roundIdx);
      state.sprintPos = Math.min(savedPos, Math.max(0, state.sprintQueue.length - 1));
      render();
      openProgressModal();
      el.pmSyncMsg.hidden = false;
      el.pmSyncMsg.textContent = "✓ Đã khôi phục toàn bộ tiến độ thành công!";
    } catch (_) {
      alert("Mã tiến độ không hợp lệ. Vui lòng sao chép đủ toàn bộ chuỗi bắt đầu bằng BTHT3:...");
    }
  }

  // ==========================================
  // HELPERS & EVENT WIRING
  // ==========================================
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
    saveState();
    render();
  }

  function attachSwipe(targetEl, onLeft, onRight) {
    if (!targetEl) return;
    let sx = 0, sy = 0, tracking = false;
    targetEl.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
    }, { passive: true });
    targetEl.addEventListener("touchend", e => {
      if (!tracking || !e.changedTouches.length) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) >= 58 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) onLeft(); else onRight();
      }
    }, { passive: true });
  }

  el.modeTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const next = tab.dataset.mode;
      if (state.mode === "exam" && state.speed.phase === "active" && next !== "exam") {
        if (!confirm("Bạn đang trong Thử thách tốc độ! Rời tab sẽ dừng phiên hiện tại?")) return;
        stopSpeedTimers();
        state.speed.phase = "idle";
      }
      if (state.mode === "exam" && state.exam.phase === "active" && next !== "exam") {
        if (!confirm("Bạn đang trong phòng thi đóng sách! Rời tab sẽ hủy bài thi chưa nộp?")) return;
        stopExamTimer();
        clearSavedExam();
        state.exam.omrOpen = false;
        state.exam.phase = "idle";
      }
      state.mode = next;
      if (typeof tab.scrollIntoView === "function") {
        tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
      if (state.mode === "sprint" && !state.sprintQueue.length) {
        buildSprintRound(getFilteredQuestions(), state.roundIdx);
      }
      saveState();
      render();
    });
  });

  el.topicSelect.addEventListener("change", () => {
    state.topicId = Number(el.topicSelect.value) || 0;
    resetDeckPosition();
  });

  el.filterSelect.addEventListener("change", () => {
    state.filter = el.filterSelect.value;
    resetDeckPosition();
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
  el.mapBackdrop.addEventListener("click", e => { if (e.target === el.mapBackdrop) closeMap(); });

  el.btnOpenProgress.addEventListener("click", openProgressModal);
  el.btnCloseProgress.addEventListener("click", closeProgressModal);
  el.progressBackdrop.addEventListener("click", e => { if (e.target === el.progressBackdrop) closeProgressModal(); });
  el.btnExportProgress.addEventListener("click", exportProgress);
  el.btnImportProgress.addEventListener("click", importProgress);

  el.btnResetProgress.addEventListener("click", () => {
    if (!confirm("Xóa toàn bộ tiến độ học để ôn lại từ đầu?")) return;
    state.mastery = {};
    state.streak = 0;
    closeProgressModal();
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
    state.guideSub = "cheatsheet";
    render();
  });

  // Sprint Controls
  function navigateSprintRound(delta) {
    if (state.sprintMode === "chapter" && state.topicId !== 0) {
      const nextTopic = state.topicId + delta;
      if (nextTopic >= 1 && nextTopic <= TOPICS.length) {
        state.topicId = nextTopic;
        resetDeckPosition();
      }
      return;
    }
    buildSprintRound(getFilteredQuestions(), state.roundIdx + delta);
    saveState();
    render();
  }

  el.btnPrevRound.addEventListener("click", () => navigateSprintRound(-1));
  el.btnNextRound.addEventListener("click", () => navigateSprintRound(1));
  if (el.btnToggleSprintMode) {
    el.btnToggleSprintMode.addEventListener("click", () => {
      state.sprintMode = state.sprintMode === "chapter" ? "chunk10" : "chapter";
      state.roundIdx = 0;
      buildSprintRound(getFilteredQuestions(), 0);
      saveState();
      render();
    });
  }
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
  el.btnRetryRound.addEventListener("click", () => { buildSprintRound(getFilteredQuestions(), state.roundIdx); saveState(); render(); });
  el.btnGoNextRound.addEventListener("click", () => navigateSprintRound(1));

  // Flashcard Controls
  el.flashCard.addEventListener("click", () => { state.flipped = !state.flipped; render(); });
  el.chkFlashShowOpts.addEventListener("change", () => { state.flashShowOpts = el.chkFlashShowOpts.checked; render(); });
  el.btnSpeakFlash.addEventListener("click", () => {
    const d = getFilteredQuestions();
    if (d[state.flashIdx]) speakItem(d[state.flashIdx], state.flipped);
  });
  el.btnPrevFlash.addEventListener("click", () => stepFlash(-1));
  el.btnNextFlash.addEventListener("click", () => stepFlash(1));
  el.btnFlashAgain.addEventListener("click", () => rateFlashcard(-1));
  el.btnFlashHard.addEventListener("click", () => rateFlashcard(1));
  el.btnFlashGood.addEventListener("click", () => rateFlashcard(2));
  el.flashStarBtn.addEventListener("click", () => {
    const d = getFilteredQuestions();
    if (d[state.flashIdx]) toggleStar(d[state.flashIdx].id);
  });

  attachSwipe(el.quizCard, () => stepSprint(1), () => stepSprint(-1));
  attachSwipe(el.flashCard, () => stepFlash(1), () => stepFlash(-1));

  // Keyboard Shortcuts
  document.addEventListener("keydown", e => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT")) return;
    if (!el.mapBackdrop.hidden) { if (e.key === "Escape") closeMap(); return; }
    if (!el.progressBackdrop.hidden) { if (e.key === "Escape") closeProgressModal(); return; }

    const key = e.key.toLowerCase();
    if (state.mode === "sprint" && !state.sprintDone) {
      const entry = state.sprintQueue[state.sprintPos];
      if (!entry) return;
      if (key === "s") { e.preventDefault(); toggleStar(entry.q.id); return; }
      if (key === "v") { e.preventDefault(); speakItem(entry.q, entry.choice !== null); return; }
      const pickMap = { "1": "A", "2": "B", "3": "C", "4": "D", a: "A", b: "B", c: "C", d: "D" };
      if (pickMap[key] && entry.choice === null) { e.preventDefault(); handleSprintAnswer(entry, pickMap[key]); }
      else if (e.key === "ArrowRight" || (e.key === "Enter" && entry.choice !== null)) { e.preventDefault(); stepSprint(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stepSprint(-1); }
    } else if (state.mode === "exam" && state.speed.phase === "active") {
      const cur = state.speed.current;
      if (!cur) return;
      const pickMap = { "1": "A", "2": "B", "3": "C", "4": "D", a: "A", b: "B", c: "C", d: "D" };
      if (pickMap[key] && cur.choice === null) { e.preventDefault(); handleSpeedAnswer(pickMap[key]); }
      else if ((e.key === "Enter" || e.code === "Space" || e.key === "ArrowRight") && cur.choice !== null) { e.preventDefault(); advanceSpeedNow(); }
    } else if (state.mode === "memory" && state.memorySub === "flashcard") {
      const deck = getFilteredQuestions();
      const item = deck[state.flashIdx];
      if (!item) return;
      if (key === "s") { e.preventDefault(); toggleStar(item.id); }
      else if (key === "v") { e.preventDefault(); speakItem(item, state.flipped); }
      else if (e.code === "Space") { e.preventDefault(); state.flipped = !state.flipped; render(); }
      else if (e.key === "1") { e.preventDefault(); rateFlashcard(-1); }
      else if (e.key === "2") { e.preventDefault(); rateFlashcard(1); }
      else if (e.key === "3") { e.preventDefault(); rateFlashcard(2); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepFlash(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stepFlash(-1); }
    }
  });

  // Mobile lock-screen / reload resilience
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && state.exam.phase === "active") syncExamClock();
    if (!document.hidden && state.speed.phase === "active") syncSpeedClock();
  });
  window.addEventListener("focus", () => {
    if (state.exam.phase === "active") syncExamClock();
    if (state.speed.phase === "active") syncSpeedClock();
  });
  window.addEventListener("beforeunload", e => {
    if (state.exam.phase === "active" || state.speed.phase === "active") {
      if (state.exam.phase === "active") saveActiveExam();
      e.preventDefault();
      e.returnValue = "";
    }
  });

  // Offline Service Worker
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // Bridge for 2-Way Cloud Sync module (sync.js)
  window.__BTHT_STUDY__ = {
    getSnapshot() {
      return {
        v: 3,
        mastery: { ...state.mastery },
        masteryTs: { ...state.masteryTs },
        starred: { ...state.starred },
        starredTs: { ...state.starredTs },
        streak: state.streak,
        examHistory: state.examHistory.slice(0, 10),
        speedHistory: state.speedHistory.slice(0, 10),
        lastSavedAt: state.lastSavedAt
      };
    },
    applyMerged(merged) {
      if (!merged || typeof merged !== "object") return;
      state.mastery = merged.mastery && typeof merged.mastery === "object" ? { ...merged.mastery } : {};
      state.masteryTs = merged.masteryTs && typeof merged.masteryTs === "object" ? { ...merged.masteryTs } : {};
      state.starred = merged.starred && typeof merged.starred === "object" ? { ...merged.starred } : {};
      state.starredTs = merged.starredTs && typeof merged.starredTs === "object" ? { ...merged.starredTs } : {};
      if (typeof merged.streak === "number") state.streak = merged.streak;
      if (Array.isArray(merged.examHistory)) state.examHistory = merged.examHistory.slice(0, 10);
      if (typeof merged.lastSavedAt === "number") state.lastSavedAt = merged.lastSavedAt;
      syncPrevSnaps();
      saveState(true);
      render();
    }
  };

  // Init (auto-restore exact study position + any active closed-book exam)
  loadState();
  applyTheme();
  applySoundUI();
  const initialSavedPos = state.sprintPos;
  buildSprintRound(getFilteredQuestions(), state.roundIdx);
  if (state.sprintQueue.length) {
    state.sprintPos = Math.min(initialSavedPos, state.sprintQueue.length - 1);
  }
  restoreActiveExam();
  render();
})();
