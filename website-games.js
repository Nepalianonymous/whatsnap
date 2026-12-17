/* ============================================================
   NeshanRai Website Games — Firebase overlay v3 (ADDITIVE ONLY)
   - Game code / design / website old system: NO TOUCH.
   - Trophy button sabai page ma sano; points game page ma matra.
   - VDJNESHAN FM (#radioPlayer) default collapsed, 📻 FM thiche matra khulchha.
   - Score / win / lose text herera points, coins, wins, losses,
     plays, XP, level, badges Firebase (whatsnap-3e7e0) ma save.
   - Guest ID (device) + optional Google login.
   Honest limit: generic text detection le harek game ko sacho
   win 100% thaha paudaina; coins client-side hun, server-validated
   hoina. Manual "Maile jite / Hare" button pani chha.
   ============================================================ */
(function () {
  "use strict";
  if (window.__ngfLoaded) return;
  window.__ngfLoaded = true;
  var NGF_VERSION = "v3";

  /* ---------- 1. Game page detection (URL + title matra) ---------- */
  var GAME_WORDS = ["game","ludo","quiz","snake","chess","carrom","cricket",
    "football","racing","puzzle","memory","wordle","sudoku","tetris","flappy",
    "dice","card","spin","wheel","trivia","math","typing","shoot","bubble",
    "candy","temple","runner","bike","pool","billiard","solitaire","minesweeper",
    "tic-tac","tictac","hangman","guess","rps","coinflip","blackjack","connect"];
  function isGamePage() {
    if (/[?&]ngfdemo=1/.test(location.search)) return true;
    var hay = (location.pathname + " " + document.title).toLowerCase();
    // Blogger game pages/posts: /p/...game... wa kunai pani URL/title ma game word
    for (var i = 0; i < GAME_WORDS.length; i++) {
      if (hay.indexOf(GAME_WORDS[i]) !== -1) return true;
    }
    return false;
  }
  var ON_GAME = isGamePage(); // v3: trophy sabai page ma, points game page ma matra

  var gameName = (document.title || "Game").replace(/\s*[-|].*$/, "").trim().slice(0, 60) || "Game";
  var gameSlug = location.pathname.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "game";

  /* ---------- 2. Local state / anti-spam ---------- */
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem("ngf_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("ngf_" + k, JSON.stringify(v)); } catch (e) {} }
  };
  var guestId = LS.get("guestId", "");
  if (!guestId) { guestId = "guest-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); LS.set("guestId", guestId); }
  var myName = LS.get("name", "") || ("Player " + guestId.slice(6, 10).toUpperCase());
  var today = new Date().toISOString().slice(0, 10);
  var dayCount = LS.get("day_" + today, 0);          // aja ko award count
  var DAY_CAP = 60;                                   // din ma max 60 award event
  var lastAwardAt = 0, lastManualAt = 0;
  var seenFingerprints = {};                          // eutai win text feri feri naganne
  var lastScore = null, playedCounted = false;

  var me = { points: 0, coins: 0, wins: 0, losses: 0, plays: 0, xp: 0, level: 1, bestScore: 0, lastDaily: "", badges: [] };
  var playerId = guestId, db = null, auth = null, cloudOk = false;

  function levelOf(xp) { return Math.floor(Math.sqrt(Math.max(0, xp) / 100)) + 1; }
  function badgesOf(s) {
    var b = [];
    if (s.plays >= 1) b.push("🎮 First Play");
    if (s.wins >= 1) b.push("🏆 First Win");
    if (s.wins >= 10) b.push("🥇 10 Wins");
    if (s.wins >= 50) b.push("👑 50 Wins");
    if (s.points >= 500) b.push("⭐ 500 Points");
    if (s.points >= 2000) b.push("🌟 2000 Points");
    if (s.coins >= 500) b.push("🪙 Coin Rich");
    if (s.level >= 5) b.push("🔥 Level 5");
    if (s.level >= 10) b.push("💎 Level 10");
    return b.slice(0, 20);
  }

  /* ---------- 3. Floating panel UI (game mathi sano, banda garna milne) ---------- */
  var css = "#ngf-root{position:fixed!important;left:10px!important;bottom:10px!important;top:auto!important;right:auto!important;z-index:2147483647!important;display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;margin:0!important;padding:0!important;border:0!important;background:transparent!important;overflow:visible!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;font-family:system-ui,Arial,sans-serif}"
    + "#ngf-root[popover]{inset:auto auto 10px 10px!important}"
    + "#ngf-root:not([popover]){display:block!important}"
    + "#ngf-btn{display:inline-block!important;visibility:visible!important;opacity:1!important;position:relative!important;z-index:2147483647!important;background:linear-gradient(135deg,#f59e0b,#ef4444)!important;color:#fff!important;border:0;border-radius:999px;padding:7px 10px;font-weight:800;box-shadow:0 4px 16px rgba(0,0,0,.35);cursor:pointer;font-size:12px;line-height:1.2}"
    + "#ngf-panel{display:none;width:290px;max-width:88vw;max-height:72vh;overflow:auto;background:#0f172a;color:#f8fafc;border:2px solid #f59e0b;border-radius:16px;padding:12px;margin-bottom:8px;box-shadow:0 10px 30px rgba(0,0,0,.5)}"
    + "#ngf-panel h3{margin:2px 0 8px;font-size:16px;color:#fbbf24}"
    + ".ngf-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;text-align:center;margin:8px 0}"
    + ".ngf-cell{background:#1e293b;border-radius:10px;padding:7px 2px}.ngf-cell b{display:block;font-size:16px;color:#38bdf8}.ngf-cell span{font-size:11px;color:#cbd5e1}"
    + ".ngf-row{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}"
    + ".ngf-act{flex:1;border:0;border-radius:10px;padding:9px 6px;font-weight:700;cursor:pointer;font-size:13px}"
    + "#ngf-lb{font-size:13px;line-height:1.7}#ngf-lb .me{color:#fbbf24;font-weight:800}"
    + "#ngf-toast{position:fixed;left:50%;bottom:76px;transform:translateX(-50%);background:#111827;color:#fff;border:1px solid #f59e0b;padding:9px 14px;border-radius:999px;z-index:2147483647!important;display:none;visibility:visible!important;opacity:1!important;pointer-events:none;font-weight:700;font-size:14px;max-width:90vw;text-align:center}"
    + "#ngf-name{width:100%;box-sizing:border-box;padding:8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff}"
    + "#ngf-fm-btn{display:block!important;margin:0 0 6px!important;background:linear-gradient(135deg,#2563eb,#7c3aed)!important;color:#fff!important;border:0;border-radius:999px;padding:7px 10px;font-weight:800;box-shadow:0 4px 16px rgba(0,0,0,.35);cursor:pointer;font-size:12px;line-height:1.2}"
    + ".ngf-fm-hidden{display:none!important}"
    + "#ngf-fm-close{position:absolute!important;top:8px!important;right:8px!important;z-index:2147483647!important;background:#ef4444!important;color:#fff!important;border:0;border-radius:999px;width:32px;height:32px;font-weight:900;cursor:pointer;font-size:16px;line-height:1}";
  var style = document.createElement("style"); style.id = "ngf-style"; style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  var root = document.createElement("div"); root.id = "ngf-root";
  root.innerHTML =
    '<div id="ngf-panel">'
    + '<h3>🏆 Neshan Games Points <span style="background:#f59e0b;color:#111;border-radius:6px;padding:1px 6px;font-size:11px">v3</span></h3>'
    + '<div id="ngf-who" style="font-size:13px;color:#cbd5e1"></div>'
    + (ON_GAME ? '' : '<div style="font-size:12px;color:#fbbf24;margin-top:4px">🎮 Points game page ma matra milchha hai</div>')
    + '<div class="ngf-grid">'
    + '<div class="ngf-cell"><b id="ngf-points">0</b><span>Points</span></div>'
    + '<div class="ngf-cell"><b id="ngf-coins">0</b><span>🪙 Coins</span></div>'
    + '<div class="ngf-cell"><b id="ngf-level">1</b><span>Level</span></div>'
    + '<div class="ngf-cell"><b id="ngf-wins">0</b><span>🏆 Wins</span></div>'
    + '<div class="ngf-cell"><b id="ngf-losses">0</b><span>😢 Losses</span></div>'
    + '<div class="ngf-cell"><b id="ngf-plays">0</b><span>🎮 Plays</span></div>'
    + '</div>'
    + '<div id="ngf-badges" style="font-size:12px;line-height:1.8"></div>'
    + '<div class="ngf-row"><button class="ngf-act" id="ngf-daily" style="background:#16a34a;color:#fff">🎁 Daily +50 🪙</button>'
    + '<button class="ngf-act" id="ngf-login" style="background:#2563eb;color:#fff">Google Login</button></div>'
    + '<div class="ngf-row"><button class="ngf-act" id="ngf-win" style="background:#f59e0b;color:#111">🏆 Maile jite</button>'
    + '<button class="ngf-act" id="ngf-lose" style="background:#334155;color:#fff">😢 Hare</button></div>'
    + '<input id="ngf-name" maxlength="40" placeholder="Tapai ko naam (leaderboard ko lagi)">'
    + '<div class="ngf-row"><button class="ngf-act" id="ngf-save-name" style="background:#7c3aed;color:#fff">Naam Save</button></div>'
    + '<h3 style="margin-top:10px">👑 Leaderboard (Top 10)</h3><div id="ngf-lb">Load hudai…</div>'
    + '<div style="font-size:11px;color:#94a3b8;margin-top:8px">Guest ID device ma baschha. Google login gare points account ma surakshit baschha. Email leaderboard ma dekhaudaina.</div>'
    + '</div>'
    + '<button id="ngf-fm-btn" type="button">📻 FM</button>'
    + '<button id="ngf-btn">🏆 v3 · <span id="ngf-btn-points">0</span> pts · 🪙 <span id="ngf-btn-coins">0</span></button>';
  root.setAttribute("data-ngf-version", NGF_VERSION);
  var toastEl = document.createElement("div"); toastEl.id = "ngf-toast"; root.appendChild(toastEl);

  /* ---------- 3b. Visibility guard v2 ----------
     - documentElement ma append (body ko transform/filter/overflow le
       fixed panel lukauna sakdaina)
     - Popover API (manual) = top layer: game ko <dialog> modal /
       fullscreen mathi pani panel dekhinchha, tara game block hudaina
     - Theme/game script le root hatae observer + interval le feri thapchha */
  var popoverOk = ("showPopover" in HTMLElement.prototype);
  if (popoverOk) { try { root.setAttribute("popover", "manual"); } catch (e) { popoverOk = false; } }
  var lastTopAt = 0;
  function showTop(force) {
    if (!popoverOk || !root.isConnected) return;
    var now = Date.now();
    try {
      var open = root.matches(":popover-open");
      if (open && !force) return;
      if (open && now - lastTopAt < 400) return; // flicker rokne
      if (open) root.hidePopover();
      root.showPopover();
      lastTopAt = now;
    } catch (e) { /* popover fail bhaye normal fixed nai baschha */ }
  }
  function ensureAttached() {
    if (!style.isConnected) (document.head || document.documentElement).appendChild(style);
    var target = document.documentElement;
    var fs = document.fullscreenElement;
    // Fullscreen element bhitra matra dekhinchha; canvas/video ma child
    // render hudaina, tyaha popover top-layer le kaam garchha.
    if (fs && fs !== root && !/^(CANVAS|VIDEO|IMG|IFRAME)$/.test(fs.tagName)) target = fs;
    if (root.parentNode !== target) target.appendChild(root);
    showTop(false);
  }
  ensureAttached();
  try {
    new MutationObserver(function (muts) {
      var dialogOpened = false;
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].type === "attributes" && muts[i].target.tagName === "DIALOG" && muts[i].target.open) dialogOpened = true;
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType === 1 && (n.tagName === "DIALOG" || (n.querySelector && n.querySelector("dialog[open]")))) dialogOpened = true;
        }
      }
      if (!root.isConnected || !style.isConnected) ensureAttached();
      else if (dialogOpened) showTop(true); // naya modal mathi feri top layer ma
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
  } catch (e) {}
  document.addEventListener("fullscreenchange", function () { ensureAttached(); showTop(true); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) { ensureAttached(); } });
  window.addEventListener("focus", ensureAttached);
  setInterval(ensureAttached, 1500);
  try { console.log("[NeshanGames] overlay " + NGF_VERSION + " visible, popover=" + popoverOk); } catch (e) {}

  function $(id) { return document.getElementById(id); }
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.style.setProperty("display", "block", "important"); showTop(false);
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.style.setProperty("display", "none", "important"); }, 3500);
  }
  function render() {
    me.level = levelOf(me.xp); me.badges = badgesOf(me);
    $("ngf-points").textContent = me.points; $("ngf-coins").textContent = me.coins;
    $("ngf-level").textContent = me.level; $("ngf-wins").textContent = me.wins;
    $("ngf-losses").textContent = me.losses; $("ngf-plays").textContent = me.plays;
    $("ngf-btn-points").textContent = me.points; $("ngf-btn-coins").textContent = me.coins;
    $("ngf-who").textContent = "👤 " + myName + " · " + gameName;
    $("ngf-badges").textContent = me.badges.length ? me.badges.join("  ") : "Badge ajhai chhaina — khelnus, jitnus! 🎮";
    $("ngf-daily").textContent = me.lastDaily === today ? "🎁 Daily liyisakyo ✅" : "🎁 Daily +50 🪙";
  }
  $("ngf-btn").onclick = function () {
    var p = $("ngf-panel");
    var open = p.getAttribute("data-open") === "1";
    p.setAttribute("data-open", open ? "0" : "1");
    p.style.setProperty("display", open ? "none" : "block", "important");
    p.style.setProperty("visibility", "visible", "important");
    p.style.setProperty("opacity", "1", "important");
    showTop(false);
    if (!open) loadLeaderboard();
  };
  $("ngf-name").value = LS.get("name", "");

  /* ---------- 4. Firebase load (game page ma matra) ---------- */
  var firebaseConfig = {
    apiKey: "AIzaSyAPTG4LmaXBr5gxX5aELiM2_ywz6hsDNI8",
    authDomain: "whatsnap-3e7e0.firebaseapp.com",
    projectId: "whatsnap-3e7e0",
    storageBucket: "whatsnap-3e7e0.firebasestorage.app",
    messagingSenderId: "423290045439",
    appId: "1:423290045439:web:17d41a6886799413cf9dca"
  };
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  function loadSdk() {
    var base = "https://www.gstatic.com/firebasejs/10.12.2/";
    var alt = "https://cdn.jsdelivr.net/npm/firebase@10.12.2/";
    function chain(b) {
      return loadScript(b + "firebase-app-compat.js")
        .then(function () { return loadScript(b + "firebase-auth-compat.js"); })
        .then(function () { return loadScript(b + "firebase-firestore-compat.js"); });
    }
    return chain(base).catch(function () { return chain(alt); });
  }

  function statsRef() { return db.collection("websiteGameStats").doc(playerId); }

  function saveLocal() { LS.set("stats_" + playerId, me); }
  function loadLocal() { var s = LS.get("stats_" + playerId, null); if (s) me = Object.assign(me, s); }

  function fetchMe() {
    if (!cloudOk) { loadLocal(); render(); return Promise.resolve(); }
    return statsRef().get().then(function (snap) {
      if (snap.exists) {
        var d = snap.data();
        ["points","coins","wins","losses","plays","xp","bestScore"].forEach(function (k) { me[k] = +d[k] || 0; });
        me.lastDaily = d.lastDaily || "";
        if (d.name && !LS.get("name", "")) myName = d.name;
      } else {
        loadLocal(); // pahilo choti: local bhayeko cloud ma uthाउने (create caps bhitra)
        return pushStats({ points: Math.min(me.points, 900), coins: Math.min(me.coins, 900),
          wins: Math.min(me.wins, 1), losses: Math.min(me.losses, 1), plays: Math.min(me.plays, 1),
          xp: Math.min(me.xp, 900), bestScore: me.bestScore || 0 }, true);
      }
    }).then(function () { render(); saveLocal(); })
      .catch(function () { loadLocal(); render(); });
  }

  /* Cloud write: increment matra (rules le delta cap check garchha) */
  function pushStats(delta, isCreate) {
    if (!cloudOk) { saveLocal(); return Promise.resolve(false); }
    var inc = firebase.firestore.FieldValue.increment;
    var data = {
      name: String(myName).slice(0, 40),
      photo: (auth && auth.currentUser && auth.currentUser.photoURL) || "",
      lastGame: gameName, lastGameSlug: gameSlug,
      level: levelOf(me.xp), badges: badgesOf(me),
      lastDaily: me.lastDaily || "",
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (isCreate) {
      data.points = delta.points || 0; data.coins = delta.coins || 0;
      data.wins = delta.wins || 0; data.losses = delta.losses || 0;
      data.plays = delta.plays || 0; data.xp = delta.xp || 0;
      data.bestScore = delta.bestScore || 0;
      data.createdAt = firebase.firestore.FieldValue.serverTimestamp();
    } else {
      ["points","coins","wins","losses","plays","xp"].forEach(function (k) {
        if (delta[k]) data[k] = inc(delta[k]);
      });
      if (delta.bestScore != null) data.bestScore = delta.bestScore;
    }
    return statsRef().set(data, { merge: true }).then(function () { saveLocal(); return true; })
      .catch(function (e) { saveLocal(); return false; });
  }

  function logEvent(type, points, coins, score) {
    if (!cloudOk) return;
    db.collection("websiteGameEvents").add({
      playerId: playerId, name: String(myName).slice(0, 40),
      game: gameName, gameSlug: gameSlug, type: type,
      points: points || 0, coins: coins || 0, score: score || 0,
      at: firebase.firestore.FieldValue.serverTimestamp()
    }).catch(function () {});
  }

  /* ---------- 5. Award engine (cooldown + daily cap) ---------- */
  function award(type, score) {
    if (!ON_GAME) return false; // v3: points/coins game page ma matra
    var now = Date.now();
    if (dayCount >= DAY_CAP) return false;
    if (now - lastAwardAt < 8000) return false; // 8 sec cooldown
    var delta = { points: 0, coins: 0, wins: 0, losses: 0, plays: 0, xp: 0 };
    var msg = "";
    if (type === "win") { delta = { points: 30, coins: 15, wins: 1, losses: 0, plays: 0, xp: 30 }; msg = "🏆 Win! +30 points · +15 🪙"; }
    else if (type === "lose") { delta = { points: 5, coins: 2, wins: 0, losses: 1, plays: 0, xp: 10 }; msg = "😢 Hare pani +5 points · +2 🪙"; }
    else if (type === "score") {
      var pts = Math.max(1, Math.min(20, score || 1));
      delta = { points: pts, coins: Math.ceil(pts / 2), wins: 0, losses: 0, plays: 0, xp: pts };
      msg = "⭐ Score! +" + pts + " points";
    } else if (type === "play") { delta = { points: 0, coins: 0, wins: 0, losses: 0, plays: 1, xp: 5 }; msg = ""; }
    else return false;

    lastAwardAt = now; dayCount++; LS.set("day_" + today, dayCount);
    me.points += delta.points; me.coins += delta.coins; me.wins += delta.wins;
    me.losses += delta.losses; me.plays += delta.plays; me.xp += delta.xp;
    if (score && score > me.bestScore) { me.bestScore = score; delta.bestScore = score; }
    render(); saveLocal();
    pushStats(delta, false);
    logEvent(type, delta.points, delta.coins, score || 0);
    if (msg) toast(msg);
    return true;
  }

  /* ---------- 6. Generic score / win / lose detection ----------
     Game code no touch: page ko text matra herinchha (afno panel bahek). */
  var WIN_RE = /(you win|you won|winner|congratulations|victory|level complete|you did it|jitnu bhayo|jityo|badhaai)/i;
  var LOSE_RE = /(you lose|you lost|game over|try again|haryo|harna bhayo|better luck)/i;
  var SCORE_RE = /(?:score|points?|ank)[:\s]*([0-9]{1,9})/i;

  function pageText() {
    if (!document.body) return "";
    var parts = [], total = 0;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var el = node.parentElement;
        while (el && el !== document.body) {
          if (el.id === "ngf-root" || el.id === "ngf-toast" || el.tagName === "SCRIPT" || el.tagName === "STYLE")
            return NodeFilter.FILTER_REJECT;
          el = el.parentElement;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode()) && total < 20000) {
      parts.push(node.nodeValue); total += node.nodeValue.length;
    }
    return parts.join("\n");
  }
  function fingerprint(type, snippet) {
    return type + "|" + gameSlug + "|" + snippet.toLowerCase().replace(/\s+/g, " ").slice(0, 80);
  }
  var scanTimer = null;
  function scan() {
    var text = pageText();
    var sm = text.match(SCORE_RE);
    var score = sm ? parseInt(sm[1], 10) : null;
    if (score != null && !isNaN(score)) {
      if (lastScore == null) lastScore = score;
      else if (score > lastScore) {
        var diff = score - lastScore; lastScore = score;
        award("score", Math.min(diff, 20));
        if (score > me.bestScore) { me.bestScore = score; render(); }
      } else if (score < lastScore) lastScore = score; // naya round
    }
    var wm = text.match(WIN_RE), lm = text.match(LOSE_RE);
    // Win ra lose duwai dekhe win lai prathamikta (dherai game ma "Game Over" win pachi pani aauchha)
    if (wm) {
      var fp = fingerprint("win", wm[0] + "|" + (score || ""));
      if (!seenFingerprints[fp]) { seenFingerprints[fp] = 1; award("win", score || 0); }
    } else if (lm) {
      var fp2 = fingerprint("lose", lm[0] + "|" + (score || ""));
      if (!seenFingerprints[fp2]) { seenFingerprints[fp2] = 1; award("lose", score || 0); }
    }
  }
  function scheduleScan() { clearTimeout(scanTimer); scanTimer = setTimeout(scan, 700); }
  if (ON_GAME) { try {
    new MutationObserver(scheduleScan).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  } catch (e) {} }
  // Play count: game page ma pahilo click/key = 1 play (session ma 1 choti)
  function countPlay() {
    if (playedCounted) return; playedCounted = true;
    award("play", 0);
    document.removeEventListener("pointerdown", countPlay, true);
    document.removeEventListener("keydown", countPlay, true);
  }
  if (ON_GAME) {
    document.addEventListener("pointerdown", countPlay, true);
    document.addEventListener("keydown", countPlay, true);
  }

  /* ---------- 7. Manual buttons / daily / naam / login ---------- */
  function manual(type) {
    if (!ON_GAME) { toast("🎮 Points game page ma matra milchha"); return; }
    var now = Date.now();
    if (now - lastManualAt < 60000) { toast("⏳ 1 minute parkhnus hai"); return; }
    lastManualAt = now; lastAwardAt = 0; // manual lai cooldown le narokos
    if (award(type, lastScore || 0)) loadLeaderboard();
    else toast("Aja ko limit pugyo, bholi feri khelnus 😘");
  }
  $("ngf-win").onclick = function () { manual("win"); };
  $("ngf-lose").onclick = function () { manual("lose"); };
  $("ngf-daily").onclick = function () {
    if (!ON_GAME) { toast("🎮 Daily game page bata linus hai"); return; }
    if (me.lastDaily === today) { toast("🎁 Aja ko daily liyisakyo ✅"); return; }
    me.lastDaily = today; me.coins += 50; me.xp += 20; render(); saveLocal();
    pushStats({ coins: 50, xp: 20 }, false);
    logEvent("daily", 0, 50, 0);
    toast("🎁 Daily reward +50 🪙");
  };
  $("ngf-save-name").onclick = function () {
    var v = $("ngf-name").value.trim().slice(0, 40);
    if (!v) { toast("Naam lekhnus hai"); return; }
    myName = v; LS.set("name", v); render();
    pushStats({}, false); toast("✅ Naam save bhayo");
    loadLeaderboard();
  };
  $("ngf-login").onclick = function () {
    if (!auth) { toast("Login load hudai chha, ekchin parkhnus"); return; }
    if (auth.currentUser) { toast("✅ Login bhaisakeko chha: " + myName); return; }
    var provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider).then(function (res) {
      toast("✅ Login bhayo! Points account ma save huncha");
    }).catch(function () { toast("Login bhayena — popup allow garera feri try garnus"); });
  };

  /* ---------- 8. Leaderboard ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function loadLeaderboard() {
    var box = $("ngf-lb");
    if (!cloudOk) { box.textContent = "Internet/Firebase load bhayena — points device ma save chha."; return; }
    db.collection("websiteGameStats").orderBy("points", "desc").limit(10).get()
      .then(function (snap) {
        if (snap.empty) { box.textContent = "Ajhai kohi chhaina — pahilo tapai bannus! 👑"; return; }
        var html = "", rank = 0;
        snap.forEach(function (doc) {
          rank++; var d = doc.data();
          var medal = rank === 1 ? "👑" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : rank + ".";
          html += '<div class="' + (doc.id === playerId ? "me" : "") + '">' + medal + " "
            + esc(d.name || "Player") + " — <b>" + (+d.points || 0) + "</b> pts · 🪙 " + (+d.coins || 0)
            + " · 🏆 " + (+d.wins || 0) + " · Lv." + (+d.level || 1) + "</div>";
        });
        box.innerHTML = html;
      }).catch(function () { box.textContent = "Leaderboard load bhayena, feri try garnus."; });
  }


  /* ---------- 8b. VDJNESHAN FM collapse (additive, play/stations no touch) ----------
     Live theme selector: #radioPlayer.iptv-container (close: .iptv-close /
     window.closeRadioPlayer, open: window.openRadioPlayer). Page khulne
     bittikai full open nahos: default collapsed, 📻 FM thiche matra
     khulchha. Site ko afnai FM menu bata khole pani respect garchha. */
  var fmOpen = false, fmBox = null;
  function findFmBox() {
    if (fmBox && fmBox.isConnected) return fmBox;
    fmBox = document.getElementById("radioPlayer");
    if (fmBox) return fmBox;
    // Fallback: heading ko sano element bata mathi chadhne
    if (!document.body) return null;
    var els = document.body.querySelectorAll("h1,h2,h3,h4,div,span,p,section,aside,header");
    var head = null;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest && el.closest("#ngf-root")) continue;
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (t.indexOf("VDJNESHAN FM RADIO") !== -1 && t.length < 90) { head = el; break; }
    }
    if (!head) return null;
    var box = head;
    for (var up = 0; up < 10 && box && box !== document.body; up++) {
      var bt = (box.textContent || "");
      if (bt.indexOf("Select a station") !== -1 && bt.length < 12000 &&
          !/^(BODY|HTML|MAIN|ARTICLE)$/.test(box.tagName)) { fmBox = box; return fmBox; }
      box = box.parentElement;
    }
    return null;
  }
  function fmVisible(box) {
    return box && getComputedStyle(box).display !== "none" && box.offsetParent !== null;
  }
  function applyFm() {
    var box = findFmBox(), btn = $("ngf-fm-btn");
    if (!box) { if (btn) btn.style.setProperty("display", "none", "important"); return; }
    if (btn) {
      btn.style.setProperty("display", "block", "important");
      btn.textContent = fmOpen ? "✕ FM banda" : "📻 FM";
    }
    if (fmOpen) {
      box.classList.remove("ngf-fm-hidden");
      if (!fmVisible(box)) {
        if (typeof window.openRadioPlayer === "function") { try { window.openRadioPlayer(); } catch (e) {} }
        if (!fmVisible(box)) box.style.setProperty("display", "block", "important");
      }
      if (getComputedStyle(box).position === "static") box.style.position = "relative";
      if (!box.querySelector("#ngf-fm-close") && !box.querySelector(".iptv-close")) {
        var c = document.createElement("button");
        c.id = "ngf-fm-close"; c.type = "button"; c.textContent = "✕";
        c.setAttribute("aria-label", "FM banda garnus");
        c.onclick = function (e) { e.preventDefault(); e.stopPropagation(); fmOpen = false; applyFm(); };
        box.appendChild(c);
      }
    } else if (fmVisible(box) || box.style.display !== "none") {
      if (typeof window.closeRadioPlayer === "function") { try { window.closeRadioPlayer(); } catch (e) {} }
      box.classList.remove("active");
      box.classList.add("ngf-fm-hidden");
      box.style.setProperty("display", "none", "important");
    }
  }
  $("ngf-fm-btn").onclick = function () { fmOpen = !fmOpen; applyFm(); if (fmOpen) showTop(false); };
  // Site ko afnai FM menu / close button respect garne
  document.addEventListener("pointerdown", function (e) {
    var t = e.target;
    if (!t || (t.closest && t.closest("#ngf-root"))) return;
    if (t.closest && t.closest("#radioPlayer .iptv-close")) { fmOpen = false; setTimeout(applyFm, 50); return; }
    var hit = t.closest && t.closest("[onclick*='openRadioPlayer'],[data-vn-page='radio'],[data-vn-page='fm']");
    var txt = ((t.textContent || "") + " " + (t.id || "") + " " + (t.className || "")).toLowerCase();
    if (hit || /\b(fm radio|radio)\b/.test(txt.slice(0, 120))) { fmOpen = true; setTimeout(applyFm, 300); }
  }, true);
  applyFm();
  setInterval(applyFm, 1500); // dhilo load / auto-open bhaye pani collapsed nai basos

  /* ---------- 9. Start ---------- */
  loadLocal(); render();
  loadSdk().then(function () {
    var app;
    try { app = firebase.app("ngf"); }
    catch (e) { app = firebase.initializeApp(firebaseConfig, "ngf"); }
    auth = app.auth(); db = app.firestore(); cloudOk = true;
    auth.onAuthStateChanged(function (user) {
      if (user && playerId !== user.uid) {
        // Guest points account ma sarne: thulo value rakhne (double naganne)
        var guestStats = Object.assign({}, me);
        playerId = user.uid;
        if (user.displayName && !LS.get("name", "")) { myName = user.displayName.slice(0, 40); }
        $("ngf-login").textContent = "✅ " + myName;
        fetchMe().then(function () {
          // Cloud value bhanda guest thulo bhaye farak matra increment garne,
          // rules delta cap bhitra chunk-chunk garera (absolute write le
          // existing doc ma cap naghera permission-denied hunthyo).
          var diff = {};
          ["points","coins","wins","losses","plays","xp"].forEach(function (k) {
            diff[k] = Math.max(0, (guestStats[k] || 0) - (me[k] || 0));
            if ((guestStats[k] || 0) > (me[k] || 0)) me[k] = guestStats[k];
          });
          if ((guestStats.bestScore || 0) > (me.bestScore || 0)) me.bestScore = guestStats.bestScore;
          render(); saveLocal();
          var chain = Promise.resolve(), first = true;
          while (diff.points > 0 || diff.coins > 0 || diff.xp > 0 ||
                 diff.wins > 0 || diff.losses > 0 || diff.plays > 0) {
            (function (chunk, isFirst) {
              chain = chain.then(function () {
                if (isFirst) chunk.bestScore = me.bestScore;
                return pushStats(chunk, false);
              });
            })({
              points: Math.min(diff.points, 60), coins: Math.min(diff.coins, 60),
              xp: Math.min(diff.xp, 60), wins: Math.min(diff.wins, 1),
              losses: Math.min(diff.losses, 1), plays: Math.min(diff.plays, 1)
            }, first);
            first = false;
            diff.points -= Math.min(diff.points, 60); diff.coins -= Math.min(diff.coins, 60);
            diff.xp -= Math.min(diff.xp, 60); diff.wins -= Math.min(diff.wins, 1);
            diff.losses -= Math.min(diff.losses, 1); diff.plays -= Math.min(diff.plays, 1);
          }
          chain.then(loadLeaderboard);
        });
      } else {
        if (user) $("ngf-login").textContent = "✅ " + myName;
        fetchMe().then(loadLeaderboard);
      }
    });
  }).catch(function () {
    cloudOk = false; loadLocal(); render();
    $("ngf-lb").textContent = "Firebase load bhayena (VPN/ad-block?) — points device ma save chha.";
  });
})();
