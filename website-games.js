/* ============================================================
   NeshanRai Website Games — Firebase overlay v25 (ADDITIVE ONLY)
   - Game code / design / website old system: NO TOUCH.
   - Trophy/FM page bhitrai inline section (popup/floating HOOINA); points game page ma matra.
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
  var NGF_VERSION = "v25";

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
  /* v18 PERF: ONE scheduler interval + ONE MutationObserver.
     Slow sync 2s, race HUD 250ms, hidden tab pause, observer
     mutation 250ms coalesce (layout thrash / churn band). */
  var ngf18Jobs = [], ngf18ObsCbs = [], ngf18Obs = null;
  var ngf18ObsPending = null, ngf18ObsTimer = null;
  function ngf18Every(fn, ms) { ngf18Jobs.push({ fn: fn, ms: ms, last: 0 }); }
  setInterval(function () {
    if (document.hidden) return;
    var now = Date.now();
    for (var i = 0; i < ngf18Jobs.length; i++) {
      var j = ngf18Jobs[i];
      if (ngf18Due(j.last, now, j.ms)) { j.last = now; try { j.fn(); } catch (e) {} }
    }
  }, 250);
  function ngf18Observe(cb) {
    ngf18ObsCbs.push(cb);
    if (ngf18Obs) return;
    try {
      ngf18Obs = new MutationObserver(function (muts) {
        ngf18ObsPending = (ngf18ObsPending || []).concat(muts);
        if (ngf18ObsTimer) return;
        ngf18ObsTimer = setTimeout(function () {
          ngf18ObsTimer = null;
          var m = ngf18ObsPending; ngf18ObsPending = null;
          if (document.hidden || !m) return;
          for (var i = 0; i < ngf18ObsCbs.length; i++)
            try { ngf18ObsCbs[i](m); } catch (e) {}
        }, 250);
      });
      ngf18Obs.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
  }
  var ON_GAME = isGamePage(); // v4: trophy sabai page ma, points game page ma matra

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


  /*NGF5-PURE-START*/
  // Pure helpers: purano (poila ko) record parse/scan — node test le yahi block eval garchha.
  function ngf5Hash(str) { var h = 5381; for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0; return "h" + h.toString(36); }
  function ngf5Num(v) { var n = (typeof v === "number") ? v : parseFloat(String(v == null ? "" : v).replace(/[^0-9.\-]/g, "")); return (isFinite(n) && n > 0) ? Math.floor(n) : 0; }
  // Wins-line variants: "angelwhite 1 wins · You: 1 wins (#1) Top 10",
  // "You 3 wins", "Your wins: 3", "djneshan 5 wins", "🏆 2 wins · Top 10",
  // "Tapai ko wins 4". Top-player wins matra migration hoina (aru player
  // ko record afno hudaina) — caller le topName afno naam sanga milye matra linchha.
  function ngf5ParseWinsLine(text) {
    var t = String(text || "").replace(/\s+/g, " ");
    if (!/top\s*10/i.test(t) && !/\bwins?\b/i.test(t)) return null;
    var you = t.match(/\byou(?:r)?\s*(?:wins?)?\s*[:\-]?\s*([0-9,]+|—|-)(?:\s*wins?)?/i)
      || t.match(/\byou\s*:\s*([0-9,]+|—|-)/i)
      || t.match(/\b(?:tapai|mero|my)\s+(?:ko\s+)?wins?\s*[:\-]?\s*([0-9,]+)/i);
    var rank = t.match(/\(#\s*([0-9]+)\)/);
    var top = t.match(/(?:🏆\s*)?([A-Za-z0-9_\.\-]{2,30})\s+([0-9,]+)\s+wins?/i);
    if (!you && !top) return null;
    return { youWins: you ? ngf5Num(you[1]) : 0, rank: rank ? parseInt(rank[1], 10) : 0,
             topName: (top && !/^you$/i.test(top[1])) ? top[1] : "", topWins: top ? ngf5Num(top[2]) : 0 };
  }
  // storage: {key: rawString} map, myName optional. SABAI key scan (secret
  // bahek): plain-number value key-pattern milye, JSON bhitra field-alias
  // (winCount/totalWins/coinBalance/gamesPlayed...) jaha bhaye pani.
  // Player-map ({djneshan:{wins:5},angel:{wins:9}}) ma afno naam/djneshan/
  // you/me entry matra — aru player ko record afno ma misidaina.
  var NGF7_ALIAS = { points:["points","point","totalPoints","score","totalScore"],
    coins:["coins","coin","coinBalance","balance","totalCoins"],
    wins:["wins","win","winCount","totalWins","won","victories"],
    losses:["losses","loss","lossCount","totalLosses","lost"],
    plays:["plays","played","playCount","gamesPlayed","totalPlays","matches","totalMatches"],
    xp:["xp","exp","experience"], bestScore:["bestScore","highScore","best"] };
  function ngf5ScanLocal(storage, myName) {
    var out = { points: 0, coins: 0, wins: 0, losses: 0, plays: 0, xp: 0, bestScore: 0, sources: [] };
    var mine = {};
    [String(myName || "").toLowerCase(), "djneshan", "you", "me", "player", "mero"].forEach(function (x) { if (x) mine[x] = 1; });
    function cap(k, v) { var lim = (k === "wins" || k === "losses" || k === "plays") ? 100000 : 10000000;
      return (v > 0 && v <= lim) ? v : 0; }
    function take(obj, src) {
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;
      var got = false;
      Object.keys(NGF7_ALIAS).forEach(function (k) {
        NGF7_ALIAS[k].forEach(function (a) {
          if (a === "score" && obj.bestScore != null) return;
          var v = cap(k, ngf5Num(obj[a]));
          if (v > out[k]) { out[k] = v; got = true; }
        });
      });
      if (got && out.sources.indexOf(src) === -1) out.sources.push(src);
    }
    function walk(val, src, depth) {
      if (!val || typeof val !== "object" || depth > 3) return;
      if (Array.isArray(val)) { val.slice(0, 30).forEach(function (it, i) {
        var nm = it && String(it.name || it.player || it.username || it.user || "").toLowerCase();
        if (!nm || mine[nm]) walk(it, src + "[" + i + "]", depth + 1); }); return; }
      take(val, src);
      Object.keys(val).slice(0, 40).forEach(function (k2) {
        var sub = val[k2];
        if (!sub || typeof sub !== "object") return;
        var lk2 = k2.toLowerCase();
        // username-jasto key ko record: afno bhaye matra; game/stats key sabai
        if (/^[a-z0-9_\.\-]{2,30}$/.test(lk2) && !/(game|ludo|quiz|stats|record|pergame|recent|profile|data|user|player|me|you)/.test(lk2)
            && (sub.wins != null || sub.winCount != null || sub.coins != null) && !mine[lk2]) return;
        walk(sub, src + "." + k2, depth + 1);
      });
    }
    Object.keys(storage || {}).forEach(function (key) {
      var raw = storage[key]; if (raw == null) return;
      var lk = key.toLowerCase();
      if (/token|auth|firebase|password|secret|credential|session|cookie|ngf_day_|ngf_migrated|ngf_guestid|ngf_oldwins_/.test(lk)) return;
      if (typeof raw === "string" && /^\s*[0-9][0-9,]*\s*$/.test(raw)) {
        // plain number: key le bhane matra (x75coins, ludo_wins, coin_balance...)
        var v = ngf5Num(raw);
        [["coins",/coin|balance/],["wins",/win/],["points",/point|score/],
         ["plays",/play|match/],["losses",/loss|lost/]].forEach(function (pr) {
          var cv = cap(pr[0], v);
          if (pr[1].test(lk) && cv > out[pr[0]]) { out[pr[0]] = cv; out.sources.push(key); }
        });
        return;
      }
      var val = raw;
      if (typeof raw === "string") { try { val = JSON.parse(raw); } catch (e) { return; } }
      walk(val, key, 0);
    });
    out.sources = out.sources.slice(0, 20);
    out.hash = ngf5Hash(JSON.stringify([out.points,out.coins,out.wins,out.losses,out.plays,out.xp,out.bestScore]));
    return out;
  }
  // Delta matra import (cloud/local ma bhaisakeko feri naganne = dedupe).
  function ngf5MigrationDelta(oldRec, current) {
    var d = {};
    ["points","coins","wins","losses","plays","xp"].forEach(function (k) {
      d[k] = Math.max(0, ngf5Num(oldRec && oldRec[k]) - ngf5Num(current && current[k]));
    });
    d.bestScore = Math.max(ngf5Num(oldRec && oldRec.bestScore), ngf5Num(current && current.bestScore));
    d.total = d.points + d.coins + d.wins + d.losses + d.plays + d.xp;
    return d;
  }
  // v8 anchor text matchers: wins/Top10 line wa Bonus pill (dialog card anchor)
  function ngf8IsWinsText(t) { t = String(t || "").replace(/\s+/g, " ").trim();
    return t.length >= 8 && t.length <= 160 && /top\s*10/i.test(t) && /wins|no record/i.test(t); }
  function ngf8IsBonusText(t) { t = String(t || "").replace(/\s+/g, " ").trim();
    return t.length >= 4 && t.length <= 60 && /bonus\s*\+\s*20|bonus in\b/i.test(t); }
  // v10 Bonus pill text: balance shared x75coins; counting/cooldown state
  function ngf10BonusText(balance, leftSec, counting) {
    var b = Math.max(0, Math.floor(+balance || 0));
    if (counting > 0) return "🪙 " + b + " · Bonus in " + counting + "s";
    if (leftSec > 0) return "🪙 " + b + " · Bonus in "
      + Math.floor(leftSec / 60) + ":" + ("0" + (leftSec % 60)).slice(-2);
    return "🪙 " + b + " · Bonus +20";
  }
  function ngf10PillNeedsMove(pillParent, pillNext, anchorParent, anchor) {
    return pillParent !== anchorParent || pillNext !== anchor;
  }
  // Card anchor pachhi chhaina bhane matra move (observer loop nahos)
  function ngf8NeedsMove(cardParent, cardPrev, anchorParent, anchor) {
    return cardParent !== anchorParent || cardPrev !== anchor;
  }

  // v11 racing HD pure helpers
  function ngf11IsRacingText(t) { t = String(t || "").toLowerCase();
    return /car\s*rac|racing|race\s*car|turbo\s*rac|🏎/.test(t); }
  function ngf11HdScale(dpr, cssW, backingW) { // cap 2, backing already HD bhaye 1
    dpr = Math.min(2, Math.max(1, +dpr || 1));
    if (!cssW || !backingW) return dpr;
    return backingW >= cssW * dpr ? 1 : Math.min(dpr, Math.max(1, cssW * dpr / backingW)); }
  function ngf11EngineFreq(speed01, accel) { var v = Math.min(1, Math.max(0, +speed01 || 0));
    return Math.round(55 + v * 165 + (accel ? 35 : 0)); } // 55..255 Hz
  function ngf11SoundForKey(k) { k = String(k || "").toLowerCase();
    if (k === "arrowup" || k === "w") return "accel";
    if (k === "arrowdown" || k === "s" || k === " ") return "brake";
    if (k === "arrowleft" || k === "a" || k === "arrowright" || k === "d") return "steer";
    return ""; }
  function ngf11IsCrashText(t) { return /crash|game\s*over|you\s*(lost|died)|wreck/i.test(String(t || "")); }

  // v12 pure helpers: HD car SVG + Ludo event/sound/confetti (node-testable)
  function ngf12IsLudoText(t) { return /\bludo\b/i.test(String(t || "")); }
  function ngf12LudoEvent(t) { // leaf text matra; wins/Top10 line win HOOINA
    t = String(t || "").replace(/\s+/g, " ").trim();
    if (!t || t.length > 200 || /top\s*10/i.test(t)) return "";
    if (/you\s*(won|win)\b|winner|victory|congratulations|champion/i.test(t)) return "win";
    if (/captur|killed|sent\s*(back\s*)?home|knocked\s*out|\bcut\b.*token|token.*\bcut\b/i.test(t)) return "capture";
    if (/rolled|dice.*\b[1-6]\b|⚀|⚁|⚂|⚃|⚄|⚅/i.test(t)) return "dice";
    if (/moved|move\s*\d|steps?\s*(forward|ahead)/i.test(t)) return "move";
    return "";
  }
  function ngf12DiceFace(t) { t = String(t || "");
    var faces = "⚀⚁⚂⚃⚄⚅";
    for (var i = 0; i < 6; i++) if (t.indexOf(faces[i]) !== -1) return i + 1;
    var m = t.match(/(?:rolled|dice|got)\D{0,12}([1-6])\b/i);
    return m ? parseInt(m[1], 10) : 0;
  }
  function ngf12SoundNotes(kind) { // [freqHz, delaySec, durSec]
    if (kind === "dice") return [[180,0,.07],[140,.09,.07],[220,.18,.09]];
    if (kind === "move") return [[520,0,.09],[780,.09,.12]];
    if (kind === "capture") return [[880,0,.1],[587,.1,.12],[392,.22,.2]];
    if (kind === "win") return [[523,0,.16],[659,.15,.16],[784,.3,.16],[1047,.45,.4]];
    return [];
  }
  function ngf12ConfettiPieces(n) { // deterministic, cap 80, Math.random chhaina
    n = Math.min(80, Math.max(0, Math.floor(+n || 0)));
    var cols = ["#f59e0b","#ef4444","#22c55e","#38bdf8","#a78bfa","#fde68a"], out = [];
    for (var i = 0; i < n; i++) out.push({ x: (i * 37 + 11) % 100,
      d: ((i * 13) % 60) / 100, rot: (i * 47) % 360,
      color: cols[i % cols.length], size: 6 + (i % 4) * 2 });
    return out;
  }
  function ngf12CarSvg() { // crisp vector HD sports car (DPR ma pani sharp)
    return '<svg viewBox="0 0 640 230" role="img" aria-label="DJ Neshan Turbo HD sports car"'
    + ' preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision">'
    + '<defs>'
    + '<linearGradient id="ngf12Body" x1="0" y1="0" x2="1" y2="1">'
    + '<stop offset="0" stop-color="#7f1d1d"/><stop offset=".35" stop-color="#ef4444"/>'
    + '<stop offset=".72" stop-color="#f97316"/><stop offset="1" stop-color="#fbbf24"/></linearGradient>'
    + '<linearGradient id="ngf12Glass" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#bae6fd"/><stop offset=".45" stop-color="#0284c7"/>'
    + '<stop offset="1" stop-color="#082f49"/></linearGradient>'
    + '<linearGradient id="ngf12Chrome" x1="0" y1="0" x2="1" y2="1">'
    + '<stop offset="0" stop-color="#f8fafc"/><stop offset=".5" stop-color="#94a3b8"/>'
    + '<stop offset="1" stop-color="#e2e8f0"/></linearGradient>'
    + '<radialGradient id="ngf12Glow" cx=".5" cy=".5" r=".5">'
    + '<stop offset="0" stop-color="#22d3ee" stop-opacity=".85"/>'
    + '<stop offset=".55" stop-color="#e879f9" stop-opacity=".45"/>'
    + '<stop offset="1" stop-color="#e879f9" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="ngf12Road" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#020617"/></linearGradient>'
    + '</defs>'
    + '<rect x="0" y="0" width="640" height="230" rx="18" fill="url(#ngf12Road)"/>'
    + '<g class="ngf12-speed" stroke-linecap="round">'
    + '<line x1="18" y1="52" x2="150" y2="52" stroke="#38bdf8" stroke-width="4" opacity=".7"/>'
    + '<line x1="8" y1="86" x2="118" y2="86" stroke="#fde68a" stroke-width="3" opacity=".65"/>'
    + '<line x1="28" y1="122" x2="128" y2="122" stroke="#e879f9" stroke-width="3" opacity=".55"/>'
    + '<line x1="470" y1="42" x2="612" y2="42" stroke="#38bdf8" stroke-width="3" opacity=".5"/></g>'
    + '<rect x="0" y="196" width="640" height="34" fill="#0f172a"/>'
    + '<line x1="0" y1="212" x2="640" y2="212" stroke="#fbbf24" stroke-width="4" stroke-dasharray="42 26" opacity=".85"/>'
    + '<ellipse cx="320" cy="194" rx="262" ry="20" fill="url(#ngf12Glow)"/>'
    // spoiler
    + '<path d="M58 66 L158 54 L166 68 L70 82 Z" fill="#111827" stroke="#f59e0b" stroke-width="2"/>'
    + '<path d="M118 72 L132 72 L140 112 L124 112 Z" fill="#1f2937"/>'
    // exhaust flame
    + '<path d="M74 164 L28 172 L70 180 L44 186 L82 182 Z" fill="#38bdf8" opacity=".85"/>'
    + '<path d="M76 168 L48 173 L74 178 Z" fill="#fde68a"/>'
    // body
    + '<path d="M78 158 C70 132 92 118 140 110 L205 104 C245 72 292 58 348 60'
    + ' C410 62 452 84 492 104 C535 110 566 124 572 142 C576 158 562 168 532 170'
    + ' L492 172 A52 52 0 0 0 388 172 L238 172 A52 52 0 0 0 134 172 L104 170'
    + ' C86 169 80 166 78 158 Z" fill="url(#ngf12Body)" stroke="#450a0a" stroke-width="2"/>'
    // canopy glass + reflection
    + '<path d="M228 102 C262 74 300 66 342 68 C386 70 420 84 452 102 Z" fill="url(#ngf12Glass)" stroke="#e0f2fe" stroke-width="2"/>'
    + '<path d="M258 98 C286 78 316 72 344 74 L322 98 Z" fill="#ffffff" opacity=".38"/>'
    + '<line x1="348" y1="68" x2="356" y2="102" stroke="#082f49" stroke-width="5"/>'
    // highlights / sculpt / door / skirt / intake
    + '<path d="M96 132 C180 112 300 106 470 112 C520 116 552 128 566 142" fill="none" stroke="#ffffff" stroke-width="3" opacity=".55"/>'
    + '<path d="M150 146 C260 132 420 132 540 150" fill="none" stroke="#7f1d1d" stroke-width="3" opacity=".6"/>'
    + '<path d="M292 108 L286 164 M398 108 L404 164" stroke="#7f1d1d" stroke-width="2" opacity=".55"/>'
    + '<rect x="352" y="116" width="34" height="7" rx="3.5" fill="#111827"/>'
    + '<path d="M238 164 L388 164 L380 176 L246 176 Z" fill="#111827"/>'
    + '<path d="M150 122 L196 116 L188 140 L146 140 Z" fill="#111827" opacity=".8"/>'
    // lights
    + '<path d="M516 124 L562 138 L528 146 L504 134 Z" fill="#fef08a" stroke="#f59e0b" stroke-width="2"/>'
    + '<path d="M84 128 L126 120 L122 136 L86 140 Z" fill="#fda4af" stroke="#e11d48" stroke-width="2"/>'
    + '<path d="M500 160 L566 158 L556 172 L496 172 Z" fill="#111827"/>'
    + '<text x="252" y="146" font-family="Arial,sans-serif" font-size="25" font-weight="900"'
    + ' font-style="italic" letter-spacing="1" fill="#ffffff" stroke="#7f1d1d" stroke-width=".7">DJ NESHAN</text>'
    // wheels (spin group)
    + '<g class="ngf12-wheel"><circle cx="186" cy="172" r="43" fill="#020617" stroke="#334155" stroke-width="4"/>'
    + '<circle cx="186" cy="172" r="27" fill="none" stroke="url(#ngf12Chrome)" stroke-width="7"/>'
    + '<g stroke="#e2e8f0" stroke-width="5" stroke-linecap="round">'
    + '<line x1="186" y1="172" x2="186" y2="148"/><line x1="186" y1="172" x2="209" y2="180"/>'
    + '<line x1="186" y1="172" x2="163" y2="180"/><line x1="186" y1="172" x2="200" y2="153"/>'
    + '<line x1="186" y1="172" x2="172" y2="153"/></g>'
    + '<circle cx="186" cy="172" r="9" fill="#f59e0b" stroke="#fff7ed" stroke-width="2"/></g>'
    + '<g class="ngf12-wheel"><circle cx="440" cy="172" r="43" fill="#020617" stroke="#334155" stroke-width="4"/>'
    + '<circle cx="440" cy="172" r="27" fill="none" stroke="url(#ngf12Chrome)" stroke-width="7"/>'
    + '<g stroke="#e2e8f0" stroke-width="5" stroke-linecap="round">'
    + '<line x1="440" y1="172" x2="440" y2="148"/><line x1="440" y1="172" x2="463" y2="180"/>'
    + '<line x1="440" y1="172" x2="417" y2="180"/><line x1="440" y1="172" x2="454" y2="153"/>'
    + '<line x1="440" y1="172" x2="426" y2="153"/></g>'
    + '<circle cx="440" cy="172" r="9" fill="#f59e0b" stroke="#fff7ed" stroke-width="2"/></g>'
    // shine sweep
    + '<polygon class="ngf12-shine" points="150,40 230,40 120,210 40,210" fill="#ffffff" opacity=".14"/>'
    + '</svg>';
  }

  // v13 pure helpers: HD garage / nitro / HUD / timer / challenge / HD sound
  var NGF13_CARS = [
    { id: "bolt", name: "BOLT GT", tag: "⚡ Balanced" },
    { id: "komet", name: "KOMET X", tag: "☄️ Top Speed" },
    { id: "viper", name: "VIPER R", tag: "🐍 Drift" },
    { id: "falcon", name: "FALCON S", tag: "🦅 Grip" }
  ];
  var NGF13_COLORS = [
    { id: "red", name: "🔴 Red", stops: ["#7f1d1d", "#ef4444", "#f97316", "#fbbf24"] },
    { id: "blue", name: "🔵 Blue", stops: ["#172554", "#2563eb", "#38bdf8", "#bae6fd"] },
    { id: "green", name: "🟢 Green", stops: ["#052e16", "#16a34a", "#4ade80", "#bbf7d0"] },
    { id: "purple", name: "🟣 Purple", stops: ["#3b0764", "#9333ea", "#e879f9", "#fbcfe8"] },
    { id: "gold", name: "🟡 Gold", stops: ["#713f12", "#ca8a04", "#f59e0b", "#fde68a"] },
    { id: "black", name: "⚫ Stealth", stops: ["#020617", "#1f2937", "#475569", "#cbd5e1"] }
  ];
  function ngf13Car(id) { for (var i = 0; i < NGF13_CARS.length; i++)
    if (NGF13_CARS[i].id === id) return NGF13_CARS[i]; return NGF13_CARS[0]; }
  function ngf13Color(id) { for (var i = 0; i < NGF13_COLORS.length; i++)
    if (NGF13_COLORS[i].id === id) return NGF13_COLORS[i]; return NGF13_COLORS[0]; }
  function ngf13CarSvg(carId, colorId) { // v12 HD vector + model/color variant
    var car = ngf13Car(carId), col = ngf13Color(colorId), svg = ngf12CarSvg();
    var old = ["#7f1d1d", "#ef4444", "#f97316", "#fbbf24"];
    // body gradient stops matra (wheel/badge amber ustai rahanchha)
    svg = svg.replace('<stop offset="0" stop-color="#7f1d1d"/><stop offset=".35" stop-color="#ef4444"/>'
      + '<stop offset=".72" stop-color="#f97316"/><stop offset="1" stop-color="#fbbf24"/>',
      '<stop offset="0" stop-color="' + col.stops[0] + '"/><stop offset=".35" stop-color="' + col.stops[1]
      + '"/><stop offset=".72" stop-color="' + col.stops[2] + '"/><stop offset="1" stop-color="' + col.stops[3] + '"/>');
    svg = svg.replace(">DJ NESHAN</text>", ">" + car.name + "</text>");
    var extra = "";
    if (car.id === "komet") extra = '<circle cx="320" cy="128" r="86" fill="none" stroke="#22d3ee" stroke-width="3" opacity=".55"/>'
      + '<path d="M96 92 L560 84" stroke="#22d3ee" stroke-width="4" stroke-linecap="round" opacity=".8"/>';
    else if (car.id === "viper") extra = '<path d="M250 66 L286 66 L250 172 L214 172 Z" fill="#ffffff" opacity=".75"/>'
      + '<path d="M302 66 L330 66 L294 172 L266 172 Z" fill="#111827" opacity=".8"/>';
    else if (car.id === "falcon") extra = '<path d="M40 52 L210 34 L224 50 L62 72 Z" fill="#111827" stroke="#38bdf8" stroke-width="3"/>'
      + '<path d="M470 96 L586 116 L574 132 L462 116 Z" fill="#111827" opacity=".85"/>';
    else extra = '<path d="M150 104 L520 96" stroke="#fde68a" stroke-width="4" stroke-linecap="round" opacity=".85"/>';
    return svg.replace('<polygon class="ngf12-shine"', extra + '<polygon class="ngf12-shine"');
  }
  function ngf13NitroStep(level, on, dtSec) { // drain 34/s, regen 13/s, clamp 0..100
    var v = Math.min(100, Math.max(0, +level || 0));
    v += (on ? -34 : 13) * Math.max(0, +dtSec || 0);
    return Math.round(Math.min(100, Math.max(0, v)) * 10) / 10;
  }
  function ngf13SpeedKmh(speed01, nitroOn, parsedKmh) {
    var p = +parsedKmh || 0;
    if (p > 0 && p <= 400) return Math.round(p); // game ko afnai speed text pahila
    var v = Math.min(1, Math.max(0, +speed01 || 0));
    return Math.round(v * 218 + (nitroOn ? 32 * v : 0));
  }
  function ngf13ParseKmh(t) {
    var m = String(t || "").match(/(\d{1,3})\s*(?:km\/h|kmh|kph)\b/i);
    return m ? parseInt(m[1], 10) : 0;
  }
  function ngf13FmtTime(ms) {
    ms = Math.max(0, Math.floor(+ms || 0));
    var m = Math.floor(ms / 60000), sec = Math.floor(ms % 60000 / 1000), cs = Math.floor(ms % 1000 / 10);
    return m + ":" + ("0" + sec).slice(-2) + "." + ("0" + cs).slice(-2);
  }
  function ngf13BestLap(bestMs, lapMs) { // 0 = ajhai chhaina
    lapMs = Math.floor(+lapMs || 0); bestMs = Math.floor(+bestMs || 0);
    if (lapMs <= 0) return bestMs;
    return (!bestMs || lapMs < bestMs) ? lapMs : bestMs;
  }
  var NGF13_CHALLENGES = [
    { id: "nitro5", text: "🔥 Nitro 5 choti use garnus", goal: 5, key: "nitroUses" },
    { id: "speed180", text: "🚀 180 km/h pugne", goal: 180, key: "topKmh" },
    { id: "lap2", text: "⏱ 2 lap record garnus", goal: 2, key: "laps" },
    { id: "nitro10", text: "💨 Nitro 10 choti use garnus", goal: 10, key: "nitroUses" },
    { id: "speed220", text: "🏎 220 km/h pugne", goal: 220, key: "topKmh" }
  ];
  function ngf13ChallengeFor(dateStr) { // deterministic daily
    var h = 0, t = String(dateStr || "");
    for (var i = 0; i < t.length; i++) h = ((h << 5) - h + t.charCodeAt(i)) >>> 0;
    return NGF13_CHALLENGES[h % NGF13_CHALLENGES.length];
  }
  function ngf13WeatherNext(mode, rain) { // day -> night -> day, rain separate toggle
    return { mode: mode === "night" ? "day" : "night", rain: !!rain };
  }
  function ngf13EngineFreq(speed01, accel, nitroOn) { // 55..310 Hz, nitro pitch mathi
    return ngf11EngineFreq(speed01, accel) + (nitroOn ? 55 : 0);
  }
  function ngf13GearFor(speed01) { // 1..6
    var v = Math.min(1, Math.max(0, +speed01 || 0));
    return 1 + Math.min(5, Math.floor(v * 6));
  }
  function ngf13PanFor(dir) { // steer stereo pan -0.65..0.65
    return Math.max(-0.65, Math.min(0.65, (+dir || 0) * 0.65));
  }
  function ngf13Particles(n) { // deterministic drift/speed particles, cap 40
    n = Math.min(40, Math.max(0, Math.floor(+n || 0)));
    var out = [];
    for (var i = 0; i < n; i++) out.push({ x: (i * 41 + 7) % 100, y: 55 + (i * 17) % 42,
      d: ((i * 11) % 50) / 100, size: 4 + (i % 5) * 3 });
    return out;
  }
  function ngf13IsFinishText(t) {
    return /finish|you\s*(won|win)\b|victory|champion|race\s*complete/i.test(String(t || ""))
      && !/top\s*10/i.test(String(t || ""));
  }

  // v14 pure helpers: IN-RACE HD layer (race-active detect, rear-view
  // HD car SVG, portrait car box, steer tilt, speed lines)
  function ngf14RaceSignals(t) { // leaf/HUD text bata signal flags
    t = String(t || "").replace(/\s+/g, " ");
    return {
      pos: /\bpos\b\s*\d+\s*\/\s*\d+/i.test(t),
      nitro: /\bnitro\b|\bn2o\b/i.test(t),
      brake: /\bbrake\b/i.test(t),
      pumpkin: /pumpkin\s*pass/i.test(t),
      go: /(^|\s)go\s*!/i.test(t),
      kmh: /\d{1,3}\s*(?:km\/h|kmh|kph)\b/i.test(t),
      menu: /career|quick\s*race|time\s*trial|garage|paint|upgrades?|select\s*(car|track)/i.test(t),
      end: /race\s*(complete|finished|over)|finish(ed)?\s*!|you\s*(won|win|lost)\b|game\s*over|results?/i.test(t)
        && !/top\s*10/i.test(t)
    };
  }
  function ngf14IsRaceActive(t, canvasRatio) {
    var g = ngf14RaceSignals(t), ratio = +canvasRatio || 0;
    if (g.end && !g.pos) return false; // race sakiyo / result = hide
    if (g.pos && (g.nitro || g.brake)) return true; // screenshot: POS 1/2 + BRAKE + N2O
    if (g.pumpkin && (g.pos || g.nitro || g.go)) return true;
    if (g.go && g.nitro && g.brake) return true;
    if (ratio >= 0.55 && (g.nitro || g.pos) && !g.menu) return true; // fullscreen canvas + HUD
    if (ratio >= 0.8 && g.brake && g.nitro) return true;
    return false; // menu/garage/homepage ma kahile pani hoina
  }
  // v16 STRICT gate: homepage leak fix. Dialog + large canvas +
  // POS + BRAKE + NITRO sabai sangai nabhaye overlay kahile hoina.
  function ngf16RaceGate(t, ctx) {
    ctx = ctx || {};
    var g = ngf14RaceSignals(t);
    if (!ctx.dialog) return false; // homepage/menu bahira kahile hoina
    var cw = +ctx.canvasW || 0, ch = +ctx.canvasH || 0;
    var vw = Math.max(1, +ctx.vw || 360), vh = Math.max(1, +ctx.vh || 640);
    if (cw < 260 || ch < 180) return false; // thulo visible canvas matra
    if (cw * ch / (vw * vh) < 0.10) return false;
    if (g.end && !g.pos) return false;
    return !!(g.pos && g.brake && g.nitro); // teeno sangai, dialog bhitra
  }
  function ngf14CarBox(vw, vh) { // overlay car size/position (% of viewport)
    vw = Math.max(1, +vw || 360); vh = Math.max(1, +vh || 640);
    if (vh >= vw) // portrait phone (Dfn 720x1600): lower-center, BRAKE/NITRO mathi
      return { wPct: 58, maxW: 480, bottomPct: 23, speedoTop: 64 };
    return { wPct: 42, maxW: 520, bottomPct: 10, speedoTop: 54 }; // landscape
  }
  function ngf14Tilt(dir, speed01) { // steer tilt deg + shift px, clamp
    var d = Math.max(-1, Math.min(1, +dir || 0));
    var v = Math.min(1, Math.max(0, +speed01 || 0));
    return { deg: Math.round(d * (3 + v * 4) * 10) / 10,
             x: Math.round(d * (8 + v * 14)) };
  }
  function ngf14SpeedLines(n) { // deterministic, cap 24
    n = Math.min(24, Math.max(0, Math.floor(+n || 0)));
    var out = [];
    for (var i = 0; i < n; i++) out.push({ side: i % 2 ? "r" : "l",
      top: 12 + (i * 29) % 62, len: 46 + (i % 5) * 22, d: ((i * 7) % 40) / 100 });
    return out;
  }
  function ngf14RearCarSvg(carId, colorId) { // detailed REAR-view HD car
    var car = ngf13Car(carId), col = ngf13Color(colorId);
    var extra = "";
    if (car.id === "komet") extra = '<path d="M120 118 L520 118" stroke="#22d3ee" stroke-width="5" stroke-linecap="round" opacity=".85"/>';
    else if (car.id === "viper") extra = '<path d="M292 96 L316 96 L308 300 L284 300 Z" fill="#ffffff" opacity=".8"/>'
      + '<path d="M330 96 L352 96 L356 300 L332 300 Z" fill="#111827" opacity=".85"/>';
    else if (car.id === "falcon") extra = '<path d="M64 84 L576 84 L592 108 L48 108 Z" fill="#111827" stroke="#38bdf8" stroke-width="3"/>';
    else extra = '<path d="M150 132 L490 132" stroke="#fde68a" stroke-width="4" stroke-linecap="round" opacity=".85"/>';
    return '<svg viewBox="0 0 640 420" role="img" aria-label="DJ Neshan ' + car.name + ' rear HD car"'
    + ' preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision">'
    + '<defs>'
    + '<linearGradient id="ngf14Body" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="' + col.stops[3] + '"/><stop offset=".32" stop-color="' + col.stops[2] + '"/>'
    + '<stop offset=".68" stop-color="' + col.stops[1] + '"/><stop offset="1" stop-color="' + col.stops[0] + '"/></linearGradient>'
    + '<linearGradient id="ngf14Glass" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#bae6fd"/><stop offset=".5" stop-color="#0369a1"/>'
    + '<stop offset="1" stop-color="#082f49"/></linearGradient>'
    + '<linearGradient id="ngf14Tail" x1="0" y1="0" x2="1" y2="0">'
    + '<stop offset="0" stop-color="#7f1d1d"/><stop offset=".5" stop-color="#ef4444"/>'
    + '<stop offset="1" stop-color="#7f1d1d"/></linearGradient>'
    + '<radialGradient id="ngf14Glow" cx=".5" cy=".5" r=".5">'
    + '<stop offset="0" stop-color="#22d3ee" stop-opacity=".9"/>'
    + '<stop offset=".55" stop-color="#e879f9" stop-opacity=".45"/>'
    + '<stop offset="1" stop-color="#e879f9" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="ngf14Flame" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#fef08a"/><stop offset=".45" stop-color="#38bdf8"/>'
    + '<stop offset="1" stop-color="#2563eb" stop-opacity="0"/></linearGradient>'
    + '</defs>'
    + '<ellipse cx="320" cy="392" rx="292" ry="24" fill="url(#ngf14Glow)"/>'
    + '<ellipse cx="320" cy="388" rx="250" ry="17" fill="#000000" opacity=".45"/>'
    // nitro flames (CSS .nitro le matra dekhauchha)
    + '<g class="ngf14-flame"><path d="M196 352 L168 414 L214 384 L226 418 L238 352 Z" fill="url(#ngf14Flame)"/>'
    + '<path d="M402 352 L414 418 L426 384 L472 414 L444 352 Z" fill="url(#ngf14Flame)"/>'
    + '<path d="M206 356 L196 394 L220 372 L228 396 L232 356 Z" fill="#ffffff" opacity=".85"/>'
    + '<path d="M408 356 L412 396 L420 372 L444 394 L434 356 Z" fill="#ffffff" opacity=".85"/></g>'
    // rear tyres (wide, tread + rim edge)
    + '<g><rect x="58" y="252" width="86" height="138" rx="26" fill="#020617" stroke="#334155" stroke-width="4"/>'
    + '<rect x="496" y="252" width="86" height="138" rx="26" fill="#020617" stroke="#334155" stroke-width="4"/>'
    + '<path d="M66 282 L136 268 M66 312 L136 298 M66 342 L136 328 M504 282 L574 268 M504 312 L574 298 M504 342 L574 328"'
    + ' stroke="#475569" stroke-width="6" stroke-linecap="round"/>'
    + '<rect x="86" y="330" width="30" height="42" rx="10" fill="#1f2937" stroke="#94a3b8" stroke-width="3"/>'
    + '<rect x="524" y="330" width="30" height="42" rx="10" fill="#1f2937" stroke="#94a3b8" stroke-width="3"/></g>'
    // spoiler wing + uprights
    + '<path d="M92 96 L548 96 L572 122 L68 122 Z" fill="#111827" stroke="' + col.stops[2] + '" stroke-width="3"/>'
    + '<path d="M92 96 L548 96 L556 106 L84 106 Z" fill="#ffffff" opacity=".22"/>'
    + '<path d="M196 122 L222 122 L232 168 L206 168 Z M418 122 L444 122 L434 168 L408 168 Z" fill="#1f2937"/>'
    // roof + rear glass + pillars
    + '<path d="M176 210 C190 150 240 116 320 116 C400 116 450 150 464 210 Z" fill="url(#ngf14Body)" stroke="' + col.stops[0] + '" stroke-width="3"/>'
    + '<path d="M206 204 C218 160 258 132 320 132 C382 132 422 160 434 204 Z" fill="url(#ngf14Glass)" stroke="#e0f2fe" stroke-width="2"/>'
    + '<path d="M238 198 C254 166 284 148 318 146 L292 198 Z" fill="#ffffff" opacity=".38"/>'
    + '<path d="M196 214 L444 214 L452 232 L188 232 Z" fill="#111827" opacity=".55"/>'
    // wide rear body / fenders
    + '<path d="M96 330 C84 262 118 222 188 208 L452 208 C522 222 556 262 544 330'
    + ' C538 362 508 374 452 376 L188 376 C132 374 102 362 96 330 Z"'
    + ' fill="url(#ngf14Body)" stroke="' + col.stops[0] + '" stroke-width="3"/>'
    + '<path d="M112 262 C190 236 450 236 528 262" fill="none" stroke="#ffffff" stroke-width="4" opacity=".5"/>'
    + '<path d="M104 316 C200 296 440 296 536 316" fill="none" stroke="' + col.stops[0] + '" stroke-width="4" opacity=".55"/>'
    + extra
    // full-width LED taillight bar + segments
    + '<rect x="122" y="246" width="396" height="26" rx="13" fill="#450a0a"/>'
    + '<rect x="130" y="251" width="380" height="16" rx="8" fill="url(#ngf14Tail)"/>'
    + '<path d="M196 251 L196 267 M262 251 L262 267 M378 251 L378 267 M444 251 L444 267" stroke="#450a0a" stroke-width="5"/>'
    + '<rect x="130" y="251" width="380" height="6" rx="3" fill="#fecdd3" opacity=".8"/>'
    // plate + model name
    + '<rect x="252" y="288" width="136" height="40" rx="8" fill="#f8fafc" stroke="#111827" stroke-width="3"/>'
    + '<text x="320" y="315" text-anchor="middle" font-family="Arial,sans-serif" font-size="21"'
    + ' font-weight="900" letter-spacing="1" fill="#111827">DJ NESHAN</text>'
    + '<text x="320" y="238" text-anchor="middle" font-family="Arial,sans-serif" font-size="19"'
    + ' font-weight="900" font-style="italic" letter-spacing="2" fill="#ffffff"'
    + ' stroke="' + col.stops[0] + '" stroke-width=".8">' + car.name + '</text>'
    // diffuser + exhausts
    + '<path d="M150 376 L490 376 L466 398 L174 398 Z" fill="#111827"/>'
    + '<path d="M238 378 L248 396 M292 378 L298 396 M342 378 L348 396 M392 378 L402 396" stroke="#475569" stroke-width="6"/>'
    + '<circle cx="216" cy="360" r="17" fill="#0f172a" stroke="#cbd5e1" stroke-width="5"/>'
    + '<circle cx="424" cy="360" r="17" fill="#0f172a" stroke="#cbd5e1" stroke-width="5"/>'
    + '<circle cx="216" cy="360" r="7" fill="#38bdf8"/><circle cx="424" cy="360" r="7" fill="#38bdf8"/>'
    // shine sweep
    + '<polygon class="ngf12-shine" points="190,90 280,90 150,400 60,400" fill="#ffffff" opacity=".13"/>'
    + '</svg>';
  }

  // v15 pure helpers: ALL-GAMES HD smooth (game type, sound pack,
  // event text, media gate, fit scale, throttle, click sound)
  function ngf15GameType(t) {
    t = String(t || "").toLowerCase();
    if (/turbo\s*rac|car\s*rac|\bracing\b|pumpkin\s*pass/.test(t)) return "racing";
    if (/\bludo\b/.test(t)) return "ludo";
    if (/dice|yahtzee|backgammon/.test(t)) return "dice";
    if (/card|solitaire|blackjack|poker|rummy|uno\b/.test(t)) return "card";
    if (/chess|carrom|pool|billiard|connect\s*4|tic[-\s]?tac|checkers/.test(t)) return "board";
    if (/quiz|trivia|wordle|hangman|math|typing|spelling/.test(t)) return "quiz";
    if (/shoot|bubble|flappy|runner|temple|snake|tetris|candy|puzzle|memory|sudoku|minesweeper|spin|wheel/.test(t)) return "arcade";
    if (/cricket|football|soccer|basketball/.test(t)) return "sports";
    return "generic";
  }
  function ngf15SoundNotes(kind) { // [freqHz, delaySec, durSec]
    if (kind === "click") return [[660,0,.06],[880,.05,.07]];
    if (kind === "win") return [[523,0,.16],[659,.15,.16],[784,.3,.16],[1047,.45,.42]];
    if (kind === "lose") return [[392,0,.18],[330,.17,.18],[262,.34,.3]];
    if (kind === "dice") return [[190,0,.07],[150,.09,.07],[230,.18,.1]];
    if (kind === "card") return [[440,0,.08],[660,.07,.1]];
    if (kind === "move") return [[520,0,.09],[780,.09,.12]];
    return [];
  }
  function ngf15EventText(t) { // leaf text; wins/Top10 line win HOOINA
    t = String(t || "").replace(/\s+/g, " ").trim();
    if (!t || t.length > 200 || /top\s*10/i.test(t)) return "";
    if (/you\s*(won|win)\b|winner|victory|congratulations|champion|level\s*complete/i.test(t)) return "win";
    if (/you\s*(lost|lose)\b|game\s*over|try\s*again|better\s*luck/i.test(t)) return "lose";
    if (/rolled|roll\s*(the\s*)?dice|⚀|⚁|⚂|⚃|⚄|⚅/i.test(t)) return "dice";
    if (/draw\s*(a\s*)?card|flip\s*(the\s*)?card|your\s*card/i.test(t)) return "card";
    return "";
  }
  function ngf15MediaOk(tag, w, h, dialogLike) { // sano icon/thumbnail hoina
    tag = String(tag || "").toLowerCase(); w = +w || 0; h = +h || 0;
    if (tag !== "canvas" && tag !== "img" && tag !== "svg") return false;
    if (dialogLike) return w >= 140 && h >= 100;
    return w >= 200 && h >= 140; // homepage card thumbnail ma nalagne
  }
  function ngf15FitScale(vw, vh, w, h) { // portrait fit: 96vw x 72vh bhitra
    vw = Math.max(1, +vw || 360); vh = Math.max(1, +vh || 640);
    w = Math.max(1, +w || vw); h = Math.max(1, +h || vh);
    var maxW = Math.round(vw * 0.96), maxH = Math.round(vh * 0.72);
    var scale = Math.min(1, maxW / w, maxH / h);
    return { maxW: maxW, maxH: maxH, scale: Math.round(scale * 1000) / 1000,
             w: Math.round(w * scale), h: Math.round(h * scale) };
  }
  function ngf15ThrottleOk(last, now, ms) {
    return !last || (+now || 0) - (+last || 0) >= (+ms || 0);
  }
  function ngf15ClickSoundFor(text, type) {
    var t = String(text || "").toLowerCase();
    if (/roll|dice|🎲/.test(t) || type === "dice") return "dice";
    if (/draw|flip|card|🃏/.test(t) || type === "card") return "card";
    if (/move|step|token/.test(t) || type === "board") return "move";
    return "click";
  }
  // v17 pure helpers: ALL-GAMES realistic HD (theme, dialog gate,
  // tilt, sparkles, realistic sound notes, win transition)
  function ngf17ThemeFor(t) { // category anusar frame/lighting
    t = String(t || "").toLowerCase();
    if (/8\s*ball|pool|billiard|snooker/.test(t)) return { id: "pool",
      label: "🎱 POOL FELT HD", accent: "#22c55e", glow: "rgba(34,197,94,.45)",
      frame: "linear-gradient(145deg,#14532d,#166534 40%,#052e16)",
      light: "radial-gradient(ellipse at 50% 0%,rgba(187,247,208,.35),transparent 60%)" };
    if (/turbo\s*rac|car\s*rac|\bracing\b|pumpkin\s*pass|hill\s*rider|bike/.test(t))
      return { id: "racing", label: "🏎 NEON RACING HD", accent: "#22d3ee",
        glow: "rgba(34,211,238,.5)",
        frame: "linear-gradient(145deg,#0f172a,#164e63 45%,#701a75)",
        light: "linear-gradient(180deg,rgba(34,211,238,.22),transparent 45%)" };
    if (/ludo|chess|carrom|checkers|connect\s*4|tic[-\s]?tac|backgammon/.test(t))
      return { id: "board", label: "🪵 BOARD HD", accent: "#f59e0b",
        glow: "rgba(245,158,11,.45)",
        frame: "linear-gradient(145deg,#451a03,#92400e 42%,#78350f 70%,#451a03)",
        light: "radial-gradient(ellipse at 50% 0%,rgba(254,243,199,.32),transparent 62%)" };
    if (/card|solitaire|blackjack|poker|rummy|uno\b/.test(t)) return { id: "card",
      label: "🃏 CARD TABLE HD", accent: "#34d399", glow: "rgba(52,211,153,.42)",
      frame: "linear-gradient(145deg,#022c22,#065f46 45%,#022c22)",
      light: "radial-gradient(ellipse at 50% 0%,rgba(167,243,208,.3),transparent 60%)" };
    if (/2048|sudoku|memory|candy|puzzle|quiz|trivia|wordle|hangman|math|bubble|minesweeper/.test(t))
      return { id: "puzzle", label: "💎 GLASS PUZZLE HD", accent: "#a78bfa",
        glow: "rgba(167,139,250,.48)",
        frame: "linear-gradient(145deg,#1e1b4b,#4c1d95 45%,#0ea5e9)",
        light: "linear-gradient(135deg,rgba(255,255,255,.28),transparent 42%)" };
    if (/snake|flappy|shoot|runner|temple|fruit|tetris|action|war|zombie/.test(t))
      return { id: "action", label: "🔥 ACTION HD", accent: "#fb7185",
        glow: "rgba(251,113,133,.48)",
        frame: "linear-gradient(145deg,#450a0a,#9f1239 45%,#7c2d12)",
        light: "radial-gradient(ellipse at 50% 0%,rgba(254,205,211,.3),transparent 60%)" };
    if (/cricket|football|soccer|basketball|tennis|golf/.test(t)) return { id: "sports",
      label: "🏟 STADIUM HD", accent: "#4ade80", glow: "rgba(74,222,128,.45)",
      frame: "linear-gradient(145deg,#052e16,#15803d 45%,#0c4a6e)",
      light: "radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.34),transparent 58%)" };
    if (/dice|yahtzee|spin|wheel/.test(t)) return { id: "dice",
      label: "🎲 DICE HD", accent: "#fbbf24", glow: "rgba(251,191,36,.48)",
      frame: "linear-gradient(145deg,#111827,#713f12 48%,#111827)",
      light: "radial-gradient(ellipse at 50% 0%,rgba(253,230,138,.32),transparent 60%)" };
    return { id: "generic", label: "✨ REALISTIC HD", accent: "#38bdf8",
      glow: "rgba(56,189,248,.45)",
      frame: "linear-gradient(145deg,#0f172a,#1d4ed8 48%,#6d28d9)",
      light: "linear-gradient(180deg,rgba(186,230,253,.26),transparent 48%)" };
  }
  function ngf17Gate(ctx) { // dialog bhitra matra, homepage/list kahile hoina
    ctx = ctx || {};
    if (!ctx.dialog) return false; // homepage = kahile hoina
    var mw = +ctx.mediaW || 0, mh = +ctx.mediaH || 0;
    var dw = Math.max(1, +ctx.dialogW || 0), dh = Math.max(1, +ctx.dialogH || 0);
    if (mw < 140 || mh < 100) return false; // thumbnail/icon hoina
    var ratio = (mw * mh) / (dw * dh);
    if (ratio < 0.04) return false;
    if (ctx.list && ratio < 0.35) return false; // games list card hoina
    return true;
  }
  function ngf17IsListText(t) {
    return /search\s+\d+\s+games|game\s+folders|all\s+games/i.test(String(t || ""));
  }
  function ngf17Tilt(x01, y01, reduced) { // overlay matra, clamp +-4deg
    if (reduced) return { rx: 0, ry: 0, sx: 0, sy: 14 };
    var xv = +x01, yv = +y01;
    var x = Math.max(0, Math.min(1, isNaN(xv) ? 0.5 : xv)) - 0.5;
    var y = Math.max(0, Math.min(1, isNaN(yv) ? 0.5 : yv)) - 0.5;
    return { rx: Math.round(-y * 8 * 10) / 10, ry: Math.round(x * 8 * 10) / 10,
             sx: Math.round(x * -26), sy: Math.round(14 + y * 12) };
  }
  function ngf17Sparkles(n) { // deterministic, cap 36
    n = Math.min(36, Math.max(0, Math.floor(+n || 0)));
    var out = [];
    for (var i = 0; i < n; i++) out.push({ x: (i * 37 + 11) % 100,
      y: (i * 53 + 7) % 88, d: ((i * 13) % 60) / 100,
      size: 10 + (i % 4) * 5, ch: ["✨", "⭐", "💫", "🎉"][i % 4] });
    return out;
  }
  function ngf17SoundNotes(kind, themeId) { // [freq,delay,dur,wave,gain]
    if (kind === "win") return [[523,0,.18,"triangle",.14],[659,.14,.18,"triangle",.14],
      [784,.28,.2,"triangle",.15],[1047,.42,.5,"sine",.16],[1319,.55,.45,"sine",.08],
      [1568,.68,.4,"sine",.05]];
    if (kind === "lose") return [[330,0,.22,"sine",.1],[262,.2,.26,"sine",.1],
      [196,.44,.42,"triangle",.09]];
    if (kind === "dice") return [[170,0,.06,"square",.07],[130,.08,.06,"square",.07],
      [210,.17,.08,"square",.08],[320,.28,.12,"triangle",.06]];
    if (kind === "card") return [[900,0,.05,"sawtooth",.025],[620,.06,.07,"sawtooth",.03],
      [440,.14,.1,"triangle",.06]];
    if (kind === "pool" || themeId === "pool") return [[2400,0,.045,"square",.05],
      [1750,.03,.06,"sine",.07],[880,.1,.12,"sine",.05]];
    if (kind === "move" || themeId === "board") return [[210,0,.07,"sine",.11],
      [150,.05,.09,"triangle",.08],[520,.13,.1,"triangle",.05]];
    return [[520,0,.06,"triangle",.07],[780,.05,.08,"sine",.06],[1040,.11,.07,"sine",.035]]; // click thock
  }
  function ngf17WinTransition(prev, now) { return !prev && !!now; }
  // v18 pure helpers: defensive blank-game guard
  function ngf18FrameReady(seenSince, now) { // media 600ms stable matra
    return !!seenSince && (+now || 0) - (+seenSince || 0) >= 600;
  }
  function ngf18HostOk(position) { // positioned host matra, mutate nagarne
    return !!position && position !== "static";
  }
  function ngf18OwnMutation(m) { // afnai frame/bar mutation ignore garne
    if (!m) return false;
    if (m.target && (m.target.id === "ngf17-frame" || m.target.id === "ngf19-frame")) return true;
    var lists = [m.addedNodes, m.removedNodes];
    for (var i = 0; i < 2; i++) {
      var L = lists[i]; if (!L) continue;
      for (var j = 0; j < L.length; j++) {
        var nd = L[j];
        if (nd && (nd.id === "ngf17-frame" || nd.id === "ngf19-frame" || nd.id === "ngf15-bar"))
          return true;
      }
    }
    return false;
  }
  function ngf18Due(last, now, ms) { return !last || (+now||0)-(+last||0) >= (+ms||0); }
  function ngf18IsLiveBadge(t) { return /^\s*[•●]?\s*LIVE\s*$/i.test(String(t||"")); }
  function ngf18CardCss() { return ".ngf18-card{box-shadow:0 0 0 1.5px rgba(56,189,248,.65),"
    + "0 10px 28px rgba(56,189,248,.28)!important;border-radius:16px!important}"
    + ".ngf18-card img,.ngf18-img{filter:saturate(1.3) contrast(1.14) brightness(1.06)!important}"
    + ".ngf18-live{background:linear-gradient(90deg,#ef4444,#f59e0b)!important;color:#fff!important;"
    + "font-weight:900!important;box-shadow:0 0 10px rgba(239,68,68,.8)!important;border-radius:999px!important}"; }

  // v19 pure helpers: ONLY marked 8 Ball Pro + Turbo Racer 3D
  function ngf19GameFor(t) { // aru game/list = null (no touch)
    t = String(t || "").toLowerCase();
    if (/search\s+\d+\s+games|game\s+folders/.test(t)) return null;
    if (/8\s*ball\s*pro|8\s*ball/.test(t)) return "pool8";
    if (/turbo\s*racer/.test(t)) return "turbo";
    return null;
  }
  function ngf19Gate(ctx) { // dialog bhitra matra, homepage/list kahile hoina
    ctx = ctx || {};
    if (!ctx.dialog || !ctx.game || ctx.list) return false;
    var mw = +ctx.mediaW || 0, mh = +ctx.mediaH || 0;
    var dw = Math.max(1, +ctx.dialogW || 0), dh = Math.max(1, +ctx.dialogH || 0);
    if (mw < 200 || mh < 140) return false;
    return (mw * mh) / (dw * dh) >= 0.08;
  }
  function ngf19Theme(game) {
    if (game === "pool8") return { id: "pool8", chip: "🎱 8 BALL PRO · REAL HD",
      accent: "#d4a017", glow: "rgba(22,163,74,.55)",
      light: "radial-gradient(ellipse at 50% 18%,rgba(220,252,231,.38),transparent 55%)",
      edge: "inset 0 0 0 7px rgba(69,26,3,.92),inset 0 0 0 10px rgba(212,160,23,.85),inset 0 0 42px rgba(0,0,0,.5)" };
    if (game === "turbo") return { id: "turbo", chip: "🏎 TURBO RACER 3D · REAL HD",
      accent: "#f97316", glow: "rgba(249,115,22,.55)",
      light: "linear-gradient(180deg,rgba(56,189,248,.26),transparent 42%,rgba(249,115,22,.16))",
      edge: "inset 0 0 0 2px rgba(56,189,248,.8),inset 0 -34px 44px rgba(0,0,0,.42),inset 0 22px 34px rgba(255,255,255,.10)" };
    return null;
  }
  function ngf19SoundPlan(game, ev) { // [freq,delay,dur,wave,gain] realistic layer
    if (game === "pool8") {
      if (ev === "cue") return [[190,0,.05,"triangle",.16],[2600,.02,.035,"square",.05],
        [1750,.16,.05,"sine",.11],[1320,.22,.07,"sine",.08],[880,.34,.1,"sine",.05]];
      if (ev === "pocket") return [[1500,0,.05,"sine",.1],[420,.08,.16,"triangle",.14],
        [180,.16,.22,"sine",.12]];
      if (ev === "rail") return [[240,0,.09,"triangle",.12],[1500,.03,.04,"sine",.05]];
      if (ev === "win") return [[523,0,.18,"triangle",.13],[659,.15,.18,"triangle",.13],
        [784,.3,.22,"triangle",.14],[1047,.46,.5,"sine",.15]];
    }
    if (game === "turbo") {
      if (ev === "rev") return [[70,0,.28,"sawtooth",.10],[110,.08,.3,"sawtooth",.09],
        [165,.2,.34,"square",.05]];
      if (ev === "nitro") return [[420,0,.4,"sawtooth",.05],[840,.1,.42,"sine",.07],
        [1680,.24,.36,"sine",.05]];
      if (ev === "brake") return [[2600,0,.3,"sawtooth",.035],[2100,.05,.26,"sine",.04]];
      if (ev === "crash") return [[90,0,.45,"triangle",.2],[55,.05,.5,"sine",.16],
        [700,.02,.12,"square",.05]];
      if (ev === "finish") return [[659,0,.16,"triangle",.13],[784,.14,.16,"triangle",.13],
        [1047,.28,.24,"triangle",.14],[1319,.46,.5,"sine",.12]];
    }
    return [];
  }
  function ngf19EventFor(game, t) {
    t = String(t || "").toLowerCase();
    if (!game || t.length > 300 || /top\s*10/.test(t)) return "";
    if (game === "pool8") {
      if (/you\s*(won|win)|winner|victory/.test(t)) return "win";
      if (/pocketed|ball\s+in|nice\s+shot/.test(t)) return "pocket";
      if (/foul|scratch/.test(t)) return "rail";
    }
    if (game === "turbo") {
      if (/finish|you\s*(won|win)|victory|champion/.test(t)) return "finish";
      if (/crash|wreck|game\s*over/.test(t)) return "crash";
      if (/nitro|boost/.test(t)) return "nitro";
    }
    return "";
  }
  function ngf19Css() { // static matra, infinite animation CHHAINA (smooth)
    return "#ngf19-frame{position:absolute!important;pointer-events:none!important;"
      + "border-radius:16px!important;box-sizing:border-box!important;z-index:4!important;overflow:hidden!important}"
      + "#ngf19-frame .ngf19-light{position:absolute!important;inset:0!important;pointer-events:none!important}"
      + "#ngf19-frame .ngf19-vig{position:absolute!important;inset:0!important;pointer-events:none!important;"
      + "background:radial-gradient(ellipse at 50% 42%,transparent 50%,rgba(0,0,0,.36) 100%)!important}"
      + "#ngf19-chip{position:absolute!important;left:10px!important;top:10px!important;pointer-events:none!important;"
      + "color:#fff!important;font-weight:900!important;font-size:10px!important;letter-spacing:.6px!important;"
      + "padding:5px 10px!important;border-radius:999px!important;background:rgba(2,6,23,.78)!important;"
      + "border:1px solid rgba(255,215,0,.7)!important;text-shadow:0 1px 3px #000!important}"
      + "#ngf19-frame .ngf19-pocket{position:absolute!important;width:22px!important;height:22px!important;"
      + "border-radius:50%!important;background:radial-gradient(circle at 40% 35%,#374151,#000 70%)!important;"
      + "box-shadow:inset 0 2px 5px #000,0 0 0 2px rgba(212,160,23,.65)!important;pointer-events:none!important}"
      + ".ngf19-media{filter:saturate(1.28) contrast(1.16) brightness(1.05)!important;"
      + "image-rendering:auto!important;backface-visibility:hidden!important}"
      + "@media (max-width:560px){#ngf19-frame{border-radius:12px!important}#ngf19-chip{font-size:9px!important}}"
      + "@media (prefers-reduced-motion:reduce){#ngf19-frame{transition:none!important}}";
  }

  // v20 pure helpers: cue-gate (title Pumpkin Pass bhaye pani), speed,
  // visible realistic supercar / pool art (dialog bhitra matra)
  function ngf20GameFor(t) {
    t = String(t || "").toLowerCase();
    if (/search\s+\d+\s+games|game\s+folders/.test(t)) return null;
    var race = /brake/.test(t) && /(n2o|nitro)/.test(t); // v22 Mirage: POS chhaina
    if (race || (/km\/h/.test(t) && /brake/.test(t))
        || (/(mirage\s*run|pumpkin\s*pass)/.test(t) && /brake/.test(t)))
      return "turbo";
    if (/8\s*ball/.test(t)
        && /(cue|aim|shoot|power|rack|solids|stripes|pool|physics|online|computer)/.test(t))
      return "pool8";
    if (/turbo\s*racer/.test(t)) return "turbo";
    return null;
  }
  function ngf20Speed(t) { // "120 KM/H" bata, nabhe 0
    var m = String(t || "").match(/(\d{1,3})\s*km\/h/i);
    return m ? Math.min(320, +m[1]) : 0;
  }
  function ngf20EngineHz(speed, nitro) {
    return Math.round(58 + Math.min(320, Math.max(0, +speed || 0)) * 1.15
      + (nitro ? 55 : 0));
  }
  function ngf22CarStyles() { // selectable realistic car colors/styles
    return [
      { name: "Yellow GT", c1: "#fde047", c2: "#facc15", c3: "#a16207", flame: "#38bdf8" },
      { name: "Red Racer", c1: "#fca5a5", c2: "#dc2626", c3: "#7f1d1d", flame: "#fb923c" },
      { name: "Blue Neon", c1: "#7dd3fc", c2: "#2563eb", c3: "#172554", flame: "#22d3ee" },
      { name: "Black Gold", c1: "#6b7280", c2: "#111827", c3: "#000000", flame: "#facc15" },
      { name: "Pink Turbo", c1: "#f9a8d4", c2: "#ec4899", c3: "#831843", flame: "#a78bfa" },
      { name: "Green Venom", c1: "#86efac", c2: "#16a34a", c3: "#052e16", flame: "#4ade80" }];
  }
  function ngf22CarNext(i) { return ((+i || 0) + 1) % ngf22CarStyles().length; }
  function ngf20CarSvg(styleIdx) { // detailed rear supercar, blocky car chhopne
    var st22 = ngf22CarStyles()[((+styleIdx || 0) % 6 + 6) % 6];
    return '<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    + '<defs><linearGradient id="ngf20body" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="' + st22.c1 + '"/><stop offset=".45" stop-color="' + st22.c2 + '"/>'
    + '<stop offset="1" stop-color="' + st22.c3 + '"/></linearGradient>'
    + '<linearGradient id="ngf20glass" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0" stop-color="#334155"/><stop offset="1" stop-color="#020617"/></linearGradient>'
    + '<radialGradient id="ngf20tyre"><stop offset=".55" stop-color="#111827"/>'
    + '<stop offset="1" stop-color="#000"/></radialGradient></defs>'
    + '<ellipse cx="210" cy="212" rx="185" ry="16" fill="rgba(0,0,0,.55)"/>'
    + '<rect x="38" y="52" width="344" height="14" rx="7" fill="#111827"/>'
    + '<rect x="38" y="52" width="344" height="5" rx="2" fill="#475569"/>'
    + '<path d="M92 66 L118 104 M328 66 L302 104" stroke="#111827" stroke-width="13"/>'
    + '<path d="M70 196 L58 128 Q62 102 105 94 L132 58 Q140 44 168 42 L252 42 Q280 44 288 58 L315 94 Q358 102 362 128 L350 196 Q348 208 332 208 L88 208 Q72 208 70 196Z" fill="url(#ngf20body)"/>'
    + '<path d="M132 92 L152 56 Q156 50 168 50 L252 50 Q264 50 268 56 L288 92 Q210 104 132 92Z" fill="url(#ngf20glass)"/>'
    + '<path d="M150 58 L196 54 L168 92 L140 90Z" fill="rgba(255,255,255,.28)"/>'
    + '<path d="M196 42 L210 42 L214 208 L198 208Z M224 42 L238 42 L246 208 L230 208Z" fill="#111827" opacity=".85"/>'
    + '<path d="M62 132 Q120 118 210 122 Q300 118 358 132 L354 150 Q210 136 66 150Z" fill="rgba(255,255,255,.35)"/>'
    + '<rect x="76" y="140" width="104" height="15" rx="7" fill="#7f1d1d"/>'
    + '<rect x="240" y="140" width="104" height="15" rx="7" fill="#7f1d1d"/>'
    + '<rect x="80" y="143" width="96" height="6" rx="3" fill="#ef4444"/>'
    + '<rect x="244" y="143" width="96" height="6" rx="3" fill="#ef4444"/>'
    + '<circle cx="92" cy="146" r="4" fill="#fecaca"/><circle cx="112" cy="146" r="4" fill="#fecaca"/>'
    + '<circle cx="308" cy="146" r="4" fill="#fecaca"/><circle cx="328" cy="146" r="4" fill="#fecaca"/>'
    + '<rect x="168" y="162" width="84" height="24" rx="4" fill="#f8fafc" stroke="#94a3b8"/>'
    + '<text x="210" y="179" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">VDJ·HD</text>'
    + '<path d="M84 208 L104 184 L316 184 L336 208Z" fill="#111827"/>'
    + '<path d="M140 206 L152 188 M180 206 L186 188 M240 206 L234 188 M280 206 L268 188" stroke="#475569" stroke-width="6"/>'
    + '<circle cx="118" cy="198" r="9" fill="#1f2937" stroke="#cbd5e1" stroke-width="3"/>'
    + '<circle cx="302" cy="198" r="9" fill="#1f2937" stroke="#cbd5e1" stroke-width="3"/>'
    + '<ellipse class="ngf20-flame" cx="118" cy="214" rx="10" ry="6" fill="' + st22.flame + '"/>'
    + '<ellipse class="ngf20-flame" cx="302" cy="214" rx="10" ry="6" fill="' + st22.flame + '"/>'
    + '<rect x="42" y="150" width="42" height="58" rx="12" fill="url(#ngf20tyre)"/>'
    + '<rect x="336" y="150" width="42" height="58" rx="12" fill="url(#ngf20tyre)"/>'
    + '<path d="M48 158 L78 158 M48 172 L78 172 M48 186 L78 186 M342 158 L372 158 M342 172 L372 172 M342 186 L372 186" stroke="#374151" stroke-width="4"/>'
    + '<circle cx="63" cy="196" r="10" fill="#1f2937" stroke="#e5e7eb" stroke-width="3"/>'
    + '<circle cx="357" cy="196" r="10" fill="#1f2937" stroke="#e5e7eb" stroke-width="3"/>'
    + '<path d="M84 104 Q60 112 56 132 L84 128Z M336 104 Q360 112 364 132 L336 128Z" fill="' + st22.c2 + '"/>'
    + '</svg>';
  }
  function ngf20PoolSvg() { // realistic balls + cue strip (frame edge)
    function ball(x, c, n) {
      return '<circle cx="' + x + '" cy="34" r="17" fill="' + c + '"/>'
        + '<circle cx="' + x + '" cy="34" r="9" fill="#fff"/>'
        + '<text x="' + x + '" y="38" text-anchor="middle" font-size="10" font-weight="900" fill="#111">' + n + '</text>'
        + '<ellipse cx="' + (x - 6) + '" cy="26" rx="6" ry="4" fill="rgba(255,255,255,.75)"/>';
    }
    return '<svg viewBox="0 0 420 68" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    + '<defs><linearGradient id="ngf20cue" x1="0" y1="0" x2="1" y2="0">'
    + '<stop offset="0" stop-color="#451a03"/><stop offset=".7" stop-color="#d6a35c"/>'
    + '<stop offset="1" stop-color="#fde68a"/></linearGradient></defs>'
    + '<rect x="0" y="52" width="420" height="9" rx="4" fill="url(#ngf20cue)" transform="rotate(-3 210 56)"/>'
    + '<rect x="404" y="40" width="14" height="9" rx="3" fill="#38bdf8" transform="rotate(-3 210 56)"/>'
    + ball(52, "#facc15", "1") + ball(96, "#2563eb", "2") + ball(140, "#dc2626", "3")
    + ball(210, "#111827", "8") + ball(280, "#f59e0b", "9") + ball(324, "#16a34a", "6")
    + ball(368, "#7c3aed", "4")
    + '<circle cx="176" cy="34" r="16" fill="#f8fafc"/><ellipse cx="170" cy="27" rx="6" ry="4" fill="#fff"/>'
    + '</svg>';
  }
  function ngf20Css() {
    return "#ngf20-art{position:absolute!important;left:50%!important;pointer-events:none!important;"
      + "z-index:5!important;will-change:transform!important;transition:transform .18s ease-out!important}"
      + "#ngf20-art svg{width:100%!important;height:auto!important;display:block!important;"
      + "filter:drop-shadow(0 14px 18px rgba(0,0,0,.55))!important}"
      + "#ngf19-frame[data-game='turbo'] #ngf20-art{top:54%!important;bottom:auto!important;width:52%!important;max-width:340px!important}"
      + "#ngf19-frame[data-game='pool8'] #ngf20-art{bottom:1.5%!important;width:88%!important;max-width:520px!important}"
      + "#ngf25-rival{display:none!important;position:absolute!important;left:50%!important;"
      + "top:32%!important;width:30%!important;max-width:200px!important;z-index:4!important;"
      + "pointer-events:none!important;will-change:transform!important;"
      + "transition:transform .95s linear,top .95s linear,width .95s linear!important}"
      + "#ngf25-rival svg{width:100%!important;height:auto!important;display:block!important;"
      + "filter:drop-shadow(0 8px 10px rgba(0,0,0,.5))!important}"
      + "#ngf19-frame[data-game='turbo'] #ngf25-rival{display:block!important}"
      + "#ngf25-rival .ngf20-flame{opacity:.55!important}"
      + "#ngf19-frame.ngf20-nitro #ngf25-rival .ngf20-flame{opacity:.95!important}"
      + "#ngf20-art .ngf20-flame{opacity:0!important;transition:opacity .15s!important}"
      + "#ngf19-frame.ngf20-nitro #ngf20-art .ngf20-flame{opacity:.95!important}"
      + "#ngf22-car{display:none!important;position:absolute!important;left:50%!important;bottom:12px!important;"
      + "transform:translateX(-50%)!important;z-index:6!important;pointer-events:auto!important;cursor:pointer!important;"
      + "border:1px solid rgba(255,215,0,.85)!important;border-radius:999px!important;padding:7px 14px!important;"
      + "background:rgba(2,6,23,.85)!important;color:#fff!important;font-weight:900!important;font-size:12px!important;"
      + "text-shadow:0 1px 3px #000!important;box-shadow:0 6px 18px rgba(0,0,0,.5)!important}"
      + "#ngf19-frame[data-game='turbo'] #ngf22-car{display:block!important}"
      + "@media (prefers-reduced-motion:reduce){#ngf20-art{transition:none!important}}";
  }

  // v21 pure helpers: ALL games category cue-gate + theme/art/sound.
  // List/homepage = null. Specific cue pahila, generic antya ma.
  function ngf21GameFor(t) {
    t = String(t || "").toLowerCase();
    if (/search\s+\d+\s+games|game\s+folders|all\s+games|top\s*scores are shared/.test(t))
      return null;
    var g20 = ngf20GameFor(t); if (g20) return g20; // turbo/pool8 cue
    if (/\bludo\b|roll the dice|your turn.*dice/.test(t)) return "ludo";
    if (/chess|checkmate|castling/.test(t)) return "chess";
    if (/carrom|striker|queen.*pocket/.test(t)) return "carrom";
    if (/snake|eat the apple|slither/.test(t)) return "snake";
    if (/candy|match\s*3|swap.*sweet|jelly/.test(t)) return "candy";
    if (/flappy|tap to fly|flap/.test(t)) return "flappy";
    if (/tetris|tetromino|clear.*lines/.test(t)) return "tetris";
    if (/bubble\s*shoot|shoot.*bubble|pop.*bubble/.test(t)) return "bubble";
    if (/fruit\s*(ninja|slice)|slice.*fruit/.test(t)) return "fruit";
    if (/temple|endless\s*runner|runner|jump.*run/.test(t)) return "runner";
    if (/shoot|zombie|war|gun|aim.*fire/.test(t)) return "shoot";
    if (/cricket|wicket|batsman|bowler/.test(t)) return "cricket";
    if (/football|soccer|goalkeeper|penalty/.test(t)) return "football";
    if (/basketball|hoop|dunk/.test(t)) return "sports";
    if (/solitaire|blackjack|poker|rummy|\buno\b|card game|draw a card/.test(t)) return "card";
    if (/spin|wheel|slot|jackpot|roulette/.test(t)) return "spin";
    if (/dice|yahtzee/.test(t)) return "dice";
    if (/2048|sudoku|minesweeper|memory match|puzzle/.test(t)) return "puzzle";
    if (/quiz|trivia|wordle|hangman|typing|math game/.test(t)) return "quiz";
    if (/tic[-\s]?tac|connect\s*4|checkers|backgammon|board game/.test(t)) return "board";
    if (/racing|hill rider|bike|car game|drive/.test(t)) return "racing";
    if (/pool|billiard|snooker/.test(t)) return "pool8";
    // v23: generic lai pani game cues chahinchha — blog post/homepage
    // text (GIMP post leak) kahile game hoina
    if (/(score|points?|\bpts\b|level|\bplay\b|pause|game\s*over|you\s*(win|won|lose|lost)|tap to|start game|restart|high\s*score|best\s*\d|moves?|lives|timer|\bround\b)/.test(t))
      return "generic";
    return null;
  }
  function ngf21Theme(cat) { // chip/accent/glow/light/edge/icons
    var T = {
      ludo: ["🎲 LUDO · REALISTIC v25","#f59e0b","rgba(245,158,11,.55)","radial-gradient(ellipse at 50% 0%,rgba(254,243,199,.4),transparent 60%)","🎲","🔴","🟢","🔵","🟡"],
      chess: ["♞ CHESS · REALISTIC v25","#d6a35c","rgba(214,163,92,.55)","radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.38),transparent 58%)","♞","♟","♜","♝","♛"],
      carrom: ["🎯 CARROM · REALISTIC v25","#f97316","rgba(249,115,22,.55)","radial-gradient(ellipse at 50% 18%,rgba(255,237,213,.4),transparent 55%)","🎯","⚪","⚫","🔴","🟠"],
      snake: ["🐍 SNAKE · REALISTIC v25","#22c55e","rgba(34,197,94,.55)","linear-gradient(180deg,rgba(187,247,208,.3),transparent 45%)","🐍","🍎","🍓","🌿","⭐"],
      candy: ["🍬 CANDY · REALISTIC v25","#ec4899","rgba(236,72,153,.55)","linear-gradient(135deg,rgba(255,255,255,.35),transparent 45%)","🍬","🍭","🧁","🍩","💎"],
      flappy: ["🐤 FLAPPY · REALISTIC v25","#38bdf8","rgba(56,189,248,.55)","linear-gradient(180deg,rgba(186,230,253,.42),transparent 50%)","🐤","☁️","🪶","⭐","🌤️"],
      tetris: ["🧱 TETRIS · REALISTIC v25","#a78bfa","rgba(167,139,250,.55)","linear-gradient(180deg,rgba(221,214,254,.32),transparent 45%)","🟦","🟪","🟥","🟨","🟩"],
      bubble: ["🫧 BUBBLE · REALISTIC v25","#22d3ee","rgba(34,211,238,.55)","radial-gradient(ellipse at 50% 0%,rgba(207,250,254,.42),transparent 58%)","🫧","🔵","🟣","🟢","🟠"],
      fruit: ["🍉 FRUIT · REALISTIC v25","#84cc16","rgba(132,204,22,.55)","linear-gradient(180deg,rgba(236,252,203,.34),transparent 45%)","🍉","🍍","🥭","🍓","⚔️"],
      runner: ["🏃 RUNNER · REALISTIC v25","#fb7185","rgba(251,113,133,.55)","linear-gradient(180deg,rgba(254,205,211,.34),transparent 45%)","🏃","🪙","🌴","🔥","⭐"],
      shoot: ["🎯 ACTION · REALISTIC v25","#ef4444","rgba(239,68,68,.55)","radial-gradient(ellipse at 50% 0%,rgba(254,226,226,.3),transparent 55%)","🎯","💥","🔥","⭐","🏆"],
      cricket: ["🏏 CRICKET · REALISTIC v25","#4ade80","rgba(74,222,128,.55)","radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.4),transparent 58%)","🏏","🏏","⚾","🏟️","🏆"],
      football: ["⚽ FOOTBALL · REALISTIC v25","#22c55e","rgba(34,197,94,.55)","radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.4),transparent 58%)","⚽","🥅","🏟️","⭐","🏆"],
      sports: ["🏀 SPORTS · REALISTIC v25","#f97316","rgba(249,115,22,.55)","radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.38),transparent 58%)","🏀","🏆","⭐","🔥","🎽"],
      card: ["🃏 CARDS · REALISTIC v25","#34d399","rgba(52,211,153,.55)","radial-gradient(ellipse at 50% 18%,rgba(167,243,208,.36),transparent 55%)","🂡","🂱","🃁","🃑","♠️"],
      spin: ["🎡 SPIN · REALISTIC v25","#eab308","rgba(234,179,8,.6)","radial-gradient(ellipse at 50% 0%,rgba(254,249,195,.42),transparent 58%)","🎡","🪙","💎","⭐","🎁"],
      dice: ["🎲 DICE · REALISTIC v25","#fbbf24","rgba(251,191,36,.55)","radial-gradient(ellipse at 50% 0%,rgba(253,230,138,.38),transparent 58%)","🎲","🎲","⭐","🪙","🏆"],
      puzzle: ["💎 PUZZLE · REALISTIC v25","#818cf8","rgba(129,140,248,.55)","linear-gradient(135deg,rgba(255,255,255,.32),transparent 45%)","💎","🧩","🔢","⭐","🧠"],
      quiz: ["🧠 QUIZ · REALISTIC v25","#38bdf8","rgba(56,189,248,.55)","linear-gradient(180deg,rgba(186,230,253,.34),transparent 45%)","🧠","❓","💡","⭐","🏆"],
      board: ["🪵 BOARD · REALISTIC v25","#d6a35c","rgba(214,163,92,.55)","radial-gradient(ellipse at 50% 0%,rgba(254,243,199,.36),transparent 58%)","♟","🎲","⭐","🏆","🪵"],
      racing: ["🏎 RACING · REALISTIC v25","#f97316","rgba(249,115,22,.55)","linear-gradient(180deg,rgba(56,189,248,.3),transparent 42%)","🏎️","🏁","🔥","⭐","🏆"],
      generic: ["✨ REALISTIC HD v25","#38bdf8","rgba(56,189,248,.5)","linear-gradient(180deg,rgba(186,230,253,.32),transparent 48%)","🎮","⭐","🔥","💎","🏆"]
    };
    var a = T[cat] || T.generic;
    return { id: cat || "generic", chip: a[0], accent: a[1], glow: a[2],
      light: a[3], icons: a.slice(4),
      edge: "inset 0 0 0 2px rgba(255,255,255,.35),inset 0 -30px 42px rgba(0,0,0,.4),inset 0 20px 32px rgba(255,255,255,.12)" };
  }
  function ngf21ArtSvg(cat) { // visible themed strip, controls nachhopne
    var th = ngf21Theme(cat), icons = th.icons, out = "";
    for (var i = 0; i < icons.length; i++) {
      var x = 52 + i * 79;
      out += '<circle cx="' + x + '" cy="30" r="24" fill="rgba(2,6,23,.72)" stroke="'
        + th.accent + '" stroke-width="2.5"/>'
        + '<ellipse cx="' + (x - 8) + '" cy="20" rx="9" ry="5" fill="rgba(255,255,255,.55)"/>'
        + '<text x="' + x + '" y="42" text-anchor="middle" font-size="30">' + icons[i] + '</text>';
    }
    return '<svg viewBox="0 0 420 62" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
      + '<rect x="4" y="4" width="412" height="54" rx="27" fill="rgba(2,6,23,.42)" stroke="'
      + th.accent + '" stroke-width="1.5"/>' + out + '</svg>';
  }
  function ngf21SoundPlan(cat, ev) { // [freq,delay,dur,wave,gain]
    if (ev === "win") return [[523,0,.18,"triangle",.13],[659,.15,.18,"triangle",.13],
      [784,.3,.22,"triangle",.14],[1047,.46,.5,"sine",.15],[1319,.6,.4,"sine",.08]];
    if (ev === "lose") return [[330,0,.22,"sine",.1],[262,.2,.26,"sine",.1],
      [196,.44,.42,"triangle",.09]];
    var P = {
      ludo: [[170,0,.06,"square",.08],[130,.08,.06,"square",.08],[230,.17,.08,"square",.09],[420,.28,.12,"triangle",.07]],
      dice: [[170,0,.06,"square",.08],[130,.08,.06,"square",.08],[230,.17,.08,"square",.09]],
      chess: [[210,0,.08,"sine",.13],[140,.05,.1,"triangle",.09],[520,.14,.08,"triangle",.05]],
      board: [[210,0,.08,"sine",.12],[150,.05,.09,"triangle",.08]],
      carrom: [[190,0,.05,"triangle",.15],[1500,.03,.05,"sine",.08],[900,.12,.09,"sine",.06]],
      snake: [[880,0,.07,"sine",.09],[1175,.07,.09,"sine",.09],[1568,.15,.12,"triangle",.07]],
      candy: [[1047,0,.06,"sine",.1],[1319,.06,.07,"sine",.1],[1760,.13,.1,"triangle",.08]],
      bubble: [[700,0,.05,"sine",.1],[1100,.05,.07,"sine",.09],[1600,.12,.09,"sine",.06]],
      fruit: [[1800,0,.06,"sawtooth",.04],[900,.05,.1,"triangle",.09],[500,.14,.12,"sine",.08]],
      flappy: [[600,0,.06,"sine",.09],[900,.06,.08,"sine",.08]],
      tetris: [[240,0,.07,"square",.07],[240,.09,.07,"square",.07],[480,.18,.1,"triangle",.07]],
      runner: [[300,0,.06,"triangle",.09],[450,.07,.06,"triangle",.09],[650,.14,.09,"sine",.07]],
      shoot: [[120,0,.1,"square",.12],[700,.02,.06,"sawtooth",.05],[300,.1,.12,"triangle",.08]],
      cricket: [[260,0,.06,"triangle",.14],[1400,.03,.05,"sine",.07],[700,.12,.1,"sine",.06]],
      football: [[180,0,.09,"sine",.14],[600,.08,.08,"triangle",.06]],
      sports: [[200,0,.08,"sine",.13],[800,.07,.07,"triangle",.06]],
      card: [[900,0,.05,"sawtooth",.03],[620,.06,.07,"sawtooth",.035],[440,.14,.1,"triangle",.06]],
      spin: [[880,0,.05,"triangle",.08],[990,.07,.05,"triangle",.08],[1100,.14,.05,"triangle",.08],[1320,.21,.12,"sine",.09]],
      puzzle: [[660,0,.06,"triangle",.09],[880,.07,.08,"sine",.08]],
      quiz: [[740,0,.07,"sine",.09],[988,.08,.1,"sine",.08]],
      racing: [[70,0,.28,"sawtooth",.1],[120,.08,.3,"sawtooth",.09],[180,.2,.3,"square",.05]]
    };
    return P[cat] || [[520,0,.06,"triangle",.08],[780,.05,.08,"sine",.07],[1040,.11,.08,"sine",.05]];
  }
  function ngf21EventFor(cat, t) {
    t = String(t || "").toLowerCase();
    if (!cat || t.length > 300 || /top\s*10|wins\s*·/.test(t)) return "";
    if (/you\s*(won|win)|winner|victory|champion|congratulations|level complete/.test(t)) return "win";
    if (/game\s*over|you\s*(lost|lose)|defeat/.test(t)) return "lose";
    return "";
  }
  function ngf21Css() { // v23 NO FRAME: chip/strip/icons sabai banda
    return "#ngf19-frame{border:none!important;box-shadow:none!important;"
      + "background:transparent!important;overflow:visible!important}"
      + "#ngf19-chip,.ngf19-light,.ngf19-vig,#ngf19-pockets,#ngf22-car,"
      + "#ngf17-frame,#ngf15-bar,#ngf-race-hd,.ngf-race-hd,#ngf-race-bar,"
      + "#ngf-hd-car,#ngf-ludo-bar,.ngf-ludo-confetti,#ngf13-panel,"
      + "#ngf13-hud,#ngf13-weather,#ngf13-particles,#ngf14-race"
      + "{display:none!important}"
      + "#ngf19-frame:not([data-game='turbo']):not([data-game='pool8']) #ngf20-art"
      + "{display:none!important}"
      + "#ngf19-frame[data-game='pool8'] #ngf20-art{opacity:.85!important}"
      + ".ngf18-card{box-shadow:none!important}"
      + ".ngf18-live{box-shadow:none!important}";
  }
  // v23 pure helpers: leak gate — open games dialog + game cues
  // BOTH nabhai frame/bar kahile basdaina (post/homepage/list null)
  function ngf23Gate(ctx) {
    ctx = ctx || {};
    if (!ctx.dialog || !ctx.game || ctx.list || ctx.inArticle) return false;
    var vw = Math.max(1, +ctx.vw || 0), vh = Math.max(1, +ctx.vh || 0);
    var dw = +ctx.dialogW || 0, dh = +ctx.dialogH || 0;
    if (dw < vw * 0.55 || dh < vh * 0.4) return false; // sano box dialog hoina
    var tag = String(ctx.mediaTag || "").toLowerCase();
    if (ctx.game === "generic" && tag !== "canvas" && tag !== "div"
        && tag !== "section") return false; // generic img/svg = hero
    if (tag === "img" && !(dw >= vw * 0.75 && dh >= vh * 0.55))
      return false; // hero/thumbnail img leak band
    return true;
  }
  function ngf23FixedDialogOk(w, h, vw, vh) { // fixed-only = thulo matra
    return (+w || 0) >= Math.max(1, +vw || 0) * 0.8
      && (+h || 0) >= Math.max(1, +vh || 0) * 0.55;
  }
  // v24 pure helper: turbo finished/menu screen — car+engine
  // active race ma matra, Finished panel mathi kahile hoina
  function ngf24TurboFinished(t) {
    t = String(t || "").toLowerCase();
    if (/finished|race\s*again|new\s*rival|mission\s*done/.test(t))
      return true;
    // Garage/Menu: finished/pause panel ma duitai sangai aauchha;
    // euta matra (site nav "Menu" jasto) le active race nahataune
    return /\bgarage\b/.test(t) && /\bmenu\b/.test(t);
  }
  // v25 pure helpers: rival car (mathi track ma, active race matra)
  function ngf25RivalIdx(playerIdx) { // player bhanda farak color sadhai
    return (((+playerIdx || 0) % 6 + 6) % 6 + 3) % 6;
  }
  function ngf25RivalSvg(playerIdx) { // detailed rival, afnai gradient id
    return ngf20CarSvg(ngf25RivalIdx(playerIdx))
      .split("ngf20body").join("ngf25body")
      .split("ngf20glass").join("ngf25glass")
      .split("ngf20tyre").join("ngf25tyre")
      .split("VDJ\u00b7HD").join("RIVAL");
  }
  function ngf25RivalPos(speed, tick) { // mathi sano, move huncha
    var sp = Math.min(320, Math.max(0, +speed || 0));
    var tk = Math.max(0, Math.floor(+tick || 0));
    // speed badhe rival najik (top tala, thulo), ghate tadha (mathi, sano)
    var top = 27 + Math.min(11, sp / 22); // 27%..38%
    var width = 24 + Math.min(10, sp / 26); // 24%..34%
    var lane = Math.sin(tk * 0.9) * 13; // lane weave, % offset
    return { top: Math.round(top * 10) / 10,
             width: Math.round(width * 10) / 10,
             lane: Math.round(lane * 10) / 10 };
  }
  /*NGF5-PURE-END*/

  var me = { points: 0, coins: 0, wins: 0, losses: 0, plays: 0, xp: 0, level: 1, bestScore: 0, lastDaily: "", badges: [],
    avatar: LS.get("avatar", "🎮"), perGame: {}, recentMatches: [], currentStreak: 0, bestStreak: 0, lastPlayDate: "", migratedHash: "" };
  var myRole = ""; // '' | owner | admin | mod | dmod (verified matra badge ko lagi)
  var playerId = guestId, db = null, auth = null, cloudOk = false, initialFetchDone = false;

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

  /* ---------- 3. Inline section UI (page flow bhitra, popup hoina) ---------- */
  var css = "#ngf-root{position:static!important;display:block!important;visibility:visible!important;opacity:1!important;clear:both!important;box-sizing:border-box!important;width:auto!important;max-width:1100px!important;margin:10px auto!important;padding:10px 12px!important;background:#0f172a!important;color:#f8fafc!important;border:2px solid #f59e0b!important;border-radius:16px!important;font-family:system-ui,Arial,sans-serif!important;overflow:visible!important}"
    + "#ngf-bar{display:flex!important;flex-wrap:wrap!important;gap:8px!important;align-items:center!important}"
    + "#ngf-btn{display:inline-block!important;background:linear-gradient(135deg,#f59e0b,#ef4444)!important;color:#fff!important;border:0;border-radius:999px;padding:8px 14px;font-weight:800;cursor:pointer;font-size:13px;line-height:1.2}"
    + "#ngf-fm-btn{display:inline-block!important;background:linear-gradient(135deg,#2563eb,#7c3aed)!important;color:#fff!important;border:0;border-radius:999px;padding:8px 14px;font-weight:800;cursor:pointer;font-size:13px;line-height:1.2}"
    + "#ngf-panel{display:none;width:auto;max-width:none;background:#111c33;color:#f8fafc;border:1px solid #334155;border-radius:14px;padding:12px;margin-top:10px}"
    + "#ngf-panel h3{margin:2px 0 8px;font-size:16px;color:#fbbf24}"
    + ".ngf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:6px;text-align:center;margin:8px 0}"
    + ".ngf-cell{background:#1e293b;border-radius:10px;padding:7px 2px}.ngf-cell b{display:block;font-size:16px;color:#38bdf8}.ngf-cell span{font-size:11px;color:#cbd5e1}"
    + ".ngf-row{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}"
    + ".ngf-act{flex:1;border:0;border-radius:10px;padding:9px 6px;font-weight:700;cursor:pointer;font-size:13px}"
    + "#ngf-lb{font-size:13px;line-height:1.7}#ngf-lb .me{color:#fbbf24;font-weight:800}"
    + "#ngf-toast{position:static!important;display:none;background:#1e293b;color:#fde68a;border:1px solid #f59e0b;padding:8px 12px;border-radius:10px;margin-top:8px;font-weight:700;font-size:14px;text-align:center}"
    + "#ngf-name{width:100%;box-sizing:border-box;padding:8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#fff}"
    + "#ngf-fm-slot{display:none;margin-top:10px}"
    + "#ngf-fm-slot #radioPlayer,#ngf-fm-slot .ngf-fm-moved{position:static!important;inset:auto!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;transform:none!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;margin:0!important}"
    + ".ngf-fm-hidden{display:none!important}"
    + "#ngf-entry{display:none;text-align:center;font-weight:900;font-size:17px;padding:12px;margin-top:10px;border-radius:14px;color:#111;background:linear-gradient(90deg,#f59e0b,#fde68a,#ef4444,#f59e0b);background-size:200% 100%;animation:ngfShine 2.2s linear 2}"
    + "@keyframes ngfShine{to{background-position:200% 0}}"
    + ".ngf-ava{font-size:20px;background:#1e293b;border:2px solid transparent;border-radius:10px;padding:4px 7px;cursor:pointer}.ngf-ava.on{border-color:#f59e0b}"
    + ".ngf-emo{font-size:20px;background:none;border:0;cursor:pointer;padding:3px 5px;transition:transform .15s}.ngf-emo:active{transform:scale(1.5)}"
    + "#ngf-burst{position:relative;height:0;overflow:visible;pointer-events:none}.ngf-fly{position:absolute;bottom:0;font-size:22px;animation:ngfFly 1.4s ease-out forwards}"
    + "@keyframes ngfFly{to{transform:translateY(-90px) scale(1.4);opacity:0}}"
    + "@media (prefers-reduced-motion:reduce){#ngf-entry,.ngf-fly{animation:none!important}}"
    + "#ngf-root.ngf-in-dialog{max-width:100%!important;margin:10px 4px!important;padding:8px!important}"
    + "#ngf-root.ngf-in-dialog #ngf-panel{max-height:none}"
    + ".ngf-mini{font-size:12.5px;line-height:1.75;color:#e2e8f0}"
    + "#ngf-record-card{display:block!important;visibility:visible!important;opacity:1!important;background:#1e293b!important;border:1px solid #f59e0b!important;border-radius:12px!important;padding:8px 10px!important;margin-top:8px!important;font-size:14px!important;font-weight:800!important;color:#fde68a!important;text-align:center!important;line-height:1.5!important}"
    + "#ngf-record-card .ngf-rc-recent{display:block;font-size:12px;font-weight:600;color:#cbd5e1}"
    + ".ngf-dialog-card{display:block!important;visibility:visible!important;opacity:1!important;background:#1e293b!important;border:1px solid #f59e0b!important;border-radius:12px!important;padding:8px 10px!important;margin:8px auto!important;max-width:96%!important;box-sizing:border-box!important;font-size:14px!important;font-weight:800!important;color:#fde68a!important;text-align:center!important;line-height:1.5!important}"
    + ".ngf-dialog-card .ngf-rc-recent{display:block;font-size:12px;font-weight:600;color:#cbd5e1}"
    + "#ngf-root.ngf-dialog-open #ngf-record-card{display:none!important}"
    + ".ngf-bonus-pill{display:block!important;visibility:visible!important;opacity:1!important;margin:6px auto!important;text-align:center!important;max-width:96%!important;box-sizing:border-box!important}"
    + ".ngf-bonus-pill button{background:#ffb300!important;color:#111!important;border:0!important;border-radius:999px!important;padding:6px 14px!important;font-weight:800!important;font-size:13px!important;min-height:36px!important;cursor:pointer!important;line-height:1.2!important}"
    + ".ngf-bonus-pill button:disabled{opacity:.75!important;cursor:default!important}"
    + "#ngf-fm-close{display:inline-block!important;background:#ef4444!important;color:#fff!important;border:0;border-radius:999px;padding:7px 14px;font-weight:800;cursor:pointer;font-size:13px;margin-bottom:8px}";
  var style = document.createElement("style"); style.id = "ngf-style"; style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  var root = document.createElement("section"); root.id = "ngf-root"; root.setAttribute("aria-label","Neshan Games Points ra FM");
  root.innerHTML =
    '<div id="ngf-bar"><button id="ngf-btn" type="button">🏆 v25 · <span id="ngf-btn-points">0</span> pts · 🪙 <span id="ngf-btn-coins">0</span></button>'
    + '<button id="ngf-fm-btn" type="button">📻 FM</button></div>'
    + '<div id="ngf-record-card" role="status">🏆 0 wins · 🎮 0 plays · 🪙 0 · ⭐ 0 pts · 🔥 0<span class="ngf-rc-recent"></span></div>' 
    + '<div id="ngf-entry" role="status"></div>'
    + '<div id="ngf-panel">'
    + '<h3>🏆 Neshan Games Points <span style="background:#f59e0b;color:#111;border-radius:6px;padding:1px 6px;font-size:11px">v25</span></h3>'
    + '<div id="ngf-who" style="font-size:13px;color:#cbd5e1"></div>'
    + (ON_GAME ? '' : '<div style="font-size:12px;color:#fbbf24;margin-top:4px">🎮 Game kholnus — record dialog bhitra dekhinchha</div>')
    + '<div class="ngf-grid">'
    + '<div class="ngf-cell"><b id="ngf-points">0</b><span>Points</span></div>'
    + '<div class="ngf-cell"><b id="ngf-coins">0</b><span>🪙 Coins</span></div>'
    + '<div class="ngf-cell"><b id="ngf-level">1</b><span>Level</span></div>'
    + '<div class="ngf-cell"><b id="ngf-wins">0</b><span>🏆 Wins</span></div>'
    + '<div class="ngf-cell"><b id="ngf-losses">0</b><span>😢 Losses</span></div>'
    + '<div class="ngf-cell"><b id="ngf-plays">0</b><span>🎮 Plays</span></div>'
    + '<div class="ngf-cell"><b id="ngf-streak">0</b><span>🔥 Streak</span></div>'
    + '</div>'
    + '<div id="ngf-badges" style="font-size:12px;line-height:1.8"></div>'
    + '<div class="ngf-row"><button class="ngf-act" id="ngf-daily" style="background:#16a34a;color:#fff">🎁 Daily +50 🪙</button>'
    + '<button class="ngf-act" id="ngf-login" style="background:#2563eb;color:#fff">Google Login</button></div>'
    + '<div class="ngf-row"><button class="ngf-act" id="ngf-win" style="background:#f59e0b;color:#111">🏆 Maile jite</button>'
    + '<button class="ngf-act" id="ngf-lose" style="background:#334155;color:#fff">😢 Hare</button></div>'
    + '<div style="font-size:12px;color:#cbd5e1;margin-top:6px">Avatar chhannus:</div><div id="ngf-avatars" class="ngf-row"></div>'
    + '<div class="ngf-row" id="ngf-reactions" aria-label="Emoji reactions"></div><div id="ngf-burst"></div>'
    + '<h3 style="margin-top:10px">🎮 Mero Game Records</h3><div id="ngf-pergame" class="ngf-mini">—</div>'
    + '<h3 style="margin-top:10px">🕘 Recent Matches</h3><div id="ngf-recent" class="ngf-mini">—</div>'
    + '<input id="ngf-name" maxlength="40" placeholder="Tapai ko naam (leaderboard ko lagi)">'
    + '<div class="ngf-row"><button class="ngf-act" id="ngf-save-name" style="background:#7c3aed;color:#fff">Naam Save</button></div>'
    + '<h3 style="margin-top:10px">👑 Leaderboard (Top 10)</h3><div id="ngf-lb">Load hudai…</div>'
    + '<div style="font-size:11px;color:#94a3b8;margin-top:8px">Guest ID device ma baschha. Google login gare points account ma surakshit baschha. Email leaderboard ma dekhaudaina.</div>'
    + '</div>'
    + '<div id="ngf-fm-slot"><button id="ngf-fm-close" type="button">✕ FM banda</button><div id="ngf-fm-holder"></div></div>';
  root.setAttribute("data-ngf-version", NGF_VERSION);
  var toastEl = document.createElement("div"); toastEl.id = "ngf-toast"; root.appendChild(toastEl);

  /* ---------- 3b. Inline insertion v4 (popup/floating HOOINA) ----------
     Section page ko normal flow ma baschha: header pachhi, natra
     main ko suru ma, natra footer agadi. Expand garda content tala
     sarchha. Kunai fixed/popover/top-layer chhaina. */
  function insertInline() {
    if (!style.isConnected) (document.head || document.documentElement).appendChild(style);
    if (root.isConnected) return; // dialog bhitra bhaye pani yahi (tala watcher le sarchha)
    var header = null, hSels = ["#header-wrapper", ".header-wrapper", "#header", "body > header", "header"];
    for (var hi = 0; hi < hSels.length && !header; hi++) header = document.querySelector(hSels[hi]);
    if (header && header.parentNode && !header.closest("dialog,#radioPlayer")) {
      header.parentNode.insertBefore(root, header.nextSibling); return;
    }
    var main = document.querySelector("main, #main-wrapper, #main, #content-wrapper, #outer-wrapper");
    if (main && !main.closest("dialog")) { main.insertBefore(root, main.firstChild); return; }
    var footer = document.querySelector("footer, #footer-wrapper, #footer");
    if (footer && footer.parentNode) { footer.parentNode.insertBefore(root, footer); return; }
    if (document.body) document.body.insertBefore(root, document.body.firstChild);
  }
  insertInline();
  document.addEventListener("DOMContentLoaded", insertInline);
  try { // v9: interval chhaina; root/style haraye matra, afno mutation ignore
    ngf18Observe(function (muts) {
      if (root.isConnected && style.isConnected) return;
      for (var i = 0; i < muts.length; i++)
        if (muts[i].target === root || root.contains(muts[i].target)) return;
      insertInline();
    });
  } catch (e) {}
  try { console.log("[NeshanGames] inline " + NGF_VERSION + " section page bhitra"); } catch (e) {}


  /* ---------- 3c. v8: dedicated record card game dialog BHITRA ----------
     v7 fail diagnosis: findGameDialog() selector (dialog[open]/role/
     game-dialog class) real Ludo container sanga milena; mile pani
     offsetParent!==null check le position:fixed overlay lai reject
     garchha (fixed ko offsetParent null huncha); fallback wins-line
     bata 8 ancestor matra + text<8000 + join-voice condition pani
     deep/lamo dialog DOM ma fail bhayo. Tesaile pura root kahile
     sardainathyo — card homepage pill region mai, dialog pachhadi.
     v8: dialog container khojdai khojdaina. Wins/Top10 line (natra
     Bonus pill) anchor ho; dedicated card tesko thik pachhi insert
     huncha — anchor dialog bhitra bhayekole card pani bhitrai parchha.
     Persistent: MutationObserver (throttled) + 1s check; game le
     dialog re-render gare card feri anchor pachhi sarchha. Dedupe:
     euta matra .ngf-dialog-card. Dialog khulda homepage duplicate
     card lukchha. Root homepage mai baschha (purano system no touch,
     marked pill spot emoji->pill->wins chhudaina). */
  var ngfInDialog = null, ngfDialogOpen = false, ngfAnchorCache = null;
  var ngfLastCardHtml = "", ngfAnchorMissSince = 0, ngfWriting = false; // v9 anti-blink cache
  function inGame() { return ON_GAME || ngfDialogOpen; }
  var ngfDialogCard = document.createElement("div");
  ngfDialogCard.id = "ngf-dialog-card";
  ngfDialogCard.className = "ngf-dialog-card";
  ngfDialogCard.setAttribute("role", "status");
  function ngfRecordHTML() {
    var last = (me.recentMatches || [])[0];
    var entry = myRole === "owner" ? "👑🔥 OWNER DJ NESHAN 😘<br>"
      : myRole ? "🛡️🔥 " + myRole.toUpperCase() + " " + esc5(myName) + " 😘<br>"
      : /^djneshan$/i.test(String(myName).trim()) ? "👑🔥 DJ NESHAN 😘<br>" : "";
    return entry + "🏆 " + me.wins + " wins · 🎮 " + me.plays + " plays · 🪙 " + me.coins
      + " · ⭐ " + me.points + " pts · 🔥 " + (me.currentStreak || 0) + " streak"
      + '<span class="ngf-rc-recent">' + (last
        ? "Recent: " + (last.type === "win" ? "🏆" : last.type === "lose" ? "😢" : "🎮") + " "
          + esc5(last.game || "Game") + " · " + esc5(last.type || "")
        : "Record: game khelnus, purano record auto add huncha 😘") + "</span>";
  }
  function ngfVisibleEl(el) { // fixed overlay pani: offsetParent hoina, rect+style
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    try { var cs = getComputedStyle(el);
      return cs.display !== "none" && cs.visibility !== "hidden" && cs.opacity !== "0";
    } catch (e) { return true; }
  }
  function ngfElText(el) { return (el.textContent || "").replace(/\s+/g, " ").trim(); }
  function ngf24VisibleText(el) { // v24: dekhine text matra (hidden panel hoina)
    if (!el) return "";
    var t = "";
    try { t = el.innerText || ""; } catch (e) {}
    if (!t) t = el.textContent || "";
    return String(t).replace(/\s+/g, " ").trim();
  }
  function ngf23InArticle(el) { // v23: post/article/header bhitra kahile hoina
    return !!(el && el.closest && el.closest(
      "article,header,nav,footer,aside,.post-body,.post-outer,"
      + ".entry-content,.post,.blog-posts"));
  }
  function ngfLineContainer(el) { // inline span bhaye eutai line ko block container samma
    var t = ngfElText(el), up = el;
    while (up.parentElement && up.parentElement !== document.body
        && ngfElText(up.parentElement).length <= t.length + 20
        && !up.parentElement.closest("#ngf-root")) up = up.parentElement;
    return up;
  }
  function ngfFindAnchor() {
    // Cache: anchor ajhai connected+visible+match bhaye scan garnu pardaina
    if (ngfAnchorCache && ngfAnchorCache.isConnected && ngfVisibleEl(ngfAnchorCache)
        && (ngfDialogCard.previousElementSibling === ngfAnchorCache // Top10 expand bhaye pani nasaros
            || ngf8IsWinsText(ngfElText(ngfAnchorCache)) || ngf8IsBonusText(ngfElText(ngfAnchorCache))))
      return ngfAnchorCache;
    ngfAnchorCache = null;
    var els = document.querySelectorAll("div,span,p,section,li,button,a");
    var bestWins = null, bestWinsLen = 1e9, bestBonus = null, bestBonusLen = 1e9;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children && el.children.length > 4) continue; // leaf-jasto matra, scan halka
      if (el.closest && el.closest("#ngf-root,.ngf-dialog-card,.ngf-bonus-pill")) continue;
      var t = ngfElText(el);
      if (ngf8IsWinsText(t)) { if (t.length <= bestWinsLen && ngfVisibleEl(el)) { bestWins = el; bestWinsLen = t.length; } }
      else if (ngf8IsBonusText(t)) { if (t.length <= bestBonusLen && ngfVisibleEl(el)) { bestBonus = el; bestBonusLen = t.length; } }
    }
    // Guard: homepage ko Top10 text ma nasaros — wins anchor ko najik
    // dialog marker (join voice/tap token/bonus pill) wa fixed overlay
    // ancestor hunu parchha. Bonus pill afai dialog bhitra matra huncha.
    function inDialogCtx(el) {
      var up = el;
      for (var u = 0; u < 12 && up && up !== document.body; u++) {
        try { if (getComputedStyle(up).position === "fixed") return true; } catch (e) {}
        var ut = ngfElText(up);
        if (ut.length < 30000 && /join voice|tap a token|bonus\s*\+\s*20|bonus in\b/i.test(ut)) return true;
        up = up.parentElement;
      }
      return false;
    }
    var found = (bestWins && inDialogCtx(bestWins)) ? bestWins : bestBonus;
    if (found) ngfAnchorCache = ngfLineContainer(found);
    return ngfAnchorCache;
  }
  /* ---------- 3d. v10: Bonus Coins pill yahi code bhitra ----------
     Theme V75 pill dialog ma persist bhaena; aba pill hamro afno node,
     wins anchor ko thik agadi (emoji row -> pill -> wins), record card
     wins pachhi ustai. Storage theme sanga shared: x75coins plain
     number, x75until cooldown epoch, sessionStorage x75p<title> le
     +10 once/game/session. Theme pill dekhiye hamro pill basdaina
     (dedupe; +10/timer theme kai huncha, double hudaina). */
  var ngfBonusPill = document.createElement("div");
  ngfBonusPill.id = "ngf-bonus-pill"; ngfBonusPill.className = "ngf-bonus-pill";
  var ngfBonusBtn = document.createElement("button");
  ngfBonusBtn.type = "button"; ngfBonusBtn.id = "ngf-bonus-btn";
  ngfBonusPill.appendChild(ngfBonusBtn);
  var ngfBonusCounting = 0, ngfBonusTimer = null, ngfBonusLastText = "", ngfBonusGrantedFor = "";
  function ngfBonusBalance() {
    try { return Math.max(0, Math.floor(+localStorage.getItem("x75coins") || 0)); }
    catch (e) { return 0; }
  }
  function ngfBonusAdd(n) {
    try { localStorage.setItem("x75coins", String(ngfBonusBalance() + n)); } catch (e) {}
  }
  function ngfBonusLeftSec() {
    try { return Math.max(0, Math.ceil(((+localStorage.getItem("x75until") || 0) - Date.now()) / 1000)); }
    catch (e) { return 0; }
  }
  function ngfBonusRefresh() { // text/disabled change bhaye matra DOM chhune
    var left = ngfBonusLeftSec();
    var txt = ngf10BonusText(ngfBonusBalance(), left, ngfBonusCounting);
    if (txt !== ngfBonusLastText) { ngfBonusLastText = txt; ngfBonusBtn.textContent = txt; }
    var dis = ngfBonusCounting > 0 || left > 0;
    if (ngfBonusBtn.disabled !== dis) ngfBonusBtn.disabled = dis;
  }
  ngfBonusBtn.onclick = function () {
    if (ngfBonusCounting > 0 || ngfBonusLeftSec() > 0) return;
    ngfBonusCounting = 15; ngfBonusRefresh();
    clearInterval(ngfBonusTimer);
    ngfBonusTimer = setInterval(function () {
      ngfBonusCounting--;
      if (ngfBonusCounting <= 0) {
        clearInterval(ngfBonusTimer); ngfBonusTimer = null; ngfBonusCounting = 0;
        ngfBonusAdd(20);
        try { localStorage.setItem("x75until", String(Date.now() + 600000)); } catch (e) {}
      }
      ngfBonusRefresh();
    }, 1000);
  };
  function ngfThemePillVisible() {
    var els = document.querySelectorAll("#x75bar,#g9bonus,#g9bonus2,#vdjRecExtra");
    for (var i = 0; i < els.length; i++)
      if (els[i] !== ngfBonusPill && ngfVisibleEl(els[i])
          && ngf8IsBonusText(ngfElText(els[i]))) return true;
    return false;
  }
  function ngfBonusGrantSession(anchor) { // +10 once/game/session, theme key nai
    var title = "";
    var up = anchor;
    for (var u = 0; u < 10 && up && up !== document.body && !title; u++) {
      var hd = (up.querySelector && ngfElText(up).length < 30000) ? up.querySelector("h2,h3") : null;
      if (hd) title = ngfElText(hd).slice(0, 60);
      up = up.parentElement;
    }
    title = title || gameName || "game";
    if (ngfBonusGrantedFor === title) return;
    ngfBonusGrantedFor = title;
    try {
      if (!sessionStorage.getItem("x75p" + title)) {
        sessionStorage.setItem("x75p" + title, "1"); ngfBonusAdd(10);
      }
    } catch (e) {}
  }
  function ngfSyncBonusPill(anchor) {
    // Theme pill chha wa anchor nai theme pill ho bhane hamro pill nahalne
    if (ngfThemePillVisible() || ngf8IsBonusText(ngfElText(anchor))) {
      if (ngfBonusPill.isConnected) ngfBonusPill.remove();
      return;
    }
    var dupes = document.querySelectorAll(".ngf-bonus-pill,#ngf-bonus-pill");
    for (var i = 0; i < dupes.length; i++) if (dupes[i] !== ngfBonusPill) dupes[i].remove();
    ngfBonusGrantSession(anchor);
    if (ngf10PillNeedsMove(ngfBonusPill.parentNode, ngfBonusPill.nextElementSibling,
                           anchor.parentNode, anchor)) {
      ngfWriting = true;
      anchor.parentNode.insertBefore(ngfBonusPill, anchor); // emoji -> pill -> wins
      setTimeout(function () { ngfWriting = false; }, 0);
    }
    ngfBonusRefresh();
  }
  function syncDialogPlacement() {
    if (document.hidden) return; // v9: hidden tab ma scan chhaina
    // v9 cheap no-op: card thik thau ma chha + anchor jiwit chha bhane
    // DOM lai chhudai nachhune (querySelectorAll/getComputedStyle pani hoina).
    // Yahi 1s/observer full-scan + remove/reinsert le blink gartheyo.
    if (ngfDialogOpen && ngfDialogCard.isConnected && ngfAnchorCache
        && ngfAnchorCache.isConnected
        && ngfDialogCard.previousElementSibling === ngfAnchorCache
        && (ngfBonusPill.nextElementSibling === ngfAnchorCache
            || ngf8IsBonusText(ngfElText(ngfAnchorCache)))) {
      if (ngfBonusPill.isConnected && ngfThemePillVisible()) ngfBonusPill.remove();
      else ngfBonusRefresh(); // balance/cooldown text change bhaye matra
      var h0 = ngfRecordHTML();
      if (h0 !== ngfLastCardHtml) { ngfLastCardHtml = h0; ngfDialogCard.innerHTML = h0; }
      return;
    }
    var anchor = ngfFindAnchor();
    if (!anchor || !anchor.parentNode || anchor.closest("#ngf-root")) {
      // Hysteresis: game re-render ko ekchin anchor haraye card turuntai
      // nahataune (remove->reinsert = blink/layout shift). 3s samma parkhne.
      if (ngfDialogOpen && ngfDialogCard.isConnected) {
        if (!ngfAnchorMissSince) ngfAnchorMissSince = Date.now();
        if (Date.now() - ngfAnchorMissSince < 3000) return;
      }
      ngfAnchorMissSince = 0;
      if (ngfDialogCard.isConnected) ngfDialogCard.remove();
      if (ngfBonusPill.isConnected) ngfBonusPill.remove();
      ngfBonusGrantedFor = "";
      if (root.classList.contains("ngf-dialog-open")) root.classList.remove("ngf-dialog-open");
      ngfDialogOpen = false; ngfInDialog = null; ngfLastCardHtml = "";
      return;
    }
    ngfAnchorMissSince = 0;
    // Dedupe full-scan anchor bheteko bela matra (harek second hoina)
    var dupes = document.querySelectorAll(".ngf-dialog-card,#ngf-dialog-card");
    for (var i = 0; i < dupes.length; i++) if (dupes[i] !== ngfDialogCard) dupes[i].remove();
    var firstOpen = !ngfDialogOpen;
    ngfDialogOpen = true; ngfInDialog = anchor.parentNode;
    if (!root.classList.contains("ngf-dialog-open")) root.classList.add("ngf-dialog-open");
    if (ngf8NeedsMove(ngfDialogCard.parentNode, ngfDialogCard.previousElementSibling,
                      anchor.parentNode, anchor)) {
      ngfWriting = true;
      anchor.parentNode.insertBefore(ngfDialogCard, anchor.nextSibling);
      setTimeout(function () { ngfWriting = false; }, 0);
    }
    ngfSyncBonusPill(anchor);
    var html = ngfRecordHTML();
    if (html !== ngfLastCardHtml) { ngfLastCardHtml = html; ngfDialogCard.innerHTML = html; }
    if (firstOpen) { render(); startMigrationRescan(); }
  }
  ngf18Every(syncDialogPlacement, 2000); // v18 slow sync
  var ngfSyncTimer = null;
  try { // v9: afno write ignore; card thik bhaye observer le kei gardaina
    ngf18Observe(function (muts) {
      if (ngfWriting || document.hidden) return;
      if (ngfDialogOpen && ngfDialogCard.isConnected && ngfAnchorCache
          && ngfAnchorCache.isConnected
          && ngfDialogCard.previousElementSibling === ngfAnchorCache
          && (ngfBonusPill.nextElementSibling === ngfAnchorCache
              || ngf8IsBonusText(ngfElText(ngfAnchorCache)))) return;
      var relevant = false;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (ngf18OwnMutation(muts[i])) continue; // v18: afnai frame churn hoina
        if (t === ngfDialogCard || ngfDialogCard.contains(t) || ngfBonusPill.contains(t) || root.contains(t)) continue;
        relevant = true; break;
      }
      if (!relevant || ngfSyncTimer) return;
      ngfSyncTimer = setTimeout(function () { ngfSyncTimer = null; syncDialogPlacement(); }, 500);
    });
  } catch (e) {}
  document.addEventListener("pointerdown", function () {
    if (!ngfDialogOpen) setTimeout(syncDialogPlacement, 400); // khuleko bela tap ma scan hoina
  }, true);
  syncDialogPlacement();

  /* ---------- 3e. v11: Car Racing HD graphics + HD sound ----------
     Additive matra: racing dialog ko canvas ma CSS HD polish +
     pointer-events:none shine/vignette overlay + WebAudio engine.
     Canvas backing-store size / game logic / old system NO TOUCH
     (backing resize le game ko coordinate bigarchha — tyasaile
     CSS scaling + smoothing + overlay matra, satya limit README ma).
     No pop-up: mute button canvas muni inline. Anti-blink: 1s cheap
     check, rect/text change bhaye matra DOM, 3s hysteresis, dedupe. */
  var ngfRaceCanvas = null, ngfRaceMissSince = 0, ngfRaceRectKey = "";
  var ngfRaceOverlay = document.createElement("div");
  ngfRaceOverlay.id = "ngf-race-hd"; ngfRaceOverlay.className = "ngf-race-hd";
  ngfRaceOverlay.setAttribute("aria-hidden", "true");
  var ngfRaceBar = document.createElement("div");
  ngfRaceBar.id = "ngf-race-bar"; ngfRaceBar.className = "ngf-race-bar";
  var ngfRaceMuteBtn = document.createElement("button");
  ngfRaceMuteBtn.type = "button"; ngfRaceMuteBtn.id = "ngf-race-mute";
  ngfRaceBar.appendChild(ngfRaceMuteBtn);
  var ngfRaceMuted = false;
  try { ngfRaceMuted = localStorage.getItem("ngf_race_muted") === "1"; } catch (e) {}
  function ngfRaceMuteLabel() {
    var t = ngfRaceMuted ? "🔇 HD Sound Off" : "🔊 HD Sound On";
    if (ngfRaceMuteBtn.textContent !== t) ngfRaceMuteBtn.textContent = t;
  }
  ngfRaceMuteLabel();
  var ngfRaceStyle = document.createElement("style"); ngfRaceStyle.id = "ngf-race-style";
  ngfRaceStyle.textContent =
    ".ngf-race-canvas{max-width:100%!important;height:auto!important;image-rendering:auto!important;"
    + "filter:saturate(1.25) contrast(1.12) brightness(1.04) drop-shadow(0 6px 18px rgba(245,158,11,.35))!important;"
    + "border-radius:12px!important;transform:translateZ(0);will-change:transform}"
    + ".ngf-race-hd{position:absolute;pointer-events:none!important;z-index:5;border-radius:12px;"
    + "background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,0) 32%,rgba(0,0,0,0) 68%,rgba(0,0,0,.22)),"
    + "radial-gradient(ellipse at center,rgba(0,0,0,0) 62%,rgba(0,0,0,.28) 100%);"
    + "box-shadow:inset 0 0 0 1px rgba(255,213,79,.35),inset 0 -18px 28px rgba(0,0,0,.25)}"
    + ".ngf-race-bar{display:block!important;text-align:center!important;margin:6px auto!important;max-width:96%!important}"
    + ".ngf-race-bar button{background:#111827!important;color:#fde68a!important;border:1px solid #f59e0b!important;"
    + "border-radius:999px!important;padding:6px 14px!important;font-weight:800!important;font-size:13px!important;"
    + "min-height:36px!important;cursor:pointer!important}";
  (document.head || document.documentElement).appendChild(ngfRaceStyle);

  /* WebAudio HD engine: saw+square detune + wind noise, gesture pachhi matra */
  var ngfAC = null, ngfEng = null, ngfRaceSpeed = 0, ngfRaceAccel = false, ngfCrashAt = 0;
  var ngf13NitroOn = false; // v13 nitro state (engine pitch ko lagi)
  function ngfRaceAudio() {
    if (ngfRaceMuted) return null;
    try {
      if (!ngfAC) ngfAC = new (window.AudioContext || window.webkitAudioContext)();
      if (ngfAC.state === "suspended") ngfAC.resume();
      if (!ngfEng) {
        var g = ngfAC.createGain(); g.gain.value = 0;
        var f = ngfAC.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900;
        var o1 = ngfAC.createOscillator(); o1.type = "sawtooth";
        var o2 = ngfAC.createOscillator(); o2.type = "square"; o2.detune.value = 1205;
        o1.connect(f); o2.connect(f); f.connect(g); g.connect(ngfAC.destination);
        o1.start(); o2.start();
        ngfEng = { g: g, f: f, o1: o1, o2: o2 };
      }
      return ngfAC;
    } catch (e) { return null; }
  }
  function ngfRaceEngineUpdate() {
    if (!ngfEng || !ngfAC) return;
    var t = ngfAC.currentTime, fr = ngf13EngineFreq(ngfRaceSpeed, ngfRaceAccel, ngf13NitroOn);
    ngfEng.o1.frequency.setTargetAtTime(fr, t, 0.08);
    ngfEng.o2.frequency.setTargetAtTime(fr / 2, t, 0.08);
    ngfEng.f.frequency.setTargetAtTime(500 + ngfRaceSpeed * 2200, t, 0.1);
    ngfEng.g.gain.setTargetAtTime(ngfRaceMuted || !ngfRaceCanvas ? 0 : 0.045 + ngfRaceSpeed * 0.05, t, 0.12);
  }
  function ngfRaceNoise(dur, freq, vol, type) { // brake screech / crash thud
    var ac = ngfRaceAudio(); if (!ac) return;
    try {
      var len = Math.floor(ac.sampleRate * dur), buf = ac.createBuffer(1, len, ac.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = ac.createBufferSource(); src.buffer = buf;
      var f = ac.createBiquadFilter(); f.type = type || "bandpass"; f.frequency.value = freq;
      var g = ac.createGain(); g.gain.setValueAtTime(vol, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      src.connect(f); f.connect(g); g.connect(ac.destination); src.start();
    } catch (e) {}
  }
  function ngfRaceCrash() {
    if (Date.now() - ngfCrashAt < 2000) return; ngfCrashAt = Date.now();
    ngfRaceSpeed = 0; ngfRaceAccel = false;
    ngfRaceNoise(0.45, 140, 0.5, "lowpass"); ngfRaceEngineUpdate();
  }
  ngfRaceMuteBtn.onclick = function () {
    ngfRaceMuted = !ngfRaceMuted;
    try { localStorage.setItem("ngf_race_muted", ngfRaceMuted ? "1" : "0"); } catch (e) {}
    ngfRaceMuteLabel();
    if (ngfRaceMuted) ngfRaceEngineUpdate(); else { ngfRaceAudio(); ngfRaceEngineUpdate(); }
  };
  function ngfRaceInput(kind, down) {
    if (!ngfRaceCanvas) return;
    if (down) ngfRaceAudio();
    if (kind === "accel") { ngfRaceAccel = down; if (down) ngfRaceSpeed = Math.min(1, ngfRaceSpeed + 0.25); }
    else if (kind === "brake") { if (down && ngfRaceSpeed > 0.25) ngfRaceNoise(0.35, 2400, 0.12);
      ngfRaceSpeed = Math.max(0, ngfRaceSpeed - 0.4); ngfRaceAccel = false; }
    else if (kind === "steer" && down) ngfRaceNoise(0.18, 1600, 0.06);
    ngfRaceEngineUpdate();
  }
  document.addEventListener("keydown", function (e) {
    var k = ngf11SoundForKey(e.key); if (k && !e.repeat) ngfRaceInput(k, true);
  }, true);
  document.addEventListener("keyup", function (e) {
    var k = ngf11SoundForKey(e.key); if (k) ngfRaceInput(k, false);
  }, true);
  document.addEventListener("pointerdown", function (e) {
    if (!ngfRaceCanvas) return;
    var t = e.target, txt = ((t && t.textContent) || "").trim().toLowerCase().slice(0, 40);
    if (/gas|accel|▲|⬆/.test(txt)) ngfRaceInput("accel", true);
    else if (/brake|▼|⬇/.test(txt)) ngfRaceInput("brake", true);
    else if (/◀|▶|⬅|➡|left|right/.test(txt)) ngfRaceInput("steer", true);
    else if (t === ngfRaceCanvas) ngfRaceInput("accel", true);
  }, true);
  document.addEventListener("pointerup", function () {
    if (ngfRaceAccel) ngfRaceInput("accel", false);
  }, true);
  ngf18Every(function () { // speed decay + engine follow, DOM nachhune
    if (!ngfRaceCanvas || document.hidden) return;
    ngfRaceSpeed = ngfRaceAccel ? Math.min(1, ngfRaceSpeed + 0.04)
                                 : Math.max(0, ngfRaceSpeed - 0.03);
    ngfRaceEngineUpdate();
  }, 250);

  function ngfFindRaceCanvas() {
    var cvs = document.querySelectorAll("canvas"), best = null, bestArea = 0;
    for (var i = 0; i < cvs.length; i++) {
      var c = cvs[i];
      if (!ngfVisibleEl(c)) continue;
      var r = c.getBoundingClientRect();
      if (r.width < 160 || r.height < 120) continue;
      // racing context: najik ancestor heading/text wa page title
      var ctx = "", up = c;
      for (var u = 0; u < 8 && up && up !== document.body; u++) {
        var hd = up.querySelector ? up.querySelector("h1,h2,h3") : null;
        if (hd) { ctx = ngfElText(hd); break; }
        up = up.parentElement;
      }
      if (!ngf11IsRacingText(ctx) && !ngf11IsRacingText(document.title)) continue;
      if (r.width * r.height > bestArea) { bestArea = r.width * r.height; best = c; }
    }
    return best;
  }
  /* v16: racing dialog context — canvas fixed/dialog/modal ancestor
     bhitra, visible, thulo. Homepage canvas/card ma context null,
     tyasaile garage/panel/overlay homepage ma kahile basdaina. */
  function ngf16DialogFor(c) {
    if (!c || !c.isConnected || !ngfVisibleEl(c)) return null;
    var r = c.getBoundingClientRect();
    if (r.width < 260 || r.height < 180) return null;
    var up = c.parentElement;
    for (var u = 0; u < 14 && up && up !== document.body
        && up !== document.documentElement; u++) {
      if (up.closest && up.closest("#ngf-root")) return null;
      var ur = up.getBoundingClientRect();
      var fixed = false;
      try { fixed = getComputedStyle(up).position === "fixed"; } catch (e) {}
      var dlg = up.tagName === "DIALOG" || up.getAttribute("role") === "dialog"
        || /(^|[-_ ])(modal|dialog|game[-_]?box|game[-_]?wrap|overlay)([-_ ]|$)/i
             .test(String(up.className || "") + " " + String(up.id || ""));
      if ((fixed || dlg) && ngfVisibleEl(up)
          && ur.width >= Math.min(320, innerWidth * 0.6)
          && ur.height >= Math.min(320, innerHeight * 0.45)
          && ur.bottom > 0 && ur.top < innerHeight)
        return up;
      up = up.parentElement;
    }
    return null;
  }
  function ngf16RaceCtx() { // {canvas, dialog} wa null (homepage = null)
    var c = (ngfRaceCanvas && ngfRaceCanvas.isConnected && ngfVisibleEl(ngfRaceCanvas))
      ? ngfRaceCanvas : ngfFindRaceCanvas();
    if (!c) return null;
    var d = ngf16DialogFor(c);
    return d ? { canvas: c, dialog: d } : null;
  }
  function ngfSyncRaceHd() {
    if (document.hidden) return;
    // cheap no-op: canvas ustai + rect ustai bhaye kei nagarne
    if (ngfRaceCanvas && ngfRaceCanvas.isConnected && ngfVisibleEl(ngfRaceCanvas)
        && ngf16DialogFor(ngfRaceCanvas)
        && ngfRaceOverlay.isConnected && ngfRaceBar.isConnected) {
      var r0 = ngfRaceCanvas.getBoundingClientRect();
      var k0 = [Math.round(r0.left), Math.round(r0.top), Math.round(r0.width), Math.round(r0.height)].join(",");
      if (k0 === ngfRaceRectKey) return;
    }
    var ctx16 = ngf16RaceCtx();
    var c = ctx16 ? ctx16.canvas : null;
    if (!c || !c.parentNode) { // v16: dialog chhaina = turuntai remove

      ngfRaceMissSince = 0; ngfRaceCanvas = null; ngfRaceRectKey = "";
      if (ngfRaceOverlay.isConnected) ngfRaceOverlay.remove();
      if (ngfRaceBar.isConnected) ngfRaceBar.remove();
      ngfRaceSpeed = 0; ngfRaceAccel = false; ngfRaceEngineUpdate();
      return;
    }
    ngfRaceMissSince = 0; ngfRaceCanvas = c;
    var dupes = document.querySelectorAll(".ngf-race-hd,#ngf-race-hd,.ngf-race-bar,#ngf-race-bar");
    for (var i = 0; i < dupes.length; i++)
      if (dupes[i] !== ngfRaceOverlay && dupes[i] !== ngfRaceBar) dupes[i].remove();
    if (!c.classList.contains("ngf-race-canvas")) c.classList.add("ngf-race-canvas");
    try { var g2 = c.getContext && c.getContext("2d");
      if (g2) { g2.imageSmoothingEnabled = true; g2.imageSmoothingQuality = "high"; } } catch (e) {}
    // overlay canvas mathi exact rect (parent relative chahiye matra set)
    var parent = c.parentNode, r = c.getBoundingClientRect(), pr = parent.getBoundingClientRect();
    try { if (getComputedStyle(parent).position === "static") parent.style.position = "relative"; } catch (e) {}
    if (ngfRaceOverlay.parentNode !== parent) parent.appendChild(ngfRaceOverlay);
    var key = [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)].join(",");
    if (key !== ngfRaceRectKey) {
      ngfRaceRectKey = key;
      ngfRaceOverlay.style.left = (r.left - pr.left + parent.scrollLeft) + "px";
      ngfRaceOverlay.style.top = (r.top - pr.top + parent.scrollTop) + "px";
      ngfRaceOverlay.style.width = r.width + "px";
      ngfRaceOverlay.style.height = r.height + "px";
    }
    if (ngfRaceBar.parentNode !== parent || ngfRaceBar.previousElementSibling !== c)
      parent.insertBefore(ngfRaceBar, c.nextSibling); // inline, pop-up hoina
    ngfRaceMuteLabel();
    // crash/game-over text (throttled scan yahi 1s check ma, dedupe 2s)
    var up2 = c, txt2 = "";
    for (var u2 = 0; u2 < 6 && up2 && up2 !== document.body; u2++) {
      txt2 = ngfElText(up2); if (txt2.length > 40 && txt2.length < 4000) break;
      up2 = up2.parentElement;
    }
    if (ngf11IsCrashText(txt2)) ngfRaceCrash();
  }
  ngf18Every(ngfSyncRaceHd, 2000);
  ngfSyncRaceHd();


  /* ---------- 3f. v12: REAL HD car showcase + Ludo babal polish ----------
     Additive matra. Racing: crisp SVG HD sports car (vector = DPR sharp,
     gradients/wheels/spoiler/neon underglow/reflection) canvas mathi
     showcase/badge, pointer-events:none, speed-lines/shine animation.
     Canvas ko afnai art/logic/controls NO TOUCH (satya limit README).
     Ludo: board/token/dice CSS glow/shadow (transform chhaina — game ko
     token position bigridaina), dice/move/capture/win WebAudio (gesture
     pachhi matra, mute racing sanga shared ngf_race_muted), win confetti
     ekchoti, turn pulse. No pop-up. Anti-blink: 1s check, class/text
     change bhaye matra DOM, 3s hysteresis, dedupe, hidden-tab pause. */
  var ngf12Style = document.createElement("style"); ngf12Style.id = "ngf12-style";
  ngf12Style.textContent =
    ".ngf-hd-car{position:relative!important;display:block!important;width:min(540px,96%)!important;"
    + "margin:6px auto!important;border-radius:16px!important;overflow:hidden!important;line-height:0!important;"
    + "pointer-events:none!important;box-shadow:0 10px 28px rgba(2,6,23,.55),0 0 0 1px rgba(245,158,11,.55),0 0 24px rgba(56,189,248,.35)!important;"
    + "background:linear-gradient(180deg,#1e3a8a,#020617)!important}"
    + ".ngf-hd-car svg{width:100%!important;height:auto!important;display:block!important}"
    + ".ngf-hd-car-badge{position:absolute!important;top:8px!important;left:8px!important;line-height:1.2!important;"
    + "background:linear-gradient(90deg,#f59e0b,#ef4444)!important;color:#fff!important;font-weight:900!important;"
    + "font-size:12px!important;padding:4px 10px!important;border-radius:999px!important;letter-spacing:.4px!important;"
    + "box-shadow:0 2px 10px rgba(0,0,0,.45)!important}"
    + ".ngf12-wheel{transform-box:fill-box;transform-origin:center;animation:none}"
    + "@keyframes ngf12Spin{to{transform:rotate(360deg)}}"
    + ".ngf12-speed{animation:none;opacity:.8}"
    + "@keyframes ngf12Speed{from{opacity:.45}to{opacity:1}}"
    + ".ngf12-shine{animation:none;opacity:0}"
    + "@keyframes ngf12Shine{0%,55%{transform:translateX(-160px)}85%,100%{transform:translateX(560px)}}"
    // Ludo polish: filter/shadow matra, transform HOOINA (position safe)
    + ".ngf-ludo-board{border-radius:14px!important;box-shadow:0 8px 26px rgba(2,6,23,.5),0 0 0 2px rgba(245,158,11,.6),0 0 22px rgba(245,158,11,.35)!important;"
    + "filter:saturate(1.18) contrast(1.08) brightness(1.03)!important;max-width:100%!important}"
    + ".ngf-ludo-token{filter:drop-shadow(0 3px 4px rgba(0,0,0,.55)) saturate(1.3) brightness(1.08)!important;"
    + "box-shadow:0 0 0 2px rgba(255,255,255,.75),0 4px 10px rgba(0,0,0,.45)!important;border-radius:50%!important}"
    + ".ngf-ludo-pop{filter:drop-shadow(0 0 10px rgba(251,191,36,.95)) saturate(1.6) brightness(1.25)!important;"
    + "box-shadow:0 0 0 3px #fbbf24,0 0 18px rgba(251,191,36,.9)!important}"
    + ".ngf-ludo-dice{border-radius:12px!important;box-shadow:0 6px 18px rgba(2,6,23,.5),0 0 0 2px rgba(56,189,248,.65),0 0 16px rgba(56,189,248,.4)!important;"
    + "filter:saturate(1.2) brightness(1.06)!important}"
    + ".ngf-ludo-rolling{animation:ngf12Dice .55s ease-in-out!important}"
    + "@keyframes ngf12Dice{0%,100%{filter:brightness(1)}30%{filter:brightness(1.5) saturate(1.6)}"
    + "60%{filter:brightness(.85) saturate(1.4)}}"
    + ".ngf-ludo-turn{animation:none!important;border-radius:999px!important}"
    + "@keyframes ngf12Turn{0%,100%{box-shadow:0 0 0 2px rgba(34,197,94,.9),0 0 6px rgba(34,197,94,.5)}"
    + "50%{box-shadow:0 0 0 3px rgba(34,197,94,1),0 0 20px rgba(34,197,94,.95)}}"
    + ".ngf-ludo-bar{display:block!important;text-align:center!important;margin:6px auto!important;max-width:96%!important}"
    + ".ngf-ludo-bar button{background:#111827!important;color:#fde68a!important;border:1px solid #f59e0b!important;"
    + "border-radius:999px!important;padding:6px 14px!important;font-weight:800!important;font-size:13px!important;"
    + "min-height:36px!important;cursor:pointer!important}"
    + ".ngf-ludo-confetti{position:absolute!important;inset:0!important;overflow:hidden!important;"
    + "pointer-events:none!important;z-index:6!important}"
    + ".ngf-ludo-confetti span{position:absolute!important;top:-14px!important;border-radius:2px!important;"
    + "animation:ngf12Fall 2.6s ease-in forwards!important}"
    + "@keyframes ngf12Fall{to{transform:translateY(460px) rotate(720deg);opacity:0}}"
    + "@media (prefers-reduced-motion:reduce){.ngf12-wheel,.ngf12-speed,.ngf12-shine,"
    + ".ngf-ludo-turn,.ngf-ludo-rolling,.ngf-ludo-confetti span{animation:none!important}}";
  (document.head || document.documentElement).appendChild(ngf12Style);

  /* --- Racing HD car showcase (canvas agadi, controls nachhune) --- */
  var ngfHdCar = document.createElement("div");
  ngfHdCar.id = "ngf-hd-car"; ngfHdCar.className = "ngf-hd-car";
  ngfHdCar.setAttribute("aria-hidden", "true");
  ngfHdCar.innerHTML = ngf12CarSvg()
    + '<span class="ngf-hd-car-badge">🏎 REAL HD · TURBO</span>';
  var ngf12RaceMissSince = 0;
  function ngfSyncHdCar() {
    var ctx16 = ngf16RaceCtx(); // v16: garage racing dialog bhitra matra
    var c = ctx16 ? ctx16.canvas : null;
    if (!c || !c.parentNode) { // dialog banda/homepage = turuntai remove
      if (ngfHdCar.isConnected) ngfHdCar.remove();

      ngf12RaceMissSince = 0; return;
    }
    ngf12RaceMissSince = 0;
    if (ngfHdCar.isConnected && ngfHdCar.nextElementSibling === c) return; // cheap no-op
    var dupes = document.querySelectorAll(".ngf-hd-car,#ngf-hd-car");
    for (var i = 0; i < dupes.length; i++) if (dupes[i] !== ngfHdCar) dupes[i].remove();
    c.parentNode.insertBefore(ngfHdCar, c); // garage/header showcase
  }

  /* --- Ludo --- */
  var ngfLudoBox = null, ngfLudoMissSince = 0, ngfLudoGesture = false;
  var ngfLudoSig = "", ngfLudoWinPresent = false, ngfLudoCapPresent = false;
  var ngfLudoLastAt = {}, ngfLudoDiceFace = 0;
  var ngfLudoBar = document.createElement("div");
  ngfLudoBar.id = "ngf-ludo-bar"; ngfLudoBar.className = "ngf-ludo-bar";
  var ngfLudoMuteBtn = document.createElement("button");
  ngfLudoMuteBtn.type = "button"; ngfLudoMuteBtn.id = "ngf-ludo-mute";
  ngfLudoBar.appendChild(ngfLudoMuteBtn);
  function ngfLudoMuteLabel() {
    var t = ngfRaceMuted ? "🔇 Ludo Sound Off" : "🔊 Ludo Sound On";
    if (ngfLudoMuteBtn.textContent !== t) ngfLudoMuteBtn.textContent = t;
  }
  ngfLudoMuteLabel();
  ngfLudoMuteBtn.onclick = function () { // mute racing sanga shared
    ngfRaceMuted = !ngfRaceMuted;
    try { localStorage.setItem("ngf_race_muted", ngfRaceMuted ? "1" : "0"); } catch (e) {}
    ngfLudoMuteLabel(); ngfRaceMuteLabel();
    if (ngfRaceMuted) ngfRaceEngineUpdate();
  };
  function ngf12AddClass(el, cls) {
    if (el && el.classList && !el.classList.contains(cls)) el.classList.add(cls);
  }
  function ngf12Audio() { // gesture pachhi matra caller le bolauchha
    if (ngfRaceMuted) return null;
    try {
      if (!ngfAC) ngfAC = new (window.AudioContext || window.webkitAudioContext)();
      if (ngfAC.state === "suspended") ngfAC.resume();
      return ngfAC;
    } catch (e) { return null; }
  }
  function ngf12Play(kind) {
    if (!ngfLudoGesture || ngfRaceMuted) return;
    var now = Date.now(), cool = kind === "win" ? 10000 : 1200;
    if (ngfLudoLastAt[kind] && now - ngfLudoLastAt[kind] < cool) return;
    var ac = ngf12Audio(); if (!ac) return;
    ngfLudoLastAt[kind] = now;
    try {
      ngf12SoundNotes(kind).forEach(function (nt) {
        var o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + nt[1];
        o.type = kind === "dice" ? "square" : "triangle"; o.frequency.value = nt[0];
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(kind === "win" ? 0.16 : 0.11, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + nt[2]);
        o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + nt[2] + 0.05);
      });
      if (kind === "dice" || kind === "capture") { // click/thud noise
        var len = Math.floor(ac.sampleRate * 0.12), buf = ac.createBuffer(1, len, ac.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
        var src = ac.createBufferSource(); src.buffer = buf;
        var f = ac.createBiquadFilter(); f.type = kind === "dice" ? "highpass" : "lowpass";
        f.frequency.value = kind === "dice" ? 1800 : 220;
        var g2 = ac.createGain(); g2.gain.value = 0.14;
        src.connect(f); f.connect(g2); g2.connect(ac.destination); src.start();
      }
    } catch (e) {}
  }
  function ngfLudoConfetti(box) { // win ma ekchoti, dedupe, pointer nachhune
    if (!box || box.querySelector(".ngf-ludo-confetti")) return;
    try { if (getComputedStyle(box).position === "static") box.style.position = "relative"; } catch (e) {}
    var c = document.createElement("div");
    c.className = "ngf-ludo-confetti"; c.setAttribute("aria-hidden", "true");
    ngf12ConfettiPieces(48).forEach(function (pc) {
      var sp = document.createElement("span");
      sp.style.left = pc.x + "%"; sp.style.width = pc.size + "px";
      sp.style.height = (pc.size + 5) + "px"; sp.style.background = pc.color;
      sp.style.animationDelay = pc.d + "s"; sp.style.transform = "rotate(" + pc.rot + "deg)";
      c.appendChild(sp);
    });
    box.appendChild(c);
    setTimeout(function () { if (c.isConnected) c.remove(); }, 3400);
  }
  function ngfFindLudoBox() {
    if (ngfLudoBox && ngfLudoBox.isConnected && ngfVisibleEl(ngfLudoBox)) return ngfLudoBox;
    ngfLudoBox = null;
    var els = document.querySelectorAll("h1,h2,h3,h4,button,div,span"), head = null;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest && el.closest("#ngf-root,.ngf-dialog-card,.ngf-bonus-pill,.ngf-hd-car")) continue;
      var t = ngfElText(el);
      if (t.length >= 4 && t.length <= 90 && ngf12IsLudoText(t) && ngfVisibleEl(el)) { head = el; break; }
    }
    if (!head) return null;
    // dialog container: ludo + game marker (tap token/roll/turn/top10)
    // + board/dice/token bhayeko sabaibhanda sano ancestor; homepage
    // games-list ko Ludo card ma lagdaina (marker/board chhaina).
    var up = head;
    for (var u = 0; u < 12 && up && up !== document.body; u++) {
      up = up.parentElement; if (!up || up === document.body) break;
      var txt = ngfElText(up);
      if (txt.length > 30000) break;
      var hasPlay = up.querySelector && up.querySelector(
        'canvas,[class*="board"],[class*="dice"],[class*="token"],[class*="pawn"]');
      if (hasPlay && txt.length >= 60
          && /tap a token|roll|dice|your turn|top\s*10|bonus\s*\+/i.test(txt)) {
        ngfLudoBox = up; return up;
      }
    }
    return null;
  }
  function ngfPolishLudo(box) {
    var diceEl = null, boardEl = null, i, els;
    els = box.querySelectorAll('canvas,[class*="board"],[id*="board"],[class*="Board"],table');
    var bestArea = 0;
    for (i = 0; i < els.length; i++) {
      if (els[i].closest && els[i].closest("#ngf-root,.ngf-dialog-card,.ngf-bonus-pill")) continue;
      if (!ngfVisibleEl(els[i])) continue;
      var r = els[i].getBoundingClientRect();
      if (r.width * r.height > bestArea) { bestArea = r.width * r.height; boardEl = els[i]; }
    }
    if (boardEl) ngf12AddClass(boardEl, "ngf-ludo-board");
    els = box.querySelectorAll('[class*="token"],[id*="token"],[class*="Token"],[class*="pawn"],[class*="piece"]');
    for (i = 0; i < els.length && i < 40; i++)
      if (ngfVisibleEl(els[i])) ngf12AddClass(els[i], "ngf-ludo-token");
    els = box.querySelectorAll('[class*="dice"],[id*="dice"],[class*="Dice"],button');
    var diceCount = 0;
    for (i = 0; i < els.length && diceCount < 8; i++) {
      var t = ngfElText(els[i]).slice(0, 60);
      var isDice = /dice/i.test(els[i].className + " " + els[i].id) || /roll|dice|🎲/.test(t.toLowerCase());
      if (isDice && ngfVisibleEl(els[i])
          && !(els[i].closest && els[i].closest("#ngf-root,.ngf-dialog-card,.ngf-bonus-pill,.ngf-ludo-bar"))) {
        ngf12AddClass(els[i], "ngf-ludo-dice"); diceCount++;
        if (!diceEl) diceEl = els[i];
      }
    }
    // turn indicator pulse; purano turn element bata class hataune
    els = box.querySelectorAll("div,span,p,button");
    var turnCount = 0;
    for (i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children && el.children.length > 3) continue;
      if (el.closest && el.closest("#ngf-root,.ngf-dialog-card,.ngf-bonus-pill,.ngf-ludo-bar")) continue;
      var tt = ngfElText(el);
      var isTurn = tt.length >= 4 && tt.length <= 90
        && /your turn|turn\s*:|playing now|waiting for/i.test(tt);
      if (isTurn && turnCount < 4 && ngfVisibleEl(el)) { ngf12AddClass(el, "ngf-ludo-turn"); turnCount++; }
      else if (el.classList && el.classList.contains("ngf-ludo-turn")) el.classList.remove("ngf-ludo-turn");
    }
    // mute bar inline (dice/board pachhi), dedupe, no pop-up
    var anchor = diceEl || boardEl;
    if (anchor && anchor.parentNode) {
      var dupes = document.querySelectorAll(".ngf-ludo-bar,#ngf-ludo-bar");
      for (i = 0; i < dupes.length; i++) if (dupes[i] !== ngfLudoBar) dupes[i].remove();
      if (ngfLudoBar.parentNode !== anchor.parentNode
          || ngfLudoBar.previousElementSibling !== anchor)
        anchor.parentNode.insertBefore(ngfLudoBar, anchor.nextSibling);
    }
    ngfLudoMuteLabel();
    return boardEl;
  }
  function ngfScanLudoEvents(box) { // leaf text event, transition matra
    var els = box.querySelectorAll("div,span,p,h1,h2,h3,h4,button");
    var win = false, cap = false, face = 0;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children && el.children.length > 3) continue;
      if (el.closest && el.closest("#ngf-root,.ngf-dialog-card,.ngf-bonus-pill,.ngf-ludo-bar")) continue;
      var t = ngfElText(el);
      if (t.length < 4 || t.length > 200) continue;
      var ev = ngf12LudoEvent(t);
      if (ev === "win") win = true;
      else if (ev === "capture") cap = true;
      if (!face) face = ngf12DiceFace(t);
    }
    if (win && !ngfLudoWinPresent) { ngf12Play("win"); ngfLudoConfetti(box); }
    if (cap && !ngfLudoCapPresent) {
      ngf12Play("capture");
      var toks = box.querySelectorAll(".ngf-ludo-token");
      for (var j = 0; j < toks.length; j++) ngf12AddClass(toks[j], "ngf-ludo-pop");
      setTimeout(function () {
        var ts = box.querySelectorAll(".ngf-ludo-pop");
        for (var k = 0; k < ts.length; k++) ts[k].classList.remove("ngf-ludo-pop");
      }, 700);
    }
    if (face && ngfLudoDiceFace && face !== ngfLudoDiceFace) ngf12Play("move");
    if (face) ngfLudoDiceFace = face;
    ngfLudoWinPresent = win; ngfLudoCapPresent = cap;
  }
  function ngfSyncLudo() {
    var box = ngfFindLudoBox();
    if (!box) { // 3s hysteresis
      if (ngfLudoBar.isConnected) {
        if (!ngfLudoMissSince) ngfLudoMissSince = Date.now();
        if (Date.now() - ngfLudoMissSince < 3000) return;
        ngfLudoBar.remove();
      }
      ngfLudoMissSince = 0; ngfLudoSig = ""; ngfLudoWinPresent = false;
      ngfLudoCapPresent = false; ngfLudoDiceFace = 0; return;
    }
    ngfLudoMissSince = 0;
    var sig = ngf5Hash(ngfElText(box).slice(0, 8000));
    // cheap no-op: text ustai + polish markers chha bhane DOM nachhune
    if (sig === ngfLudoSig && ngfLudoBar.isConnected
        && box.querySelector(".ngf-ludo-board,.ngf-ludo-dice,.ngf-ludo-token")) return;
    ngfLudoSig = sig;
    ngfPolishLudo(box);
    ngfScanLudoEvents(box);
  }
  document.addEventListener("pointerdown", function (e) {
    if (!ngfLudoBox || !ngfLudoBox.isConnected || !ngfLudoBox.contains(e.target)) return;
    ngfLudoGesture = true; // gesture pachhi matra sound
    var t = e.target;
    if (t.closest && t.closest(".ngf-ludo-bar")) return;
    var diceEl = t.closest && t.closest('.ngf-ludo-dice,[class*="dice"],[id*="dice"]');
    var txt = ((t && t.textContent) || "").trim().toLowerCase().slice(0, 60);
    if (diceEl || /roll|dice|🎲/.test(txt)) {
      ngf12Play("dice");
      if (diceEl) { ngf12AddClass(diceEl, "ngf-ludo-rolling");
        setTimeout(function () { diceEl.classList.remove("ngf-ludo-rolling"); }, 600); }
      return;
    }
    var tok = t.closest && t.closest('.ngf-ludo-token,[class*="token"],[class*="pawn"],[class*="piece"]');
    if (tok) { ngf12Play("move"); ngf12AddClass(tok, "ngf-ludo-pop");
      setTimeout(function () { tok.classList.remove("ngf-ludo-pop"); }, 700); }
  }, true);
  document.addEventListener("keydown", function () {
    if (ngfLudoBox && ngfLudoBox.isConnected) ngfLudoGesture = true;
  }, true);
  function ngfSyncV12() {
    if (document.hidden) return;
    ngfSyncHdCar(); ngfSyncLudo();
  }
  ngf18Every(ngfSyncV12, 2000);
  ngfSyncV12();



  /* ---------- 3g. v13: Racing REAL-HD advanced + HD sound ----------
     Additive matra: HD garage (selectable SVG car/color, localStorage),
     nitro meter+boost (Shift/button), speedometer HUD, lap/session
     timer+best (local), drift/speed particles, day/night+rain overlay,
     crash camera-shake, daily challenge card. Sound: layered engine
     (sub+growl+turbo whistle), gear shifts, nitro whoosh, drift
     screech, crash thud, countdown beeps, win fanfare, stereo pan
     steering, convolver-lite reverb. Mute shared ngf_race_muted,
     gesture pachhi matra. Canvas game logic/art/controls NO TOUCH;
     overlay pointer-events:none, explicit button matra pointer auto.
     Anti-blink: 1s sync, rect/text change bhaye matra DOM, dedupe,
     3s hysteresis, hidden-tab pause, reduced-motion respect.
     Satya limit: in-canvas car art ustai (garage/HUD/sound naya HD). */
  var ngf13Style = document.createElement("style"); ngf13Style.id = "ngf13-style";
  ngf13Style.textContent =
    ".ngf13-panel{display:block!important;max-width:min(640px,96%)!important;margin:8px auto!important;"
    + "background:linear-gradient(180deg,#0f172a,#111c33)!important;color:#f8fafc!important;"
    + "border:1px solid #f59e0b!important;border-radius:16px!important;padding:10px!important;"
    + "font-family:system-ui,Arial,sans-serif!important;box-sizing:border-box!important;"
    + "box-shadow:0 10px 28px rgba(2,6,23,.5),0 0 18px rgba(56,189,248,.25)!important}"
    + ".ngf13-title{font-weight:900!important;font-size:15px!important;color:#fde68a!important;text-align:center!important;margin:2px 0 8px!important}"
    + ".ngf13-row{display:flex!important;flex-wrap:wrap!important;gap:6px!important;justify-content:center!important;margin:6px 0!important}"
    + ".ngf13-btn{pointer-events:auto!important;background:#1e293b!important;color:#e2e8f0!important;"
    + "border:1px solid #475569!important;border-radius:999px!important;padding:7px 12px!important;"
    + "font-weight:800!important;font-size:13px!important;min-height:40px!important;cursor:pointer!important}"
    + ".ngf13-btn.on{background:linear-gradient(90deg,#f59e0b,#ef4444)!important;color:#fff!important;border-color:#fde68a!important}"
    + ".ngf13-nitro-btn{background:linear-gradient(90deg,#0284c7,#e879f9)!important;color:#fff!important;"
    + "border-color:#bae6fd!important;padding:10px 22px!important;font-size:15px!important;touch-action:none!important}"
    + ".ngf13-meter{height:14px!important;background:#020617!important;border:1px solid #38bdf8!important;"
    + "border-radius:999px!important;overflow:hidden!important;margin:6px 2px!important}"
    + ".ngf13-meter-fill{height:100%!important;width:100%;border-radius:999px!important;"
    + "background:linear-gradient(90deg,#0284c7,#22d3ee,#e879f9,#fde68a)!important}"
    + ".ngf13-stats{text-align:center!important;font-size:13px!important;font-weight:700!important;color:#cbd5e1!important;line-height:1.7!important}"
    + ".ngf13-challenge{text-align:center!important;font-size:13px!important;font-weight:800!important;color:#fde68a!important;"
    + "background:#1e293b!important;border:1px dashed #f59e0b!important;border-radius:12px!important;padding:7px!important;margin-top:8px!important}"
    + ".ngf13-hud{position:absolute;pointer-events:none!important;z-index:7!important;display:flex!important;"
    + "justify-content:space-between!important;align-items:flex-start!important;padding:8px!important;box-sizing:border-box!important}"
    + ".ngf13-speedo{background:rgba(2,6,23,.72)!important;color:#fff!important;border:2px solid #f59e0b!important;"
    + "border-radius:50%!important;width:92px!important;height:92px!important;display:flex!important;flex-direction:column!important;"
    + "align-items:center!important;justify-content:center!important;font-family:system-ui,Arial,sans-serif!important;"
    + "box-shadow:0 0 18px rgba(245,158,11,.55)!important}"
    + ".ngf13-speedo b{font-size:30px!important;line-height:1!important;color:#fde68a!important}"
    + ".ngf13-speedo span{font-size:10px!important;font-weight:800!important;color:#bae6fd!important}"
    + ".ngf13-hud-time{background:rgba(2,6,23,.72)!important;color:#fde68a!important;border:1px solid #38bdf8!important;"
    + "border-radius:12px!important;padding:6px 10px!important;font-weight:900!important;font-size:13px!important;"
    + "font-family:system-ui,Arial,sans-serif!important;text-align:right!important;line-height:1.5!important}"
    + ".ngf13-weather{position:absolute;pointer-events:none!important;z-index:6!important;border-radius:12px!important;overflow:hidden!important}"
    + ".ngf13-night{background:linear-gradient(180deg,rgba(2,6,40,.55),rgba(2,6,23,.25) 55%,rgba(0,0,0,.45)),"
    + "radial-gradient(ellipse at 50% 88%,rgba(254,240,138,.4),rgba(254,240,138,0) 55%)!important}"
    + ".ngf13-rain{background-image:repeating-linear-gradient(105deg,rgba(186,230,253,.0) 0 10px,"
    + "rgba(186,230,253,.45) 10px 11px,rgba(186,230,253,0) 11px 22px)!important;"
    + "background-size:120px 120px!important;animation:none!important;opacity:.5}"
    + "@keyframes ngf13Rain{to{background-position:-60px 120px}}"
    + ".ngf13-particles{position:absolute;pointer-events:none!important;z-index:6!important;overflow:hidden!important;border-radius:12px!important}"
    + ".ngf13-particles span{position:absolute!important;border-radius:50%!important;background:radial-gradient(circle,rgba(255,255,255,.85),rgba(255,255,255,0) 70%)!important;opacity:0!important}"
    + ".ngf13-particles.active span{animation:none!important;opacity:0!important}"
    + "@keyframes ngf13Drift{0%{opacity:0;transform:translate(0,0) scale(.6)}35%{opacity:.85}"
    + "100%{opacity:0;transform:translate(-70px,-26px) scale(1.9)}}"
    + ".ngf13-shake{animation:ngf13Shake .45s ease-in-out!important}"
    + "@keyframes ngf13Shake{0%,100%{transform:translate(0,0)}20%{transform:translate(-6px,3px)}"
    + "40%{transform:translate(6px,-3px)}60%{transform:translate(-4px,-2px)}80%{transform:translate(4px,2px)}}"
    + "@media (max-width:560px){.ngf13-speedo{width:72px!important;height:72px!important}"
    + ".ngf13-speedo b{font-size:23px!important}.ngf13-hud-time{font-size:11px!important}}"
    + "@media (prefers-reduced-motion:reduce){.ngf13-rain,.ngf13-particles.active span,.ngf13-shake{animation:none!important}}";
  (document.head || document.documentElement).appendChild(ngf13Style);

  /* state (localStorage persist) */
  function ngf13LsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function ngf13LsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  var ngf13CarId = ngf13Car(ngf13LsGet("ngf13_car", "bolt")).id;
  var ngf13ColorId = ngf13Color(ngf13LsGet("ngf13_color", "red")).id;
  var ngf13Mode = ngf13LsGet("ngf13_mode", "day") === "night" ? "night" : "day";
  var ngf13Rain = ngf13LsGet("ngf13_rain", "0") === "1";
  var ngf13Nitro = 100, ngf13Gesture = false, ngf13SteerDir = 0, ngf13SteerAt = 0;
  var ngf13SessionStart = 0, ngf13LapStart = 0, ngf13LastLap = 0;
  var ngf13Best = parseInt(ngf13LsGet("ngf13_best_lap_ms", "0"), 10) || 0;
  var ngf13Today = new Date().toISOString().slice(0, 10);
  var ngf13Challenge = ngf13ChallengeFor(ngf13Today);
  var ngf13Prog = { nitroUses: 0, topKmh: 0, laps: 0 };
  try { var _p = JSON.parse(ngf13LsGet("ngf13_prog_" + ngf13Today, "{}"));
    ngf13Prog.nitroUses = +_p.nitroUses || 0; ngf13Prog.topKmh = +_p.topKmh || 0;
    ngf13Prog.laps = +_p.laps || 0; } catch (e) {}
  function ngf13SaveProg() { ngf13LsSet("ngf13_prog_" + ngf13Today, JSON.stringify(ngf13Prog)); }

  /* DOM: panel (explicit buttons) + HUD/weather/particles overlays */
  var ngf13Panel = document.createElement("div");
  ngf13Panel.id = "ngf13-panel"; ngf13Panel.className = "ngf13-panel";
  ngf13Panel.innerHTML = '<div class="ngf13-title">🏎 HD GARAGE · REAL HD</div>'
    + '<div class="ngf13-row" id="ngf13-cars"></div>'
    + '<div class="ngf13-row" id="ngf13-colors"></div>'
    + '<div class="ngf13-meter" aria-label="Nitro meter"><div class="ngf13-meter-fill" id="ngf13-nitro-fill"></div></div>'
    + '<div class="ngf13-row">'
    + '<button type="button" class="ngf13-btn ngf13-nitro-btn" id="ngf13-nitro-btn">🔥 NITRO (Shift)</button>'
    + '<button type="button" class="ngf13-btn" id="ngf13-count-btn">🏁 Countdown</button>'
    + '<button type="button" class="ngf13-btn" id="ngf13-lap-btn">⏱ Lap</button>'
    + '<button type="button" class="ngf13-btn" id="ngf13-mode-btn"></button>'
    + '<button type="button" class="ngf13-btn" id="ngf13-rain-btn"></button></div>'
    + '<div class="ngf13-stats" id="ngf13-stats"></div>'
    + '<div class="ngf13-challenge" id="ngf13-challenge"></div>';
  var ngf13Hud = document.createElement("div");
  ngf13Hud.id = "ngf13-hud"; ngf13Hud.className = "ngf13-hud"; ngf13Hud.setAttribute("aria-hidden", "true");
  ngf13Hud.innerHTML = '<div class="ngf13-speedo"><b id="ngf13-kmh">0</b><span>km/h</span>'
    + '<span id="ngf13-gear">GEAR 1</span></div>'
    + '<div class="ngf13-hud-time"><div id="ngf13-time">⏱ 0:00.00</div><div id="ngf13-best"></div></div>';
  var ngf13Weather = document.createElement("div");
  ngf13Weather.id = "ngf13-weather"; ngf13Weather.className = "ngf13-weather";
  ngf13Weather.setAttribute("aria-hidden", "true");
  var ngf13Parts = document.createElement("div");
  ngf13Parts.id = "ngf13-particles"; ngf13Parts.className = "ngf13-particles";
  ngf13Parts.setAttribute("aria-hidden", "true");
  ngf13Particles(24).forEach(function (pc) {
    var sp = document.createElement("span");
    sp.style.left = pc.x + "%"; sp.style.top = pc.y + "%";
    sp.style.width = pc.size + "px"; sp.style.height = pc.size + "px";
    sp.style.animationDelay = pc.d + "s"; ngf13Parts.appendChild(sp);
  });

  /* --- HD sound: layered engine + reverb + pan (gesture, mute shared) --- */
  var ngf13AudioNodes = null, ngf13Gear = 1, ngf13LastScreech = 0, ngf13WinPresent = false;
  function ngf13Impulse(ac) { // convolver-lite reverb impulse
    var len = Math.floor(ac.sampleRate * 0.35), buf = ac.createBuffer(2, len, ac.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    return buf;
  }
  function ngf13EnsureAudio() {
    if (!ngf13Gesture || ngfRaceMuted) return null;
    var ac = ngfRaceAudio(); if (!ac) return null; // v11 engine pani start
    if (ngf13AudioNodes) return ac;
    try {
      var master = ac.createGain(); master.gain.value = 0.9;
      var pan = ac.createStereoPanner ? ac.createStereoPanner() : null;
      var conv = ac.createConvolver(); conv.buffer = ngf13Impulse(ac);
      var wet = ac.createGain(); wet.gain.value = 0.14;
      var dry = ac.createGain(); dry.gain.value = 0.86;
      master.connect(dry); dry.connect(ac.destination);
      master.connect(conv); conv.connect(wet); wet.connect(ac.destination);
      var input = master;
      if (pan) { pan.connect(master); input = pan; }
      // sub + growl + turbo whistle layers
      var sub = ac.createOscillator(); sub.type = "sine";
      var subG = ac.createGain(); subG.gain.value = 0;
      var growl = ac.createOscillator(); growl.type = "sawtooth";
      var growlF = ac.createBiquadFilter(); growlF.type = "bandpass"; growlF.frequency.value = 420; growlF.Q.value = 2.2;
      var growlG = ac.createGain(); growlG.gain.value = 0;
      var turbo = ac.createOscillator(); turbo.type = "sine";
      var turboG = ac.createGain(); turboG.gain.value = 0;
      sub.connect(subG); subG.connect(input);
      growl.connect(growlF); growlF.connect(growlG); growlG.connect(input);
      turbo.connect(turboG); turboG.connect(input);
      sub.start(); growl.start(); turbo.start();
      ngf13AudioNodes = { master: master, pan: pan, sub: sub, subG: subG,
        growl: growl, growlF: growlF, growlG: growlG, turbo: turbo, turboG: turboG };
    } catch (e) { ngf13AudioNodes = null; }
    return ac;
  }
  function ngf13Tone(freq, dur, vol, type, delay) {
    var ac = ngf13EnsureAudio(); if (!ac) return;
    try {
      var o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + (delay || 0);
      o.type = type || "sine"; o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ngf13AudioNodes ? ngf13AudioNodes.master : ac.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) {}
  }
  function ngf13Whoosh() { // nitro whoosh: noise highpass sweep mathi
    var ac = ngf13EnsureAudio(); if (!ac) return;
    try {
      var len = Math.floor(ac.sampleRate * 0.7), buf = ac.createBuffer(1, len, ac.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / len);
      var src = ac.createBufferSource(); src.buffer = buf;
      var f = ac.createBiquadFilter(); f.type = "highpass";
      f.frequency.setValueAtTime(500, ac.currentTime);
      f.frequency.exponentialRampToValueAtTime(5200, ac.currentTime + 0.55);
      var g = ac.createGain(); g.gain.value = 0.22;
      src.connect(f); f.connect(g);
      g.connect(ngf13AudioNodes ? ngf13AudioNodes.master : ac.destination); src.start();
    } catch (e) {}
  }
  function ngf13Screech() { // drift screech, throttled
    if (Date.now() - ngf13LastScreech < 900) return; ngf13LastScreech = Date.now();
    ngfRaceNoise(0.4, 2900, 0.1); ngf13Tone(1450, 0.32, 0.035, "sawtooth", 0);
  }
  function ngf13CrashThud() { // low sine drop + v11 noise thud
    try { var ac = ngf13EnsureAudio(); if (!ac) return;
      var o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime;
      o.type = "sine"; o.frequency.setValueAtTime(120, t0);
      o.frequency.exponentialRampToValueAtTime(38, t0 + 0.45);
      g.gain.setValueAtTime(0.5, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);
      o.connect(g); g.connect(ngf13AudioNodes ? ngf13AudioNodes.master : ac.destination);
      o.start(t0); o.stop(t0 + 0.55);
    } catch (e) {}
  }
  function ngf13Countdown() { // 3-2-1 beeps + GO, timer reset
    ngf13Gesture = true; ngf13EnsureAudio();
    [440, 440, 440].forEach(function (f, i) { ngf13Tone(f, 0.22, 0.18, "square", i * 0.65); });
    ngf13Tone(880, 0.55, 0.22, "square", 1.95);
    setTimeout(function () {
      ngf13SessionStart = Date.now(); ngf13LapStart = Date.now(); ngf13LastLap = 0;
    }, 1950);
  }
  function ngf13Fanfare() { // win fanfare (gesture + mute shared)
    if (!ngf13Gesture || ngfRaceMuted) return;
    ngf12SoundNotes("win").forEach(function (nt) { ngf13Tone(nt[0], nt[2], 0.16, "triangle", nt[1]); });
    ngf13Tone(1319, 0.6, 0.12, "triangle", 0.9);
  }
  function ngf13AudioTick() { // layered engine follow + gear shift + pan
    var n = ngf13AudioNodes; if (!n || !ngfAC) return;
    var t = ngfAC.currentTime;
    var fr = ngf13EngineFreq(ngfRaceSpeed, ngfRaceAccel, ngf13NitroOn);
    var on = !ngfRaceMuted && !!ngfRaceCanvas;
    n.sub.frequency.setTargetAtTime(fr / 2, t, 0.08);
    n.subG.gain.setTargetAtTime(on ? 0.05 + ngfRaceSpeed * 0.05 : 0, t, 0.12);
    n.growl.frequency.setTargetAtTime(fr * 1.5, t, 0.06);
    n.growlF.frequency.setTargetAtTime(320 + ngfRaceSpeed * 1400, t, 0.1);
    n.growlG.gain.setTargetAtTime(on ? 0.018 + ngfRaceSpeed * 0.035 : 0, t, 0.12);
    n.turbo.frequency.setTargetAtTime(1800 + ngfRaceSpeed * 3400 + (ngf13NitroOn ? 1600 : 0), t, 0.09);
    n.turboG.gain.setTargetAtTime(on ? 0.004 + ngfRaceSpeed * 0.012 + (ngf13NitroOn ? 0.02 : 0) : 0, t, 0.12);
    if (n.pan) { var dir = (Date.now() - ngf13SteerAt < 700) ? ngf13SteerDir : 0;
      n.pan.pan.setTargetAtTime(ngf13PanFor(dir), t, 0.08); }
    var gear = ngf13GearFor(ngfRaceSpeed);
    if (gear !== ngf13Gear) { // gear shift clunk + blip
      var upShift = gear > ngf13Gear; ngf13Gear = gear;
      if (on && ngfRaceSpeed > 0.08) { ngfRaceNoise(0.09, 700, 0.14, "bandpass");
        ngf13Tone(upShift ? 660 : 440, 0.1, 0.05, "square", 0); }
    }
  }

  /* --- garage render (selection change ma matra DOM) --- */
  function ngf13RenderGarage() {
    var car = ngf13Car(ngf13CarId), col = ngf13Color(ngf13ColorId);
    ngfHdCar.innerHTML = ngf13CarSvg(car.id, col.id)
      + '<span class="ngf-hd-car-badge">🏎 ' + car.name + " · " + car.tag + "</span>";
    var carsBox = ngf13Panel.querySelector("#ngf13-cars");
    carsBox.innerHTML = "";
    NGF13_CARS.forEach(function (c) {
      var b = document.createElement("button"); b.type = "button";
      b.className = "ngf13-btn" + (c.id === ngf13CarId ? " on" : "");
      b.textContent = "🏎 " + c.name; b.setAttribute("aria-pressed", c.id === ngf13CarId ? "true" : "false");
      b.onclick = function () { ngf13Gesture = true; ngf13CarId = c.id;
        ngf13LsSet("ngf13_car", c.id); ngf13RenderGarage(); ngf13Tone(720, 0.12, 0.08, "triangle", 0); };
      carsBox.appendChild(b);
    });
    var colBox = ngf13Panel.querySelector("#ngf13-colors");
    colBox.innerHTML = "";
    NGF13_COLORS.forEach(function (c) {
      var b = document.createElement("button"); b.type = "button";
      b.className = "ngf13-btn" + (c.id === ngf13ColorId ? " on" : "");
      b.textContent = c.name; b.setAttribute("aria-pressed", c.id === ngf13ColorId ? "true" : "false");
      b.onclick = function () { ngf13Gesture = true; ngf13ColorId = c.id;
        ngf13LsSet("ngf13_color", c.id); ngf13RenderGarage(); ngf13Tone(840, 0.12, 0.08, "triangle", 0); };
      colBox.appendChild(b);
    });
    ngf13RenderToggles();
  }
  function ngf13RenderToggles() {
    var mb = ngf13Panel.querySelector("#ngf13-mode-btn");
    var mt = ngf13Mode === "night" ? "☀️ Day" : "🌙 Night";
    if (mb.textContent !== mt) mb.textContent = mt;
    mb.classList.toggle("on", ngf13Mode === "night");
    var rb = ngf13Panel.querySelector("#ngf13-rain-btn");
    var rt = ngf13Rain ? "🌧 Rain Off" : "🌧 Rain On";
    if (rb.textContent !== rt) rb.textContent = rt;
    rb.classList.toggle("on", ngf13Rain);
    var cls = "ngf13-weather" + (ngf13Mode === "night" ? " ngf13-night" : "")
      + (ngf13Rain ? " ngf13-rain" : "");
    if (ngf13Weather.className !== cls) ngf13Weather.className = cls;
    ngf13Weather.style.display = (ngf13Mode === "night" || ngf13Rain) ? "block" : "none";
  }
  ngf13RenderGarage();
  ngf13Panel.querySelector("#ngf13-mode-btn").onclick = function () {
    ngf13Gesture = true;
    var nx = ngf13WeatherNext(ngf13Mode, ngf13Rain); ngf13Mode = nx.mode;
    ngf13LsSet("ngf13_mode", ngf13Mode); ngf13RenderToggles();
  };
  ngf13Panel.querySelector("#ngf13-rain-btn").onclick = function () {
    ngf13Gesture = true; ngf13Rain = !ngf13Rain;
    ngf13LsSet("ngf13_rain", ngf13Rain ? "1" : "0"); ngf13RenderToggles();
  };
  ngf13Panel.querySelector("#ngf13-count-btn").onclick = ngf13Countdown;
  ngf13Panel.querySelector("#ngf13-lap-btn").onclick = function () {
    ngf13Gesture = true;
    if (!ngf13LapStart) { ngf13SessionStart = Date.now(); ngf13LapStart = Date.now(); return; }
    var lap = Date.now() - ngf13LapStart;
    if (lap < 3000) return; // galti double-tap
    ngf13LastLap = lap; ngf13LapStart = Date.now();
    ngf13Best = ngf13BestLap(ngf13Best, lap);
    ngf13LsSet("ngf13_best_lap_ms", ngf13Best);
    ngf13Prog.laps++; ngf13SaveProg(); ngf13Tone(1047, 0.18, 0.12, "triangle", 0);
  };

  /* --- nitro input: Shift key + hold button --- */
  function ngf13NitroSet(on) {
    if (on && !ngf13NitroOn) {
      if (ngf13Nitro < 8) return; // khali meter ma boost chhaina
      ngf13Gesture = true; ngf13EnsureAudio(); ngf13Whoosh();
      ngf13Prog.nitroUses++; ngf13SaveProg();
      if (!ngf13SessionStart) { ngf13SessionStart = Date.now(); ngf13LapStart = Date.now(); }
    }
    ngf13NitroOn = !!on && ngf13Nitro > 0;
    ngfRaceEngineUpdate();
  }
  var ngf13NitroBtn = ngf13Panel.querySelector("#ngf13-nitro-btn");
  ngf13NitroBtn.addEventListener("pointerdown", function (e) { e.preventDefault(); ngf13NitroSet(true); });
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
    ngf13NitroBtn.addEventListener(ev, function () { ngf13NitroSet(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (!ngfRaceCanvas) return;
    ngf13Gesture = true;
    if (e.key === "Shift" && !e.repeat) ngf13NitroSet(true);
    var k = String(e.key || "").toLowerCase();
    if (k === "arrowleft" || k === "a") { ngf13SteerDir = -1; ngf13SteerAt = Date.now();
      if (ngfRaceSpeed > 0.45) { ngf13Screech(); ngf13DriftFx(); } }
    if (k === "arrowright" || k === "d") { ngf13SteerDir = 1; ngf13SteerAt = Date.now();
      if (ngfRaceSpeed > 0.45) { ngf13Screech(); ngf13DriftFx(); } }
    if ((k === "arrowup" || k === "w") && !ngf13SessionStart) {
      ngf13SessionStart = Date.now(); ngf13LapStart = Date.now(); }
  }, true);
  document.addEventListener("keyup", function (e) {
    if (e.key === "Shift") ngf13NitroSet(false);
  }, true);
  document.addEventListener("pointerdown", function (e) {
    if (!ngfRaceCanvas) return;
    ngf13Gesture = true; ngf13EnsureAudio();
    var txt = ((e.target && e.target.textContent) || "").trim().toLowerCase().slice(0, 40);
    if (/◀|⬅|left/.test(txt)) { ngf13SteerDir = -1; ngf13SteerAt = Date.now();
      if (ngfRaceSpeed > 0.45) { ngf13Screech(); ngf13DriftFx(); } }
    if (/▶|➡|right/.test(txt)) { ngf13SteerDir = 1; ngf13SteerAt = Date.now();
      if (ngfRaceSpeed > 0.45) { ngf13Screech(); ngf13DriftFx(); } }
  }, true);
  var ngf13DriftTimer = null;
  function ngf13DriftFx() { return; } // v18 particles REMOVED

  /* --- HUD tick 100ms: text/style change bhaye matra DOM --- */
  var ngf13LastHud = {}, ngf13ParsedKmh = 0;
  function ngf13SetText(id, v) {
    if (ngf13LastHud[id] === v) return; ngf13LastHud[id] = v;
    var el = ngf13Hud.querySelector("#" + id) || ngf13Panel.querySelector("#" + id);
    if (el) el.textContent = v;
  }
  ngf18Every(function () {
    if (document.hidden || !ngfRaceCanvas) return;
    ngf13Nitro = ngf13NitroStep(ngf13Nitro, ngf13NitroOn, 0.25);
    if (ngf13NitroOn && ngf13Nitro <= 0) ngf13NitroSet(false);
    if (ngf13NitroOn) { ngfRaceSpeed = Math.min(1, ngfRaceSpeed + 0.05); ngf13DriftFx(); }
    var kmh = ngf13SpeedKmh(ngfRaceSpeed, ngf13NitroOn, ngf13ParsedKmh);
    if (kmh > ngf13Prog.topKmh) { ngf13Prog.topKmh = kmh; ngf13SaveProg(); }
    ngf13SetText("ngf13-kmh", String(kmh));
    ngf13SetText("ngf13-gear", "GEAR " + ngf13GearFor(ngfRaceSpeed) + (ngf13NitroOn ? " 🔥" : ""));
    var elapsed = ngf13SessionStart ? Date.now() - ngf13SessionStart : 0;
    ngf13SetText("ngf13-time", "⏱ " + ngf13FmtTime(elapsed));
    ngf13SetText("ngf13-best", "🏆 Best " + (ngf13Best ? ngf13FmtTime(ngf13Best) : "—"));
    var fill = ngf13Panel.querySelector("#ngf13-nitro-fill");
    var w = Math.round(ngf13Nitro) + "%";
    if (fill && fill.style.width !== w) fill.style.width = w;
    var prog = ngf13Prog[ngf13Challenge.key] || 0;
    var done = prog >= ngf13Challenge.goal;
    ngf13SetText("ngf13-stats", "🏎 " + ngf13Car(ngf13CarId).name + " · 🔥 Nitro "
      + Math.round(ngf13Nitro) + "% · ⏱ Lap " + (ngf13LastLap ? ngf13FmtTime(ngf13LastLap) : "—")
      + " · 🏆 Best " + (ngf13Best ? ngf13FmtTime(ngf13Best) : "—")
      + (ngfRaceMuted ? " · 🔇 Muted" : " · 🔊 HD Sound"));
    ngf13SetText("ngf13-challenge", "🎯 Daily Challenge: " + ngf13Challenge.text
      + " — " + Math.min(prog, ngf13Challenge.goal) + "/" + ngf13Challenge.goal
      + (done ? " ✅ Done!" : ""));
    ngf13AudioTick();
  }, 250);

  /* --- sync 1s: placement/dedupe/hysteresis/crash/win scan --- */
  var ngf13MissSince = 0, ngf13RectKey = "", ngf13CrashPresent = false;
  function ngf13Place(el, parent, r, pr) {
    if (el.parentNode !== parent) parent.appendChild(el);
    el.style.left = (r.left - pr.left + parent.scrollLeft) + "px";
    el.style.top = (r.top - pr.top + parent.scrollTop) + "px";
    el.style.width = r.width + "px"; el.style.height = r.height + "px";
  }
  function ngfSyncV13() {
    if (document.hidden) return;
    var ctx16 = ngf16RaceCtx(); // v16: panel/HUD dialog bhitra matra
    var c = ctx16 ? ctx16.canvas : null;
    if (!c || !c.parentNode) { // dialog chhaina = turuntai remove
      if (ngf13Panel.isConnected || ngf13Hud.isConnected) {
        [ngf13Panel, ngf13Hud, ngf13Weather, ngf13Parts].forEach(function (el) {
          if (el.isConnected) el.remove(); });
      }
      ngf13MissSince = 0; ngf13RectKey = ""; ngf13ParsedKmh = 0;
      ngf13CrashPresent = false; ngf13WinPresent = false;
      if (ngf13NitroOn) ngf13NitroSet(false);
      return;
    }
    ngf13MissSince = 0;
    var dupes = document.querySelectorAll(".ngf13-panel,.ngf13-hud,.ngf13-weather,.ngf13-particles");
    for (var i = 0; i < dupes.length; i++)
      if ([ngf13Panel, ngf13Hud, ngf13Weather, ngf13Parts].indexOf(dupes[i]) === -1) dupes[i].remove();
    // panel race-bar pachhi inline (garage/HUD controls, pop-up hoina)
    var anchor = (ngfRaceBar.isConnected && ngfRaceBar.parentNode === c.parentNode) ? ngfRaceBar : c;
    if (ngf13Panel.parentNode !== c.parentNode || ngf13Panel.previousElementSibling !== anchor)
      c.parentNode.insertBefore(ngf13Panel, anchor.nextSibling);
    var parent = c.parentNode, r = c.getBoundingClientRect(), pr = parent.getBoundingClientRect();
    try { if (getComputedStyle(parent).position === "static") parent.style.position = "relative"; } catch (e) {}
    var key = [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)].join(",");
    if (key !== ngf13RectKey || !ngf13Hud.isConnected) { // rect change ma matra
      ngf13RectKey = key;
      ngf13Place(ngf13Weather, parent, r, pr);
      ngf13Place(ngf13Parts, parent, r, pr);
      ngf13Place(ngf13Hud, parent, r, pr);
    }
    // game text: real speed + crash shake/thud + finish fanfare (transition)
    var up = c, txt = "";
    for (var u = 0; u < 6 && up && up !== document.body; u++) {
      txt = ngfElText(up); if (txt.length > 40 && txt.length < 4000) break;
      up = up.parentElement;
    }
    ngf13ParsedKmh = ngf13ParseKmh(txt);
    var crash = ngf11IsCrashText(txt);
    if (crash && !ngf13CrashPresent) {
      ngf13CrashThud();
      if (!c.classList.contains("ngf13-shake")) { c.classList.add("ngf13-shake");
        setTimeout(function () { c.classList.remove("ngf13-shake"); }, 500); }
    }
    ngf13CrashPresent = crash;
    var fin = ngf13IsFinishText(txt);
    if (fin && !ngf13WinPresent) ngf13Fanfare();
    ngf13WinPresent = fin;
  }
  ngf18Every(ngfSyncV13, 2000);
  ngfSyncV13();


  /* ---------- 3h. v14: IN-RACE HD layer ----------
     Dfn screenshot fix: race fullscreen huda HD garage tala dekhidaina,
     blocky yellow car ustai dekhiyo. Aba race ACTIVE bhaye (POS/NITRO/
     BRAKE/Pumpkin Pass/GO HUD wa fullscreen canvas) fixed pointer-safe
     overlay: detailed rear-view HD car (v13 selected car/color) game
     car mathi lower-center, steer tilt, nitro flame + speed lines,
     speedometer top-right, nitro meter bottom-center (BRAKE/NITRO
     button nachhopne), night tint v13 mode anusar. Race sakiye/menu
     ma hide. Honest: overlay car le blocky car visually chhopchha,
     game physics/art/logic ustai. Anti-blink: 700ms check, show
     immediate, hide 2-miss hysteresis, dedupe, text/transform
     change-only, hidden-tab pause, reduced-motion respect. */
  var ngf14Style = document.createElement("style"); ngf14Style.id = "ngf14-style";
  ngf14Style.textContent =
    "#ngf14-race{position:fixed!important;inset:0!important;pointer-events:none!important;"
    + "z-index:99990!important;overflow:hidden!important;font-family:system-ui,Arial,sans-serif!important}"
    + "#ngf14-tint{position:absolute!important;inset:0!important;pointer-events:none!important;display:none}"
    + "#ngf14-race.night #ngf14-tint{display:block!important;"
    + "background:linear-gradient(180deg,rgba(2,6,40,.5),rgba(2,6,23,.18) 55%,rgba(0,0,0,.4)),"
    + "radial-gradient(ellipse at 50% 82%,rgba(254,240,138,.35),rgba(254,240,138,0) 55%)!important}"
    + "#ngf14-car{position:absolute!important;left:50%!important;pointer-events:none!important;"
    + "transform:translateX(-50%);transform-origin:50% 85%;will-change:transform;"
    + "filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))!important;line-height:0!important}"
    + "#ngf14-car svg{width:100%!important;height:auto!important;display:block!important}"
    + "#ngf14-car .ngf14-flame{opacity:0;transition:opacity .15s}"
    + "#ngf14-race.nitro #ngf14-car .ngf14-flame{opacity:1}"
    + ".ngf14-line{position:absolute!important;height:4px!important;border-radius:999px!important;"
    + "pointer-events:none!important;opacity:0!important;"
    + "background:linear-gradient(90deg,rgba(56,189,248,0),#bae6fd,rgba(56,189,248,0))!important}"
    + "#ngf14-race.nitro .ngf14-line,#ngf14-race.fast .ngf14-line{"
    + "animation:none!important;opacity:.85!important}"
    + "@keyframes ngf14Lines{0%{opacity:0;transform:translateY(-30px)}35%{opacity:.9}"
    + "100%{opacity:0;transform:translateY(120px)}}"
    + "#ngf14-speedo{position:absolute!important;right:8px!important;pointer-events:none!important;"
    + "width:78px!important;height:78px!important;border-radius:50%!important;"
    + "background:rgba(2,6,23,.72)!important;border:2px solid #f59e0b!important;color:#fff!important;"
    + "display:flex!important;flex-direction:column!important;align-items:center!important;"
    + "justify-content:center!important;box-shadow:0 0 18px rgba(245,158,11,.55)!important}"
    + "#ngf14-speedo b{font-size:25px!important;line-height:1!important;color:#fde68a!important}"
    + "#ngf14-speedo span{font-size:9px!important;font-weight:800!important;color:#bae6fd!important}"
    + "#ngf14-nitrobar{position:absolute!important;left:50%!important;bottom:12px!important;"
    + "transform:translateX(-50%);width:min(36vw,220px)!important;pointer-events:none!important;"
    + "background:rgba(2,6,23,.72)!important;border:1px solid #38bdf8!important;border-radius:999px!important;"
    + "padding:5px 8px 7px!important;box-sizing:border-box!important}"
    + "#ngf14-nitrobar span{display:block!important;text-align:center!important;font-size:9px!important;"
    + "font-weight:900!important;color:#bae6fd!important;letter-spacing:1px!important}"
    + "#ngf14-nitro-track{height:9px!important;background:#020617!important;border-radius:999px!important;overflow:hidden!important}"
    + "#ngf14-nitro-fill{height:100%;width:100%;border-radius:999px!important;"
    + "background:linear-gradient(90deg,#0284c7,#22d3ee,#e879f9,#fde68a)!important}"
    + "#ngf14-badge{position:absolute!important;left:8px!important;top:64px!important;pointer-events:none!important;"
    + "background:linear-gradient(90deg,#f59e0b,#ef4444)!important;color:#fff!important;font-weight:900!important;"
    + "font-size:11px!important;padding:4px 9px!important;border-radius:999px!important;"
    + "box-shadow:0 2px 10px rgba(0,0,0,.45)!important}"
    + "@media (max-width:560px){#ngf14-speedo{width:66px!important;height:66px!important}"
    + "#ngf14-speedo b{font-size:21px!important}#ngf14-badge{top:58px!important;font-size:10px!important}}"
    + "@media (prefers-reduced-motion:reduce){#ngf14-race.nitro .ngf14-line,"
    + "#ngf14-race.fast .ngf14-line{animation:none!important;opacity:0!important}}";
  (document.head || document.documentElement).appendChild(ngf14Style);

  var ngf14Root = document.createElement("div");
  ngf14Root.id = "ngf14-race"; ngf14Root.setAttribute("aria-hidden", "true");
  ngf14Root.innerHTML = '<div id="ngf14-tint"></div>'
    + '<div id="ngf14-badge">🏎 REAL HD</div>'
    + '<div id="ngf14-car"></div>'
    + '<div id="ngf14-speedo"><b id="ngf14-kmh">0</b><span>km/h</span>'
    + '<span id="ngf14-gear">GEAR 1</span></div>'
    + '<div id="ngf14-nitrobar"><span>🔥 NITRO</span>'
    + '<div id="ngf14-nitro-track"><div id="ngf14-nitro-fill"></div></div></div>';
  ngf14SpeedLines(16).forEach(function (ln) {
    var sp = document.createElement("span"); sp.className = "ngf14-line";
    sp.style.top = ln.top + "%"; sp.style.width = ln.len + "px";
    if (ln.side === "l") sp.style.left = "4%"; else sp.style.right = "4%";
    sp.style.animationDelay = ln.d + "s";
    ngf14Root.appendChild(sp);
  });
  var ngf14Active = false, ngf14Miss = 0, ngf14CarKey = "", ngf14BoxKey = "";
  var ngf14NitroHeld = false, ngf14BrakeHeld = false, ngf14Speed01 = 0;
  var ngf14LastKmh = "", ngf14LastGear = "", ngf14LastFill = "", ngf14LastTf = "";
  function ngf14ReducedMotion() {
    try { return matchMedia("(prefers-reduced-motion: reduce)").matches; }
    catch (e) { return false; }
  }
  function ngf14ScanText(dialog) { // v16: dialog bhitra visible leaf matra
    if (!dialog) return "";
    var els = dialog.querySelectorAll("div,span,button,h1,h2,h3,p"), out = [];
    for (var i = 0; i < els.length && i < 3000; i++) {
      var el = els[i];
      if (el.children && el.children.length > 2) continue;
      if (el.closest && el.closest("#ngf-root,#ngf14-race,.ngf13-panel,.ngf13-hud,"
          + ".ngf-hd-car,.ngf-race-bar,.ngf-dialog-card,.ngf-bonus-pill")) continue;
      if (!ngfVisibleEl(el)) continue; // lukeko HUD le trigger nagaros
      var t = ngfElText(el);
      if (t.length < 2 || t.length > 90) continue;
      if (/pos|nitro|n2o|brake|pumpkin|go\s*!|km\/h|career|quick race|time trial|garage|finish|game over/i.test(t))
        out.push(t);
      if (out.length >= 24) break;
    }
    return out.join(" | ");
  }
  function ngf14CanvasRatio() {
    var cvs = document.querySelectorAll("canvas"), best = 0;
    var vp = Math.max(1, innerWidth * innerHeight);
    for (var i = 0; i < cvs.length; i++) {
      if (!ngfVisibleEl(cvs[i])) continue;
      var r = cvs[i].getBoundingClientRect();
      if (r.width >= 160 && r.height >= 120)
        best = Math.max(best, r.width * r.height / vp);
    }
    return best;
  }
  function ngf14ApplyBox() {
    var box = ngf14CarBox(innerWidth, innerHeight);
    var key = box.wPct + "," + box.maxW + "," + box.bottomPct + "," + box.speedoTop
      + "," + innerWidth + "x" + innerHeight;
    if (key === ngf14BoxKey) return; ngf14BoxKey = key;
    var car = ngf14Root.querySelector("#ngf14-car");
    car.style.width = "min(" + box.wPct + "vw," + box.maxW + "px)";
    car.style.bottom = box.bottomPct + "vh";
    ngf14Root.querySelector("#ngf14-speedo").style.top = box.speedoTop + "px";
  }
  function ngf14RenderCar() { // selected v13 car/color change ma matra
    var key = ngf13CarId + "|" + ngf13ColorId;
    if (key === ngf14CarKey) return; ngf14CarKey = key;
    ngf14Root.querySelector("#ngf14-car").innerHTML =
      ngf14RearCarSvg(ngf13CarId, ngf13ColorId);
  }
  function ngfSyncV14() {
    if (document.hidden) return;
    var ctx16 = ngf16RaceCtx();
    var cr = ctx16 ? ctx16.canvas.getBoundingClientRect() : null;
    var active = !!ctx16 && ngf16RaceGate(ngf14ScanText(ctx16.dialog), {
      dialog: true, canvasW: cr.width, canvasH: cr.height,
      vw: innerWidth, vh: innerHeight });
    if (!active) { // v16: inactive = node turuntai REMOVE (opacity hoina)
      ngf14Miss = 0; ngf14Active = false; ngf14Speed01 = 0;
      ngf14NitroHeld = false; ngf14BrakeHeld = false;
      if (ngf14Root.isConnected) ngf14Root.remove();
      return;
    }
    ngf14Miss = 0;
    var dupes = document.querySelectorAll("#ngf14-race");
    for (var i = 0; i < dupes.length; i++)
      if (dupes[i] !== ngf14Root) dupes[i].remove(); // dedupe
    if (!ngf14Root.isConnected) document.body.appendChild(ngf14Root);
    ngf14Active = true;
    ngf14ApplyBox(); ngf14RenderCar();
    ngf14Root.classList.toggle("night", ngf13Mode === "night");
  }
  ngf18Every(ngfSyncV14, 500); // v18 race gate, click instant
  // dialog banda/Escape/homepage click pachhi turuntai check
  document.addEventListener("click", function () {
    setTimeout(function () { ngfSyncV14(); ngfSyncHdCar(); ngfSyncV13(); ngfSyncRaceHd(); }, 30);
    setTimeout(ngfSyncV14, 250); }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setTimeout(ngfSyncV14, 30); }, true);
  ngfSyncV14();

  /* in-race input: game NITRO/BRAKE button + steer side (pointer-safe,
     overlay le kahile pani tap chhopdaina — pointer-events:none) */
  document.addEventListener("pointerdown", function (e) {
    if (!ngf14Active) return;
    var txt = ((e.target && e.target.textContent) || "").trim().toLowerCase().slice(0, 40);
    if (/nitro|n2o/.test(txt)) ngf14NitroHeld = true;
    if (/brake/.test(txt)) ngf14BrakeHeld = true;
    if (/◀|⬅|left/.test(txt) || e.clientX < innerWidth * 0.3) {
      ngf13SteerDir = -1; ngf13SteerAt = Date.now(); }
    else if (/▶|➡|right/.test(txt) || e.clientX > innerWidth * 0.7) {
      ngf13SteerDir = 1; ngf13SteerAt = Date.now(); }
  }, true);
  ["pointerup", "pointercancel"].forEach(function (ev) {
    document.addEventListener(ev, function () {
      ngf14NitroHeld = false; ngf14BrakeHeld = false;
    }, true);
  });
  ngf18Every(function () { // 250ms HUD tick, change-only DOM
    if (document.hidden || !ngf14Active || !ngf14Root.isConnected) return;
    var nitro = ngf14NitroHeld || ngf13NitroOn;
    var target = ngf14BrakeHeld ? 0.25 : nitro ? 1 : 0.78; // auto-race estimate
    ngf14Speed01 += (target - ngf14Speed01) * 0.18;
    var kmh = ngf13SpeedKmh(Math.max(ngf14Speed01, ngfRaceSpeed), nitro, ngf13ParsedKmh);
    var kmhTxt = String(kmh);
    if (kmhTxt !== ngf14LastKmh) { ngf14LastKmh = kmhTxt;
      ngf14Root.querySelector("#ngf14-kmh").textContent = kmhTxt; }
    var gearTxt = "GEAR " + ngf13GearFor(ngf14Speed01) + (nitro ? " 🔥" : "");
    if (gearTxt !== ngf14LastGear) { ngf14LastGear = gearTxt;
      ngf14Root.querySelector("#ngf14-gear").textContent = gearTxt; }
    var fillW = Math.round(ngf13Nitro) + "%";
    if (fillW !== ngf14LastFill) { ngf14LastFill = fillW;
      ngf14Root.querySelector("#ngf14-nitro-fill").style.width = fillW; }
    ngf14Root.classList.toggle("nitro", !!nitro);
    ngf14Root.classList.toggle("fast", ngf14Speed01 > 0.55);
    var dir = (Date.now() - ngf13SteerAt < 700) ? ngf13SteerDir : 0;
    var tilt = ngf14ReducedMotion() ? { deg: 0, x: 0 }
                                     : ngf14Tilt(dir, ngf14Speed01);
    var tf = "translateX(calc(-50% + " + tilt.x + "px)) rotate(" + tilt.deg + "deg)";
    if (tf !== ngf14LastTf) { ngf14LastTf = tf;
      ngf14Root.querySelector("#ngf14-car").style.transform = tf; }
  }, 250);


  /* ---------- 3i. v15: ALL-GAMES HD smooth layer ----------
     Dfn: all games real HD smooth. Hare k game dialog ko thulo
     canvas/img/svg ma HD polish (saturate/contrast/brightness,
     smoothing high, glow, rounded, GPU layer), container smooth
     scroll/touch, inline bar (HD badge + Fullscreen/Fit + mute
     shared), per-type sound pack (click/win/lose/dice/card/move,
     gesture pachhi matra), loading shimmer ekchoti. Ludo/racing
     v12-v14 ustai (afnai bar/sound chha, duplicate bar haldaina,
     racing canvas filter nachhune). Canvas backing/art/logic/
     controls NO TOUCH — perceived-HD polish ho, satya limit README.
     Anti-blink: rAF+throttle observer, 1s cheap check, class/text
     change-only, bar move container change ma matra, 3s miss
     hysteresis, dedupe, hidden-tab pause, reduced-motion. */
  var ngf15Style = document.createElement("style"); ngf15Style.id = "ngf15-style";
  ngf15Style.textContent =
    ".ngf15-hd{max-width:100%!important;image-rendering:auto!important;"
    + "filter:saturate(1.22) contrast(1.1) brightness(1.03) "
    + "drop-shadow(0 6px 18px rgba(56,189,248,.30))!important;"
    + "border-radius:14px!important;transform:translateZ(0);will-change:transform;"
    + "touch-action:manipulation!important}"
    + "canvas.ngf15-hd,img.ngf15-hd{height:auto!important}"
    + ".ngf15-smooth{scroll-behavior:smooth;-webkit-overflow-scrolling:touch;"
    + "overscroll-behavior:contain;touch-action:manipulation}"
    + ".ngf15-fit .ngf15-hd{max-height:72vh!important;width:auto!important;object-fit:contain!important}"
    + ".ngf15-smooth:fullscreen .ngf15-hd{max-height:92vh!important}"
    + ".ngf15-bar{display:flex!important;flex-wrap:wrap!important;gap:6px!important;"
    + "align-items:center!important;justify-content:center!important;margin:6px auto!important;"
    + "max-width:96%!important;box-sizing:border-box!important}"
    + ".ngf15-bar .ngf15-badge{background:linear-gradient(90deg,#0284c7,#7c3aed)!important;"
    + "color:#fff!important;font-weight:900!important;font-size:11px!important;"
    + "padding:5px 10px!important;border-radius:999px!important;letter-spacing:.5px!important}"
    + ".ngf15-bar button{background:#111827!important;color:#bae6fd!important;"
    + "border:1px solid #38bdf8!important;border-radius:999px!important;padding:6px 14px!important;"
    + "font-weight:800!important;font-size:13px!important;min-height:36px!important;cursor:pointer!important}"
    + ".ngf15-loading{animation:ngf15Shimmer .9s ease-in-out 1!important}"
    + "@keyframes ngf15Shimmer{0%{opacity:.55}50%{opacity:.85}100%{opacity:1}}"
    + "@media (max-width:560px){.ngf15-hd{border-radius:10px!important}"
    + ".ngf15-bar button{font-size:12px!important;padding:5px 11px!important}}"
    + "@media (prefers-reduced-motion:reduce){.ngf15-loading{animation:none!important}"
    + ".ngf15-smooth{scroll-behavior:auto}}";
  (document.head || document.documentElement).appendChild(ngf15Style);

  var ngf15Bar = document.createElement("div");
  ngf15Bar.id = "ngf15-bar"; ngf15Bar.className = "ngf15-bar";
  ngf15Bar.innerHTML = '<span class="ngf15-badge">✨ REALISTIC HD</span>'
    + '<button type="button" id="ngf15-full">⛶ Fullscreen</button>'
    + '<button type="button" id="ngf15-mute"></button>';
  var ngf15FullBtn = ngf15Bar.querySelector("#ngf15-full");
  var ngf15MuteBtn = ngf15Bar.querySelector("#ngf15-mute");
  var ngf15Box = null, ngf15Media = null, ngf15Type = "generic";
  var ngf15MissSince = 0, ngf15Gesture = false, ngf15LastAt = {};
  var ngf15WinPresent = false, ngf15LosePresent = false;
  var ngf15Raf = 0, ngf15LastSync = 0, ngf15FitOn = false;
  function ngf15MuteLabel() {
    var t = ngfRaceMuted ? "🔇 Sound Off" : "🔊 Sound On";
    if (ngf15MuteBtn.textContent !== t) ngf15MuteBtn.textContent = t;
  }
  ngf15MuteLabel();
  ngf15MuteBtn.onclick = function () { // mute sabai game sanga shared
    ngfRaceMuted = !ngfRaceMuted;
    try { localStorage.setItem("ngf_race_muted", ngfRaceMuted ? "1" : "0"); } catch (e) {}
    ngf15MuteLabel(); ngfRaceMuteLabel(); ngfLudoMuteLabel();
    if (ngfRaceMuted) ngfRaceEngineUpdate();
  };
  ngf15FullBtn.onclick = function () { // fullscreen, nabhaye fit toggle
    ngf15Gesture = true;
    try {
      if (document.fullscreenElement) { document.exitFullscreen(); return; }
      var target = ngf15Box || ngf15Media;
      if (target && target.requestFullscreen) {
        var pr = target.requestFullscreen();
        if (pr && pr.catch) pr.catch(function () { ngf15ToggleFit(); });
        return;
      }
    } catch (e) {}
    ngf15ToggleFit();
  };
  function ngf15ToggleFit() {
    ngf15FitOn = !ngf15FitOn;
    if (ngf15Box) ngf15Box.classList.toggle("ngf15-fit", ngf15FitOn);
    var t = ngf15FitOn ? "⛶ Fit On" : "⛶ Fullscreen";
    if (ngf15FullBtn.textContent !== t) ngf15FullBtn.textContent = t;
  }
  document.addEventListener("fullscreenchange", function () {
    var t = document.fullscreenElement ? "⛶ Exit Full" : "⛶ Fullscreen";
    if (ngf15FullBtn.textContent !== t) ngf15FullBtn.textContent = t;
  });

  function ngf15Play(kind) { // gesture pachhi matra, mute shared
    if (!ngf15Gesture || ngfRaceMuted) return;
    var now = Date.now();
    var cool = kind === "click" ? 140 : (kind === "win" || kind === "lose") ? 8000 : 1200;
    if (!ngf15ThrottleOk(ngf15LastAt[kind], now, cool)) return;
    var ac = ngf12Audio(); if (!ac) return;
    ngf15LastAt[kind] = now;
    try {
      ngf17SoundNotes(kind, ngf17Theme && ngf17Theme.id).forEach(function (nt) { // v17 realistic
        var o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + nt[1];
        o.type = nt[3] || "triangle"; o.frequency.value = nt[0];
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(nt[4] || 0.1, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + nt[2]);
        o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + nt[2] + 0.05);
      });
    } catch (e) {}
  }
  function ngf15DialogLike(media) {
    var up = media;
    for (var u = 0; u < 10 && up && up !== document.body; u++) {
      if (up.matches && up.matches("dialog,[role='dialog']")) return true;
      try { if (getComputedStyle(up).position === "fixed") return true; } catch (e) {}
      up = up.parentElement;
    }
    return !!ON_GAME;
  }
  function ngf15ContainerFor(media) {
    var up = media;
    for (var u = 0; u < 10 && up && up !== document.body; u++) {
      if (up.matches && up.matches("dialog,[role='dialog']")) return up;
      try { if (getComputedStyle(up).position === "fixed") return up; } catch (e) {}
      up = up.parentElement;
    }
    up = media.parentElement;
    for (var v = 0; v < 6 && up && up !== document.body; v++) {
      var hd = up.querySelector ? up.querySelector("h1,h2,h3") : null;
      if (hd && ngfElText(up).length < 12000) return up;
      up = up.parentElement;
    }
    return media.parentElement;
  }
  function ngf15FindMedia() {
    var els = document.querySelectorAll("canvas,img,svg");
    var best = null, bestScore = 0;
    for (var i = 0; i < els.length && i < 200; i++) {
      var el = els[i];
      if (el.closest && el.closest("#ngf-root,#ngf14-race,.ngf13-panel,.ngf13-hud,"
          + ".ngf-hd-car,.ngf15-bar,header,footer,nav")) continue;
      if (ngf23InArticle(el)) continue; // v23 post hero leak band
      if (!ngfVisibleEl(el)) continue;
      var r = el.getBoundingClientRect();
      var dlg = ngf15DialogLike(el);
      if (!ngf15MediaOk(el.tagName, r.width, r.height, dlg)) continue;
      // v17: game dialog bhitra matra — homepage/list ma kahile hoina
      // v18: gate error bhaye candidate skip matra, sync nabigriyos
      try {
        var dlg17 = ngf17DialogFor(el);
        if (!dlg17) continue;
        var dr17 = dlg17.getBoundingClientRect();
        if (!ngf17Gate({ dialog: true, mediaW: r.width, mediaH: r.height,
            dialogW: dr17.width, dialogH: dr17.height,
            list: ngf17IsListText(ngfElText(dlg17).slice(0, 900)) })) continue;
        // v23: open games dialog + game cues BOTH chahinchha
        var g23 = ngf21GameFor(ngfElText(dlg17).slice(0, 8000));
        if (!ngf23Gate({ dialog: true, game: g23, mediaTag: el.tagName,
            inArticle: ngf23InArticle(el), dialogW: dr17.width,
            dialogH: dr17.height, vw: innerWidth, vh: innerHeight,
            list: ngf17IsListText(ngfElText(dlg17).slice(0, 900)) })) continue;
      } catch (e18) { continue; }
      var score = r.width * r.height * (dlg ? 2 : 1);
      if (score > bestScore) { bestScore = score; best = el; }
    }
    return best;
  }
  function ngf15EventScan(box) { // win/lose transition matra sound
    if (!box || ngf15Type === "racing" || ngf15Type === "ludo") return;
    var els = box.querySelectorAll("div,span,p,h1,h2,h3,button");
    var win = false, lose = false;
    for (var i = 0; i < els.length && i < 400; i++) {
      var el = els[i];
      if (el.children && el.children.length > 2) continue;
      if (el.closest && el.closest("#ngf-root,.ngf15-bar,.ngf-dialog-card,.ngf-bonus-pill")) continue;
      var ev = ngf15EventText(ngfElText(el));
      if (ev === "win") win = true;
      else if (ev === "lose") lose = true;
    }
    if (win && !ngf15WinPresent) ngf15Play("win");
    if (lose && !ngf15LosePresent) ngf15Play("lose");
    ngf15WinPresent = win; ngf15LosePresent = lose;
  }
  function ngfSyncV15() {
    if (document.hidden) return;
    ngf15LastSync = Date.now();
    var media = ngf15FindMedia();
    if (!media || !media.parentNode) { // v17: dialog banda = turuntai remove
      if (ngf15Bar.isConnected) ngf15Bar.remove();
      ngf17RemoveFrame();
      ngf15MissSince = 0; ngf15Box = null; ngf15Media = null;
      ngf15WinPresent = false; ngf15LosePresent = false;
      return;
    }
    ngf15MissSince = 0;
    var box = ngf15ContainerFor(media) || media.parentNode;
    var changed = media !== ngf15Media || box !== ngf15Box;
    ngf15Media = media; ngf15Box = box;
    if (changed) { ngf15WinPresent = false; ngf15LosePresent = false; }
    // HD polish: racing canvas ko afnai filter nachhune
    if (!media.classList.contains("ngf-race-canvas")
        && !media.classList.contains("ngf15-hd")) media.classList.add("ngf15-hd");
    if (box.classList && !box.classList.contains("ngf15-smooth"))
      box.classList.add("ngf15-smooth");
    if (ngf15FitOn && box.classList && !box.classList.contains("ngf15-fit"))
      box.classList.add("ngf15-fit");
    try { // canvas smoothing high (backing size NO TOUCH)
      if (media.tagName === "CANVAS") {
        var g2 = media.getContext && media.getContext("2d");
        if (g2) { g2.imageSmoothingEnabled = true; g2.imageSmoothingQuality = "high"; }
      } else if (media.tagName === "IMG" && !media.getAttribute("decoding")) {
        media.setAttribute("decoding", "async");
      }
    } catch (e) {}
    if (media.dataset && !media.dataset.ngf15Seen) { // shimmer ekchoti matra
      media.dataset.ngf15Seen = "1";
      var loading = media.tagName === "IMG" ? !media.complete : true;
      if (loading && !ngf14ReducedMotion()) {
        media.classList.add("ngf15-loading");
        setTimeout(function () { media.classList.remove("ngf15-loading"); }, 950);
      }
    }
    ngf15Type = ngf15GameType(ngfElText(box).slice(0, 600) + " " + document.title);
    if (ngf15Type === "racing" || ngf15Type === "ludo") {
      if (ngf15Bar.isConnected) ngf15Bar.remove(); // afnai v12-v14 bar ustai
      return;
    }
    var dupes = document.querySelectorAll(".ngf15-bar,#ngf15-bar");
    for (var i = 0; i < dupes.length; i++)
      if (dupes[i] !== ngf15Bar) dupes[i].remove(); // dedupe
    if (ngf15Bar.isConnected) ngf15Bar.remove(); // v23 bar chhaina
    ngf15MuteLabel();
    ngf15EventScan(box);
  }
  function ngf15Schedule() { // rAF + 300ms throttle observer (FPS-friendly)
    if (ngf15Raf) return;
    var wait = Math.max(0, 300 - (Date.now() - ngf15LastSync));
    ngf15Raf = setTimeout(function () {
      ngf15Raf = 0;
      if (window.requestAnimationFrame) requestAnimationFrame(ngfSyncV15);
      else ngfSyncV15();
    }, wait);
  }
  try {
    ngf18Observe(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (ngf18OwnMutation(muts[i])) continue; // v18: afnai frame churn hoina
        if (t === ngf15Bar || ngf15Bar.contains(t)) continue;
        if (t.closest && t.closest("#ngf-root,#ngf14-race")) continue;
        ngf15Schedule(); return;
      }
    });
  } catch (e) {}
  ngf18Every(ngfSyncV15, 2000); // v18 slow sync
  ngfSyncV15();
  document.addEventListener("pointerdown", function (e) { // passive, control nachhopne
    if (!ngf15Box || !ngf15Box.contains(e.target)) return;
    if (e.target.closest && e.target.closest(".ngf15-bar")) return;
    ngf15Gesture = true;
    if (typeof ngf19Game !== "undefined" && ngf19Game) return; // v21 category sound matra
    if (ngf15Type === "racing" || ngf15Type === "ludo") return; // afnai sound
    var btn = e.target.closest
      ? e.target.closest("button,a,[role='button'],canvas,img,svg") : null;
    if (!btn) return;
    var txt = ((btn.textContent || "") + " " + (btn.getAttribute("aria-label") || "")).slice(0, 60);
    ngf15Play(ngf15ClickSoundFor(txt, ngf15Type));
  }, { capture: true, passive: true });
  document.addEventListener("keydown", function (e) {
    if (!ngf15Box || (e.key !== " " && e.key !== "Enter")) return;
    ngf15Gesture = true;
    if (ngf15Type !== "racing" && ngf15Type !== "ludo") ngf15Play("click");
  }, true);


  /* ---------- 3j. v17: ALL-GAMES realistic HD layer ----------
     Per-game themed frame/lighting INSIDE game dialog only (never
     homepage/list): pool felt, board wood/glass, racing neon, puzzle
     glass, action, sports, card, dice. Light/vignette/reflection
     overlay pointer-events:none (tap kahile chhopdaina), dynamic
     shadow/glow, subtle 3D tilt overlay ma matra (media/controls
     nachhune), win sparkles ekchoti, realistic sound (ngf15Play
     v17 notes), fullscreen fit v15 ustai, smooth. Canvas art/logic/
     backing NO TOUCH — perceived-HD, satya limit README ma.
     Anti-blink: 700ms cheap check, rect/theme change-only DOM,
     dedupe, dialog banda = turuntai remove, hidden pause,
     reduced-motion, mobile portrait. */
  var ngf17Style = document.createElement("style"); ngf17Style.id = "ngf17-style";
  ngf17Style.textContent =
    "#ngf17-frame{position:absolute!important;pointer-events:none!important;"
    + "border-radius:16px!important;box-sizing:border-box!important;z-index:3!important;"
    + "transform:perspective(900px);transition:transform .25s ease,box-shadow .25s ease;"
    + "overflow:hidden!important}"
    + "#ngf17-frame .ngf17-light{position:absolute!important;inset:0!important;"
    + "pointer-events:none!important}"
    + "#ngf17-frame .ngf17-vig{position:absolute!important;inset:0!important;"
    + "pointer-events:none!important;background:radial-gradient(ellipse at 50% 42%,"
    + "transparent 52%,rgba(0,0,0,.34) 100%)!important}"
    + "#ngf17-frame .ngf17-shine{position:absolute!important;top:-20%!important;"
    + "bottom:-20%!important;width:34%!important;left:-45%!important;"
    + "pointer-events:none!important;transform:skewX(-18deg);"
    + "background:linear-gradient(90deg,transparent,rgba(255,255,255,.20),transparent)!important;"
    + "animation:none!important;opacity:0!important}"
    + "@keyframes ngf17Shine{0%{left:-45%}55%{left:115%}100%{left:115%}}"
    + "#ngf17-chip{position:absolute!important;left:8px!important;top:8px!important;"
    + "pointer-events:none!important;color:#fff!important;font-weight:900!important;"
    + "font-size:10px!important;letter-spacing:.6px!important;padding:4px 9px!important;"
    + "border-radius:999px!important;background:rgba(2,6,23,.72)!important;"
    + "border:1px solid rgba(255,255,255,.45)!important}"
    + ".ngf17-spark{position:absolute!important;pointer-events:none!important;"
    + "animation:ngf17Spark 1.5s ease-out forwards!important}"
    + "@keyframes ngf17Spark{0%{opacity:0;transform:translateY(14px) scale(.6)}"
    + "30%{opacity:1}100%{opacity:0;transform:translateY(-64px) scale(1.25) rotate(24deg)}}"
    + "@media (max-width:560px){#ngf17-frame{border-radius:12px!important}"
    + "#ngf17-chip{font-size:9px!important;padding:3px 7px!important}}"
    + "@media (prefers-reduced-motion:reduce){#ngf17-frame{transition:none!important}"
    + "#ngf17-frame .ngf17-shine,.ngf17-spark{animation:none!important}}";
  (document.head || document.documentElement).appendChild(ngf17Style);

  var ngf17Frame = document.createElement("div");
  ngf17Frame.id = "ngf17-frame"; ngf17Frame.setAttribute("aria-hidden", "true");
  ngf17Frame.innerHTML = '<div class="ngf17-light"></div><div class="ngf17-vig"></div>'
    + '<div class="ngf17-shine"></div><span id="ngf17-chip"></span>'
    + '<div id="ngf17-sparks"></div>';
  var ngf17Theme = ngf17ThemeFor(""), ngf17Key = "", ngf17WinWas = false;
  var ngf17SparkAt = 0, ngf17Media = null;
  var ngf17SeenMedia = null, ngf17SeenSince = 0; // v18 stability
  function ngf17DialogFor(media) { // strict: fixed/dialog/modal ancestor matra
    if (!media || !media.isConnected || !ngfVisibleEl(media)) return null;
    if (ngf23InArticle(media)) return null; // v23 post/article kahile hoina
    var up = media.parentElement;
    for (var u = 0; u < 14 && up && up !== document.body
        && up !== document.documentElement; u++) {
      if (up.closest && up.closest("#ngf-root")) return null;
      var ur = up.getBoundingClientRect();
      var fixed = false;
      try { fixed = getComputedStyle(up).position === "fixed"; } catch (e) {}
      var dlg = up.tagName === "DIALOG" || up.getAttribute("role") === "dialog"
        || /(^|[-_ ])(modal|dialog|game[-_]?box|game[-_]?wrap|overlay)([-_ ]|$)/i
             .test(String(up.className || "") + " " + String(up.id || ""));
      // v23: modal/dialog class nabhai fixed matra bhaye thulo
      // (80%vw x 55%vh) hunu parchha — post ko fixed bar/hero hoina
      if (((dlg) || (fixed && ngf23FixedDialogOk(ur.width, ur.height,
              innerWidth, innerHeight))) && ngfVisibleEl(up)
          && ur.width >= Math.min(300, innerWidth * 0.55)
          && ur.height >= Math.min(300, innerHeight * 0.4)
          && ur.bottom > 0 && ur.top < innerHeight)
        return up;
      up = up.parentElement;
    }
    return null; // homepage/list card = null, frame kahile basdaina
  }
  function ngf17RemoveFrame() { // dialog banda/homepage = turuntai remove
    if (ngf17Frame && ngf17Frame.isConnected) ngf17Frame.remove(); // v15 early call safe
    ngf17Key = ""; ngf17Media = null; ngf17WinWas = false;
    ngf17SeenMedia = null; ngf17SeenSince = 0; // v18 stability reset
  }
  function ngf17Sparkle() { return; // v18 particles REMOVED (lag)
    var now = Date.now();
    if (now - ngf17SparkAt < 8000 || ngf14ReducedMotion()) return;
    ngf17SparkAt = now;
    var box = ngf17Frame.querySelector("#ngf17-sparks");
    if (!box) return;
    box.innerHTML = ngf17Sparkles(28).map(function (sp) {
      return '<span class="ngf17-spark" style="left:' + sp.x + "%;top:" + sp.y
        + "%;font-size:" + sp.size + "px;animation-delay:" + sp.d + 's">'
        + sp.ch + "</span>"; }).join("");
    setTimeout(function () { box.innerHTML = ""; }, 2200);
  }
  function ngfSyncV17() { // v18: error bhaye frame remove, game safe
    try { ngfSyncV17Inner(); }
    catch (e) { try { ngf17RemoveFrame(); } catch (e2) {} }
  }
  function ngfSyncV17Inner() { // v23 frame removed, sound v19 bata
    ngf17RemoveFrame(); return;
    if (document.hidden) return;
    if (typeof ngf19Game !== "undefined" && ngf19Game) { // v21 frame matra, double hoina
      ngf17RemoveFrame(); return; }
    var media = ngf15Media && ngf15Media.isConnected ? ngf15Media
      : ngf15FindMedia();
    var dlg = media ? ngf17DialogFor(media) : null;
    if (!media || !dlg || !media.parentNode) { ngf17RemoveFrame(); return; }
    var r = media.getBoundingClientRect(), dr = dlg.getBoundingClientRect();
    if (!ngf17Gate({ dialog: true, mediaW: r.width, mediaH: r.height,
        dialogW: dr.width, dialogH: dr.height,
        list: ngf17IsListText(ngfElText(dlg).slice(0, 900)) })) {
      ngf17RemoveFrame(); return; }
    var theme = ngf17ThemeFor(ngfElText(dlg).slice(0, 600) + " " + document.title);
    ngf17Theme = theme;
    // v18 stability: eutai media 600ms stable bhaye matra frame —
    // game init/re-render ko bichma dialog DOM nachhune
    if (ngf17SeenMedia !== media) {
      if (ngf17Frame.isConnected) ngf17RemoveFrame();
      ngf17SeenMedia = media; ngf17SeenSince = Date.now();
      return;
    }
    if (!ngf18FrameReady(ngf17SeenSince, Date.now())) return;
    // v18 host: game parent ko position kahile mutate nagarne
    // (board ko absolute pieces re-anchor nahos). Frame positioned
    // dialog ma, natra already-positioned parent ma; duwai static
    // bhaye frame skip — game sadhai pahila, HD frame pachhi.
    var parent = media.parentNode, host = null;
    try {
      if (ngf18HostOk(getComputedStyle(dlg).position)) host = dlg;
      else if (parent && ngf18HostOk(getComputedStyle(parent).position))
        host = parent;
    } catch (e) {}
    if (!host) { ngf17RemoveFrame(); return; }
    var pr = host.getBoundingClientRect();
    var dupes = document.querySelectorAll("#ngf17-frame");
    for (var i = 0; i < dupes.length; i++)
      if (dupes[i] !== ngf17Frame) dupes[i].remove(); // dedupe
    if (ngf17Frame.parentNode !== host) {
      host.appendChild(ngf17Frame); ngf17Key = ""; // host change = reposition
    }
    var key = [theme.id, Math.round(r.left), Math.round(r.top),
      Math.round(r.width), Math.round(r.height)].join(",");
    if (key !== ngf17Key) { // change-only DOM (blink nahos)
      ngf17Key = key; ngf17Media = media;
      ngf17Frame.style.left = (r.left - pr.left + host.scrollLeft) + "px";
      ngf17Frame.style.top = (r.top - pr.top + host.scrollTop) + "px";
      ngf17Frame.style.width = r.width + "px";
      ngf17Frame.style.height = r.height + "px";
      ngf17Frame.style.border = "3px solid " + theme.accent;
      ngf17Frame.style.background = "transparent"; // game pura dekhine
      ngf17Frame.style.outline = "6px solid transparent";
      ngf17Frame.dataset.theme = theme.id;
      ngf17Frame.style.boxShadow = "0 18px 44px " + theme.glow
        + ", inset 0 0 0 1px rgba(255,255,255,.35)"
        + ", inset 0 -28px 44px rgba(0,0,0,.28)";
      ngf17Frame.querySelector(".ngf17-light").style.background = theme.light;
      var chip = ngf17Frame.querySelector("#ngf17-chip");
      if (chip.textContent !== theme.label) chip.textContent = theme.label;
      chip.style.background = theme.frame;
    }
    // win transition -> sparkles (wins/Top10 line hoina, ngf15EventText)
    var win = false, els = dlg.querySelectorAll("div,span,p,h1,h2,h3");
    for (var j = 0; j < els.length && j < 300; j++) {
      if (els[j].children && els[j].children.length > 2) continue;
      if (els[j].closest && els[j].closest("#ngf-root,#ngf17-frame,.ngf15-bar"))
        continue;
      if (ngf15EventText(ngfElText(els[j])) === "win") { win = true; break; }
    }
    if (ngf17WinTransition(ngf17WinWas, win)) ngf17Sparkle();
    ngf17WinWas = win;
  }
  // v18: tilt pointermove REMOVED (lag) — static frame matra
  document.addEventListener("click", function () { // dialog banda turuntai
    setTimeout(ngfSyncV17, 30); setTimeout(ngfSyncV17, 300); }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setTimeout(ngfSyncV17, 30); }, true);
  ngf18Every(ngfSyncV17, 2000); // v18 slow sync, static frame
  ngfSyncV17();

  function $(id) { return document.getElementById(id); }
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.style.setProperty("display", "block", "important");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.style.setProperty("display", "none", "important"); }, 3500);
  }
  var ngfLastRenderSig = "";
  function ngfSetText(id, v) { var el = $(id); v = String(v);
    if (el && el.textContent !== v) el.textContent = v; }
  function render() {
    me.level = levelOf(me.xp); me.badges = badgesOf(me);
    var sig = JSON.stringify([me.points, me.coins, me.level, me.wins, me.losses,
      me.plays, me.currentStreak || 0, me.avatar, myName, myRole, me.lastDaily,
      me.badges, me.perGame, me.recentMatches]);
    if (sig === ngfLastRenderSig) return; // v9: ustai stats = DOM nachhune
    ngfLastRenderSig = sig;
    ngfSetText("ngf-points", me.points); ngfSetText("ngf-coins", me.coins);
    ngfSetText("ngf-level", me.level); ngfSetText("ngf-wins", me.wins);
    ngfSetText("ngf-losses", me.losses); ngfSetText("ngf-plays", me.plays);
    ngfSetText("ngf-btn-points", me.points); ngfSetText("ngf-btn-coins", me.coins);
    ngfSetText("ngf-streak", me.currentStreak || 0);
    var rcHtml = ngfRecordHTML();
    var rc = $("ngf-record-card");
    if (rc && rc.innerHTML !== rcHtml) rc.innerHTML = rcHtml;
    if (ngfDialogCard.isConnected && ngfLastCardHtml !== rcHtml) {
      ngfLastCardHtml = rcHtml; ngfDialogCard.innerHTML = rcHtml;
    }
    var roleBadge = myRole === "owner" ? " 👑 OWNER" : myRole ? " 🛡️ " + myRole.toUpperCase() : "";
    ngfSetText("ngf-who", (me.avatar || "🎮") + " " + myName + roleBadge + " · " + gameName);
    renderRecords();
    ngfSetText("ngf-badges", me.badges.length ? me.badges.join("  ") : "Badge ajhai chhaina — khelnus, jitnus! 🎮");
    ngfSetText("ngf-daily", me.lastDaily === today ? "🎁 Daily liyisakyo ✅" : "🎁 Daily +50 🪙");
  }

  function esc5(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function renderRecords() {
    var pg = $("ngf-pergame"), rc = $("ngf-recent"); if (!pg || !rc) return;
    var keys = Object.keys(me.perGame || {}).slice(0, 15);
    var pgHtml = keys.length ? keys.map(function (k) { var g = me.perGame[k] || {};
      return "🎮 <b>" + esc5(g.name || k) + "</b> · 🏆 " + (+g.wins || 0) + " · 😢 " + (+g.losses || 0)
        + " · ▶️ " + (+g.plays || 0) + " · ⭐ " + (+g.points || 0) + " · 🪙 " + (+g.coins || 0); }).join("<br>")
      : "Ajhai record chhaina — game khelnus 😘";
    if (pg.innerHTML !== pgHtml) pg.innerHTML = pgHtml;
    var rm = (me.recentMatches || []).slice(0, 10);
    var rc2Html = rm.length ? rm.map(function (m) {
      return (m.type === "win" ? "🏆" : m.type === "lose" ? "😢" : "🎮") + " " + esc5(m.game || "Game")
        + " · " + esc5(m.type || "") + " · +" + (+m.points || 0) + " pts · +" + (+m.coins || 0) + " 🪙"
        + (m.at ? " · " + esc5(String(m.at).slice(0, 10)) : ""); }).join("<br>")
      : "Recent match ajhai chhaina";
    if (rc.innerHTML !== rc2Html) rc.innerHTML = rc2Html;
  }
  function burst(emoji) {
    var box = $("ngf-burst"); if (!box) return;
    try { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}
    for (var i = 0; i < 8; i++) { var sp = document.createElement("span"); sp.className = "ngf-fly";
      sp.textContent = emoji; sp.style.left = (8 + Math.random() * 84) + "%";
      sp.style.animationDelay = (i * 0.07) + "s"; box.appendChild(sp);
      setTimeout(function (el) { el.remove(); }, 1900, sp); }
  }
  var entryShownFor = "";
  function showEntry(label, verified) {
    var key = label + "|" + playerId;
    if (entryShownFor === key) return; entryShownFor = key;
    var el = $("ngf-entry"); if (!el) return;
    el.textContent = label;
    el.style.setProperty("display", "block", "important");
    burst("👑"); setTimeout(function () { burst("🔥"); }, 350);
    setTimeout(function () { el.style.setProperty("display", "none", "important"); }, 6000);
    if (verified) logEvent("entry", 0, 0, 0);
  }
  // Avatar picker + emoji reactions (inline matra, board mathi overlay hoina;
  // marked pill spot emoji->pill->wins lai chhudaina)
  (function buildPickers() {
    var avas = ["🎮","👑","🔥","😘","🦁","🐯","🚀","💎","⚽","🏏","🎧","😎"];
    var box = $("ngf-avatars");
    avas.forEach(function (a) { var b = document.createElement("button"); b.type = "button";
      b.className = "ngf-ava" + (me.avatar === a ? " on" : ""); b.textContent = a;
      b.onclick = function () { me.avatar = a; LS.set("avatar", a);
        box.querySelectorAll(".ngf-ava").forEach(function (x) { x.classList.toggle("on", x.textContent === a); });
        render(); saveLocal(); pushStats({}, false); toast(a + " Avatar save bhayo"); };
      box.appendChild(b); });
    var emos = ["😂","😡","👍","🔥","😢","😘","🎉","👑"];
    var rbox = $("ngf-reactions"), lastReact = 0;
    emos.forEach(function (e) { var b = document.createElement("button"); b.type = "button";
      b.className = "ngf-emo"; b.textContent = e; b.setAttribute("aria-label", "Reaction " + e);
      b.onclick = function () { burst(e);
        var now = Date.now(); if (now - lastReact > 5000) { lastReact = now; logEvent("reaction", 0, 0, 0); } };
      rbox.appendChild(b); });
  })();
  $("ngf-btn").onclick = function () {
    var p = $("ngf-panel");
    var open = p.getAttribute("data-open") === "1";
    p.setAttribute("data-open", open ? "0" : "1");
    p.style.setProperty("display", open ? "none" : "block", "important");
    p.style.setProperty("visibility", "visible", "important");
    p.style.setProperty("opacity", "1", "important");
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
    loadLocal(); // v7: local record pahila, cloud sanga max-merge (zero le nametne)
    return statsRef().get().then(function (snap) {
      if (snap.exists) {
        var d = snap.data();
        ["points","coins","wins","losses","plays","xp","bestScore"].forEach(function (k) {
          me[k] = Math.max(+me[k] || 0, +d[k] || 0); });
        me.lastDaily = d.lastDaily || "";
        me.avatar = d.avatar || me.avatar;
        if (d.perGame && Object.keys(d.perGame).length) me.perGame = d.perGame;
        if (d.recentMatches && d.recentMatches.length) me.recentMatches = d.recentMatches;
        me.currentStreak = Math.max(me.currentStreak || 0, +d.currentStreak || 0);
        me.bestStreak = Math.max(me.bestStreak || 0, +d.bestStreak || 0);
        me.lastPlayDate = d.lastPlayDate || me.lastPlayDate || "";
        me.migratedHash = d.migratedHash || me.migratedHash || "";
        if (d.name && !LS.get("name", "")) myName = d.name;
      } else {
        loadLocal(); // pahilo choti: local bhayeko cloud ma uthाउने (create caps bhitra)
        return pushStats({ points: Math.min(me.points, 900), coins: Math.min(me.coins, 900),
          wins: Math.min(me.wins, 1), losses: Math.min(me.losses, 1), plays: Math.min(me.plays, 1),
          xp: Math.min(me.xp, 900), bestScore: me.bestScore || 0 }, true);
      }
    }).then(function () { initialFetchDone = true; render(); saveLocal(); })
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
      lastDaily: me.lastDaily || "", avatar: String(me.avatar || "🎮").slice(0, 8),
      perGame: me.perGame || {}, recentMatches: (me.recentMatches || []).slice(0, 10),
      currentStreak: me.currentStreak || 0, bestStreak: me.bestStreak || 0,
      lastPlayDate: me.lastPlayDate || "", migratedHash: me.migratedHash || "",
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
    if (!inGame()) return false; // game page wa khuleko game dialog ma matra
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
    // v5 records: per-game + recent + streak (win streak; lose le reset)
    var pg = me.perGame[gameSlug] || { name: gameName, wins: 0, losses: 0, plays: 0, points: 0, coins: 0 };
    pg.name = gameName; pg.wins += delta.wins; pg.losses += delta.losses;
    pg.plays += delta.plays; pg.points += delta.points; pg.coins += delta.coins;
    me.perGame[gameSlug] = pg;
    if (type === "win") { me.currentStreak = (me.currentStreak || 0) + 1;
      me.bestStreak = Math.max(me.bestStreak || 0, me.currentStreak); }
    else if (type === "lose") me.currentStreak = 0;
    me.lastPlayDate = today;
    if (type === "win" || type === "lose" || type === "play") {
      me.recentMatches = [{ game: gameName, slug: gameSlug, type: type,
        points: delta.points, coins: delta.coins, at: new Date().toISOString() }]
        .concat(me.recentMatches || []).slice(0, 10);
    }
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
    if (!inGame() || document.hidden) return; // v9: hidden/dialog banda = scan hoina
    var text = pageText();
    // v5: game ko afnai wins/Top10 line = purano record (migration source)
    var wl = ngf5ParseWinsLine(text);
    if (wl && wl.youWins > 0) {
      var prevOld = LS.get("oldWins_" + gameSlug, 0);
      if (wl.youWins > prevOld) { LS.set("oldWins_" + gameSlug, wl.youWins); maybeMigrate(); }
    }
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
  var ngfLastScanAt = 0;
  function scheduleScan(muts) { // v9: max 1 scan/2.5s; game timer text le loop nagaros
    if (document.hidden || !inGame() || scanTimer) return;
    if (muts) { var rel = false;
      for (var i = 0; i < muts.length; i++) { var t = muts[i].target;
        if (ngf18OwnMutation(muts[i])) continue; // v18: afnai frame churn hoina
        if (t === ngfDialogCard || ngfDialogCard.contains(t) || root.contains(t)) continue;
        rel = true; break; }
      if (!rel) return; }
    var wait = Math.max(700, 2500 - (Date.now() - ngfLastScanAt));
    scanTimer = setTimeout(function () { scanTimer = null; ngfLastScanAt = Date.now(); scan(); }, wait);
  }
  try { // characterData chhaina: countdown/timer text change le scan trigger nagarne
    ngf18Observe(scheduleScan);
  } catch (e) {}
  // Play count: game page ma pahilo click/key = 1 play (session ma 1 choti)
  function countPlay(e) {
    if (playedCounted || !inGame()) return;
    if (!ON_GAME && !ngfDialogOpen) return; // v8: dialog khuleko bela matra
    playedCounted = true;
    award("play", 0);
    document.removeEventListener("pointerdown", countPlay, true);
    document.removeEventListener("keydown", countPlay, true);
  }
  document.addEventListener("pointerdown", countPlay, true);
  document.addEventListener("keydown", countPlay, true);


  /* ---------- 6b. v5 purano records migration + owner/admin entry ---------- */
  function chunkPush(delta) { // rules delta cap bhitra chunk-chunk (60/60/60, wins+1...)
    var d = Object.assign({}, delta), chain = Promise.resolve(), guard = 0;
    while ((d.points > 0 || d.coins > 0 || d.xp > 0 || d.wins > 0 || d.losses > 0 || d.plays > 0) && guard++ < 200) {
      (function (chunk) { chain = chain.then(function () { return pushStats(chunk, false); }); })({
        points: Math.min(d.points || 0, 60), coins: Math.min(d.coins || 0, 60),
        xp: Math.min(d.xp || 0, 60), wins: Math.min(d.wins || 0, 1),
        losses: Math.min(d.losses || 0, 1), plays: Math.min(d.plays || 0, 1) });
      d.points -= Math.min(d.points || 0, 60); d.coins -= Math.min(d.coins || 0, 60);
      d.xp -= Math.min(d.xp || 0, 60); d.wins -= Math.min(d.wins || 0, 1);
      d.losses -= Math.min(d.losses || 0, 1); d.plays -= Math.min(d.plays || 0, 1);
    }
    return chain;
  }
  var migrating = false;
  function maybeMigrate() {
    if (migrating) return;
    if (cloudOk && !initialFetchDone) return; // cloud record aayepachi matra delta (race/dedupe)
    migrating = true;
    try {
      var store = {};
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); store[k] = localStorage.getItem(k); }
      var old = ngf5ScanLocal(store, myName);
      // Game wins-line record (sabai game ko oldWins_* jodne, current game sahit)
      var lineWins = 0;
      Object.keys(store).forEach(function (k) {
        if (k.indexOf("ngf_oldWins_") === 0) { try { lineWins += ngf5Num(JSON.parse(store[k])); } catch (e) {} }
      });
      // v7: ahile dekhi raheko wins line direct parse (scan() ON_GAME gate le chuteko bhaye pani)
      try { var wlNow = ngf5ParseWinsLine(pageText());
        if (wlNow) { var mineWins = wlNow.youWins || 0;
          if (wlNow.topName && (wlNow.topName.toLowerCase() === String(myName).toLowerCase()
              || /^djneshan$/i.test(wlNow.topName))) mineWins = Math.max(mineWins, wlNow.topWins || 0);
          if (mineWins > LS.get("oldWins_" + gameSlug, 0)) LS.set("oldWins_" + gameSlug, mineWins);
          lineWins = Math.max(lineWins, mineWins); } } catch (e2) {}
      if (lineWins > old.wins) { old.wins = lineWins; old.sources.push("wins-line"); }
      old.hash = ngf5Hash(JSON.stringify([old.points,old.coins,old.wins,old.losses,old.plays,old.xp,old.bestScore]));
      // Dedupe delta bata: current record bhanda badhi matra import.
      // (Hash early-return hataiyo: cloud zero/reset bhaye purano record
      //  feri aauchha, tara bhaisakeko record double hudaina.)
      var delta = ngf5MigrationDelta(old, me);
      var ngfHashChanged = me.migratedHash !== old.hash;
      me.migratedHash = old.hash; if (ngfHashChanged) LS.set("migratedHash", old.hash);
      if (delta.bestScore > me.bestScore) me.bestScore = delta.bestScore;
      if (delta.total <= 0) { // v9: kei naya chhaina bhane write/push nagarne (blink/loop rokne)
        if (ngfHashChanged) saveLocal();
        migrating = false; return; }
      me.points += delta.points; me.coins += delta.coins; me.wins += delta.wins;
      me.losses += delta.losses; me.plays += delta.plays; me.xp += delta.xp;
      var pg = me.perGame[gameSlug] || { name: gameName, wins: 0, losses: 0, plays: 0, points: 0, coins: 0 };
      pg.wins = Math.max(pg.wins || 0, LS.get("oldWins_" + gameSlug, 0)); me.perGame[gameSlug] = pg;
      render(); saveLocal(); // record card turuntai update
      toast("✅ Purano records add bhayo: +" + delta.wins + " 🏆 · +" + delta.coins + " 🪙 · +" + delta.points + " pts");
      var done = cloudOk ? chunkPush(delta) : Promise.resolve();
      done.then(function () {
        logEvent("migrate", Math.min(delta.points, 60), Math.min(delta.coins, 60), 0);
        loadLeaderboard(); migrating = false;
      });
    } catch (e) { migrating = false; }
  }
  // v7 rescan: wins line/local record dhilo ready huncha — 2s ma 30s samma,
  // dialog khulda feri. Delta dedupe le double hudaina.
  var migRescanTimer = null, migRescanUntil = 0;
  function startMigrationRescan() { // v9: 0s/4s/12s matra, hidden/dialog banda bhaye skip
    if (migRescanTimer) return;
    maybeMigrate();
    var tries = 0;
    migRescanTimer = setInterval(function () {
      tries++;
      if (!document.hidden && inGame()) maybeMigrate();
      if (tries >= 3) { clearInterval(migRescanTimer); migRescanTimer = null; }
    }, 4000);
  }
  // Owner email plain code ma chhaina — SHA-256 hash matra compare (rules isOwner sanga milne)
  var OWNER_EMAIL_HASH = "ed8d11e9d5cd8d83e150d3eb632c3af610a1c0229c6b28fccb11ba340e322041";
  function sha256Hex(str) {
    if (!(window.crypto && crypto.subtle)) return Promise.resolve("");
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    }).catch(function () { return ""; });
  }
  function checkRoleEntry(user) {
    // Verified: owner email hash wa roles/{email|uid} doc (afno matra read milchha)
    if (!user) {
      if (/^djneshan$/i.test(myName.trim()))
        showEntry("👑🔥 DJ NESHAN entry! 😘🎉", false); // visual matra, badge hoina
      return;
    }
    sha256Hex(String(user.email || "").toLowerCase()).then(function (h) {
      if (h === OWNER_EMAIL_HASH) {
        myRole = "owner"; render();
        showEntry("👑🔥 OWNER DJ NESHAN entry! 😘🎉💎", true); return;
      }
      if (!db) return;
      var tries = [db.collection("roles").doc(user.uid).get()];
      if (user.email) tries.push(db.collection("roles").doc(user.email).get());
      Promise.all(tries.map(function (t) { return t.catch(function () { return null; }); }))
        .then(function (snaps) {
          for (var i = 0; i < snaps.length; i++) {
            if (snaps[i] && snaps[i].exists) {
              var r = snaps[i].data().role;
              if (["admin","mod","dmod"].indexOf(r) !== -1) {
                myRole = r; render();
                showEntry("🛡️🔥 " + r.toUpperCase() + " " + myName + " entry! 😘🎉", true);
                return;
              }
            }
          }
          if (/^djneshan$/i.test(myName.trim())) showEntry("👑🔥 DJ NESHAN entry! 😘🎉", false);
        });
    });
  }

  /* ---------- 7. Manual buttons / daily / naam / login ---------- */
  function manual(type) {
    if (!inGame()) { toast("🎮 Game kholnus pahila hai"); return; }
    var now = Date.now();
    if (now - lastManualAt < 60000) { toast("⏳ 1 minute parkhnus hai"); return; }
    lastManualAt = now; lastAwardAt = 0; // manual lai cooldown le narokos
    if (award(type, lastScore || 0)) loadLeaderboard();
    else toast("Aja ko limit pugyo, bholi feri khelnus 😘");
  }
  $("ngf-win").onclick = function () { manual("win"); };
  $("ngf-lose").onclick = function () { manual("lose"); };
  $("ngf-daily").onclick = function () {
    if (!inGame()) { toast("🎮 Daily game bata linus hai"); return; }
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
    db.collection("websiteGameStats").limit(50).get() // v6: orderBy bina, client sort
      .then(function (snap) {
        if (snap.empty) { box.textContent = "Ajhai kohi chhaina — pahilo tapai bannus! 👑"; return; }
        var docs = []; snap.forEach(function (doc) { docs.push(doc); });
        docs.sort(function (a, b) { var x = a.data(), y = b.data();
          return ((+y.points || 0) - (+x.points || 0)) || ((+y.wins || 0) - (+x.wins || 0)); });
        var html = "", rank = 0;
        docs.slice(0, 10).forEach(function (doc) {
          rank++; var d = doc.data();
          var medal = rank === 1 ? "👑" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : rank + ".";
          html += '<div class="' + (doc.id === playerId ? "me" : "") + '">' + medal + " "
            + esc(d.avatar || "🎮") + " " + esc(d.name || "Player") + " — <b>" + (+d.points || 0) + "</b> pts · 🪙 " + (+d.coins || 0)
            + " · 🏆 " + (+d.wins || 0) + " · Lv." + (+d.level || 1) + "</div>";
        });
        if (box.innerHTML !== html) box.innerHTML = html;
      }).catch(function () { box.textContent = "Leaderboard load bhayena, feri try garnus."; });
  }


  /* ---------- 8b. VDJNESHAN FM collapse (additive, play/stations no touch) ----------
     Live theme selector: #radioPlayer.iptv-container (close: .iptv-close /
     window.closeRadioPlayer, open: window.openRadioPlayer). Page khulne
     bittikai full open nahos: default collapsed, 📻 FM thiche matra
     khulchha. Site ko afnai FM menu bata khole pani respect garchha. */
  var fmOpen = false, fmBox = null, fmPlaceholder = null, ngfFmApplied = ""; // v9
  function rememberFmHome(box) {
    if (fmPlaceholder || !box.parentNode || box.closest("#ngf-root")) return;
    fmPlaceholder = document.createComment("ngf-fm-home");
    box.parentNode.insertBefore(fmPlaceholder, box);
  }
  function restoreFmHome(box) {
    if (fmPlaceholder && fmPlaceholder.parentNode && box.parentNode !== fmPlaceholder.parentNode) {
      fmPlaceholder.parentNode.insertBefore(box, fmPlaceholder.nextSibling);
    }
  }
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
    if (document.hidden) return; // v9
    var box = findFmBox(), btn = $("ngf-fm-btn"), slot = $("ngf-fm-slot"), holder = $("ngf-fm-holder");
    // v9: state ustai + box lukeko/khuleko thik bhaye DOM nachhune
    var fmState = (fmOpen ? "open" : "closed") + "|" + (box ? (fmVisible(box) ? "vis" : "hid") : "none")
      + "|" + (box && holder && box.parentNode === holder ? "in" : "out");
    if (fmState === ngfFmApplied && box) return;
    ngfFmApplied = fmState;
    if (!box) { if (btn) btn.style.setProperty("display", "none", "important"); return; }
    if (btn) {
      btn.style.setProperty("display", "inline-block", "important");
      btn.textContent = fmOpen ? "✕ FM banda" : "📻 FM";
    }
    if (fmOpen) {
      rememberFmHome(box);
      if (holder && box.parentNode !== holder) holder.appendChild(box); // inline section bhitra sarne
      box.classList.add("ngf-fm-moved");
      box.classList.remove("ngf-fm-hidden");
      if (slot) slot.style.setProperty("display", "block", "important");
      if (!fmVisible(box)) {
        if (typeof window.openRadioPlayer === "function") { try { window.openRadioPlayer(); } catch (e) {} }
        if (holder && box.parentNode !== holder) holder.appendChild(box);
        box.classList.remove("ngf-fm-hidden");
        box.style.setProperty("display", "block", "important");
      }
      box.style.setProperty("position", "static", "important");
    } else {
      if (slot) slot.style.setProperty("display", "none", "important");
      if (fmVisible(box) || box.style.display !== "none") {
        if (typeof window.closeRadioPlayer === "function") { try { window.closeRadioPlayer(); } catch (e) {} }
      }
      box.classList.remove("active");
      box.classList.add("ngf-fm-hidden");
      box.style.setProperty("display", "none", "important");
      restoreFmHome(box); // banda garda purano thau ma farkaune
    }
  }
  $("ngf-fm-btn").onclick = function () { fmOpen = !fmOpen; ngfFmApplied = ""; applyFm(); };
  $("ngf-fm-close").onclick = function () { fmOpen = false; ngfFmApplied = ""; applyFm(); };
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
  ngf18Every(applyFm, 4000); // v9: state-change matra apply huncha // dhilo load / auto-open bhaye pani collapsed nai basos

  /* ---------- 3k. v18: games LIST cards HD polish (visible) ----------
     CSS + one-time class marking (dataset guard, cap 60): sharp
     saturated card image, glow border, LIVE badge pop. Games list
     text bhayeko page ma matra, dialog frame static ustai. */
  var ngf18Style = document.createElement("style"); ngf18Style.id = "ngf18-style";
  ngf18Style.textContent = ngf18CardCss();
  (document.head || document.documentElement).appendChild(ngf18Style);
  function ngf18PolishList() { // v23 list frame/glow removed
    return;
    if (document.hidden) return;
    var bodyTxt = document.body ? ngfElText(document.body).slice(0, 4000) : "";
    if (!ngf17IsListText(bodyTxt) && !/games\s*&\s*fun/i.test(bodyTxt)) return;
    var imgs = document.querySelectorAll("img"), marked = 0;
    for (var i = 0; i < imgs.length && marked < 60; i++) {
      var img = imgs[i];
      if (img.dataset.ngf18 || img.closest("#ngf-root")) continue;
      var r = img.getBoundingClientRect();
      if (r.width < 60 || r.height < 40) continue;
      img.dataset.ngf18 = "1"; img.classList.add("ngf18-img"); marked++;
      var card = img.parentElement;
      for (var u = 0; u < 3 && card && card !== document.body; u++) {
        var cr = card.getBoundingClientRect();
        if (cr.width >= r.width && cr.width < innerWidth * 0.95
            && cr.height >= r.height && cr.height < innerHeight * 0.8) {
          card.classList.add("ngf18-card"); break;
        }
        card = card.parentElement;
      }
    }
    var els = document.querySelectorAll("span,div,b,strong");
    for (var j = 0; j < els.length && j < 800; j++) {
      var el = els[j];
      if (el.children.length || el.dataset.ngf18live) continue;
      if (ngf18IsLiveBadge(el.textContent)) {
        el.dataset.ngf18live = "1"; el.classList.add("ngf18-live");
      }
    }
  }
  ngf18Every(ngf18PolishList, 2000);
  ngf18PolishList();


  /* ---------- 3l. v19: ONLY 8 Ball Pro + Turbo Racer 3D ----------
     Marked 2 game matra: realistic frame/lighting (pool wood rail +
     pockets / turbo neon asphalt edge), media HD filter, realistic
     WebAudio layer (cue/clack/pocket, rev/nitro/brake/crash) shared
     mute, static CSS (infinite animation chhaina = smooth).
     Dialog bhitra matra (v16/v17 gate), homepage/list/other game
     ma frame kahile basdaina, banda = turuntai remove. Canvas art/
     logic/backing NO TOUCH — perceived-HD satya limit README ma. */
  var ngf19Style = document.createElement("style"); ngf19Style.id = "ngf19-style";
  ngf19Style.textContent = ngf19Css() + ngf20Css() + ngf21Css();
  (document.head || document.documentElement).appendChild(ngf19Style);
  var ngf19Frame = document.createElement("div");
  ngf19Frame.id = "ngf19-frame"; ngf19Frame.setAttribute("aria-hidden", "true");
  // v23: frame/chip/strip chhaina — art matra (turbo car / pool balls)
  ngf19Frame.innerHTML = '<div id="ngf25-rival"></div><div id="ngf20-art"></div>';
  var ngf19Game = null, ngf19Media = null, ngf19Dlg = null, ngf19Key = "";
  var ngf19Seen = null, ngf19SeenSince = 0, ngf19LastAt = {}, ngf19EvWas = "";
  var ngf20Eng = null, ngf20Steer = 0, ngf20NitroUntil = 0, ngf20ArtGame = "";
  var ngf22CarIdx = 0;
  try { ngf22CarIdx = Math.abs(parseInt(localStorage.getItem("ngf22_car") || "0", 10) || 0) % 6; } catch (e) {}
  function ngf22CarLabel() {
    var b = ngf19Frame.querySelector("#ngf22-car");
    if (b) b.textContent = "🚗 " + ngf22CarStyles()[ngf22CarIdx].name + " · tap change";
  }
  function ngf20EngineStop() { try { if (ngf20Eng) { ngf20Eng.g.gain.value = 0;
    ngf20Eng.o.stop(); ngf20Eng.o2.stop(); } } catch (e) {} ngf20Eng = null; }
  function ngf20Engine(speed) { // continuous rev, gesture pachhi matra start
    if (ngf19Game !== "turbo" || ngfRaceMuted) { ngf20EngineStop(); return; }
    var ac = ngf12Audio(); if (!ac) return;
    try {
      if (!ngf20Eng) {
        var o = ac.createOscillator(), o2 = ac.createOscillator();
        var f = ac.createBiquadFilter(), g = ac.createGain();
        o.type = "sawtooth"; o2.type = "square"; f.type = "lowpass";
        f.frequency.value = 900; g.gain.value = 0;
        o.connect(f); o2.connect(f); f.connect(g); g.connect(ac.destination);
        o.start(); o2.start(); ngf20Eng = { o: o, o2: o2, f: f, g: g };
      }
      var hz = ngf20EngineHz(speed, Date.now() < ngf20NitroUntil), t = ac.currentTime;
      ngf20Eng.o.frequency.setTargetAtTime(hz, t, 0.08);
      ngf20Eng.o2.frequency.setTargetAtTime(hz * 2.02, t, 0.08);
      ngf20Eng.f.frequency.setTargetAtTime(700 + hz * 4, t, 0.1);
      ngf20Eng.g.gain.setTargetAtTime(0.035 + Math.min(0.05, speed / 4000), t, 0.12);
    } catch (e) {}
  }
  function ngf19Remove() {
    ngf20EngineStop(); ngf20ArtGame = "";
    if (ngf19Frame.isConnected) ngf19Frame.remove();
    if (ngf19Media && ngf19Media.classList) ngf19Media.classList.remove("ngf19-media");
    ngf19Game = null; ngf19Media = null; ngf19Dlg = null; ngf19Key = "";
    ngf19Seen = null; ngf19SeenSince = 0; ngf19EvWas = "";
  }
  function ngf19Play(ev) { // gesture pachhi matra caller; mute shared
    if (!ngf19Game || ngfRaceMuted) return;
    var now = Date.now(), cool = ev === "tap" ? 220 : ev === "cue" || ev === "rev" ? 350 : 2500;
    if (!ngf15ThrottleOk(ngf19LastAt[ev], now, cool)) return;
    var ac = ngf12Audio(); if (!ac) return;
    ngf19LastAt[ev] = now;
    try {
      (ngf19SoundPlan(ngf19Game, ev).length ? ngf19SoundPlan(ngf19Game, ev)
        : ngf21SoundPlan(ngf19Game, ev)).forEach(function (nt) {
        var o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + nt[1];
        o.type = nt[3]; o.frequency.value = nt[0];
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(nt[4], t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + nt[2]);
        o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + nt[2] + 0.05);
      });
      if (ev === "nitro" || ev === "cue") { // whoosh / cue air noise layer
        var dur = ev === "nitro" ? 0.45 : 0.08;
        var len = Math.floor(ac.sampleRate * dur), buf = ac.createBuffer(1, len, ac.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
        var s = ac.createBufferSource(); s.buffer = buf;
        var f = ac.createBiquadFilter(); f.type = "bandpass";
        f.frequency.value = ev === "nitro" ? 1800 : 3200;
        var ng = ac.createGain(); ng.gain.value = ev === "nitro" ? 0.06 : 0.03;
        s.connect(f); f.connect(ng); ng.connect(ac.destination); s.start();
      }
    } catch (e) {}
  }

  function ngf21Fallback() { // DOM game: fixed dialog + thulo stage
    var els = document.querySelectorAll("div,section,dialog");
    var best = null, bestArea = 1e18;
    for (var i = 0; i < els.length && i < 900; i++) {
      var el = els[i];
      if (el.closest && el.closest("#ngf-root,#ngf19-frame,#ngf17-frame,header,footer,nav")) continue;
      if (ngf23InArticle(el)) continue; // v23 post container dialog hoina
      if (!ngfVisibleEl(el)) continue;
      var r = el.getBoundingClientRect();
      if (r.width < Math.min(300, innerWidth * 0.55)
          || r.height < Math.min(300, innerHeight * 0.4)) continue;
      var pos = ""; try { pos = getComputedStyle(el).position; } catch (e) {}
      var modalLike = el.tagName === "DIALOG"
        || el.getAttribute("role") === "dialog"
        || /(modal|dialog|game[-_]?box|game[-_]?wrap)/i
             .test(String(el.className || "") + " " + String(el.id || ""));
      // v23: "overlay" class / fixed matra pugena — fixed bhaye thulo
      var dlgLike = modalLike || (pos === "fixed"
        && ngf23FixedDialogOk(r.width, r.height, innerWidth, innerHeight));
      if (!dlgLike) continue;
      var txt = ngfElText(el).slice(0, 8000);
      var gfb = ngf21GameFor(txt);
      if (!gfb) continue; // list/homepage/post = null (game cues chahinchha)
      if (!ngf23Gate({ dialog: true, game: gfb, mediaTag: "canvas",
          inArticle: false, dialogW: r.width, dialogH: r.height,
          vw: innerWidth, vh: innerHeight,
          list: ngf17IsListText(txt.slice(0, 900)) })) continue;
      var area = r.width * r.height;
      if (area < bestArea) { bestArea = area; best = el; } // sabaibhanda sano dialog
    }
    if (!best) return null;
    var stage = null, stageArea = 0, kids = best.querySelectorAll("div,canvas,img,svg,section");
    for (var j = 0; j < kids.length && j < 500; j++) {
      var k = kids[j];
      if (k.closest && k.closest("#ngf-root,#ngf19-frame,#ngf17-frame,.ngf15-bar")) continue;
      if (ngf23InArticle(k)) continue; // v23
      if (k.tagName === "IMG") continue; // v23 hero img stage hoina
      if (!ngfVisibleEl(k)) continue;
      var kr = k.getBoundingClientRect();
      if (kr.width < 200 || kr.height < 140) continue;
      if (kr.width > innerWidth * 0.99 && kr.height > innerHeight * 0.95) continue;
      var ka = kr.width * kr.height;
      if (ka > stageArea) { stageArea = ka; stage = k; }
    }
    return stage ? { dlg: best, media: stage } : null;
  }
  function ngfSyncV19() { try { ngfSyncV19Inner(); } catch (e) { ngf19Remove(); } }
  function ngfSyncV19Inner() {
    if (document.hidden) return;
    var media = ngf15FindMedia();
    var dlg = media ? ngf17DialogFor(media) : null;
    if (!media || !dlg) { // v21 DOM game fallback (canvas chhaina)
      var fb = ngf21Fallback();
      if (!fb) { ngf19Remove(); return; }
      media = fb.media; dlg = fb.dlg;
    }
    var txt = ngfElText(dlg).slice(0, 8000); // v22 cues truncation band
    var game = ngf21GameFor(txt); // v21 ALL games (turbo/pool cue sahit)
    if (!game) { ngf19Remove(); return; } // list/homepage = no touch
    if (game === "turbo") { // race canvas nai media (cue gate, title hoina)
      var done24 = ngf24TurboFinished(ngf24VisibleText(dlg).slice(0, 8000));
      var ctx16 = ngf16RaceCtx();
      if (ctx16 && ctx16.canvas) { media = ctx16.canvas; dlg = ctx16.dialog || dlg; }
      // v24: Finished/Race again/Garage+Menu/Mission done dekhiye
      // supercar+engine hataune — active race ma matra basne
      // (original dialog ra race-ctx dialog duitai check)
      if (done24
          || ngf24TurboFinished(ngf24VisibleText(dlg).slice(0, 8000))) {
        if (ngf19Game === "turbo" && ngf19EvWas !== "finish")
          ngf19Play("finish"); // ekchoti finish sound, engine banda
        ngf19Remove(); return;
      }
    }
    var r = media.getBoundingClientRect(), dr = dlg.getBoundingClientRect();
    if (!ngf19Gate({ dialog: true, game: game, mediaW: r.width, mediaH: r.height,
        dialogW: dr.width, dialogH: dr.height, list: ngf17IsListText(txt) })) {
      ngf19Remove(); return;
    }
    // v23 leak gate: post/homepage/list ma frame kahile basdaina
    if (!ngf23Gate({ dialog: true, game: game, mediaTag: media.tagName,
        inArticle: ngf23InArticle(media) || ngf23InArticle(dlg),
        dialogW: dr.width, dialogH: dr.height,
        vw: innerWidth, vh: innerHeight,
        list: ngf17IsListText(txt) })) { ngf19Remove(); return; }
    if (ngf19Seen !== media) { // stability: init bichma nachhune
      if (ngf19Frame.isConnected) ngf19Remove();
      ngf19Seen = media; ngf19SeenSince = Date.now(); return;
    }
    if (!ngf18FrameReady(ngf19SeenSince, Date.now())) return;
    var host = null; // positioned host matra, parent mutate nagarne
    try {
      if (ngf18HostOk(getComputedStyle(dlg).position)) host = dlg;
      else if (media.parentNode && ngf18HostOk(getComputedStyle(media.parentNode).position))
        host = media.parentNode;
    } catch (e) {}
    if (!host) { ngf19Remove(); return; }
    var dupes = document.querySelectorAll("#ngf19-frame");
    for (var i = 0; i < dupes.length; i++)
      if (dupes[i] !== ngf19Frame) dupes[i].remove();
    if (ngf19Media && ngf19Media !== media && ngf19Media.classList)
      ngf19Media.classList.remove("ngf19-media");
    ngf19Game = game; ngf19Media = media; ngf19Dlg = dlg;
    if (!media.classList.contains("ngf19-media")) media.classList.add("ngf19-media");
    try { if (media.tagName === "CANVAS") { var g2 = media.getContext("2d");
      if (g2) { g2.imageSmoothingEnabled = true; g2.imageSmoothingQuality = "high"; } } } catch (e) {}
    if (ngf19Frame.parentNode !== host) { host.appendChild(ngf19Frame); ngf19Key = ""; }
    var pr = host.getBoundingClientRect();
    var key = [game, Math.round(r.left), Math.round(r.top),
      Math.round(r.width), Math.round(r.height)].join(",");
    if (key !== ngf19Key) { // change-only DOM
      ngf19Key = key;
      var th = ngf19Theme(game) || ngf21Theme(game);
      ngf19Frame.style.left = (r.left - pr.left + host.scrollLeft) + "px";
      ngf19Frame.style.top = (r.top - pr.top + host.scrollTop) + "px";
      ngf19Frame.style.width = r.width + "px";
      ngf19Frame.style.height = r.height + "px";
      ngf19Frame.style.border = "none"; // v23 frame chhaina
      ngf19Frame.style.background = "transparent";
      ngf19Frame.style.boxShadow = "none";
      ngf19Frame.dataset.game = game;
    }
    if (ngf20ArtGame !== game) { // visible realistic art, ekchoti
      ngf20ArtGame = game;
      // v23: turbo supercar / pool balls-cue matra; aru game sound only
      ngf19Frame.querySelector("#ngf20-art").innerHTML =
        game === "turbo" ? ngf20CarSvg(ngf22CarIdx)
        : game === "pool8" ? ngf20PoolSvg() : "";
      // v25: rival car mathi track ma, active turbo race ma matra
      // (Finished ma v24 gate le frame nai remove garchha = duitai jancha)
      ngf19Frame.querySelector("#ngf25-rival").innerHTML =
        game === "turbo" ? ngf25RivalSvg(ngf22CarIdx) : "";
    }
    var speed20 = ngf20Speed(txt);
    var art20 = ngf19Frame.querySelector("#ngf20-art");
    if (art20) {
      var bob = game === "turbo" ? Math.min(6, speed20 / 40) : 0;
      art20.style.transform = "translate(-50%,"
        + (game === "turbo" ? "-50%" : "0") + ") translateX("
        + (ngf20Steer * 34) + "px) translateY(" + (-bob) + "px) rotate("
        + (ngf20Steer * 2.2) + "deg) scale(" + (1 + Math.min(.06, speed20 / 5000)) + ")";
    }
    if (game === "turbo") { // v25 rival move: lane weave + najik/tadha
      var rv25 = ngf19Frame.querySelector("#ngf25-rival");
      var rp25 = ngf25RivalPos(speed20, Math.floor(Date.now() / 1000));
      if (rv25) {
        rv25.style.top = rp25.top + "%";
        rv25.style.width = rp25.width + "%";
        rv25.style.transform = "translate(calc(-50% + " + rp25.lane
          + "%),-50%) rotate(" + (rp25.lane * 0.12) + "deg)";
      }
    }
    ngf19Frame.classList.toggle("ngf20-nitro", Date.now() < ngf20NitroUntil);
    if (ngf20Eng) ngf20Engine(speed20); // rev speed sanga
    ngf20Steer *= 0.55;
    // event transition sound (pocket/win/crash/finish), scan cap
    var ev = "", els = dlg.querySelectorAll("div,span,p,h1,h2,h3");
    for (var j = 0; j < els.length && j < 250; j++) {
      if (els[j].children && els[j].children.length > 2) continue;
      if (els[j].closest && els[j].closest("#ngf-root,#ngf19-frame,#ngf17-frame")) continue;
      ev = ngf19EventFor(game, ngfElText(els[j]))
        || ngf21EventFor(game, ngfElText(els[j])); if (ev) break;
    }
    if (ev && ev !== ngf19EvWas) ngf19Play(ev);
    ngf19EvWas = ev;
  }
  document.addEventListener("pointerdown", function (e) { // dialog bhitra matra
    if (ngf19Game === "turbo" && ngf19Dlg && ngf19Dlg.contains(e.target)
        && ngf24TurboFinished(ngf24VisibleText(ngf19Dlg).slice(0, 8000))) {
      ngf19Remove(); return; // v24 finished screen: car/engine chhaina
    }
    if (ngf19Game === "turbo" && ngf19Dlg && ngf19Dlg.contains(e.target)
        && e.clientX >= ngf19Dlg.getBoundingClientRect().left
             + ngf19Dlg.getBoundingClientRect().width * 0.38
        && e.clientX <= ngf19Dlg.getBoundingClientRect().left
             + ngf19Dlg.getBoundingClientRect().width * 0.62
        && !/nitro|n2o|brake/i.test((e.target.textContent || ""))) {
      // v23 center tap = next realistic car (chip chhaina)
      ngf22CarIdx = ngf22CarNext(ngf22CarIdx);
      try { localStorage.setItem("ngf22_car", String(ngf22CarIdx)); } catch (err) {}
      ngf19Frame.querySelector("#ngf20-art").innerHTML = ngf20CarSvg(ngf22CarIdx);
      ngf19Frame.querySelector("#ngf25-rival").innerHTML = ngf25RivalSvg(ngf22CarIdx);
      ngf22CarLabel();
      ngf20Engine(ngf20Speed(ngfElText(ngf19Dlg).slice(0, 8000)) || 80);
      ngf19Play("rev"); return;
    }
    if (!ngf19Game || !ngf19Dlg || !ngf19Dlg.contains(e.target)) return;
    var t = e.target, txt = ((t.textContent || "") + " "
      + (t.getAttribute && t.getAttribute("aria-label") || "")).toLowerCase().slice(0, 60);
    if (ngf19Game === "pool8") {
      ngf19Play("cue"); // tap = cue strike + ball clack
    } else if (ngf19Game !== "turbo") {
      ngf19Play("tap"); // v21 category tap sound (dice/pop/clack...)
    } else {
      var rr = ngf19Dlg.getBoundingClientRect();
      if (e.clientX < rr.left + rr.width * 0.38) ngf20Steer = -1;
      else if (e.clientX > rr.left + rr.width * 0.62) ngf20Steer = 1;
      ngf20Engine(ngf20Speed(ngfElText(ngf19Dlg).slice(0, 8000)) || 40); // v22 tap engine
      if (/nitro|n2o|boost/.test(txt)) {
        ngf20NitroUntil = Date.now() + 1400; ngf19Play("nitro");
        ngf19Frame.classList.add("ngf20-nitro");
      } else if (/brake/.test(txt)) ngf19Play("brake");
      else ngf19Play("rev");
      setTimeout(ngfSyncV19, 60);
    }
  }, { capture: true, passive: true });
  document.addEventListener("click", function (e) {
    setTimeout(ngfSyncV19, 30); setTimeout(ngfSyncV19, 300); }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setTimeout(ngfSyncV19, 30); }, true);
  ngf18Every(ngfSyncV19, 1000); // existing scheduler, naya interval chhaina
  ngfSyncV19();

  /* ---------- 9. Start ---------- */
  loadLocal(); render(); checkRoleEntry(null); startMigrationRescan();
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
          chain.then(function () { maybeMigrate(); loadLeaderboard(); checkRoleEntry(user); });
        });
      } else {
        if (user) $("ngf-login").textContent = "✅ " + myName;
        fetchMe().then(function () { maybeMigrate(); loadLeaderboard(); checkRoleEntry(user); });
      }
    });
  }).catch(function () {
    cloudOk = false; loadLocal(); render(); maybeMigrate();
    $("ngf-lb").textContent = "Firebase load bhayena (VPN/ad-block?) — points device ma save chha.";
  });
})();
