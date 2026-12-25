// 2-Way Automatic Cloud Sync (GitHub Secret Gist) + 1-Scan Phone Pairing QR + Quick Snapshot QR
(() => {
  "use strict";

  const CFG_KEY = "win_ad_sync_cfg_v1";
  const GIST_FILENAME = "btht-ad250-progress.json";
  const GIST_DESC = "BTHT Ôn Tập Windows Server & AD — Tiến độ đồng bộ tự động (Secret)";
  function getTotalQs() {
    return (window.STUDY_QUESTIONS && window.STUDY_QUESTIONS.length) || 375;
  }

  const el = {
    btnOpenSync: document.getElementById("btnOpenSync"),
    syncDot: document.getElementById("syncDot"),
    syncBackdrop: document.getElementById("syncBackdrop"),
    btnCloseSync: document.getElementById("btnCloseSync"),
    syncTabs: document.querySelectorAll("[data-sync-tab]"),
    syncPaneCloud: document.getElementById("syncPaneCloud"),
    syncPaneQuick: document.getElementById("syncPaneQuick"),

    syncSetupView: document.getElementById("syncSetupView"),
    syncConnectedView: document.getElementById("syncConnectedView"),
    syncTokenInput: document.getElementById("syncTokenInput"),
    syncGistInput: document.getElementById("syncGistInput"),
    btnConnectGist: document.getElementById("btnConnectGist"),
    syncLastTime: document.getElementById("syncLastTime"),
    btnSyncNow: document.getElementById("btnSyncNow"),
    btnShowPairQR: document.getElementById("btnShowPairQR"),
    pairQrCard: document.getElementById("pairQrCard"),
    pairQrBox: document.getElementById("pairQrBox"),
    btnCopyPairLink: document.getElementById("btnCopyPairLink"),
    btnHidePairQR: document.getElementById("btnHidePairQR"),
    syncGistLink: document.getElementById("syncGistLink"),
    btnDisconnectGist: document.getElementById("btnDisconnectGist"),
    syncMsg: document.getElementById("syncMsg"),

    snapQrBox: document.getElementById("snapQrBox"),
    btnCopySnapLink: document.getElementById("btnCopySnapLink"),
    btnCopySnapCode: document.getElementById("btnCopySnapCode"),
    snapImportInput: document.getElementById("snapImportInput"),
    btnImportSnap: document.getElementById("btnImportSnap"),
    snapMsg: document.getElementById("snapMsg"),

    syncToast: document.getElementById("syncToast")
  };

  let cfg = { token: "", gistId: "", lastSyncAt: 0 };
  let activeTab = "cloud";
  let pushTimer = null;
  let syncing = false;
  let lastPullAt = 0;
  let toastTimer = null;

  // --- Config Storage ---
  function loadCfg() {
    try {
      const raw = localStorage.getItem(CFG_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        cfg.token = typeof parsed.token === "string" ? parsed.token.trim() : "";
        cfg.gistId = typeof parsed.gistId === "string" ? parsed.gistId.trim() : "";
        cfg.lastSyncAt = typeof parsed.lastSyncAt === "number" ? parsed.lastSyncAt : 0;
      }
    } catch (_) {}
  }

  function saveCfg() {
    try {
      localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
    } catch (_) {}
  }

  function isConnected() {
    return Boolean(cfg.token && cfg.gistId);
  }

  // --- UI Helpers ---
  function setDotState(stateName) {
    if (!el.btnOpenSync) return;
    el.btnOpenSync.classList.remove("state-ok", "state-syncing", "state-err");
    if (stateName) el.btnOpenSync.classList.add(`state-${stateName}`);
  }

  function showMsg(targetEl, text, kind = "ok") {
    if (!targetEl) return;
    if (!text) { targetEl.hidden = true; return; }
    targetEl.hidden = false;
    targetEl.className = `sync-msg is-${kind}`;
    targetEl.textContent = text;
  }

  function showToast(text, duration = 3600) {
    if (!el.syncToast) return;
    clearTimeout(toastTimer);
    el.syncToast.textContent = text;
    el.syncToast.hidden = false;
    toastTimer = setTimeout(() => { el.syncToast.hidden = true; }, duration);
  }

  function formatTime(ts) {
    if (!ts) return "Chưa đồng bộ";
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    return `Đồng bộ lúc ${hh}:${mm}:${ss}`;
  }

  function getBaseUrl() {
    return `${window.location.origin}${window.location.pathname}`;
  }

  // --- Base64URL helpers ---
  function bytesToB64Url(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function b64UrlToBytes(str) {
    const pad = str.length % 4 ? "=".repeat(4 - (str.length % 4)) : "";
    const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function utf8ToB64Url(str) {
    return bytesToB64Url(new TextEncoder().encode(str));
  }

  function b64UrlToUtf8(str) {
    return new TextDecoder().decode(b64UrlToBytes(str));
  }

  // --- Compact Binary Snapshot Encoding (v2: supports any question count, e.g. 311 Qs in ~164 chars!) ---
  // v2 layout: [ver=2 (1B), countHi, countLo (2B), streakHi, streakLo (2B), masteryBytes, starBytes]
  function encodeCompactSnapshot(snap) {
    const total = getTotalQs();
    const mBytes = Math.ceil(total / 4);
    const sBytes = Math.ceil(total / 8);
    const buf = new Uint8Array(5 + mBytes + sBytes);
    buf[0] = 2;
    buf[1] = (total >>> 8) & 0xff;
    buf[2] = total & 0xff;
    const streak = Math.max(0, Math.min(65535, snap.streak || 0));
    buf[3] = (streak >>> 8) & 0xff;
    buf[4] = streak & 0xff;

    for (let q = 1; q <= total; q++) {
      const lv = snap.mastery?.[q] || 0;
      const code = lv >= 2 ? 2 : lv === 1 ? 1 : lv === -1 ? 3 : 0;
      const idx = q - 1;
      buf[5 + (idx >>> 2)] |= (code << ((idx & 3) * 2));
      if (snap.starred?.[q]) {
        buf[5 + mBytes + (idx >>> 3)] |= (1 << (idx & 7));
      }
    }
    return bytesToB64Url(buf);
  }

  function decodeCompactSnapshot(codeStr) {
    const bytes = b64UrlToBytes(codeStr.trim());
    if (bytes.length < 10) throw new Error("Mã tiến độ không hợp lệ.");
    const ver = bytes[0];
    let total, streak, mOff, sOff;
    if (ver === 1) {
      if (bytes.length < 98) throw new Error("Mã tiến độ v1 không đầy đủ.");
      total = 250;
      streak = (bytes[1] << 8) | bytes[2];
      mOff = 3;
      sOff = 66;
    } else if (ver === 2) {
      total = (bytes[1] << 8) | bytes[2];
      streak = (bytes[3] << 8) | bytes[4];
      const mBytes = Math.ceil(total / 4);
      const sBytes = Math.ceil(total / 8);
      if (bytes.length < 5 + mBytes + sBytes) throw new Error("Mã tiến độ v2 không đầy đủ.");
      mOff = 5;
      sOff = 5 + mBytes;
    } else {
      throw new Error("Phiên bản mã tiến độ không hỗ trợ.");
    }

    const mastery = {};
    const masteryTs = {};
    const starred = {};
    const starredTs = {};
    const now = Date.now();

    for (let q = 1; q <= total; q++) {
      const idx = q - 1;
      const code = (bytes[mOff + (idx >>> 2)] >>> ((idx & 3) * 2)) & 0x3;
      if (code === 1) { mastery[q] = 1; masteryTs[q] = now; }
      else if (code === 2) { mastery[q] = 2; masteryTs[q] = now; }
      else if (code === 3) { mastery[q] = -1; masteryTs[q] = now; }

      if ((bytes[sOff + (idx >>> 3)] >>> (idx & 7)) & 1) {
        starred[q] = true;
        starredTs[q] = now;
      }
    }
    return { v: 3, mastery, masteryTs, starred, starredTs, streak, examHistory: [], lastSavedAt: now };
  }

  // --- Smart Per-Question 2-Way Merge (Zero Progress Loss!) ---
  function mergeSnapshots(local, remote) {
    if (!remote || typeof remote !== "object") return { merged: local, changedLocal: false, changedRemote: true };

    const total = getTotalQs();
    const mastery = {};
    const masteryTs = {};
    const starred = {};
    const starredTs = {};
    let changedLocal = false;
    let changedRemote = false;

    const lM = local.mastery || {};
    const rM = remote.mastery || {};
    const lMT = local.masteryTs || {};
    const rMT = remote.masteryTs || {};

    const mRank = v => (v >= 2 ? 3 : v === 1 ? 2 : v === -1 ? 1 : 0);

    for (let id = 1; id <= total; id++) {
      const k = String(id);
      const lv = lM[k] || 0;
      const rv = rM[k] || 0;
      const lt = lMT[k] || (lv !== 0 ? (local.lastSavedAt || 1) : 0);
      const rt = rMT[k] || (rv !== 0 ? (remote.lastSavedAt || 1) : 0);

      let winV = lv;
      let winT = lt;
      if (lv === rv) {
        winV = lv;
        winT = Math.max(lt, rt);
      } else if (rt > lt) {
        winV = rv;
        winT = rt;
      } else if (lt > rt) {
        winV = lv;
        winT = lt;
      } else {
        // Same timestamp tie-breaker: preserve higher mastery progress
        winV = mRank(rv) > mRank(lv) ? rv : lv;
        winT = Math.max(lt, rt);
      }

      if (winV !== 0) mastery[k] = winV;
      if (winT > 0) masteryTs[k] = winT;
      if (winV !== lv) changedLocal = true;
      if (winV !== rv) changedRemote = true;
    }

    const lS = local.starred || {};
    const rS = remote.starred || {};
    const lST = local.starredTs || {};
    const rST = remote.starredTs || {};

    for (let id = 1; id <= total; id++) {
      const k = String(id);
      const ls = Boolean(lS[k]);
      const rs = Boolean(rS[k]);
      const lt = lST[k] || (ls ? (local.lastSavedAt || 1) : 0);
      const rt = rST[k] || (rs ? (remote.lastSavedAt || 1) : 0);

      let winS = ls;
      let winT = lt;
      if (ls === rs) {
        winT = Math.max(lt, rt);
      } else if (rt > lt) {
        winS = rs;
        winT = rt;
      } else if (lt > rt) {
        winS = ls;
        winT = lt;
      } else {
        winS = ls || rs;
        winT = Math.max(lt, rt);
      }

      if (winS) starred[k] = true;
      if (winT > 0) starredTs[k] = winT;
      if (winS !== ls) changedLocal = true;
      if (winS !== rs) changedRemote = true;
    }

    // Merge exam history (dedupe by timestamp/date, keep 10 newest)
    const histMap = new Map();
    for (const h of [...(local.examHistory || []), ...(remote.examHistory || [])]) {
      if (!h || !h.date) continue;
      histMap.set(String(h.date), h);
    }
    const examHistory = Array.from(histMap.values())
      .sort((a, b) => (b.date || 0) - (a.date || 0))
      .slice(0, 10);
    if (examHistory.length !== (local.examHistory || []).length) changedLocal = true;
    if (examHistory.length !== (remote.examHistory || []).length) changedRemote = true;

    const lAt = local.lastSavedAt || 0;
    const rAt = remote.lastSavedAt || 0;
    const streak = rAt > lAt ? (remote.streak || 0) : (local.streak || 0);
    if (streak !== (local.streak || 0)) changedLocal = true;
    if (streak !== (remote.streak || 0)) changedRemote = true;

    return {
      merged: {
        v: 3,
        mastery,
        masteryTs,
        starred,
        starredTs,
        streak,
        examHistory,
        lastSavedAt: Math.max(lAt, rAt, Date.now())
      },
      changedLocal,
      changedRemote
    };
  }

  // --- GitHub Gist API ---
  async function ghFetch(path, options = {}) {
    const res = await fetch(`https://api.github.com${path}`, {
      ...options,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });
    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try {
        const j = await res.json();
        if (j?.message) detail = j.message;
      } catch (_) {}
      const err = new Error(detail);
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  async function findExistingGist() {
    const list = await ghFetch("/gists?per_page=50");
    for (const g of list) {
      if (g.files && g.files[GIST_FILENAME]) return g.id;
    }
    return null;
  }

  async function createSecretGist(snapshot) {
    const created = await ghFetch("/gists", {
      method: "POST",
      body: JSON.stringify({
        description: GIST_DESC,
        public: false,
        files: {
          [GIST_FILENAME]: { content: JSON.stringify(snapshot, null, 2) }
        }
      })
    });
    return created.id;
  }

  async function readRemoteGist(gistId) {
    const gist = await ghFetch(`/gists/${encodeURIComponent(gistId)}`);
    const file = gist.files?.[GIST_FILENAME];
    if (!file || !file.content) return null;
    try {
      return JSON.parse(file.content);
    } catch (_) {
      return null;
    }
  }

  async function writeRemoteGist(gistId, snapshot) {
    await ghFetch(`/gists/${encodeURIComponent(gistId)}`, {
      method: "PATCH",
      body: JSON.stringify({
        files: {
          [GIST_FILENAME]: { content: JSON.stringify(snapshot, null, 2) }
        }
      })
    });
  }

  // --- Core 2-Way Sync Execution ---
  async function syncNow({ silent = false } = {}) {
    if (!isConnected() || !window.__BTHT_STUDY__ || syncing) return false;
    syncing = true;
    setDotState("syncing");
    if (!silent) showMsg(el.syncMsg, "Đang đồng bộ 2 chiều với GitHub Gist...", "ok");

    try {
      const localSnap = window.__BTHT_STUDY__.getSnapshot();
      const remoteSnap = await readRemoteGist(cfg.gistId);
      const { merged, changedLocal, changedRemote } = mergeSnapshots(localSnap, remoteSnap);

      if (changedLocal) {
        window.__BTHT_STUDY__.applyMerged(merged);
      }
      if (changedRemote || !remoteSnap) {
        await writeRemoteGist(cfg.gistId, merged);
      }

      cfg.lastSyncAt = Date.now();
      lastPullAt = cfg.lastSyncAt;
      saveCfg();
      setDotState("ok");
      renderSyncModal();

      if (!silent) {
        showMsg(el.syncMsg, "✓ Đã đồng bộ & gộp thông minh thành công!", "ok");
      } else if (changedLocal) {
        showToast("☁️ Đã cập nhật tiến độ mới nhất từ máy kia!");
      }
      return true;
    } catch (err) {
      setDotState("err");
      const msg = err.status === 401
        ? "Token GitHub không hợp lệ hoặc đã hết hạn. Hãy tạo token mới có quyền 'gist'."
        : err.status === 404
          ? "Không tìm thấy Gist ID này (hoặc Token thiếu quyền 'gist')."
          : `Lỗi đồng bộ: ${err.message}`;
      if (!silent) showMsg(el.syncMsg, msg, "err");
      return false;
    } finally {
      syncing = false;
    }
  }

  async function connectGist() {
    const token = (el.syncTokenInput.value || "").trim();
    const manualGist = (el.syncGistInput.value || "").trim();
    if (!token) {
      showMsg(el.syncMsg, "Bạn hãy dán GitHub Token (có quyền gist) vào ô trên trước nhé.", "err");
      return;
    }

    el.btnConnectGist.disabled = true;
    showMsg(el.syncMsg, "Đang xác thực Token & tìm Secret Gist...", "ok");
    setDotState("syncing");

    const prevCfg = { ...cfg };
    cfg.token = token;
    cfg.gistId = manualGist;

    try {
      if (!cfg.gistId) {
        const foundId = await findExistingGist();
        if (foundId) {
          cfg.gistId = foundId;
        } else {
          const snap = window.__BTHT_STUDY__.getSnapshot();
          cfg.gistId = await createSecretGist(snap);
        }
      }
      saveCfg();
      const ok = await syncNow({ silent: false });
      if (ok) {
        el.syncTokenInput.value = "";
        showToast("☁️ Đã bật tự động đồng bộ 2 chiều!");
      }
    } catch (err) {
      cfg = prevCfg;
      saveCfg();
      setDotState("err");
      const msg = err.status === 401
        ? "Token không hợp lệ. Kiểm tra lại bạn đã copy đủ chuỗi Token chưa."
        : `Không kết nối được GitHub: ${err.message}`;
      showMsg(el.syncMsg, msg, "err");
    } finally {
      el.btnConnectGist.disabled = false;
    }
  }

  // --- Pairing Link & Quick Snapshot QR ---
  function buildPairUrl() {
    const payload = utf8ToB64Url(JSON.stringify({ t: cfg.token, g: cfg.gistId }));
    return `${getBaseUrl()}#pair=${payload}`;
  }

  function buildSnapData() {
    const snap = window.__BTHT_STUDY__.getSnapshot();
    const code = encodeCompactSnapshot(snap);
    return { code, url: `${getBaseUrl()}#snap=${code}` };
  }

  function renderQuickSnapQR() {
    if (!el.snapQrBox || !window.QRGen || !window.__BTHT_STUDY__) return;
    try {
      const { url } = buildSnapData();
      el.snapQrBox.innerHTML = window.QRGen.toSvg(url, 3);
    } catch (e) {
      el.snapQrBox.textContent = "Không tạo được mã QR.";
    }
  }

  function renderSyncModal() {
    el.syncTabs.forEach(btn => {
      const on = btn.dataset.syncTab === activeTab;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    el.syncPaneCloud.hidden = activeTab !== "cloud";
    el.syncPaneQuick.hidden = activeTab !== "quick";

    if (activeTab === "cloud") {
      const connected = isConnected();
      el.syncSetupView.hidden = connected;
      el.syncConnectedView.hidden = !connected;
      if (connected) {
        el.syncLastTime.textContent = formatTime(cfg.lastSyncAt);
        el.syncGistLink.href = `https://gist.github.com/${encodeURIComponent(cfg.gistId)}`;
      }
    } else {
      renderQuickSnapQR();
    }
  }

  function openSyncModal() {
    showMsg(el.syncMsg, "");
    showMsg(el.snapMsg, "");
    el.pairQrCard.hidden = true;
    renderSyncModal();
    el.syncBackdrop.hidden = false;
  }

  function closeSyncModal() {
    el.syncBackdrop.hidden = true;
    el.pairQrCard.hidden = true;
    el.pairQrBox.innerHTML = "";
  }

  async function copyToClipboard(text, targetMsgEl, okText) {
    try {
      await navigator.clipboard.writeText(text);
      showMsg(targetMsgEl, okText, "ok");
    } catch (_) {
      window.prompt("Copy đường dẫn / mã sau:", text);
    }
  }

  // --- Handle Incoming #pair=... or #snap=... URL Hash (Phone QR Scan!) ---
  async function handleUrlHash() {
    const hash = window.location.hash || "";
    if (!hash.startsWith("#pair=") && !hash.startsWith("#snap=")) return;

    // Immediately strip sensitive token/snapshot hash from URL bar & browser history
    try {
      window.history.replaceState(null, "", getBaseUrl());
    } catch (_) {}

    if (hash.startsWith("#pair=")) {
      try {
        const raw = hash.slice("#pair=".length);
        const data = JSON.parse(b64UrlToUtf8(raw));
        if (!data || !data.t || !data.g) throw new Error("Mã ghép máy không hợp lệ.");
        cfg.token = String(data.t).trim();
        cfg.gistId = String(data.g).trim();
        saveCfg();
        showToast("📱 Đang kết nối đồng bộ từ Laptop...");
        const ok = await syncNow({ silent: true });
        if (ok) showToast("✓ Đã ghép điện thoại & đồng bộ 2 chiều thành công!", 4500);
        else showToast("⚠️ Ghép máy thất bại — kiểm tra mạng rồi bấm ☁️ thử lại.", 4500);
      } catch (_) {
        showToast("⚠️ Mã QR ghép máy không hợp lệ.", 4000);
      }
      return;
    }

    if (hash.startsWith("#snap=")) {
      try {
        const code = hash.slice("#snap=".length);
        const incoming = decodeCompactSnapshot(code);
        const local = window.__BTHT_STUDY__.getSnapshot();
        const { merged } = mergeSnapshots(local, incoming);
        window.__BTHT_STUDY__.applyMerged(merged);
        showToast("✓ Đã nhận & gộp tiến độ 250 câu từ máy kia!", 4200);
      } catch (_) {
        showToast("⚠️ Link tiến độ không hợp lệ.", 4000);
      }
    }
  }

  // --- Public Hook called by app.js after every local study change ---
  window.BTHTSync = {
    notifyLocalChange(studyDataChanged) {
      if (!isConnected() || !studyDataChanged) return;
      clearTimeout(pushTimer);
      setDotState("syncing");
      pushTimer = setTimeout(() => {
        syncNow({ silent: true });
      }, 1500);
    },
    openModal: openSyncModal
  };

  // --- Event Listeners ---
  el.btnOpenSync?.addEventListener("click", openSyncModal);
  el.btnCloseSync?.addEventListener("click", closeSyncModal);
  el.syncBackdrop?.addEventListener("click", e => {
    if (e.target === el.syncBackdrop) closeSyncModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && el.syncBackdrop && !el.syncBackdrop.hidden) {
      closeSyncModal();
    }
  });

  el.syncTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      activeTab = tab.dataset.syncTab;
      renderSyncModal();
    });
  });

  el.btnConnectGist?.addEventListener("click", connectGist);
  el.btnSyncNow?.addEventListener("click", () => syncNow({ silent: false }));

  el.btnShowPairQR?.addEventListener("click", () => {
    if (!isConnected() || !window.QRGen) return;
    el.pairQrBox.innerHTML = window.QRGen.toSvg(buildPairUrl(), 3);
    el.pairQrCard.hidden = false;
  });

  el.btnHidePairQR?.addEventListener("click", () => {
    el.pairQrCard.hidden = true;
    el.pairQrBox.innerHTML = "";
  });

  el.btnCopyPairLink?.addEventListener("click", () => {
    if (!isConnected()) return;
    copyToClipboard(buildPairUrl(), el.syncMsg, "✓ Đã copy link ghép máy! Mở link này trên điện thoại để tự kết nối.");
  });

  el.btnDisconnectGist?.addEventListener("click", () => {
    if (!confirm("Ngắt đồng bộ trên thiết bị này? (Dữ liệu trên GitHub Gist và trên máy này vẫn được giữ nguyên)")) return;
    cfg = { token: "", gistId: "", lastSyncAt: 0 };
    saveCfg();
    setDotState(null);
    el.pairQrCard.hidden = true;
    showMsg(el.syncMsg, "Đã ngắt kết nối trên thiết bị này.", "ok");
    renderSyncModal();
  });

  el.btnCopySnapLink?.addEventListener("click", () => {
    const { url } = buildSnapData();
    copyToClipboard(url, el.snapMsg, "✓ Đã copy link tiến độ! Gửi qua Zalo/Messenger rồi mở trên máy kia.");
  });

  el.btnCopySnapCode?.addEventListener("click", () => {
    const { code } = buildSnapData();
    copyToClipboard(code, el.snapMsg, "✓ Đã copy mã ngắn! Dán vào ô bên dưới ở máy kia rồi bấm Nhập & Gộp.");
  });

  el.btnImportSnap?.addEventListener("click", () => {
    const raw = (el.snapImportInput.value || "").trim();
    if (!raw) {
      showMsg(el.snapMsg, "Hãy dán link #snap=... hoặc mã ngắn từ máy kia vào ô trước.", "err");
      return;
    }
    try {
      const code = raw.includes("#snap=") ? raw.split("#snap=").pop().trim() : raw;
      const incoming = decodeCompactSnapshot(code);
      const local = window.__BTHT_STUDY__.getSnapshot();
      const { merged } = mergeSnapshots(local, incoming);
      window.__BTHT_STUDY__.applyMerged(merged);
      el.snapImportInput.value = "";
      renderQuickSnapQR();
      showMsg(el.snapMsg, "✓ Đã nhập & gộp tiến độ thành công!", "ok");
      if (isConnected()) window.BTHTSync.notifyLocalChange(true);
    } catch (e) {
      showMsg(el.snapMsg, `Không đọc được mã tiến độ: ${e.message}`, "err");
    }
  });

  // Auto-pull when switching back to the tab / unlocking phone (throttled every 15s)
  function maybeAutoPull() {
    if (!isConnected() || document.hidden) return;
    if (Date.now() - lastPullAt < 15000) return;
    syncNow({ silent: true });
  }
  document.addEventListener("visibilitychange", maybeAutoPull);
  window.addEventListener("focus", maybeAutoPull);

  // --- Init ---
  loadCfg();
  if (isConnected()) setDotState("ok");
  handleUrlHash().then(() => {
    if (isConnected() && Date.now() - lastPullAt > 5000) {
      syncNow({ silent: true });
    }
  });
})();
