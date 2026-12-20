/* ============================================================
   NeshanRai Website Games — Firebase overlay v12 (ADDITIVE ONLY)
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
  var NGF_VERSION = "v12";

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
    '<div id="ngf-bar"><button id="ngf-btn" type="button">🏆 v12 · <span id="ngf-btn-points">0</span> pts · 🪙 <span id="ngf-btn-coins">0</span></button>'
    + '<button id="ngf-fm-btn" type="button">📻 FM</button></div>'
    + '<div id="ngf-record-card" role="status">🏆 0 wins · 🎮 0 plays · 🪙 0 · ⭐ 0 pts · 🔥 0<span class="ngf-rc-recent"></span></div>' 
    + '<div id="ngf-entry" role="status"></div>'
    + '<div id="ngf-panel">'
    + '<h3>🏆 Neshan Games Points <span style="background:#f59e0b;color:#111;border-radius:6px;padding:1px 6px;font-size:11px">v12</span></h3>'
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
    new MutationObserver(function (muts) {
      if (root.isConnected && style.isConnected) return;
      for (var i = 0; i < muts.length; i++)
        if (muts[i].target === root || root.contains(muts[i].target)) return;
      insertInline();
    }).observe(document.documentElement, { childList: true, subtree: true });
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
  setInterval(syncDialogPlacement, 1000); // cheap no-op check matra
  var ngfSyncTimer = null;
  try { // v9: afno write ignore; card thik bhaye observer le kei gardaina
    new MutationObserver(function (muts) {
      if (ngfWriting || document.hidden) return;
      if (ngfDialogOpen && ngfDialogCard.isConnected && ngfAnchorCache
          && ngfAnchorCache.isConnected
          && ngfDialogCard.previousElementSibling === ngfAnchorCache
          && (ngfBonusPill.nextElementSibling === ngfAnchorCache
              || ngf8IsBonusText(ngfElText(ngfAnchorCache)))) return;
      var relevant = false;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t === ngfDialogCard || ngfDialogCard.contains(t) || ngfBonusPill.contains(t) || root.contains(t)) continue;
        relevant = true; break;
      }
      if (!relevant || ngfSyncTimer) return;
      ngfSyncTimer = setTimeout(function () { ngfSyncTimer = null; syncDialogPlacement(); }, 500);
    }).observe(document.documentElement, { childList: true, subtree: true });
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
    var t = ngfAC.currentTime, fr = ngf11EngineFreq(ngfRaceSpeed, ngfRaceAccel);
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
  setInterval(function () { // speed decay + engine follow, DOM nachhune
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
  function ngfSyncRaceHd() {
    if (document.hidden) return;
    // cheap no-op: canvas ustai + rect ustai bhaye kei nagarne
    if (ngfRaceCanvas && ngfRaceCanvas.isConnected && ngfVisibleEl(ngfRaceCanvas)
        && ngfRaceOverlay.isConnected && ngfRaceBar.isConnected) {
      var r0 = ngfRaceCanvas.getBoundingClientRect();
      var k0 = [Math.round(r0.left), Math.round(r0.top), Math.round(r0.width), Math.round(r0.height)].join(",");
      if (k0 === ngfRaceRectKey) return;
    }
    var c = ngfFindRaceCanvas();
    if (!c || !c.parentNode) { // hysteresis 3s (re-render ma blink nahos)
      if (ngfRaceCanvas && ngfRaceOverlay.isConnected) {
        if (!ngfRaceMissSince) ngfRaceMissSince = Date.now();
        if (Date.now() - ngfRaceMissSince < 3000) return;
      }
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
  setInterval(ngfSyncRaceHd, 1000);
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
    + ".ngf12-wheel{transform-box:fill-box;transform-origin:center;animation:ngf12Spin 1.1s linear infinite}"
    + "@keyframes ngf12Spin{to{transform:rotate(360deg)}}"
    + ".ngf12-speed{animation:ngf12Speed .7s ease-in-out infinite alternate}"
    + "@keyframes ngf12Speed{from{opacity:.45}to{opacity:1}}"
    + ".ngf12-shine{animation:ngf12Shine 2.8s ease-in-out infinite}"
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
    + ".ngf-ludo-turn{animation:ngf12Turn 1.2s ease-in-out infinite!important;border-radius:999px!important}"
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
    var c = (ngfRaceCanvas && ngfRaceCanvas.isConnected && ngfVisibleEl(ngfRaceCanvas))
      ? ngfRaceCanvas : ngfFindRaceCanvas();
    if (!c || !c.parentNode) { // 3s hysteresis (re-render blink nahos)
      if (ngfHdCar.isConnected) {
        if (!ngf12RaceMissSince) ngf12RaceMissSince = Date.now();
        if (Date.now() - ngf12RaceMissSince < 3000) return;
        ngfHdCar.remove();
      }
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
  setInterval(ngfSyncV12, 1000);
  ngfSyncV12();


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
        if (t === ngfDialogCard || ngfDialogCard.contains(t) || root.contains(t)) continue;
        rel = true; break; }
      if (!rel) return; }
    var wait = Math.max(700, 2500 - (Date.now() - ngfLastScanAt));
    scanTimer = setTimeout(function () { scanTimer = null; ngfLastScanAt = Date.now(); scan(); }, wait);
  }
  try { // characterData chhaina: countdown/timer text change le scan trigger nagarne
    new MutationObserver(scheduleScan).observe(document.documentElement, { childList: true, subtree: true });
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
  setInterval(applyFm, 3000); // v9: state-change matra apply huncha // dhilo load / auto-open bhaye pani collapsed nai basos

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
