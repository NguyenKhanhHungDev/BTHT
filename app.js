(() => {
  "use strict";

  const STORAGE_KEY = "win_ad_study_v1";
  const TOPICS = window.STUDY_TOPICS || [];
  const ALL_QUESTIONS = window.STUDY_QUESTIONS || [];
  const TOPIC_MAP = new Map(TOPICS.map(t => [t.id, t]));

  // App state
  const state = {
    mode: "quiz",          // "quiz" | "flashcard" | "list"
    topicId: 0,            // 0 = all topics, 1..10 = specific topic
    filter: "all",         // "all" | "unseen" | "wrong" | "starred"
    search: "",
    shuffle: false,
    revealAllList: true,
    index: 0,
    answeredChoice: null,  // "A"|"B"|"C"|"D"|"PEEK"|null for current quiz card
    flipped: false,
    streak: 0,
    theme: "light",
    // Persisted maps
    status: {},            // { [id]: "ok" | "wrong" }
    starred: {},           // { [id]: true }
    shuffledOrder: null    // cached array of ids when shuffle is on
  };

  // DOM Elements
  const el = {
    topicList: document.getElementById("topicList"),
    modeTabs: document.querySelectorAll(".mode-tab"),
    filterChips: document.querySelectorAll("[data-filter]"),
    searchInput: document.getElementById("searchInput"),
    btnShuffle: document.getElementById("btnShuffle"),
    btnToggleTheme: document.getElementById("btnToggleTheme"),
    themeIcon: document.getElementById("themeIcon"),
    btnOpenMap: document.getElementById("btnOpenMap"),
    btnCloseMap: document.getElementById("btnCloseMap"),
    btnResetProgress: document.getElementById("btnResetProgress"),
    mapBackdrop: document.getElementById("mapBackdrop"),
    mapGrid: document.getElementById("mapGrid"),

    statMastered: document.getElementById("statMastered"),
    statWrong: document.getElementById("statWrong"),
    statStar: document.getElementById("statStar"),
    statStreak: document.getElementById("statStreak"),
    progressTrack: document.getElementById("progressTrack"),
    progressFill: document.getElementById("progressFill"),

    primeBanner: document.getElementById("primeBanner"),
    primeBadge: document.getElementById("primeBadge"),
    primeTitle: document.getElementById("primeTitle"),
    primeText: document.getElementById("primeText"),

    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyDesc: document.getElementById("emptyDesc"),
    btnClearFilter: document.getElementById("btnClearFilter"),

    // Quiz
    quizStage: document.getElementById("quizStage"),
    quizCard: document.getElementById("quizCard"),
    quizCounter: document.getElementById("quizCounter"),
    quizTopicTag: document.getElementById("quizTopicTag"),
    quizStarBtn: document.getElementById("quizStarBtn"),
    quizQuestion: document.getElementById("quizQuestion"),
    quizOptions: document.getElementById("quizOptions"),
    quizFeedback: document.getElementById("quizFeedback"),
    feedbackStatus: document.getElementById("feedbackStatus"),
    quizTip: document.getElementById("quizTip"),
    quizExplain: document.getElementById("quizExplain"),
    btnPrevQuiz: document.getElementById("btnPrevQuiz"),
    btnNextQuiz: document.getElementById("btnNextQuiz"),
    btnPeekAnswer: document.getElementById("btnPeekAnswer"),

    // Flashcard
    flashStage: document.getElementById("flashStage"),
    flashCounter: document.getElementById("flashCounter"),
    flashTopicTag: document.getElementById("flashTopicTag"),
    flashStarBtn: document.getElementById("flashStarBtn"),
    flashCard: document.getElementById("flashCard"),
    flashQuestion: document.getElementById("flashQuestion"),
    flashChoices: document.getElementById("flashChoices"),
    flashAnswer: document.getElementById("flashAnswer"),
    flashTip: document.getElementById("flashTip"),
    flashExplain: document.getElementById("flashExplain"),
    btnPrevFlash: document.getElementById("btnPrevFlash"),
    btnNextFlash: document.getElementById("btnNextFlash"),
    btnFlashAgain: document.getElementById("btnFlashAgain"),
    btnFlashGood: document.getElementById("btnFlashGood"),

    // List
    listStage: document.getElementById("listStage"),
    listSummary: document.getElementById("listSummary"),
    btnToggleRevealAll: document.getElementById("btnToggleRevealAll"),
    studyList: document.getElementById("studyList")
  };

  // --- Persistence ---
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.status && typeof saved.status === "object") state.status = saved.status;
      if (saved.starred && typeof saved.starred === "object") state.starred = saved.starred;
      if (saved.theme === "dark" || saved.theme === "light") state.theme = saved.theme;
      if (typeof saved.streak === "number") state.streak = saved.streak;
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        status: state.status,
        starred: state.starred,
        theme: state.theme,
        streak: state.streak
      }));
    } catch (_) {
      // Ignore storage errors
    }
  }

  // --- Safe HTML + Technical Keyword Highlighting ---
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const KW_PATTERN = new RegExp(
    [
      // Windows paths & UNC paths
      String.raw`(?:[A-Z]:\\[^\s,;.)]+|\\\\[^\s,;.)]+)`,
      // Commands & .msc / .exe / .pol / .dit / %vars% / [FSRM vars]
      String.raw`\b(?:lusrmgr|gpedit|secpol|compmgmt|gpmc|dsa|devmgmt|diskmgmt|services|eventvwr)\.msc\b`,
      String.raw`\b(?:lsass\.exe|Registry\.pol|NTDS\.dit|gpupdate\s+\/force|control\s+userpasswords2|net\s+share|net\s+use|dcpromo)\b`,
      String.raw`%(?:username|Systemroot)%`,
      String.raw`\[(?:Source Io Owner|Quota Used Percent)\]`,
      // Admin shares & hidden shares
      String.raw`\b(?:ADMIN|IPC|PRINT|BiMat|[A-Z])\$`,
      // Ports & SMB dialects & phases
      String.raw`\b(?:TCP|UDP)\s+(?:445|443|139|138|137)\b`,
      String.raw`\bSMB\s+(?:3\.1\.1|3\.0\.2|3\.0|2\.1|2\.0\.2|1\.0)\b`,
      String.raw`\b(?:NEGOTIATE|SESSION_SETUP|TREE_CONNECT|TREE_DISCONNECT|CREATE|CLOSE|LOGOFF)\b`,
      // Core technical acronyms & terms
      String.raw`\b(?:LSASS|LSDOU|FSMO|FSRM|ADUC|RSAT|GPMC|GPO|DACL|SACL|NTFS|FAT32|ReFS|SYSVOL|SPNEGO|Kerberos|NTLM|CIFS|SMB|SID|SAM|UNC|ABE|homeDirectory|profilePath)\b`
    ].join("|"),
    "g"
  );

  function highlightText(str) {
    const escaped = escapeHtml(str);
    return escaped.replace(KW_PATTERN, match => `<code class="kw">${match}</code>`);
  }

  // --- Filtered Deck Calculation ---
  function getFilteredQuestions() {
    const qLower = state.search.trim().toLowerCase();
    let list = ALL_QUESTIONS.filter(item => {
      if (state.topicId !== 0 && item.topic !== state.topicId) return false;
      if (state.filter === "unseen" && state.status[item.id]) return false;
      if (state.filter === "wrong" && state.status[item.id] !== "wrong") return false;
      if (state.filter === "starred" && !state.starred[item.id]) return false;
      if (qLower) {
        const hay = [
          String(item.id),
          item.q,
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

  // --- Theme ---
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    el.themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
    const metaTheme = document.getElementById("metaThemeColor");
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "dark" ? "#1c2028" : "#faf7f0");
    }
  }

  // --- Render Stats & Progress ---
  function renderStats() {
    let ok = 0;
    let wrong = 0;
    let star = 0;
    for (const q of ALL_QUESTIONS) {
      if (state.status[q.id] === "ok") ok++;
      else if (state.status[q.id] === "wrong") wrong++;
      if (state.starred[q.id]) star++;
    }
    el.statMastered.textContent = ok;
    el.statWrong.textContent = wrong;
    el.statStar.textContent = star;
    el.statStreak.textContent = state.streak;

    const pct = Math.round((ok / ALL_QUESTIONS.length) * 100);
    el.progressFill.style.width = `${pct}%`;
    el.progressTrack.setAttribute("aria-valuenow", String(ok));
  }

  // --- Render Topic Sidebar ---
  function renderTopics() {
    const frag = document.createDocumentFragment();

    // All topics item
    const allOk = ALL_QUESTIONS.filter(q => state.status[q.id] === "ok").length;
    const allBtn = document.createElement("button");
    allBtn.className = `topic-item${state.topicId === 0 ? " is-active" : ""}`;
    allBtn.innerHTML = `
      <span class="topic-swatch" style="background: var(--color-accent)"></span>
      <span>
        <span class="topic-item-title">Tất cả 10 chủ đề</span>
        <span class="topic-item-sub">Câu 1–250</span>
      </span>
      <span class="topic-item-count">${allOk}/${ALL_QUESTIONS.length}</span>
    `;
    allBtn.addEventListener("click", () => selectTopic(0));
    frag.appendChild(allBtn);

    for (const t of TOPICS) {
      const qs = ALL_QUESTIONS.filter(q => q.topic === t.id);
      const done = qs.filter(q => state.status[q.id] === "ok").length;
      const btn = document.createElement("button");
      btn.className = `topic-item accent-${t.accent}${state.topicId === t.id ? " is-active" : ""}`;
      btn.innerHTML = `
        <span class="topic-swatch"></span>
        <span>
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
    if (state.topicId === 0) {
      el.primeBanner.hidden = true;
      return;
    }
    const t = TOPIC_MAP.get(state.topicId);
    if (!t) return;
    el.primeBanner.hidden = false;
    el.primeBanner.className = `prime-banner accent-${t.accent}`;
    el.primeBadge.textContent = `Tóm tắt 30s · CĐ ${t.id}`;
    el.primeTitle.textContent = `${t.name} (Câu ${t.range})`;
    el.primeText.innerHTML = highlightText(t.summary);
  }

  // --- Main Render Coordinator ---
  function render() {
    renderStats();
    renderTopics();
    renderPrimeBanner();

    const deck = getFilteredQuestions();
    if (state.index >= deck.length) state.index = Math.max(0, deck.length - 1);
    if (state.index < 0) state.index = 0;

    // Mode tabs UI
    el.modeTabs.forEach(tab => {
      const active = tab.dataset.mode === state.mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    el.filterChips.forEach(chip => {
      chip.classList.toggle("is-active", chip.dataset.filter === state.filter);
    });
    el.btnShuffle.classList.toggle("is-active", state.shuffle);

    if (deck.length === 0) {
      el.emptyState.hidden = false;
      el.quizStage.hidden = true;
      el.flashStage.hidden = true;
      el.listStage.hidden = true;

      if (state.filter === "wrong") {
        el.emptyTitle.textContent = "Tuyệt vời! Bạn chưa có câu nào làm sai.";
        el.emptyDesc.textContent = "Chuyển sang 'Tất cả' hoặc 'Chưa làm' để tiếp tục luyện tập.";
      } else if (state.filter === "starred") {
        el.emptyTitle.textContent = "Chưa có câu nào được đánh dấu sao ★";
        el.emptyDesc.textContent = "Bấm nút '☆ Lưu' (hoặc phím S) ở những câu hay nhầm để gom vào đây ôn riêng.";
      } else if (state.filter === "unseen") {
        el.emptyTitle.textContent = "Bạn đã hoàn thành toàn bộ câu trong mục này!";
        el.emptyDesc.textContent = "Bạn có thể chọn chủ đề khác hoặc chuyển sang bộ lọc 'Tất cả' để ôn lại.";
      } else {
        el.emptyTitle.textContent = "Không tìm thấy câu hỏi phù hợp";
        el.emptyDesc.textContent = "Thử từ khóa ngắn hơn (ví dụ: 445, FSMO, SID, SAM, SYSVOL).";
      }
      return;
    }

    el.emptyState.hidden = true;
    el.quizStage.hidden = state.mode !== "quiz";
    el.flashStage.hidden = state.mode !== "flashcard";
    el.listStage.hidden = state.mode !== "list";

    if (state.mode === "quiz") renderQuiz(deck);
    else if (state.mode === "flashcard") renderFlashcard(deck);
    else renderList(deck);
  }

  // --- Mode 1: Quiz ---
  function renderQuiz(deck) {
    const item = deck[state.index];
    const topic = TOPIC_MAP.get(item.topic);

    el.quizCounter.textContent = `Câu #${item.id} · (${state.index + 1}/${deck.length})`;
    el.quizTopicTag.textContent = `CĐ ${topic.id}: ${topic.short}`;
    el.quizTopicTag.className = `topic-tag accent-${topic.accent}`;
    updateStarBtn(el.quizStarBtn, item.id);

    el.quizQuestion.innerHTML = highlightText(item.q);

    // Options
    const answered = state.answeredChoice !== null;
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
        } else if (letter === state.answeredChoice) {
          btn.classList.add("is-wrong");
          badge = "✗ Sai";
        } else {
          btn.classList.add("is-dimmed");
        }
      }

      btn.innerHTML = `
        <span class="option-letter">${letter}</span>
        <span class="option-body">${highlightText(item.opts[letter])}</span>
        <span class="option-badge">${badge}</span>
      `;
      btn.addEventListener("click", () => handleQuizAnswer(item, letter));
      el.quizOptions.appendChild(btn);
    });

    // Feedback panel
    if (answered) {
      el.quizFeedback.hidden = false;
      el.btnPeekAnswer.hidden = true;
      if (state.answeredChoice === item.ans) {
        el.feedbackStatus.className = "feedback-status is-ok";
        el.feedbackStatus.textContent = `✓ Chính xác! Đáp án là ${item.ans}.`;
      } else if (state.answeredChoice === "PEEK") {
        el.feedbackStatus.className = "feedback-status is-peek";
        el.feedbackStatus.textContent = `👁 Đáp án đúng là ${item.ans}. Hãy đọc mẹo nhớ bên dưới nhé!`;
      } else {
        el.feedbackStatus.className = "feedback-status is-err";
        el.feedbackStatus.textContent = `✗ Chưa đúng (bạn chọn ${state.answeredChoice}) — Đáp án đúng là ${item.ans}.`;
      }
      el.quizTip.innerHTML = highlightText(item.tip);
      el.quizExplain.innerHTML = highlightText(item.explain);
    } else {
      el.quizFeedback.hidden = true;
      el.btnPeekAnswer.hidden = false;
    }

    el.btnPrevQuiz.disabled = state.index === 0;
    el.btnNextQuiz.textContent = state.index === deck.length - 1 ? "Về câu đầu ↺" : "Câu tiếp →";
  }

  function handleQuizAnswer(item, letter) {
    if (state.answeredChoice !== null) return;
    state.answeredChoice = letter;
    if (letter === item.ans) {
      state.status[item.id] = "ok";
      state.streak += 1;
    } else {
      state.status[item.id] = "wrong";
      state.streak = 0;
    }
    saveState();
    render();
  }

  function peekQuizAnswer() {
    const deck = getFilteredQuestions();
    if (!deck.length || state.answeredChoice !== null) return;
    const item = deck[state.index];
    state.answeredChoice = "PEEK";
    if (!state.status[item.id]) {
      state.status[item.id] = "wrong";
    }
    saveState();
    render();
  }

  // --- Mode 2: Flashcard ---
  function renderFlashcard(deck) {
    const item = deck[state.index];
    const topic = TOPIC_MAP.get(item.topic);

    el.flashCounter.textContent = `Thẻ #${item.id} · (${state.index + 1}/${deck.length})`;
    el.flashTopicTag.textContent = `CĐ ${topic.id}: ${topic.short}`;
    el.flashTopicTag.className = `topic-tag accent-${topic.accent}`;
    updateStarBtn(el.flashStarBtn, item.id);

    el.flashCard.classList.toggle("is-flipped", state.flipped);
    el.flashQuestion.innerHTML = highlightText(item.q);

    el.flashChoices.innerHTML = ["A", "B", "C", "D"]
      .map(l => `<li><strong>${l}.</strong> ${highlightText(item.opts[l])}</li>`)
      .join("");

    el.flashAnswer.innerHTML = `${item.ans}. ${highlightText(item.opts[item.ans])}`;
    el.flashTip.innerHTML = highlightText(item.tip);
    el.flashExplain.innerHTML = highlightText(item.explain);

    el.btnPrevFlash.disabled = state.index === 0;
  }

  function rateFlashcard(result) {
    const deck = getFilteredQuestions();
    if (!deck.length) return;
    const item = deck[state.index];
    state.status[item.id] = result;
    if (result === "ok") state.streak += 1;
    else state.streak = 0;
    saveState();
    moveCard(1);
  }

  // --- Mode 3: Quick Read List ---
  function renderList(deck) {
    el.listSummary.textContent = `Hiển thị ${deck.length} câu hỏi`;
    el.btnToggleRevealAll.textContent = state.revealAllList
      ? "👁 Ẩn đáp án để tự dò"
      : "👁 Hiện toàn bộ đáp án";

    const frag = document.createDocumentFragment();
    for (const item of deck) {
      const topic = TOPIC_MAP.get(item.topic);
      const card = document.createElement("article");
      card.className = `list-card accent-${topic.accent}${state.revealAllList ? "" : " is-hidden-ans"}`;

      const statusBadge = state.status[item.id] === "ok"
        ? " · ✓ Đã thuộc"
        : state.status[item.id] === "wrong"
          ? " · ✗ Cần ôn"
          : "";

      card.innerHTML = `
        <div class="list-card-head">
          <div class="meta-left">
            <span class="q-counter">Câu #${item.id}${statusBadge}</span>
            <span class="topic-tag accent-${topic.accent}">CĐ ${topic.id}: ${escapeHtml(topic.short)}</span>
          </div>
          <button class="star-btn${state.starred[item.id] ? " is-starred" : ""}" data-star-id="${item.id}">
            ${state.starred[item.id] ? "★ Đã lưu" : "☆ Lưu"}
          </button>
        </div>
        <div class="list-card-q">${highlightText(item.q)}</div>
        <div class="list-ans-wrap">
          <div class="list-ans-pill"><strong>Đáp án ${item.ans}:</strong> ${highlightText(item.opts[item.ans])}</div>
          <div class="list-tip-line">⚡ Mẹo nhớ: ${highlightText(item.tip)}</div>
          <p class="list-explain-line">💡 ${highlightText(item.explain)}</p>
        </div>
      `;

      if (!state.revealAllList) {
        const revealBtn = document.createElement("button");
        revealBtn.className = "list-reveal-btn";
        revealBtn.textContent = "Xem đáp án & mẹo nhớ";
        revealBtn.addEventListener("click", () => {
          card.classList.toggle("is-hidden-ans");
          revealBtn.textContent = card.classList.contains("is-hidden-ans")
            ? "Xem đáp án & mẹo nhớ"
            : "Ẩn đáp án";
        });
        card.appendChild(revealBtn);
      }

      card.querySelector("[data-star-id]").addEventListener("click", () => {
        toggleStar(item.id);
      });

      frag.appendChild(card);
    }

    el.studyList.innerHTML = "";
    el.studyList.appendChild(frag);
  }

  // --- Map Drawer ---
  function openMap() {
    const deck = getFilteredQuestions();
    const currentId = deck[state.index]?.id;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < deck.length; i++) {
      const q = deck[i];
      const cell = document.createElement("button");
      const cls = ["map-cell"];
      if (state.status[q.id] === "ok") cls.push("is-ok");
      else if (state.status[q.id] === "wrong") cls.push("is-wrong");
      if (state.starred[q.id]) cls.push("is-starred");
      if (q.id === currentId) cls.push("is-current");
      cell.className = cls.join(" ");
      cell.textContent = String(q.id);
      cell.title = `Câu #${q.id}: ${q.q}`;
      cell.addEventListener("click", () => {
        state.index = i;
        state.answeredChoice = null;
        state.flipped = false;
        if (state.mode === "list") state.mode = "quiz";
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

  // --- Helpers ---
  function updateStarBtn(btn, id) {
    const starred = !!state.starred[id];
    btn.classList.toggle("is-starred", starred);
    btn.textContent = starred ? "★ Đã lưu" : "☆ Lưu";
  }

  function toggleStar(id) {
    if (state.starred[id]) delete state.starred[id];
    else state.starred[id] = true;
    saveState();
    render();
  }

  function selectTopic(topicId) {
    state.topicId = topicId;
    state.index = 0;
    state.answeredChoice = null;
    state.flipped = false;
    render();
  }

  function moveCard(delta) {
    const deck = getFilteredQuestions();
    if (!deck.length) return;
    if (delta > 0 && state.index >= deck.length - 1) {
      state.index = 0;
    } else {
      state.index = Math.max(0, Math.min(deck.length - 1, state.index + delta));
    }
    state.answeredChoice = null;
    state.flipped = false;
    render();
  }

  // --- Events ---
  el.modeTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      state.mode = tab.dataset.mode;
      state.answeredChoice = null;
      state.flipped = false;
      render();
    });
  });

  el.filterChips.forEach(chip => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      state.index = 0;
      state.answeredChoice = null;
      state.flipped = false;
      render();
    });
  });

  el.searchInput.addEventListener("input", () => {
    state.search = el.searchInput.value;
    state.index = 0;
    state.answeredChoice = null;
    state.flipped = false;
    render();
  });

  el.btnShuffle.addEventListener("click", () => {
    state.shuffle = !state.shuffle;
    if (state.shuffle) makeShuffledOrder();
    state.index = 0;
    state.answeredChoice = null;
    state.flipped = false;
    render();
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
    if (!confirm("Xóa toàn bộ tiến độ (Đã thuộc / Câu sai / Chuỗi đúng) để ôn lại từ đầu?")) return;
    state.status = {};
    state.streak = 0;
    state.answeredChoice = null;
    state.flipped = false;
    saveState();
    render();
  });

  el.btnClearFilter.addEventListener("click", () => {
    state.filter = "all";
    state.search = "";
    el.searchInput.value = "";
    state.index = 0;
    render();
  });

  // Quiz controls
  el.btnPrevQuiz.addEventListener("click", () => moveCard(-1));
  el.btnNextQuiz.addEventListener("click", () => moveCard(1));
  el.btnPeekAnswer.addEventListener("click", peekQuizAnswer);
  el.quizStarBtn.addEventListener("click", () => {
    const deck = getFilteredQuestions();
    if (deck[state.index]) toggleStar(deck[state.index].id);
  });

  // Flashcard controls
  el.flashCard.addEventListener("click", () => {
    state.flipped = !state.flipped;
    render();
  });
  el.btnPrevFlash.addEventListener("click", () => moveCard(-1));
  el.btnNextFlash.addEventListener("click", () => moveCard(1));
  el.btnFlashAgain.addEventListener("click", () => rateFlashcard("wrong"));
  el.btnFlashGood.addEventListener("click", () => rateFlashcard("ok"));
  el.flashStarBtn.addEventListener("click", () => {
    const deck = getFilteredQuestions();
    if (deck[state.index]) toggleStar(deck[state.index].id);
  });

  // List controls
  el.btnToggleRevealAll.addEventListener("click", () => {
    state.revealAllList = !state.revealAllList;
    render();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

    if (!el.mapBackdrop.hidden) {
      if (e.key === "Escape") closeMap();
      return;
    }

    const deck = getFilteredQuestions();
    if (!deck.length) return;
    const item = deck[state.index];

    if (e.key.toLowerCase() === "s" && (state.mode === "quiz" || state.mode === "flashcard")) {
      e.preventDefault();
      toggleStar(item.id);
      return;
    }

    if (state.mode === "quiz") {
      const mapKey = { "1": "A", "2": "B", "3": "C", "4": "D", a: "A", b: "B", c: "C", d: "D" };
      const picked = mapKey[e.key.toLowerCase()];
      if (picked && state.answeredChoice === null) {
        e.preventDefault();
        handleQuizAnswer(item, picked);
      } else if (e.key === "ArrowRight" || (e.key === "Enter" && state.answeredChoice !== null)) {
        e.preventDefault();
        moveCard(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveCard(-1);
      }
    } else if (state.mode === "flashcard") {
      if (e.code === "Space") {
        e.preventDefault();
        state.flipped = !state.flipped;
        render();
      } else if (e.key === "1") {
        e.preventDefault();
        rateFlashcard("wrong");
      } else if (e.key === "2") {
        e.preventDefault();
        rateFlashcard("ok");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        moveCard(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveCard(-1);
      }
    }
  });

  // --- Touch Swipe Gestures for Mobile ---
  function attachSwipe(targetEl, onSwipeLeft, onSwipeRight) {
    if (!targetEl) return;
    let startX = 0;
    let startY = 0;
    let tracking = false;

    targetEl.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });

    targetEl.addEventListener("touchend", e => {
      if (!tracking || !e.changedTouches.length) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) >= 58 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) onSwipeLeft();
        else onSwipeRight();
      }
    }, { passive: true });
  }

  attachSwipe(el.quizCard, () => moveCard(1), () => moveCard(-1));
  attachSwipe(el.flashCard, () => moveCard(1), () => moveCard(-1));

  // Register offline Service Worker when hosted over HTTP/HTTPS (GitHub Pages / localhost)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // Init
  loadState();
  applyTheme();
  render();
})();
