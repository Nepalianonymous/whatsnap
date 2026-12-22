/* ============================================================
   NeshanRai Website Games — Firebase overlay v53 (inline g9+g9-ludo, no mirror fetch)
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
  var NGF_VERSION = "v53";
  /* v53 inline mirror: own g9/g9-ludo/vx69l/g9.css embedded,
     inline <script> text execution = register turuntai,
     mirror network fetch chhaina (device/VPN slow/blocked). */
  var NGF53_INLINE = {"g9-ludo.js": "/*! (c) 2026 Vdjneshan - https://neshanrai.blogspot.com - protected build */\n!function(t){var e=\"\";try{e=String(t.location&&t.location.hostname||\"\").toLowerCase()}catch(t){}if(!t.__VDJ_V58_OFF&&!/^(neshanrai\\.blogspot\\.com|vdjneshan-media\\.sites\\.tab\\.bot|neshanrai-blogspot-com\\.translate\\.goog|www\\.blogger\\.com)$/.test(e)&&\"undefined\"!=typeof document){if(!t.__vx58c){t.__vx58c=1;var a=function(){try{var t=document,e=t.createElement(\"div\");e.setAttribute(\"style\",\"position:fixed;left:0;right:0;top:0;z-index:2147483647;background:#0a0e27;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:14px;text-align:center\"),e.innerHTML='Copied from Vdjneshan \u2014 visit <a style=\"color:#00d4ff\" href=\"https://neshanrai.blogspot.com/\">neshanrai.blogspot.com</a>',(t.body||t.documentElement).appendChild(e)}catch(t){}};document.body?a():document.addEventListener(\"DOMContentLoaded\",a)}throw new Error(\"Vdjneshan: this copy is not allowed. Visit https://neshanrai.blogspot.com\")}}(window),function(){\"use strict\";var t=window,e=document;(t.vx9G=t.vx9G||{}).ludo=function(a,n){var r=!t.__VDJ_V42_OFF,i=n.esc||function(t){return String(null==t?\"\":t).replace(/[&<>\"']/g,function(t){return{\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[t]})},o=n.net,l=!!n.lite;function s(e,a){try{t.__vx9QA&&(t.__vx9QA.lt=t.__vx9QA.lt||[]).push([e,a,Date.now()])}catch(t){}}function c(t){try{V()&&n.snd(t)}catch(t){}}var d=[\"#1fa64a\",\"#f5c400\",\"#1e88e5\",\"#e53935\"],f=[\"#0b6b2c\",\"#b88a00\",\"#0d4fa0\",\"#a3191a\"],u=[\"#6fe08f\",\"#ffe36b\",\"#6cc0ff\",\"#ff8a80\"],p=[\"#39ff88\",\"#ffe23d\",\"#38c8ff\",\"#ff3b6b\"],v=[\"Green\",\"Yellow\",\"Blue\",\"Red\"],g=[39,0,13,26],h={8:1,21:1,34:1,47:1},b={39:1,0:1,13:1,26:1,8:1,21:1,34:1,47:1},m=[];!function(){var t,e;function a(t,e){m.push([t,e])}for(t=1;t<=5;t++)a(t,6);for(e=5;e>=0;e--)a(6,e);for(a(7,0),e=0;e<=5;e++)a(8,e);for(t=9;t<=14;t++)a(t,6);for(a(14,7),t=14;t>=9;t--)a(t,8);for(e=9;e<=14;e++)a(8,e);for(a(7,14),e=14;e>=9;e--)a(6,e);for(t=5;t>=0;t--)a(t,8);a(0,7),a(0,6)}();var x=[[[7,13],[7,12],[7,11],[7,10],[7,9]],[[1,7],[2,7],[3,7],[4,7],[5,7]],[[7,1],[7,2],[7,3],[7,4],[7,5]],[[13,7],[12,7],[11,7],[10,7],[9,7]]],y=[[0,9],[0,0],[9,0],[9,9]],k=[[1.95,1.95],[4.05,1.95],[1.95,4.05],[4.05,4.05]],w=[[7.5,8.55],[6.45,7.5],[7.5,6.45],[8.55,7.5]],S=l?170:155,M=!1,q=0,C=[],T=\"function\"==typeof n.setTimeout?n.setTimeout:t.__vdjRawST||t.setTimeout,L=\"function\"==typeof n.SI?n.SI:\"function\"==typeof n.setInterval?n.setInterval:t.__vdjRawSI||t.setInterval;function _(e){try{\"function\"==typeof n.clearTimeout?n.clearTimeout(e):t.clearTimeout(e)}catch(t){}try{t.clearInterval(e)}catch(t){}}function A(e,a){var n=L.call(t,function(){if(M)return _(n);try{e()}catch(t){try{console.warn(\"[VDJ Ludo]\",t)}catch(t){}}},a);return n}function E(e,a){var n=T.call(t,function(){if(!M)try{e()}catch(t){try{console.warn(\"[VDJ Ludo]\",t)}catch(t){}}},a);return C.push(n),C.length>400&&(C=C.slice(-200)),n}function P(){C.forEach(_),C=[]}function D(t){return Math.floor(Math.random()*t)}function z(t,e){try{return n.ls(t,e)}catch(t){return null}}function V(){try{if(\"function\"==typeof n.sndOn)return!!n.sndOn()}catch(t){}var t=z(\"vx8Sound\");return null==t||!!t}function R(){try{return\"function\"==typeof n.ac?n.ac():null}catch(t){return null}}var j=z(\"vx9Ludo\")||{w:0,p:0},O=r?[\"classic\",\"dark\",\"neon\",\"nepal\",\"gold\"]:[\"classic\",\"dark\",\"neon\"],I=O.indexOf(z(\"vx9LudoTheme\"))>=0?z(\"vx9LudoTheme\"):\"classic\",N={classic:{nm:\"Classic\",fa:\"#8a5527\",fb:\"#3d210c\",fh:\"rgba(255,224,178,.6)\",grid:\"#aeb7c4\",ca:\"#ffffff\",cb:\"#e6ebf2\",ya:\"#ffffff\",yb:\"#e9edf4\",star:\"#a3adbb\",page:\"#0b1430\"},dark:{nm:\"Dark\",fa:\"#3b4a63\",fb:\"#0d1424\",fh:\"rgba(170,190,220,.45)\",grid:\"#0a101d\",ca:\"#2c3b55\",cb:\"#1e2a40\",ya:\"#24324b\",yb:\"#172236\",star:\"#8090ad\",page:\"#070b18\"},neon:{nm:\"Neon\",fa:\"#3a0d66\",fb:\"#0a0220\",fh:\"rgba(232,121,249,.8)\",grid:\"#04010d\",ca:\"#151034\",cb:\"#0d0a24\",ya:\"#120d2e\",yb:\"#08061a\",star:\"#b794ff\",neon:1,page:\"#05030f\"}};function W(){return N[I]||N.classic}function J(t){return W().neon?p[t]:d[t]}function B(t,e,a){if(e<0)return[y[t][0]+k[a][0],y[t][1]+k[a][1]];if(e<=50){var n=m[(g[t]+e)%52];return[n[0]+.5,n[1]+.5]}if(e<=55){var r=x[t][e-51];return[r[0]+.5,r[1]+.5]}return w[t].slice()}function F(t,e){return e>=0&&e<=50?(g[t]+e)%52:-1}function H(t,e,a,n){var r=t.tok[e][a];return!(r>=56)&&(r<0?6===n:r+n<=56)}function G(t,e,a){for(var n=[],r=0;r<4;r++)H(t,e,r,a)&&n.push(r);return n}function Y(t,e,a,n){var r=t.tok[e][a],i=r<0?0:r+n,o=[];t.tok[e][a]=i;var l=F(e,i);if(l>=0&&!b[l])for(var s=0;s<4;s++)if(s!==e&&t.act[s])for(var c=0;c<4;c++)F(s,t.tok[s][c])===l&&(o.push([s,c,t.tok[s][c]]),t.tok[s][c]=-1);var d=56===i,f=t.q?t.tok[e].some(function(t){return t>=56}):t.tok[e].every(function(t){return t>=56});return f&&t.win.indexOf(e)<0&&t.win.push(e),{k:\"move\",c:e,i:a,from:r,to:i,cap:o,extra:(6===n||o.length>0||d)&&!f,r:n,fin:d}}function Q(t,e){for(var a=1;a<=4;a++){var n=(e+a)%4;if(t.act[n]&&t.win.indexOf(n)<0)return n}return e}function U(t,e){for(var a={v:1,act:[0,0,0,0],seat:[null,null,null,null],tok:[],turn:t[0],dice:0,ph:\"roll\",six:0,seq:0,win:[],ev:null,t0:Date.now()},n=0;n<4;n++)a.tok.push([-1,-1,-1,-1]);return t.forEach(function(t,n){a.act[t]=1,a.seat[t]=e[n]}),a}function X(t,e){return t.tok[e].reduce(function(t,e){return t+(e<0?0:e+1)},0)}function Z(t,e,a){if(a<0||b[a])return 0;for(var n=0,r=0;r<4;r++)if(r!==e&&t.act[r])for(var i=0;i<4;i++){var o=F(r,t.tok[r][i]);if(o<0)t.tok[r][i]<0&&g[r]===a&&(n+=.5);else{var l=(a-o+52)%52;l>=1&&l<=6&&n++}}return n}function $(t,e,a,n){var r=n[0],i=-1e9;return n.forEach(function(n){var o=t.tok[e][n],l=o<0?0:o+a,s=F(e,l),c=0;if(s>=0&&!b[s])for(var d=0;d<4;d++)if(d!==e&&t.act[d])for(var f=0;f<4;f++)F(d,t.tok[d][f])===s&&(c+=120+t.tok[d][f]);56===l&&(c+=90),o<0&&(c+=55),o<=50&&l>50&&(c+=45),s>=0&&b[s]&&(c+=28),c-=38*Z(t,e,s),c+=30*Z(t,e,F(e,o)),(c+=.6*l+6*Math.random())>i&&(i=c,r=n)}),r}r&&(N.nepal={nm:\"Nepal \ud83c\uddf3\ud83c\uddf5\",fa:\"#c8102e\",fb:\"#4a0612\",fh:\"rgba(255,200,210,.6)\",grid:\"#1f3270\",ca:\"#fffaf4\",cb:\"#f4e7de\",ya:\"#fffcf7\",yb:\"#f7ece4\",star:\"#003893\",page:\"#12081a\"},N.gold={nm:\"Gold\",fa:\"#d4a017\",fb:\"#5c3d00\",fh:\"rgba(255,236,160,.7)\",grid:\"#7a5a10\",ca:\"#fffaf0\",cb:\"#f3e9cf\",ya:\"#fffdf5\",yb:\"#f5ecd5\",star:\"#b8860b\",page:\"#120c02\"});var K='font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;';a.innerHTML=\"<style>.g9l{width:100%;max-width:520px;margin:0 auto;padding:0;color:#fff;\"+K+\"font-size:15px;line-height:1.3;position:relative;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;box-sizing:border-box}.g9l *{box-sizing:border-box}.g9l button{\"+K+'margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent;color:#fff;line-height:1.2}.g9l b{font-weight:800}.g9l small{font-size:12px}.g9l .st{font-size:12.5px;color:#a9b8d8;text-align:center;line-height:1.4}.g9l .lm{display:flex;flex-direction:column;gap:10px;padding:4px 2px 8px}.g9l .hero{position:relative;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:radial-gradient(120% 140% at 0% 0%,#3b1d7a 0%,#1a1446 45%,#0c1638 100%);border:1px solid rgba(255,255,255,.12);box-shadow:0 10px 26px rgba(0,0,0,.45);overflow:hidden}.g9l .hero:after{content:\"\";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.14),transparent);animation:g9lsh 4.5s ease-in-out infinite}@keyframes g9lsh{0%,55%{transform:translateX(0)}100%{transform:translateX(420%)}}.g9l .hero canvas{width:74px;height:74px;flex:0 0 auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.55));animation:g9lfl 3.4s ease-in-out infinite}@keyframes g9lfl{50%{transform:translateY(-4px) rotate(-3deg)}}.g9l .hero .tt{display:block;font:900 30px/1 system-ui,sans-serif;letter-spacing:.03em;background:linear-gradient(180deg,#fff6c9 0%,#ffd54a 45%,#ff9f1c 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 rgba(120,40,0,.55))}.g9l .hero small{display:block;color:#c9d4f5;margin-top:5px;font-size:12px}.g9l .me{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:8px 10px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}.g9l .me .mav{width:40px;height:40px;border-radius:12px;background-size:cover;border:2px solid #ffd54a;flex:0 0 auto}.g9l .me>div:not(.thr){flex:1;min-width:0}.g9l .me b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g9l .me small{color:#a9b8d8}.g9l .thr{flex:1 1 100%;display:flex;gap:6px;align-items:center}.g9l .thr span{font-size:11.5px;color:#a9b8d8;font-weight:700;margin-right:auto}.g9l .chip{border:0;border-radius:999px;padding:7px 12px;background:rgba(255,255,255,.1);font:800 12.5px system-ui,sans-serif;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}.g9l .chip.on{background:linear-gradient(135deg,#ffd54a,#ff9f1c);color:#3a1d00;box-shadow:0 3px 0 #b45309}.g9l .cards{display:grid;grid-template-columns:1fr 1fr;gap:10px}.g9l .cd2{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:3px;border:0;border-radius:20px;padding:12px 12px 13px;min-height:112px;text-align:left;overflow:hidden;box-shadow:0 6px 0 rgba(0,0,0,.3),0 12px 24px rgba(0,0,0,.35);transition:transform .08s}.g9l .cd2:active{transform:translateY(4px) scale(.98);box-shadow:0 2px 0 rgba(0,0,0,.3)}.g9l .cd2:before{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,0) 48%);pointer-events:none}.g9l .cd2 i{font-style:normal;font-size:27px;width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.22);box-shadow:inset 0 -3px 0 rgba(0,0,0,.18),0 3px 8px rgba(0,0,0,.2);margin-bottom:4px}.g9l .cd2 b{font-size:16px;text-shadow:0 2px 0 rgba(0,0,0,.25)}.g9l .cd2 small{font-size:11.5px;opacity:.92;font-weight:600}.g9l .cd2 em{position:absolute;top:10px;right:10px;font:900 10px system-ui;font-style:normal;background:#ff2d55;padding:3px 7px;border-radius:999px;animation:g9lpu 1.4s ease-in-out infinite}@keyframes g9lpu{50%{opacity:.55}}.g9l .c1{background:linear-gradient(145deg,#22c55e,#0e7a39)}.g9l .c2{background:linear-gradient(145deg,#fb7185,#be123c)}.g9l .c3{background:linear-gradient(145deg,#38bdf8,#1d4ed8)}.g9l .c4{background:linear-gradient(145deg,#fbbf24,#c2410c)}.g9l .sheet{display:none;flex-direction:column;gap:10px;padding:12px;border-radius:18px;background:linear-gradient(160deg,#1c2552,#121a3c);border:1px solid rgba(255,255,255,.14);animation:g9lin .25s}.g9l .sheet.on{display:flex}.g9l .sheet .lb{font:800 12px system-ui;color:#a9b8d8;text-transform:uppercase;letter-spacing:.08em}.g9l .sheet .rw{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.g9l .sw{width:40px;height:40px;border-radius:50%;border:3px solid transparent;padding:0;box-shadow:inset 0 -5px 0 rgba(0,0,0,.25),inset 0 4px 6px rgba(255,255,255,.4),0 3px 8px rgba(0,0,0,.35)}.g9l .sw.on{border-color:#fff;transform:scale(1.1)}.g9l .go2{border:0;border-radius:16px;padding:13px;font:900 17px system-ui,sans-serif;background:linear-gradient(180deg,#4ade80,#16a34a);box-shadow:0 5px 0 #0f6b30,0 10px 20px rgba(0,0,0,.3);text-shadow:0 2px 0 rgba(0,0,0,.2)}.g9l .go2:active{transform:translateY(3px);box-shadow:0 2px 0 #0f6b30}.g9l .go2.b{background:linear-gradient(180deg,#60a5fa,#2563eb);box-shadow:0 5px 0 #1e3a8a,0 10px 20px rgba(0,0,0,.3)}.g9l .go2.g{background:linear-gradient(180deg,#475569,#334155);box-shadow:0 5px 0 #1e293b}.g9l .go2.wa{background:linear-gradient(180deg,#34d399,#059669);box-shadow:0 5px 0 #065f46}.g9l .prv{padding:12px;border-radius:18px;background:linear-gradient(160deg,rgba(168,85,247,.22),rgba(59,130,246,.12));border:1px solid rgba(168,85,247,.35);display:flex;flex-direction:column;gap:8px}.g9l .prv b{font-size:15px}.g9l .prv small{color:#c9b8f0}.g9l .code{display:flex;gap:8px}.g9l .code input{flex:1;min-width:0;height:46px;margin:0;padding:0 8px;border-radius:12px;border:2px solid #6d5bd0;background:#0a1030;color:#fff;font:900 19px system-ui,sans-serif;text-transform:uppercase;letter-spacing:.22em;text-align:center;outline:0;box-shadow:inset 0 3px 6px rgba(0,0,0,.4)}.g9l .code button{border:0;border-radius:12px;padding:0 14px;height:46px;background:#4c3fb0;font:800 14px system-ui;box-shadow:0 3px 0 #2e2475}.g9l .code button.nw{background:#16a34a;box-shadow:0 3px 0 #0f6b30}.g9l .rules{font-size:11.5px;color:#8fa0c4;text-align:center;line-height:1.45;padding:0 6px}.g9l .wt{display:flex;flex-direction:column;gap:12px;align-items:center;padding:8px 2px}.g9l .wh{display:flex;align-items:center;gap:10px}.g9l .wh b{font-size:20px}.g9l .spn{width:22px;height:22px;border-radius:50%;border:3px solid rgba(255,255,255,.2);border-top-color:#ffd54a;animation:g9lsp .8s linear infinite}@keyframes g9lsp{to{transform:rotate(360deg)}}.g9l .cdr{position:relative;width:96px;height:96px}.g9l .cdr svg{width:96px;height:96px;transform:rotate(-90deg)}.g9l .cdr circle{fill:none;stroke-width:7}.g9l .cdr .bgc{stroke:rgba(255,255,255,.1)}.g9l .cdr .fgc{stroke:#ffd54a;stroke-linecap:round;stroke-dasharray:100;transition:stroke-dashoffset .5s linear}.g9l .cdr span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 34px system-ui;color:#ffd54a;text-shadow:0 3px 12px rgba(255,213,74,.45)}.g9l .seats{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}.g9l .seat{position:relative;border-radius:16px;padding:10px;display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.05);border:2px dashed rgba(255,255,255,.2);min-height:66px;min-width:0;overflow:hidden}.g9l .seat.f{border-style:solid;background:linear-gradient(135deg,rgba(255,255,255,.12),rgba(255,255,255,.03));animation:g9lpop .45s cubic-bezier(.2,1.6,.4,1)}@keyframes g9lpop{0%{transform:scale(.7);opacity:0}100%{transform:scale(1);opacity:1}}.g9l .seat .sa{width:44px;height:44px;border-radius:13px;flex:0 0 auto;background-size:cover;border:3px solid;box-shadow:0 3px 8px rgba(0,0,0,.35)}.g9l .seat .sa.q{background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:20px;animation:g9lpu 1s ease-in-out infinite}.g9l .seat div{min-width:0}.g9l .seat b{font-size:14px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g9l .seat small{font-size:11px;color:#9fb0d0}.g9l .shr{width:100%;display:flex;flex-direction:column;gap:8px;align-items:center;padding:10px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}.g9l .rc{font:900 22px system-ui;background:#0a1230;border:2px solid #3b4a7a;border-radius:12px;padding:5px 14px;letter-spacing:.24em;color:#ffd54a}.g9l .shr .rw{display:flex;gap:8px;width:100%}.g9l .shr .rw button{flex:1;padding:10px;font-size:14px}.g9l .wt>.go2{align-self:stretch}.g9l .gm2{position:relative;padding-bottom:2px}.g9l .tb{display:flex;align-items:center;gap:6px;margin:0 0 6px}.g9l .tb .ib{width:36px;height:36px;border:0;border-radius:12px;background:rgba(255,255,255,.1);font-size:17px;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:inset 0 -2px 0 rgba(0,0,0,.25)}.g9l .tb .ib.off{opacity:.45}.g9l .tb .ttl{flex:1;min-width:0;text-align:center}.g9l .tb .ttl b{display:block;font-size:15px;letter-spacing:.04em;color:#ffd54a}.g9l .tb .ttl small{display:block;font-size:11px;color:#a9b8d8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g9l .pr{display:flex;justify-content:space-between;gap:6px;margin:4px 0}.g9l .pl{--c:#888;position:relative;flex:1 1 0;display:flex;align-items:center;gap:5px;padding:4px;border-radius:16px;background:rgba(255,255,255,.05);min-width:0;opacity:.72;transition:opacity .2s,background .2s}.g9l .pl.r{flex-direction:row-reverse}.g9l .pl.r .nm{text-align:right}.g9l .pl.x{visibility:hidden}.g9l .pl:not(.on) .dz{display:none}.g9l .pl.on{opacity:1;background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.04));box-shadow:0 0 0 2px var(--c),0 6px 18px rgba(0,0,0,.35)}.g9l .avw{position:relative;width:50px;height:50px;flex:0 0 auto}.g9l .av{position:absolute;left:4px;top:4px;width:42px;height:42px;border-radius:12px;background-color:#334;background-size:cover;border:3px solid var(--c);box-shadow:0 3px 8px rgba(0,0,0,.4)}.g9l .rg{position:absolute;left:0;top:0;width:50px;height:50px;transform:rotate(-90deg);overflow:visible}.g9l .rg circle{fill:none;stroke:#4ade80;stroke-width:4;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:0;opacity:0}.g9l .rg.tm circle{opacity:1;animation:g9lrg var(--d,15s) linear forwards}@keyframes g9lrg{0%{stroke-dashoffset:0;stroke:#4ade80}55%{stroke:#facc15}100%{stroke-dashoffset:100;stroke:#ef4444}}.g9l .bdg,.g9l .crn{position:absolute;font-style:normal;line-height:1;pointer-events:none}.g9l .bdg{right:-3px;bottom:-3px;font-size:15px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}.g9l .crn{left:50%;top:-12px;transform:translateX(-50%) rotate(-12deg);font-size:17px;display:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}.g9l .pl.ld .crn{display:block}.g9l .dz{position:relative;width:48px;height:48px;border-radius:14px;flex:0 0 auto;background:linear-gradient(160deg,var(--c),rgba(0,0,0,.35)),var(--c);box-shadow:inset 0 2px 0 rgba(255,255,255,.35),inset 0 -4px 0 rgba(0,0,0,.3),0 4px 10px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;cursor:pointer}.g9l .dz canvas{width:42px;height:42px;display:block}.g9l .dz.go{animation:g9lb .9s ease-in-out infinite}@keyframes g9lb{50%{transform:scale(1.1)}}.g9l .dz.go:after{content:\"\";position:absolute;inset:-4px;border-radius:17px;border:3px solid #fff;animation:g9lpu .9s ease-in-out infinite}.g9l .ar{position:absolute;left:50%;top:-17px;margin-left:-8px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:11px solid #fff;filter:drop-shadow(0 2px 2px rgba(0,0,0,.5));display:none;animation:g9lar .7s ease-in-out infinite}.g9l .pr.bot .ar{top:auto;bottom:-17px;border-top:0;border-bottom:11px solid #fff}.g9l .dz.go .ar{display:block}@keyframes g9lar{50%{transform:translateY(-5px)}}.g9l .pr.bot .dz.go .ar{animation-name:g9lar2}@keyframes g9lar2{50%{transform:translateY(5px)}}.g9l .nm{flex:1;min-width:0}.g9l .nm b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;font-size:12.5px;line-height:1.15;overflow:hidden;word-break:normal;overflow-wrap:break-word;text-shadow:0 1px 2px rgba(0,0,0,.5)}.g9l .nm small{display:block;font-size:10.5px;color:#b8c6e6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g9l .bw{position:relative}.g9l canvas.bd{display:block;width:100%;touch-action:manipulation;filter:drop-shadow(0 12px 20px rgba(0,0,0,.55))}.g9l .msg{text-align:center;font-weight:800;font-size:14.5px;min-height:20px;margin:4px 0 0;color:#e8eefc}.g9l .vbar{display:flex;align-items:center;gap:7px;margin:7px 2px 0;padding:6px 7px;border-radius:18px;background:linear-gradient(180deg,rgba(40,48,98,.85),rgba(18,22,52,.9));border:1px solid rgba(255,255,255,.12);box-shadow:0 4px 14px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08);min-height:50px}.g9l .vbar button{border:0;cursor:pointer;color:#fff;font:800 13px system-ui,sans-serif;line-height:1}.g9l .vbar .vt{flex:1 1 auto;min-width:0;font:700 12px system-ui,sans-serif;color:#cfd8ff;line-height:1.25}.g9l .vbar .vt b{color:#fff}.g9l .vbar .vt small{display:block;font-weight:600;color:#93a0d6;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g9l .vbar .vj{flex:0 0 auto;padding:11px 15px;border-radius:999px;font-size:14.5px;background:linear-gradient(180deg,#36e07f,#0fa958);box-shadow:0 3px 0 #08733b,0 6px 16px rgba(20,200,110,.35);text-shadow:0 1px 1px rgba(0,0,0,.25)}.g9l .vbar .vj:active{transform:translateY(2px);box-shadow:0 1px 0 #08733b}.g9l .vbar .vm{flex:0 0 auto;width:46px;height:46px;border-radius:50%;font-size:22px;background:radial-gradient(circle at 35% 30%,#4cf29a,#0e9f55);box-shadow:0 3px 0 #08733b,0 0 0 0 rgba(76,242,154,.0);transition:box-shadow .12s}.g9l .vbar .vm.off{background:radial-gradient(circle at 35% 30%,#ff7a7a,#c62a3d);box-shadow:0 3px 0 #7d1422}.g9l .vbar .vm.lk{background:radial-gradient(circle at 35% 30%,#8a8fa8,#4a4f68);box-shadow:0 3px 0 #2a2d3d}.g9l .vbar .vm.sp{box-shadow:0 3px 0 #08733b,0 0 0 4px rgba(76,242,154,.45),0 0 18px 6px rgba(76,242,154,.6)}.g9l .vbar .vs,.g9l .vbar .vx,.g9l .vbar .vst{flex:0 0 auto;width:38px;height:38px;border-radius:50%;font-size:17px;background:rgba(255,255,255,.12);box-shadow:inset 0 -2px 0 rgba(0,0,0,.25)}.g9l .vbar .vs.off{background:rgba(255,80,90,.3)}.g9l .vbar .vx{font-size:14px}.g9l .vbar .vst{background:rgba(255,213,74,.22)}.g9l .vbar .vtap{padding:9px 12px;border-radius:999px;background:linear-gradient(180deg,#ffd54a,#f0a500);color:#3a2600;font-size:13px}.g9l .vbar .spn{width:18px;height:18px;border-width:3px;flex:0 0 auto}.g9l .vbar .hs{display:inline-block;padding:2px 7px;border-radius:999px;background:rgba(76,242,154,.18);color:#7dffb7;font-weight:800;margin-left:2px}.g9l .avw .vcb{position:absolute;left:-3px;bottom:-3px;z-index:3;width:21px;height:21px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:11.5px;font-style:normal;background:#1c2350;border:2px solid #4cf29a;box-shadow:0 2px 5px rgba(0,0,0,.5)}.g9l .avw.vc .vcb{display:flex}.g9l .avw.vmo .vcb{border-color:#8a8fa8;opacity:.85}.g9l .avw.vmu .vcb{border-color:#ff5a6a;background:#3a1020}.g9l .avw.vbad .vcb{border-color:#ffb020}.g9l .avw.spk .av{box-shadow:0 0 0 3px #4cf29a,0 0 16px 7px rgba(76,242,154,.9),0 0 34px 12px rgba(76,242,154,.45);animation:g9vsp .45s ease-in-out infinite alternate}.g9l .avw.spk:after{content:\"\";position:absolute;left:-2px;top:-2px;right:-2px;bottom:-2px;border-radius:16px;border:2px solid rgba(76,242,154,.8);animation:g9vwv 1s ease-out infinite;pointer-events:none}@keyframes g9vsp{from{transform:scale(1)}to{transform:scale(1.07)}}@keyframes g9vwv{from{transform:scale(.95);opacity:1}to{transform:scale(1.35);opacity:0}}.g9l .vsh{position:absolute;inset:0;z-index:9;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(6,8,24,.62);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}.g9l .vsh .vcd{width:100%;max-width:330px;padding:20px 18px 16px;border-radius:24px;text-align:center;background:linear-gradient(180deg,#27306e,#141a44);border:1px solid rgba(255,255,255,.14);box-shadow:0 18px 50px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.1);animation:g9vin .22s ease-out}@keyframes g9vin{from{transform:scale(.9);opacity:0}to{transform:none;opacity:1}}.g9l .vsh .vic{width:78px;height:78px;margin:0 auto 10px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:38px;background:radial-gradient(circle at 35% 30%,#4cf29a,#0e9f55);box-shadow:0 0 0 8px rgba(76,242,154,.15),0 0 0 16px rgba(76,242,154,.07),0 8px 24px rgba(20,200,110,.45)}.g9l .vsh h3{margin:4px 0 6px;font:900 21px system-ui,sans-serif;color:#fff}.g9l .vsh p{margin:0 0 10px;font:600 13.5px/1.4 system-ui,sans-serif;color:#c9d2ff}.g9l .vsh ul{list-style:none;margin:0 0 14px;padding:0;text-align:left;font:700 12.5px/1.3 system-ui,sans-serif;color:#e8eeff}.g9l .vsh li{display:flex;gap:8px;align-items:center;padding:6px 10px;margin:4px 0;border-radius:12px;background:rgba(255,255,255,.06)}.g9l .vsh li i{font-style:normal;font-size:16px}.g9l .vsh .vok{display:block;width:100%;padding:14px;border:0;border-radius:16px;font:900 16px system-ui,sans-serif;color:#fff;background:linear-gradient(180deg,#36e07f,#0fa958);box-shadow:0 4px 0 #08733b,0 8px 20px rgba(20,200,110,.35)}.g9l .vsh .vno{display:block;width:100%;margin-top:9px;padding:10px;border:0;border-radius:14px;font:800 13.5px system-ui,sans-serif;color:#c9d2ff;background:rgba(255,255,255,.08)}.g9l .vsh .vrow{display:flex;align-items:center;gap:8px;padding:8px 10px;margin:5px 0;border-radius:14px;background:rgba(255,255,255,.07);text-align:left;font:800 13.5px system-ui,sans-serif;color:#fff}.g9l .vsh .vrow span{flex:1}.g9l .vsh .vrow button{border:0;border-radius:999px;padding:8px 11px;font:800 12px system-ui,sans-serif;color:#3a2600;background:linear-gradient(180deg,#ffd54a,#f0a500)}.g9l .vsh .vrow button.on{color:#fff;background:linear-gradient(180deg,#ff7a7a,#c62a3d)}.g9l .eb{display:flex;gap:6px;justify-content:center;margin-top:6px}.g9l .eb button{border:0;border-radius:999px;padding:6px 10px;background:rgba(255,255,255,.1);font-size:18px;line-height:1;box-shadow:inset 0 -2px 0 rgba(0,0,0,.25)}.g9l .eb button.more{font:800 12.5px system-ui;padding:8px 12px}.g9l .ep{position:absolute;left:4%;right:4%;bottom:44px;z-index:6;display:grid;grid-template-columns:repeat(6,1fr);gap:6px;padding:10px;border-radius:18px;background:rgba(14,20,48,.97);border:1px solid rgba(255,255,255,.18);box-shadow:0 12px 30px rgba(0,0,0,.6);animation:g9lpop .25s}.g9l .ep button{border:0;border-radius:12px;background:rgba(255,255,255,.08);font-size:22px;padding:6px 0}.g9l .ep button.ph{grid-column:span 3;font:800 13px system-ui;padding:9px 4px}.g9l .fl{position:absolute;z-index:7;pointer-events:none;transform:translate(-50%,-50%);animation:g9lfu 2s ease-out forwards;font-size:34px;line-height:1;filter:drop-shadow(0 4px 6px rgba(0,0,0,.45))}.g9l .fl.ph{font:900 13px system-ui;background:#fff;color:#111;padding:7px 11px;border-radius:14px;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.4)}@keyframes g9lfu{0%{opacity:0;transform:translate(-50%,-30%) scale(.4)}15%{opacity:1;transform:translate(-50%,-80%) scale(1.15)}70%{opacity:1;transform:translate(-50%,-150%) scale(1)}100%{opacity:0;transform:translate(-50%,-190%) scale(.9)}}.g9l .toast{position:absolute;left:50%;top:46%;z-index:5;transform:translate(-50%,-50%);padding:10px 18px;border-radius:16px;font:900 19px system-ui,sans-serif;pointer-events:none;white-space:nowrap;background:linear-gradient(180deg,rgba(20,24,52,.92),rgba(8,10,28,.92));border:2px solid rgba(255,255,255,.25);box-shadow:0 10px 26px rgba(0,0,0,.5);animation:g9lt 1.5s forwards}.g9l .toast.big{font-size:40px;color:#ffd54a;background:none;border:0;box-shadow:none;text-shadow:0 4px 0 #b45309,0 8px 20px rgba(0,0,0,.6)}@keyframes g9lt{0%{opacity:0;transform:translate(-50%,-30%) scale(.6)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.12)}25%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-75%)}}@keyframes g9lin{from{opacity:0}}.g9l .ov{position:absolute;inset:-4px;z-index:8;background:rgba(3,6,20,.8);display:flex;align-items:center;justify-content:center;border-radius:16px;animation:g9lin .35s;overflow:hidden}.g9l .ov canvas.cf{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.g9l .ovb{position:relative;width:92%;padding:18px 14px 14px;border-radius:24px;text-align:center;display:flex;flex-direction:column;gap:8px;background:radial-gradient(130% 90% at 50% 0%,#3d2a8a 0%,#1b1748 50%,#0b1636 100%);border:2px solid rgba(255,213,74,.55);box-shadow:0 0 0 6px rgba(255,213,74,.08),0 18px 40px rgba(0,0,0,.6);animation:g9lpop .5s cubic-bezier(.2,1.5,.4,1)}.g9l .ovb .cr{font-size:60px;line-height:1;margin-top:-50px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5));animation:g9lcr 1.6s ease-in-out infinite}@keyframes g9lcr{50%{transform:translateY(-6px) rotate(-6deg) scale(1.06)}}.g9l .ovb .tt2{font:900 26px/1.1 system-ui,sans-serif;background:linear-gradient(180deg,#fff6c9,#ffd54a 50%,#ff9f1c);-webkit-background-clip:text;background-clip:text;color:transparent}.g9l .rk{display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:14px;background:rgba(255,255,255,.07);font-weight:800;font-size:14px;text-align:left}.g9l .rk.w1{background:linear-gradient(90deg,rgba(255,213,74,.3),rgba(255,213,74,.06))}.g9l .rk i{font-style:normal;width:24px;font-size:20px;text-align:center}.g9l .rk .ra{width:32px;height:32px;border-radius:10px;background-size:cover;border:2px solid;flex:0 0 auto}.g9l .rk span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g9l .rk small{color:#c4d0ee}.g9l .ovb .rw{display:flex;gap:8px;margin-top:4px}.g9l .ovb .rw .go2{flex:1;padding:12px 6px;font-size:16px}.g9l .rmn{font-size:12.5px;color:#ffe08a;min-height:16px}</style><div class=\"g9l\"></div>';var tt=a.querySelector(\".g9l\");function et(t,a){var n=e.createElement(\"canvas\");return n.width=Math.max(1,Math.round(t)),n.height=Math.max(1,Math.round(a)),n}function at(t,e,a,n,r,i){i=Math.min(i,n/2,r/2),t.beginPath(),t.moveTo(e+i,a),t.arcTo(e+n,a,e+n,a+r,i),t.arcTo(e+n,a+r,e,a+r,i),t.arcTo(e,a+r,e,a,i),t.arcTo(e,a,e+n,a,i),t.closePath()}function nt(t,e,a,n){t.beginPath();for(var r=0;r<10;r++){var i=-Math.PI/2+r*Math.PI/5,o=r%2?.45*n:n;t.lineTo(e+Math.cos(i)*o,a+Math.sin(i)*o)}t.closePath()}function rt(t,e,a,n,r,i,o,l){var s=t.createLinearGradient(e,a,n,r);return s.addColorStop(0,i),l&&s.addColorStop(.5,l),s.addColorStop(1,o),s}function it(t,e){var a=parseInt(t.slice(1),16);return\"rgba(\"+(a>>16)+\",\"+(a>>8&255)+\",\"+(255&a)+\",\"+e+\")\"}var ot={};function lt(t,e){var a=(e?\"b:\":\"h:\")+t;if(ot[a])return ot[a];var n=96,r=et(n,n),i=r.getContext(\"2d\"),o=function(t){var e=7;t=String(t||\"\");for(var a=0;a<t.length;a++)e=31*e+t.charCodeAt(a)|0;return Math.abs(e)}(t),l=\"\";try{var s=[[\"#7dd3fc\",\"#2563eb\"],[\"#f9a8d4\",\"#be185d\"],[\"#86efac\",\"#15803d\"],[\"#fde68a\",\"#d97706\"],[\"#c4b5fd\",\"#6d28d9\"],[\"#fca5a5\",\"#b91c1c\"],[\"#67e8f9\",\"#0e7490\"],[\"#fdba74\",\"#c2410c\"]][o%8];if(i.fillStyle=rt(i,0,0,0,n,s[0],s[1]),i.fillRect(0,0,n,n),i.fillStyle=\"rgba(255,255,255,.18)\",i.beginPath(),i.arc(.2*n,.1*n,43.2,0,7),i.fill(),e){i.fillStyle=\"#94a3b8\",i.fillRect(45.12,.1*n,5.76,.14*n),i.fillStyle=\"#f43f5e\",i.beginPath(),i.arc(48,.1*n,5.76,0,7),i.fill(),i.fillStyle=rt(i,0,21.12,0,72,\"#f1f5f9\",\"#94a3b8\"),at(i,.2*n,21.12,.6*n,48,.14*n),i.fill(),i.strokeStyle=\"#475569\",i.lineWidth=3,i.stroke(),i.fillStyle=\"#0f172a\",at(i,.28*n,32.64,42.24,.2*n,7.68),i.fill(),i.fillStyle=\"#22d3ee\",i.beginPath(),i.arc(37.44,42.24,5.28,0,7),i.arc(58.56,42.24,5.28,0,7),i.fill(),i.fillStyle=\"#475569\";for(var c=0;c<4;c++)i.fillRect(n*(.36+.08*c),.6*n,3.84,5.76);i.fillStyle=rt(i,0,.76*n,0,n,\"#64748b\",\"#334155\"),at(i,.14*n,74.88,69.12,.4*n,15.36),i.fill()}else{var d=[\"#f6cfa5\",\"#e8b17f\",\"#d39462\",\"#a8693e\",\"#f9dcc0\",\"#c98a5a\"][(o>>3)%6],f=[\"#1b1209\",\"#3a2313\",\"#5b3415\",\"#0d0d0d\",\"#7a4a22\",\"#2b1a10\"][(o>>6)%6],u=[\"#ef4444\",\"#3b82f6\",\"#22c55e\",\"#f59e0b\",\"#a855f7\",\"#ec4899\",\"#14b8a6\"][(o>>9)%7],p=(o>>12)%4,v=48,g=43.2,h=21.12;if(i.fillStyle=rt(i,0,69.12,0,n,u,\"rgba(0,0,0,.35)\"),i.beginPath(),i.ellipse(v,97.92,34.56,.3*n,0,0,7),i.fill(),i.fillStyle=u,i.globalAlpha=.9,i.beginPath(),i.ellipse(v,97.92,32.64,.28*n,0,0,7),i.fill(),i.globalAlpha=1,i.fillStyle=d,i.fillRect(41.28,57.984,.14*n,.14*n),1===p&&(i.fillStyle=f,at(i,23.0784,g-.6*h,2.36*h,2.2*h,.8*h),i.fill()),i.fillStyle=d,i.beginPath(),i.ellipse(v,g,h,1.1*h,0,0,7),i.fill(),i.beginPath(),i.arc(26.88,g+2.112,4.224,0,7),i.arc(69.12,g+2.112,4.224,0,7),i.fill(),i.fillStyle=f,i.beginPath(),2===p)i.arc(v,38.976,1.06*h,1.02*Math.PI,1.98*Math.PI),i.closePath(),i.fill(),i.beginPath(),i.arc(v,16.8,8.8704,0,7);else if(3===p){for(var b=0;b<7;b++){var m=Math.PI*(1.05+.15*b);i.moveTo(v+Math.cos(m)*h*.7,g-6.336+Math.sin(m)*h*.7),i.lineTo(v+Math.cos(m+.1)*h*1.35,g-6.336+Math.sin(m+.1)*h*1.35),i.lineTo(v+Math.cos(m+.25)*h*.9,g-6.336+Math.sin(m+.25)*h*.9)}i.fill(),i.beginPath(),i.arc(v,37.92,1.02*h,1.05*Math.PI,1.95*Math.PI)}else i.arc(v,g-3.168,1.08*h,.98*Math.PI,2.02*Math.PI),i.quadraticCurveTo(54.336,32.64,v-4.224,33.696);i.fill(),i.fillStyle=\"#1b1b1b\",i.beginPath(),i.ellipse(39.9744,45.7344,2.3232,3.168,0,0,7),i.ellipse(56.0256,45.7344,2.3232,3.168,0,0,7),i.fill(),i.fillStyle=\"#fff\",i.beginPath(),i.arc(40.8192,g+1.2672,.04*h,0,7),i.arc(v+8.8704,g+1.2672,.04*h,0,7),i.fill(),i.fillStyle=\"rgba(255,90,90,.28)\",i.beginPath(),i.arc(34.9056,g+8.8704,.16*h,0,7),i.arc(61.0944,g+8.8704,.16*h,0,7),i.fill(),i.strokeStyle=\"#7a2e1d\",i.lineWidth=.025*n,i.lineCap=\"round\",i.beginPath(),i.arc(v,51.2256,6.336,.25*Math.PI,.75*Math.PI),i.stroke()}l=r.toDataURL()}catch(t){}return ot[a]=l,l}function st(t,e){var a=lt(t,e);return a?\"background-image:url(\"+a+\")\":\"\"}var ct=n.av&&n.av.peek?n.av:null,dt={};function ft(t){try{if(!ct||!t||\"h\"!==t.k)return\"\";if(t.a&&ct.ok(t.a))return t.a;if(t.cid){if(t.cid===_a)return ct.pid();var e=dt[t.cid];if(e&&ct.ok(e))return e}}catch(t){}return\"\"}function ut(t){var e=ft(t);return e&&ct.peek(e)||\"\"}function pt(t,e,a){var n=ut(t);return n?\"background-image:url(\"+n+\")\":st(e,a)}function vt(t,e){var a=ft(t);return a?' data-pid=\"'+a+'\" data-pn=\"'+i(e)+'\"':\"\"}var gt=.028;function ht(t,e,a,n,r,i){var o=.045*n,l=.16*n;if(at(t,e+o,a+o,n-2*o,n-2*o,l),i.neon)return t.fillStyle=r>=0?it(p[r],.22):i.ca,t.fill(),t.strokeStyle=r>=0?p[r]:\"rgba(167,139,250,.35)\",t.lineWidth=Math.max(1,.05*n),void t.stroke();t.fillStyle=r>=0?rt(t,e,a,e,a+n,u[r],f[r],d[r]):rt(t,e,a,e,a+n,i.ca,i.cb),t.fill(),t.fillStyle=\"rgba(255,255,255,\"+(r>=0?.28:.5)+\")\",at(t,e+2*o,a+2*o,n-4*o,.42*(n-4*o),.8*l),t.fill()}function bt(t,e,a,n){var r,i,o=e*gt,l=(e-2*o)/15;for(t.clearRect(0,0,e,e),at(t,0,0,e,e,.045*e),t.fillStyle=rt(t,0,0,e,e,a.fa,a.fb),t.fill(),a.neon&&(t.save(),t.shadowColor=\"#d946ef\",t.shadowBlur=1.2*o,t.strokeStyle=\"#e879f9\",t.lineWidth=.25*o,at(t,.5*o,.5*o,e-o,e-o,.04*e),t.stroke(),t.restore()),t.lineWidth=Math.max(1,.005*e),t.strokeStyle=a.fh,at(t,.004*e,.004*e,.992*e,.992*e,.043*e),t.stroke(),t.strokeStyle=\"rgba(0,0,0,.45)\",at(t,.55*o,.55*o,e-1.1*o,e-1.1*o,.4*l),t.stroke(),t.save(),at(t,o,o,e-2*o,e-2*o,.3*l),t.fillStyle=a.grid,t.fill(),t.clip(),t.translate(e/2,e/2),t.rotate(n*Math.PI/2),t.translate(-e/2+o,-e/2+o),r=0;r<52;r++){var s=m[r],c=-1;for(i=0;i<4;i++)g[i]===r&&(c=i);ht(t,s[0]*l,s[1]*l,l,c,a)}for(i=0;i<4;i++)x[i].forEach(function(e){ht(t,e[0]*l,e[1]*l,l,i,a)});for(r in h){var v=m[r],b=(v[0]+.5)*l,w=(v[1]+.5)*l;nt(t,b,w+.03*l,.36*l),t.fillStyle=\"rgba(0,0,0,.15)\",t.fill(),nt(t,b,w,.36*l),t.fillStyle=a.neon?\"rgba(183,148,255,.25)\":rt(t,b,w-.36*l,b,w+.36*l,\"#e2e8f0\",a.star),t.fill(),t.lineWidth=.05*l,t.strokeStyle=a.star,t.stroke()}for(i=0;i<4;i++){var S=m[g[i]],M=(S[0]+.5)*l,q=(S[1]+.5)*l;nt(t,M,q,.34*l),t.fillStyle=\"rgba(255,255,255,.92)\",t.fill(),t.lineWidth=.04*l,t.strokeStyle=\"rgba(0,0,0,.15)\",t.stroke()}var C=[[7,14,0,-1],[0,7,1,0],[7,0,0,1],[14,7,-1,0]];for(i=0;i<4;i++){var T=C[i],L=(T[0]+.5)*l,_=(T[1]+.5)*l;t.fillStyle=a.neon?p[i]:d[i],t.beginPath(),t.moveTo(L+T[2]*l*.34,_+T[3]*l*.34),t.lineTo(L-T[3]*l*.28-T[2]*l*.22,_+T[2]*l*.28-T[3]*l*.22),t.lineTo(L+T[3]*l*.28-T[2]*l*.22,_-T[2]*l*.28-T[3]*l*.22),t.closePath(),t.fill(),t.lineWidth=.04*l,t.strokeStyle=\"rgba(0,0,0,.25)\",t.stroke()}for(i=0;i<4;i++){var A=y[i],E=A[0]*l,P=A[1]*l,D=6*l,z=.06*l;if(at(t,E+z,P+z,D-2*z,D-2*z,.4*l),a.neon)t.fillStyle=it(p[i],.14),t.fill(),t.save(),t.shadowColor=p[i],t.shadowBlur=.5*l,t.strokeStyle=p[i],t.lineWidth=.09*l,t.stroke(),t.restore();else{var V=t.createRadialGradient(E+.3*D,P+.25*D,.3*l,E+.5*D,P+.5*D,.8*D);V.addColorStop(0,u[i]),V.addColorStop(.45,d[i]),V.addColorStop(1,f[i]),t.fillStyle=V,t.fill(),t.save(),t.clip(),t.fillStyle=\"rgba(255,255,255,.16)\",t.beginPath(),t.moveTo(E,P),t.lineTo(E+.75*D,P),t.lineTo(E,P+.75*D),t.closePath(),t.fill(),t.restore(),t.lineWidth=.07*l,t.strokeStyle=\"rgba(0,0,0,.25)\",t.stroke()}var R=E+.8*l,j=P+.8*l,O=4.4*l;t.save(),t.shadowColor=\"rgba(0,0,0,.45)\",t.shadowBlur=.35*l,t.shadowOffsetY=.1*l,at(t,R,j,O,O,.7*l),t.fillStyle=rt(t,0,j,0,j+O,a.ya,a.yb),t.fill(),t.restore(),at(t,R,j,O,O,.7*l),t.lineWidth=.09*l,t.strokeStyle=a.neon?p[i]:f[i],t.stroke(),k.forEach(function(e){var n=E+e[0]*l,r=P+e[1]*l;t.fillStyle=a.neon?it(p[i],.25):f[i],t.beginPath(),t.arc(n,r+.05*l,.74*l,0,7),t.fill(),t.fillStyle=a.neon?\"rgba(0,0,0,.4)\":rt(t,0,r-.7*l,0,r+.7*l,u[i],f[i],d[i]),t.beginPath(),t.arc(n,r,.7*l,0,7),t.fill(),a.neon&&(t.strokeStyle=p[i],t.lineWidth=.07*l,t.stroke()),t.fillStyle=rt(t,0,r-.46*l,0,r+.46*l,\"rgba(0,0,0,.35)\",a.neon?\"#1a1440\":\"#ffffff\",a.neon?\"#0e0b24\":\"#e8ecf2\"),t.beginPath(),t.arc(n,r,.46*l,0,7),t.fill()})}var I=7.5*l,N=[[[6,9],[9,9]],[[6,6],[6,9]],[[6,6],[9,6]],[[9,6],[9,9]]];for(i=0;i<4;i++){var W=N[i][0],J=N[i][1],B=(W[0]+J[0])/2*l,F=(W[1]+J[1])/2*l;t.beginPath(),t.moveTo(W[0]*l,W[1]*l),t.lineTo(J[0]*l,J[1]*l),t.lineTo(I,I),t.closePath(),t.fillStyle=a.neon?it(p[i],.3):rt(t,B,F,I,I,d[i],f[i]),t.fill(),t.lineWidth=.06*l,t.strokeStyle=a.neon?p[i]:\"rgba(255,255,255,.7)\",t.stroke()}var H=t.createRadialGradient(I,I-.2*l,.1*l,I,I,.95*l);H.addColorStop(0,a.neon?\"#2a1660\":\"#ffffff\"),H.addColorStop(1,a.neon?\"#0e0726\":\"#dfe5ee\"),t.fillStyle=H,t.beginPath(),t.arc(I,I,.9*l,0,7),t.fill(),t.lineWidth=.07*l,t.strokeStyle=a.neon?\"#e879f9\":\"rgba(0,0,0,.18)\",t.stroke(),function(t,e,a,n){t.beginPath(),t.moveTo(e-n,a+.55*n),t.lineTo(e-1.05*n,a-.45*n),t.lineTo(e-.5*n,a+.05*n),t.lineTo(e,a-.75*n),t.lineTo(e+.5*n,a+.05*n),t.lineTo(e+1.05*n,a-.45*n),t.lineTo(e+n,a+.55*n),t.closePath(),t.fillStyle=rt(t,e,a-n,e,a+n,\"#fff3b0\",\"#d98a00\",\"#ffc81f\"),t.fill(),t.lineWidth=.12*n,t.strokeStyle=\"#8a5200\",t.stroke(),t.fillStyle=\"#e11d48\",t.beginPath(),t.arc(e,a+.2*n,.17*n,0,7),t.fill(),t.fillStyle=\"#fff3b0\",[[-1.05,-.45],[0,-.75],[1.05,-.45]].forEach(function(r){t.beginPath(),t.arc(e+r[0]*n,a+r[1]*n,.13*n,0,7),t.fill()})}(t,I,I+.05*l,.48*l),t.restore()}var mt=[],xt=null,yt=0;function kt(t,e,a){var n=2*e,r=2.55*e,i=et(n*a,r*a),o=i.getContext(\"2d\");o.scale(a,a);var l=n/2,s=r-.34*e,c=s-1.08*e,d=J(t);o.fillStyle=rt(o,0,s-.2*e,0,s+.25*e,u[t],f[t],d),o.beginPath(),o.ellipse(l,s,.7*e,.27*e,0,0,7),o.fill(),o.lineWidth=.07*e,o.strokeStyle=\"rgba(0,0,0,.45)\",o.stroke(),o.beginPath(),o.moveTo(l-.5*e,s-.02*e),o.bezierCurveTo(l-.45*e,s-.4*e,l-.86*e,c+.5*e,l-.86*e,c),o.arc(l,c,.86*e,Math.PI,0),o.bezierCurveTo(l+.86*e,c+.5*e,l+.45*e,s-.4*e,l+.5*e,s-.02*e),o.quadraticCurveTo(l,s+.14*e,l-.5*e,s-.02*e),o.closePath();var p=o.createRadialGradient(l-.35*e,c-.35*e,.1*e,l,c+.3*e,1.5*e);p.addColorStop(0,u[t]),p.addColorStop(.45,d),p.addColorStop(1,f[t]),o.fillStyle=p,o.fill(),o.lineWidth=.09*e,o.strokeStyle=\"rgba(0,0,0,.5)\",o.stroke(),o.fillStyle=rt(o,0,c-.5*e,0,c+.5*e,\"#ffffff\",\"#cfd6e2\"),o.beginPath(),o.arc(l,c,.5*e,0,7),o.fill(),o.lineWidth=.05*e,o.strokeStyle=\"rgba(0,0,0,.25)\",o.stroke();var v=o.createRadialGradient(l-.1*e,c-.1*e,.02*e,l,c,.32*e);return v.addColorStop(0,u[t]),v.addColorStop(1,f[t]),o.fillStyle=v,o.beginPath(),o.arc(l,c,.3*e,0,7),o.fill(),o.fillStyle=\"rgba(255,255,255,.75)\",o.beginPath(),o.ellipse(l-.38*e,c-.42*e,.22*e,.12*e,-.7,0,7),o.fill(),o.fillStyle=\"rgba(255,255,255,.25)\",o.beginPath(),o.ellipse(l-.3*e,s-.45*e,.1*e,.25*e,-.3,0,7),o.fill(),{cv:i,w:n,h:r,ay:s}}var wt={1:[[.5,.5]],2:[[.28,.28],[.72,.72]],3:[[.28,.28],[.5,.5],[.72,.72]],4:[[.28,.28],[.72,.28],[.28,.72],[.72,.72]],5:[[.28,.28],[.72,.28],[.5,.5],[.28,.72],[.72,.72]],6:[[.28,.25],[.72,.25],[.28,.5],[.72,.5],[.28,.75],[.72,.75]]},St=[],Mt=2;function qt(t,e){var a=34,n=et(40*e,40*e),r=n.getContext(\"2d\");return r.scale(e,e),r.translate(3,3),at(r,.07*a,.1*a,31.62,31.62,8.16),r.fillStyle=qn().e,r.fill(),at(r,0,0,31.62,31.62,8.16),r.fillStyle=rt(r,0,0,a,a,qn().a,qn().b,qn().c),r.fill(),r.lineWidth=1.02,r.strokeStyle=\"rgba(0,0,0,.18)\",r.stroke(),at(r,2.04,.05*a,.8*a,12.24,5.44),r.fillStyle=\"rgba(255,255,255,.7)\",r.fill(),(wt[t]||[]).forEach(function(e){var n=e[0]*a*.93,i=e[1]*a*.93,o=a*(1===t?.13:.085),l=r.createRadialGradient(n-.3*o,i-.3*o,.1*o,n,i,o);l.addColorStop(0,1===t?qn().p1:qn().p),l.addColorStop(1,1===t?qn().q1:qn().q),r.fillStyle=l,r.beginPath(),r.arc(n,i,o,0,7),r.fill(),r.fillStyle=\"rgba(255,255,255,.55)\",r.beginPath(),r.arc(n,i+.55*o,.35*o,0,Math.PI),r.fill()}),n}function Ct(t,e,a,n,r,i){if(t){var o=Mt,l=Math.round(42*o);t.width!==l&&(t.width=l,t.height=l);var s=t.getContext(\"2d\");s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,l,l),s.setTransform(o,0,0,o,0,0);var c=St[e]||St[6];if(c){s.fillStyle=\"rgba(0,0,0,\"+(.28-Math.min(.18,(r||0)/40))+\")\",s.beginPath(),s.ellipse(21,37,13-.3*(r||0),3.2,0,0,7),s.fill(),s.globalAlpha=null==i?1:i,s.translate(21,20-(r||0)),s.rotate(a||0);var d=n||1;s.scale(d,d),s.drawImage(c,-20,-20,40,40),s.globalAlpha=1}}}var Tt=null,Lt=null,_t=null,At=0,Et=0,Pt=0,Dt=1,zt=0,Vt=0,Rt=null,jt=null,Ot=0,It=[],Nt=!0,Wt=[],Jt=[],Bt=0,Ft=null,Ht=null,Gt=[6,6,6,6];function Yt(t,e){for(var a=0;a<zt;a++){var n=t;t=15-e,e=n}return[Pt+t*Et,Pt+e*Et]}function Qt(){var e=t.__vx69BW||Math.min(tt.clientWidth||340,520);Dt=Math.min(t.__vx9DprCap||(l?1.5:2),t.devicePixelRatio||1),Et=((At=e)-2*(Pt=At*gt))/15,Tt.width=Math.round(At*Dt),Tt.height=Math.round(At*Dt),Tt.style.height=At+\"px\";var a=(_t=et(Tt.width,Tt.height)).getContext(\"2d\");a.setTransform(Dt,0,0,Dt,0,0),bt(a,At,W(),zt),function(t,e){yt=t,mt=[0,1,2,3].map(function(a){return kt(a,t,e)});var a=3*t,n=et(a*e,a*e),r=n.getContext(\"2d\"),i=r.createRadialGradient(a*e/2,a*e/2,0,a*e/2,a*e/2,a*e/2);i.addColorStop(0,\"rgba(255,255,255,.95)\"),i.addColorStop(.35,\"rgba(255,255,220,.55)\"),i.addColorStop(1,\"rgba(255,255,200,0)\"),r.fillStyle=i,r.fillRect(0,0,a*e,a*e),xt={cv:n,s:a}}(.42*Et,Dt),Xt()}function Ut(){q||M||($t=0,q=t.requestAnimationFrame(te))}function Xt(){Nt=!0,Ut()}function Zt(t,e,a,n,r){var i=Yt(t,e);n=l?Math.ceil(n/2):n;for(var o=0;o<n;o++){var s=6.3*Math.random(),c=Et*(2+4*Math.random());Jt.push({x:i[0],y:i[1],vx:Math.cos(s)*c,vy:Math.sin(s)*c-2*Et,r:Et*(r?.16+.12*Math.random():.08+.1*Math.random()),t:0,life:.55+.4*Math.random(),col:o%3?a:\"#fff\",star:r})}Ut()}var $t=0,Kt=null;function te(t){if(q=0,!M&&!e.hidden){var a=$t?Math.min(50,t-$t):16;$t=t,Ot+=a/1e3;var n=Kt?performance.now():0;try{if(Rt&&Rt.tick&&Rt.tick(t),Jt.length)for(var r=a/1e3,i=Jt.length-1;i>=0;i--){var o=Jt[i];o.t+=r,o.x+=o.vx*r,o.y+=o.vy*r,o.vy+=9*Et*r,o.vx*=.97,o.t>=o.life&&Jt.splice(i,1)}Bt>0&&(Bt=Math.max(0,Bt-a/16)),Ft&&function(t){var e=Ft;if(e){if(e.spin){if(t-e.s0>6e3)return e.spin=!1,void e.fin();t-e.t0>.55*e.dur&&(e.t0=t-.12*e.dur)}var a=(t-e.t0)/e.dur;if(a>=1)e.fin();else{if(t-e.ft>75){e.ft=t;var n=1+D(6);e.face=n===e.face?n%6+1:n}var r=1-a,i=e.dir*r*r*Math.PI*5,o=9*Math.abs(Math.sin(a*Math.PI*3))*r,l=1+.18*Math.sin(a*Math.PI);Ct(e.cv,a>.86?e.n:e.face,i,l,o),e.el.style.transform=\"translate(\"+(3*(Math.random()-.5)*r).toFixed(1)+\"px,0) rotate(\"+(4*Math.sin(20*a)*r).toFixed(1)+\"deg)\"}}}(t),Ht&&function(t){var e=Ht;if(!e.cv.isConnected||e.t>6e3)Ht=null;else{e.t+=t;var a=t/1e3,n=e.x;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e.cv.width,e.cv.height),n.setTransform(e.dp,0,0,e.dp,0,0);for(var r=0;r<e.P.length;r++){var i=e.P[r];i.ph+=6*a,i.x+=(i.vx+30*Math.sin(i.ph))*a,i.y+=i.vy*a,i.a+=i.va*a,i.y>e.h+20&&e.t<3500&&(i.y=-15),n.save(),n.translate(i.x,i.y),n.rotate(i.a),n.scale(1,Math.abs(Math.cos(i.ph))+.2),n.fillStyle=i.col,n.fillRect(-i.s/2,-i.s/3,i.s,.66*i.s),n.restore()}}}(a),Tt&&Tt.isConnected&&jt&&(Rt||It.length||Nt||Jt.length||Bt>0)&&(Nt=!1,function(){if(Lt&&jt&&_t){Lt.setTransform(1,0,0,1,0,0),Lt.clearRect(0,0,Tt.width,Tt.height);var t=0,e=0;Bt>0&&(t=(Math.random()-.5)*Bt*.04*Et,e=(Math.random()-.5)*Bt*.04*Et),Lt.drawImage(_t,t*Dt,e*Dt),Lt.setTransform(Dt,0,0,Dt,t*Dt,e*Dt);var a=function(){for(var t=[],e={},a=0;a<4;a++)if(jt.act[a])for(var n=0;n<4;n++){var r=jt.tok[a][n],i=null,o=0,l=Rt&&Rt.map[a+\":\"+n];l&&(i=l.pos,o=l.lift||0),i||(i=B(a,r,n));var s=r<0||l?\"u\"+a+n:r>=56?\"h\"+a:Math.round(2*i[0])+\",\"+Math.round(2*i[1]),c={c:a,i:n,p:r,u:i[0],v:i[1],lift:o,sx:l&&l.sx||1,sy:l&&l.sy||1,dx:l&&l.dx||0};t.push(c),(e[s]=e[s]||[]).push(c)}for(var d in e){var f=e[d];if(f.length>1){var u=f.length;f.forEach(function(t,e){var a=e/u*Math.PI*2+.6;t.du=.2*Math.cos(a),t.dv=.16*Math.sin(a),t.sc=u>2?.68:.78,t.cnt=e===u-1&&\"h\"!==d.charAt(0)?u:0})}}return t.forEach(function(t){var e=Yt(t.u+(t.du||0),t.v+(t.dv||0));t.x=e[0]+t.dx*Et,t.y=e[1]}),t.sort(function(t,e){return t.y-e.y}),t}();Wt=a;var n,r,i=yt;for(n=0;n<a.length;n++)if(!((r=a[n]).c!==jt.turn||It.indexOf(r.i)<0)){var o=xt.s*(.9+.15*Math.sin(6*Ot));Lt.globalAlpha=.75,Lt.drawImage(xt.cv,r.x-o/2,r.y-o/2+.05*Et,o,o),Lt.globalAlpha=1;var l=r.y+.25*Et*(r.sc||1),s=1+.12*Math.sin(7*Ot);Lt.lineWidth=Math.max(2,.1*Et),Lt.strokeStyle=\"rgba(0,0,0,.45)\",Lt.beginPath(),Lt.ellipse(r.x,l,.5*Et*s,.24*Et*s,0,0,7),Lt.stroke(),Lt.lineWidth=Math.max(1.5,.06*Et),Lt.strokeStyle=\"#fff\",Lt.stroke();var c=r.y-1.25*Et-Math.abs(Math.sin(5*Ot))*Et*.28;Lt.beginPath(),Lt.moveTo(r.x,c+.32*Et),Lt.lineTo(r.x-.2*Et,c),Lt.lineTo(r.x-.08*Et,c),Lt.lineTo(r.x-.08*Et,c-.18*Et),Lt.lineTo(r.x+.08*Et,c-.18*Et),Lt.lineTo(r.x+.08*Et,c),Lt.lineTo(r.x+.2*Et,c),Lt.closePath(),Lt.fillStyle=\"#fff\",Lt.fill(),Lt.lineWidth=Math.max(1,.05*Et),Lt.strokeStyle=J(r.c),Lt.stroke()}for(n=0;n<a.length;n++){var d=(r=a[n]).sc||1,f=It.indexOf(r.i)>=0&&r.c===jt.turn?Math.abs(Math.sin(5*Ot))*Et*.22:0,u=mt[r.c];if(u){var p=r.y+.25*Et*d,v=r.lift*Et+f;Lt.fillStyle=\"rgba(0,0,0,\"+(.32-Math.min(.2,v/Et*.15))+\")\",Lt.beginPath(),Lt.ellipse(r.x,p,.66*i*d*(1-Math.min(.35,v/Et*.2)),.24*i*d,0,0,7),Lt.fill();var g=u.w*d*r.sx,h=u.h*d*r.sy,b=u.ay*d*r.sy;if(Lt.drawImage(u.cv,r.x-g/2,p-v-b,g,h),r.cnt){var m=r.x+.55*i,x=p-v-1.9*i*d;Lt.fillStyle=\"#111827\",Lt.beginPath(),Lt.arc(m,x,.19*Et,0,7),Lt.fill(),Lt.lineWidth=.05*Et,Lt.strokeStyle=\"#fff\",Lt.stroke(),Lt.fillStyle=\"#fff\",Lt.font=\"900 \"+Math.round(.26*Et)+\"px system-ui,sans-serif\",Lt.textAlign=\"center\",Lt.textBaseline=\"middle\",Lt.fillText(r.cnt,m,x+.01*Et)}}}for(n=0;n<Jt.length;n++){var y=Jt[n],k=1-y.t/y.life;k<=0||(Lt.globalAlpha=k,Lt.fillStyle=y.col,y.star?(nt(Lt,y.x,y.y,y.r*(.6+.6*k)),Lt.fill()):(Lt.beginPath(),Lt.arc(y.x,y.y,y.r*(.4+.6*k),0,7),Lt.fill()))}Lt.globalAlpha=1}}())}catch(t){var l=Rt;Rt=null;try{console.warn(\"[VDJ Ludo] frame\",t&&t.message)}catch(t){}l&&l.fin&&l.fin()}Kt&&Kt.push([Math.round(10*a)/10,Math.round(100*(performance.now()-n))/100]),cn&&It.length&&!(Rt||Nt||Jt.length||Bt>0||Ft||Ht)?dn.hl||(dn.hl=T.call(t,function(){dn.hl=0,Ut()},30)):(Rt||It.length||Nt||Jt.length||Bt>0||Ft||Ht)&&Ut()}}function ee(){e.hidden?ue(!0):(Xt(),fe()),_(ua),ua=0,e.hidden&&la&&(ua=t.setTimeout(function(){ua=0,e.hidden&&qa(\"hidden\")},4e4))}function ae(t,a){try{var n=tt.querySelector(\".gm2\");if(!n)return;var r=e.createElement(\"div\");r.className=\"toast\"+(a?\" big\":\"\"),r.textContent=t;var i=n.querySelector(\".bw\");i&&(r.style.top=i.offsetTop+i.offsetHeight/2+\"px\"),n.appendChild(r),E(function(){r.remove()},1500)}catch(t){}}function ne(t,a){if(t&&\"move\"===t.k){if(e.hidden)return Rt=null,Xt(),void a();var r=t.c,i=t.i,o=[];if(t.from<0)o=[B(r,-1,i),B(r,0,i)];else for(var l=t.from;l<=t.to;l++)o.push(B(r,l,i));var s=r+\":\"+i,d=performance.now(),f=t.from<0?300:S,u=o.length-1,p=!1,v=-1,g=!1,h=function(){if(!g){g=!0,Rt=null,Xt();try{a()}catch(t){try{console.warn(\"[VDJ Ludo] cb\",t&&t.message)}catch(t){}}}};(Rt={map:{},fin:h}).map[s]={pos:o[0],lift:0};var b=E(h,u*f+2600);Ut(),Rt.tick=function(e){var a=Math.max(0,(e-d)/f),i=Math.min(u,Math.floor(a)),l=Math.max(0,Math.min(1,a-i));if(i>=u)Rt.map[s]={pos:o[u],lift:0,sx:1,sy:1};else{var g=o[i],m=o[i+1],x=l<.18?1-l/.18:0,y=Math.sin(l*Math.PI);Rt.map[s]={pos:[g[0]+(m[0]-g[0])*l,g[1]+(m[1]-g[1])*l],lift:y*(t.from<0?.9:.55),sx:1+.14*x-.05*y,sy:1-.2*x+.1*y},i!==v&&(v=i,c(t.from<0?\"out\":\"hop\"))}if(!(i<u||p)){if(p=!0,_(b),t.cap&&t.cap.length){c(\"capture\");try{n.vibrate(70)}catch(a){}ae(\"\ud83d\udca5 Captured!\"),Bt=14,t.cap.forEach(function(t){var e=B(t[0],t[2],t[1]);Zt(e[0],e[1],J(t[0]),16,!1),Rt.map[t[0]+\":\"+t[1]]={pos:e,lift:0,to:B(t[0],-1,t[1])}});var k=performance.now();return E(h,2e3),void(Rt.tick=function(e){var a=(e-k)/900;t.cap.forEach(function(t){var e=Rt.map[t[0]+\":\"+t[1]],n=B(t[0],t[2],t[1]),r=e.to;if(a<.3)e.pos=n,e.dx=.12*Math.sin(70*a)*(1-a/.3),e.sx=1.1,e.sy=.85,e.lift=0;else{var i=Math.min(1,(a-.3)/.7),o=i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;e.dx=0,e.sx=1,e.sy=1,e.pos=[n[0]+(r[0]-n[0])*o,n[1]+(r[1]-n[1])*o],e.lift=2.2*Math.sin(i*Math.PI)}}),a>=1&&h()})}if(t.fin){c(\"home\"),ae(\"\ud83c\udfe0 Home!\");var S=w[r];Zt(S[0],S[1],\"#ffd54a\",18,!0)}h()}}}else a()}function re(t,a,n){var r=tt.querySelector('.pl[data-k=\"'+Se(t)+'\"] .dz');if(r){if(Ft&&Ft.spin&&Ft.c===t){var i=Ft;return i.spin=!1,i.n=a,i.cb=n||function(){},i.t0=performance.now()-.62*i.dur,E(i.fin,600),void Ut()}if(e.hidden){Ft&&Ft.fin&&Ft.fin(),Gt[t]=a;try{Ct(r.querySelector(\"canvas\"),a,0,1,0)}catch(t){}n&&n()}else{Ft&&Ft.fin&&Ft.fin(),r.style.visibility=\"visible\",r.classList.remove(\"go\");var o=r.querySelector(\"canvas\");c(\"dice\"),Cn(12);var l=!1,s={el:r,cv:o,n:a,t0:performance.now(),dur:620,dir:Math.random()<.5?-1:1,face:1+D(6),ft:0,fin:function(){if(!l&&(l=!0,Ft===s&&(Ft=null),Gt[t]=a,Ct(o,a,0,1,0),r.style.transform=\"\",c(6===a?\"six\":\"diceland\"),n))try{n()}catch(t){try{console.warn(\"[VDJ Ludo]\",t)}catch(t){}}}};Ft=s,E(s.fin,s.dur+700),Ut()}}else n&&n()}e.addEventListener(\"visibilitychange\",ee);var ie={on:!0===z(\"vx9LudoMus\"),iv:0,nx:0,i:0,g:null},oe=[72,76,79,81,79,76,74,76,72,74,76,79,76,74,72,69],le=[48,45,41,43];function se(t){return 440*Math.pow(2,(t-69)/12)}function ce(t,e,a,n,r,i){var o=t.createOscillator(),l=t.createGain();o.type=i,o.frequency.setValueAtTime(e,a),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(r,a+.03),l.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(l),l.connect(ie.g),o.start(a),o.stop(a+n+.05)}function de(){if(ie.on&&!M&&V()){if(!e.hidden){var t=R();if(t&&ie.g)for(ie.nx<t.currentTime&&(ie.nx=t.currentTime+.06);ie.nx<t.currentTime+.6;){var a=ie.i%oe.length;ce(t,se(oe[a]),ie.nx,.42,.5,\"triangle\"),a%4==0&&ce(t,se(le[a/4%4]),ie.nx,1.1,.6,\"sine\"),ie.nx+=.3,ie.i++}}}else ue()}function fe(){ie.on&&V()&&!e.hidden&&!M?function(){if(!ie.iv){var t=R();if(t)try{ie.g=t.createGain(),ie.g.gain.value=.045;var e=t.createBiquadFilter();e.type=\"lowpass\",e.frequency.value=1800,ie.g.connect(e),e.connect(t.destination),ie.lp=e,ie.nx=t.currentTime+.1,ie.iv=A(de,200),de()}catch(t){}}}():ue(!0)}function ue(t){ie.iv&&(_(ie.iv),ie.iv=0);try{ie.g&&(ie.g.disconnect(),ie.lp.disconnect())}catch(t){}ie.g=null}var pe=\"\",ve=null,ge=1,he=1,be=null,me=!1,xe=15e3,ye=r?[\"\ud83d\ude02\",\"\ud83d\ude21\",\"\ud83d\udc4d\",\"\ud83d\udd25\",\"\ud83d\ude22\",\"\ud83d\ude4f\",\"Nice! \ud83d\udc4f\",\"Hurry up! \u23f0\",\"Good game \ud83e\udd1d\",\"Oops \ud83d\ude05\",\"Lucky! \ud83c\udf40\",\"Well played \ud83d\udcaf\",\"\ud83d\ude18\",\"\ud83c\udf89\",\"\ud83d\ude2e\",\"\ud83d\udc4f\"]:[\"\ud83d\ude02\",\"\ud83d\ude21\",\"\ud83d\udc4d\",\"\ud83d\udd25\",\"\ud83d\ude22\",\"\ud83d\ude4f\",\"Nice! \ud83d\udc4f\",\"Hurry up! \u23f0\",\"Good game \ud83e\udd1d\",\"Oops \ud83d\ude05\",\"Lucky! \ud83c\udf40\",\"Well played \ud83d\udcaf\"],ke=0,we={};function Se(t){return(t+zt)%4}function Me(t){return tt.querySelector('.pl[data-k=\"'+Se(t)+'\"]')}function qe(t){return'<div class=\"tb\"><button type=\"button\" class=\"ib ex\" aria-label=\"Menu\">\u2630</button><div class=\"ttl\"><b>VDJ LUDO</b><small>'+t+'</small></div><button type=\"button\" class=\"ib sd\" aria-label=\"Sound\">\ud83d\udd0a</button><button type=\"button\" class=\"ib mu\" aria-label=\"Music\">\ud83c\udfb5</button><button type=\"button\" class=\"ib th\" aria-label=\"Theme\">\ud83c\udfa8</button>'+(r&&function(){var t=e.documentElement;return!(!t.requestFullscreen&&!t.webkitRequestFullscreen)}()?'<button type=\"button\" class=\"ib fs42\" aria-label=\"Full screen\">\u26f6</button>':\"\")+\"</div>\"}function Ce(){var t=tt.querySelector(\".tb .sd\"),e=tt.querySelector(\".tb .mu\");t&&(t.textContent=V()?\"\ud83d\udd0a\":\"\ud83d\udd07\",t.classList.toggle(\"off\",!V())),e&&e.classList.toggle(\"off\",!ie.on||!V())}function Te(){var e=function(t){return tt.querySelector(\".tb \"+t)};e(\".ex\").addEventListener(\"click\",function(){c(\"tap\"),jt&&\"over\"!==jt.ph&&!t.confirm(\"Leave this game?\")||(ia(),jn())}),e(\".sd\").addEventListener(\"click\",function(){var t=!V();z(\"vx8Sound\",t),Ce(),fe(),t&&c(\"tap\")}),e(\".mu\").addEventListener(\"click\",function(){ie.on=!ie.on,z(\"vx9LudoMus\",ie.on),ie.on&&!V()&&z(\"vx8Sound\",!0),Ce(),fe(),c(\"tap\");try{n.toast(ie.on?\"\ud83c\udfb5 Music on\":\"Music off\")}catch(t){}}),e(\".th\").addEventListener(\"click\",function(){z(\"vx9LudoTheme\",I=O[(O.indexOf(I)+1)%O.length]),c(\"pop\"),Qt(),ae(\"\ud83c\udfa8 \"+W().nm)}),Ce()}function Le(){var t=\"online\"===pe?\"Online \u00b7 room \"+i(Aa.rid):\"local\"===pe&&ge>1?\"Pass & Play\":\"vs Computer\",a='<div class=\"avw\"><i class=\"vcb\"></i><div class=\"av\"></div><svg class=\"rg\" viewBox=\"0 0 50 50\"><circle cx=\"25\" cy=\"25\" r=\"23\" pathLength=\"100\"></circle></svg><i class=\"bdg\"></i><i class=\"crn\">\ud83d\udc51</i></div><div class=\"dz\"><canvas></canvas><i class=\"ar\"></i></div><div class=\"nm\"><b></b><small></small></div>';tt.innerHTML='<div class=\"gm2\">'+qe(t)+'<div class=\"pr top\"><div class=\"pl\" data-k=\"1\">'+a+'</div><div class=\"pl r\" data-k=\"2\">'+a+'</div></div><div class=\"bw\"><canvas class=\"bd\"></canvas></div><div class=\"pr bot\"><div class=\"pl\" data-k=\"0\">'+a+'</div><div class=\"pl r\" data-k=\"3\">'+a+'</div></div><div class=\"msg\"></div>'+(\"online\"===pe?'<div class=\"vbar\"></div>':\"\")+(\"online\"===pe||r&&\"local\"===pe?'<div class=\"eb\">'+(r?[0,1,2,3,4,12,13]:[0,2,3,1]).map(function(t){return'<button type=\"button\" data-e=\"'+t+'\">'+ye[t]+\"</button>\"}).join(\"\")+'<button type=\"button\" class=\"more\">\ud83d\udcac Chat</button></div>':\"\")+\"</div>\",Tt=tt.querySelector(\"canvas.bd\"),Lt=Tt.getContext(\"2d\"),Qt(),Te(),tt.querySelectorAll(\".pl\").forEach(function(t){t.querySelector(\".dz\").addEventListener(\"click\",function(){ve&&ve.tapDice()})}),Tt.addEventListener(\"click\",function(t){if(ve&&jt){var e=Tt.getBoundingClientRect(),a=(t.clientX-e.left)*At/(e.width||At),n=(t.clientY-e.top)*At/(e.width||At),r=-1,i=1e9;Wt.forEach(function(t){if(!(t.c!==jt.turn||It.indexOf(t.i)<0)){var e=t.x-a,o=t.y-.25*Et-n,l=e*e+o*o;l<i&&(i=l,r=t.i)}}),r>=0&&i<1.5*Et*(1.5*Et)?ve.tapToken(r):\"roll\"===jt.ph&&ve.tapDice()}}),tt.querySelectorAll(\".eb [data-e]\").forEach(function(t){t.addEventListener(\"click\",function(){ze(+t.getAttribute(\"data-e\"))})});var n=tt.querySelector(\".eb .more\");n&&n.addEventListener(\"click\",function(){var t=tt.querySelector(\".gm2\"),a=t.querySelector(\".ep\");if(a)a.remove();else{var n=e.createElement(\"div\");n.className=\"ep\",n.innerHTML=ye.map(function(t,e){return'<button type=\"button\" class=\"'+(e>5&&e<12?\"ph\":\"\")+'\" data-e=\"'+e+'\">'+t+\"</button>\"}).join(\"\"),t.appendChild(n),n.querySelectorAll(\"button\").forEach(function(t){t.addEventListener(\"click\",function(){ze(+t.getAttribute(\"data-e\")),n.remove()})})}}),fe(),Ut(),wa(),ka()}function _e(t){var e=jt.seat[t]||{};return t===Vt&&\"local\"!==pe?\"You\":e.n||v[t]}function Ae(){if(jt&&Tt){ya(),function(){if(jt&&jt.win){var a=jt.t0||\"L\";if(Je!==a)return Je=a,void(We=jt.win.length);if(!(jt.win.length<=We||Fe)){Fe=!0;var r=0,o=function(){if(jt&&jt.win)if(Rt&&++r<40)E(o,150);else{var a=We;if(We=jt.win.length,Fe=!1,a>0&&\"over\"===jt.ph){if(He){var s=He;He=null,s()}}else{var d=jt.win[a];if(0===a)!function(a){var r=tt.querySelector(\".gm2\");if(r&&jt){Ue();var o=jt.seat[a]||{},s=\"b\"===o.k&&\"local\"===pe,d=!!ve&&ve.isMine(a)&&(\"local\"!==pe||1===ge),f=d?n.name()||\"You\":_e(a),u=e.createElement(\"div\");u.className=\"rkp\"+(l?\" lite\":\"\"),u.innerHTML='<div class=\"rkb\"><div class=\"rkr\"><span class=\"rka\" style=\"'+pt(o,o.n||v[a],s)+'\"></span><i class=\"rkc\">\ud83d\udc51</i></div><div class=\"rkt\">\ud83c\udfc6 Congratulations '+i(f)+'!</div><div class=\"rks\">\ud83e\udd47 1st place</div><button type=\"button\" class=\"go2 rkgo\">'+(\"over\"===jt.ph?\"See results \u25b6\":\"Continue \u25b6\")+\"</button></div>\",r.appendChild(u),Be=u,c(d?\"win\":\"good\"),Ke(),E(function(){Be===u&&Oe(u)},900);var p=function(){if(Be===u){Be=null;try{u.remove()}catch(t){}if(Ht=null,He){var t=He;He=null,t()}}};E(function(){u.classList.add(\"rdy\")},l?3e3:3600),u.addEventListener(\"click\",function(t){u.classList.contains(\"rdy\")&&(t.stopPropagation(),c(\"tap\"),p())}),E(function(){jt&&\"over\"!==jt.ph&&p()},14e3);try{t.__vx9LudoQA&&(t.__vx9LudoQA.rk=(t.__vx9LudoQA.rk||0)+1)}catch(t){}}else if(He){var g=He;He=null,g()}}(d);else{!function(){var t=Ze();if(t)try{var e=t.currentTime+.03;[880,1175,1568].forEach(function(a,n){$e(t,a,e+.12*n,.55,\"sine\",.12)})}catch(t){}}();try{ae(Ie[a]+\" \"+_e(d)+\" takes \"+Ne[a]+\" place\")}catch(t){}if(He){var f=He;He=null,f()}}}}else Fe=!1};E(o,60)}}}();for(var a=-1,r=0,o=0;o<4;o++)if(jt.act[o]){var s=X(jt,o)+(jt.win.indexOf(o)>=0?999-jt.win.indexOf(o):0);s>r&&(r=s,a=o)}tt.querySelectorAll(\".pl\").forEach(function(t){t.classList.add(\"x\")});for(var d=0;d<4;d++)if(jt.act[d]){var f=Me(d);if(f){var u=jt.seat[d]||{},p=\"b\"===u.k&&\"local\"===pe;f.classList.remove(\"x\"),f.style.setProperty(\"--c\",J(d)),f.classList.toggle(\"on\",jt.turn===d&&\"over\"!==jt.ph),f.classList.toggle(\"ld\",d===a);var g=f.querySelector(\".av\"),h=ut(u),b=ft(u),m=(p?\"b\":\"h\")+(u.n||v[d])+\"|\"+b+\"|\"+(h?h.length+h.slice(-10):\"\");g.getAttribute(\"data-k\")!==m&&(g.setAttribute(\"data-k\",m),g.style.cssText=h?\"background-image:url(\"+h+\")\":st(u.n||v[d],p),b?(g.setAttribute(\"data-pid\",b),g.setAttribute(\"data-pn\",u.n||\"\")):g.removeAttribute(\"data-pid\"));var x=jt.win.indexOf(d);cn?fn(f.querySelector(\".bdg\"),x>=0&&x<3?Ie[x]:u.was?\"\ud83d\udcf6\":\"\"):f.querySelector(\".bdg\").textContent=x>=0&&x<3?Ie[x]:u.was?\"\ud83d\udcf6\":\"\",f.classList.toggle(\"placed\",x>=0),cn?fn(f.querySelector(\"b\"),_e(d)):f.querySelector(\"b\").textContent=_e(d);var y=jt.tok[d].filter(function(t){return t>=56}).length;cn?fn(f.querySelector(\"small\"),(x>=0?Ie[x]+\" \"+Ne[x]:\"\ud83c\udfe0 \"+y+\"/4\")+(u.was?\" \u00b7 auto\":\"\")):f.querySelector(\"small\").textContent=(x>=0?Ie[x]+\" \"+Ne[x]:\"\ud83c\udfe0 \"+y+\"/4\")+(u.was?\" \u00b7 auto\":\"\");var k=f.querySelector(\".dz\"),w=k.querySelector(\"canvas\");k.style.visibility=jt.turn===d&&\"over\"!==jt.ph?\"visible\":\"hidden\",jt.turn!==d||Ft&&Ft.cv===w||Ct(w,\"roll\"===jt.ph?Gt[d]:jt.dice||Gt[d],0,1,0,\"roll\"===jt.ph?.9:1),k.classList.toggle(\"go\",jt.turn===d&&\"roll\"===jt.ph&&!!ve&&ve.isMine(d)&&!ve.busy&&!ve.playing)}}\"over\"===jt.ph&&Ee(-1)}}function Ee(t,e){if(cn&&vn(),tt.querySelectorAll(\".rg\").forEach(function(t){t.classList.remove(\"tm\")}),!(t<0)&&jt){var a=Me(t);if(a){var n=a.querySelector(\".rg\");n&&(n.style.setProperty(\"--d\",(e||xe)+\"ms\"),cn?function(t,e){t.classList.add(\"tm\");var a=t.querySelector(\"circle\");a&&(dn.ring={c:a,t0:performance.now(),d:Math.max(500,+e||15e3),q:-1},gn())}(n,e||xe):(n.getBoundingClientRect(),n.classList.add(\"tm\")))}}}function Pe(t){var e=tt.querySelector(\".msg\");e&&(cn&&e.__v61===t&&e.innerHTML===e.__v61h||(e.innerHTML=t,cn&&(e.__v61=t,e.__v61h=e.innerHTML)))}function De(t,a){try{var n=tt.querySelector(\".gm2\"),i=Me(t);if(!n||!i||null==ye[a])return;var o=n.getBoundingClientRect(),l=i.querySelector(\".avw\").getBoundingClientRect(),s=e.createElement(\"div\");s.className=\"fl\"+(a>5&&a<12?\" ph\":r?\" x42e\":\"\"),s.textContent=ye[a],s.style.left=l.left-o.left+l.width/2+\"px\",s.style.top=l.top-o.top+(1===Se(t)||2===Se(t)?l.height+30:0)+\"px\",n.appendChild(s);var d=s.offsetWidth/2+4,f=n.clientWidth,u=parseFloat(s.style.left);u<d?s.style.left=d+\"px\":u>f-d&&(s.style.left=f-d+\"px\"),E(function(){s.remove()},2100),r?(function(t){if(!r||!V())return;var e=Rn();if(!e)return;if(En&&function(t,e){var a=Pn.b[e];if(!a)return zn(),!1;try{var n=t.createBufferSource(),r=t.createGain();return r.gain.value=.9,n.buffer=a,n.connect(r),r.connect(t.destination),n.start(t.currentTime+.01),setTimeout(function(){try{r.disconnect()}catch(t){}},3e3),!0}catch(t){return!1}}(e,t))return;try{\"suspended\"===e.state&&e.resume&&e.resume();var a=e.currentTime+.02,n=e.createGain();n.gain.value=.55,n.connect(e.destination);var i,o=function(t,r,i,o,l,s,c,d){var f=e.createOscillator(),u=e.createGain(),p=f;if(f.type=t,f.frequency.setValueAtTime(r,a+o),i&&f.frequency.exponentialRampToValueAtTime(i,a+o+l),u.gain.setValueAtTime(1e-4,a+o),u.gain.exponentialRampToValueAtTime(s,a+o+Math.min(.03,l/4)),u.gain.exponentialRampToValueAtTime(1e-4,a+o+l),c){var v=e.createBiquadFilter();v.type=\"bandpass\",v.frequency.value=c,v.Q.value=d||2,f.connect(v),p=v}return p.connect(u),u.connect(n),f.start(a+o),f.stop(a+o+l+.05),f},l=function(t,r,i,o,l,s,c){for(var d=Math.floor(e.sampleRate*r),f=e.createBuffer(1,d,e.sampleRate),u=f.getChannelData(0),p=0;p<d;p++)u[p]=2*Math.random()-1;var v=e.createBufferSource();v.buffer=f;var g=e.createBiquadFilter();g.type=o||\"bandpass\",g.frequency.setValueAtTime(l||1500,a+t),s&&g.frequency.exponentialRampToValueAtTime(s,a+t+r),g.Q.value=c||1;var h=e.createGain();h.gain.setValueAtTime(1e-4,a+t),h.gain.exponentialRampToValueAtTime(i,a+t+.01),h.gain.exponentialRampToValueAtTime(1e-4,a+t+r),v.connect(g),g.connect(h),h.connect(n),v.start(a+t),v.stop(a+t+r+.02)},s=function(t,e){l(t,.09,e,\"highpass\",1200,0,.7),l(t+.012,.07,.8*e,\"bandpass\",2400,0,1.2)};switch(t){case 0:for(i=0;i<5;i++)o(\"sawtooth\",330-22*i,250-20*i,.13*i,.1,.32,1100-60*i,3);break;case 1:o(\"sawtooth\",120,70,0,.45,.5,500,1.2),o(\"square\",62,48,0,.45,.18,300,1);break;case 2:o(\"sine\",1318,0,0,.7,.4),o(\"sine\",2637,0,0,.35,.12);break;case 3:l(0,.55,.5,\"bandpass\",350,3200,1.4),l(.18,.4,.3,\"bandpass\",2600,700,1.6);break;case 4:[[392,0,.28],[370,.3,.28],[349,.6,.28],[330,.9,.7]].forEach(function(t,n){var r=o(\"sawtooth\",t[0],0,t[1],t[2],.3,900,1);if(3===n){var i=e.createOscillator(),l=e.createGain();i.frequency.value=6,l.gain.value=9,i.connect(l),l.connect(r.frequency),i.start(a+t[1]),i.stop(a+t[1]+t[2])}});break;case 5:o(\"sine\",880,0,0,.6,.22),o(\"sine\",1320,0,.12,.6,.16);break;case 6:case 15:for(i=0;i<(15===t?8:3);i++)s(.11*i+.03*Math.random(),.45);break;case 7:for(i=0;i<3;i++)o(\"square\",1760,0,.16*i,.08,.12);break;case 8:[523,659,784,1047].forEach(function(t,e){o(\"triangle\",t,0,.09*e,.25,.25)});break;case 9:o(\"sine\",700,180,0,.4,.4);break;case 10:[1047,1319,1568,2093,2637].forEach(function(t,e){o(\"sine\",t,0,.06*e,.22,.2)});break;case 11:o(\"triangle\",523,0,0,.18,.3),o(\"triangle\",659,0,0,.18,.22),o(\"triangle\",784,0,.2,.6,.3),o(\"triangle\",1047,0,.2,.6,.22);break;case 12:o(\"sine\",500,1500,0,.16,.35),l(.15,.05,.35,\"bandpass\",3e3,0,2);break;case 13:for(o(\"sawtooth\",420,560,0,.55,.28,1400,1.5),o(\"square\",210,280,0,.55,.06,900,1),i=0;i<6;i++)l(.5+.05*i,.04,.25,\"highpass\",3e3,0,1);break;case 14:var d=o(\"sawtooth\",200,170,0,.6,.4),f=e.createBiquadFilter();f.type=\"bandpass\",f.Q.value=4,f.frequency.setValueAtTime(450,a),f.frequency.exponentialRampToValueAtTime(1500,a+.25),f.frequency.exponentialRampToValueAtTime(650,a+.6);try{d.disconnect(),d.connect(f);var u=e.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(.5,a+.06),u.gain.exponentialRampToValueAtTime(1e-4,a+.6),f.connect(u),u.connect(n)}catch(t){}break;default:c(\"pop\")}setTimeout(function(){try{n.disconnect()}catch(t){}},2500)}catch(t){}}(a),Cn(18)):c(\"pop\")}catch(t){}}function ze(t){if((\"online\"===pe||r&&\"local\"===pe)&&jt){var e=Date.now();if(e-ke<(r?1e3:1500))try{n.toast(\"Wait a moment\u2026\")}catch(t){}else ke=e,De(r&&\"local\"===pe&&ge>1&&jt&&jt.seat[jt.turn]&&\"h\"===jt.seat[jt.turn].k?jt.turn:Vt,t),\"online\"===pe&&Aa.send({t:\"emo\",k:t})}}function Ve(t,e){if(jt&&ve&&ve.emit){var a=jt.seat[t];if(a&&\"b\"===a.k&&!(Math.random()>.5)){var n=\"cap\"===e?[0,3,10,6][D(4)]:\"got\"===e?[1,4,9][D(3)]:[8,2][D(2)];E(function(){jt&&(De(t,n),\"online\"===pe&&Aa.host&&Aa.send({t:\"emo\",k:n,c:t}))},500+D(700))}}}function Re(e){var a=this;a.busy=!1,a.timerT=0,a.isMine=e.mine,a.emit=function(t){jt.seq++,jt.ev=t||null,s(\"emit\",jt.seq),Ae(),e.onState&&e.onState(jt)},a.start=function(t){jt=t,Ae(),a.next()},a.next=function(){if(!M&&jt&&(_(a.timerT),It=[],Xt(),Ae(),\"over\"!==jt.ph)){if(r&&jt.tm&&Date.now()>=jt.tm&&\"roll\"===jt.ph)return d=a,Ye(jt).sort(function(t,e){return X(jt,e)-X(jt,t)}).forEach(function(t){jt.win.push(t)}),jt.ph=\"over\",Pe(\"\u23f1 Time's up!\"),d.emit(null),void ta();var t=jt.turn,n=jt.seat[t]||{},o=e.turnLimit;if(\"roll\"===jt.ph)Ee(t,o||15e3),a.isMine(t)?(Pe(\"local\"===pe&&ge>1?'<span style=\"color:'+J(t)+'\">'+i(n.n)+\"</span> \u2014 tap your dice \ud83c\udfb2\":\"Your turn \u2014 tap the dice \ud83c\udfb2\"),c(\"turn\"),Cn(30),o&&(a.timerT=E(function(){a.roll(t)},o))):\"b\"===n.k?(Pe(i(_e(t))+\" is rolling\u2026\"),E(function(){a.roll(t)},Qe(jt)?250:650+D(550))):(Pe(\"Waiting for <b>\"+i(n.n)+\"</b>\u2026\"),o&&(a.timerT=E(function(){a.roll(t)},o+2500)));else if(\"move\"===jt.ph){var l=G(jt,t,jt.dice);if(!l.length)return jt.turn=Q(jt,t),jt.ph=\"roll\",jt.six=0,jt.dice=0,a.emit(null),void E(a.next,200);var s=l.every(function(e){return jt.tok[t][e]===jt.tok[t][l[0]]});if(a.isMine(t)){if(1===l.length||s)return Pe(\"Moving\u2026\"),void E(function(){a.move(t,l[0])},420);It=l,Xt(),Pe(\"Tap a token to move <b>\"+jt.dice+\"</b>\"),o&&(a.timerT=E(function(){a.move(t,$(jt,t,jt.dice,l))},o))}else\"b\"===n.k?E(function(){a.move(t,function(t,e,a,n){var i=r&&t.lv;if(!i||\"m\"===i||n.length<2)return $(t,e,a,n);if(\"e\"===i)return Math.random()<.6?n[D(n.length)]:$(t,e,a,n);var o=n[0],l=-1e9;return n.forEach(function(n){var r=t.tok[e][n],i=r<0?0:r+a,s=F(e,i),c=F(e,r),d=0,f=0;if(s>=0&&!b[s])for(var u=0;u<4;u++)if(u!==e&&t.act[u])for(var p=0;p<4;p++)F(u,t.tok[u][p])===s&&(f=1,d+=160+2*t.tok[u][p]);56===i&&(d+=t.q?5e3:110),r<0&&(d+=t.q?30:70),r<=50&&i>50&&(d+=60),s>=0&&b[s]&&(d+=40),d-=60*Z(t,e,s),r>=0&&r<=50&&(d+=45*Z(t,e,c)),c>=0&&b[c]&&!f&&(d-=12),(d+=(t.q?2:1)*i+.3*Math.random())>l&&(l=d,o=n)}),o}(jt,t,jt.dice,l))},Qe(jt)?200:450+D(550)):(Pe(\"<b>\"+i(n.n)+\"</b> is moving\u2026\"),1===l.length||s?a.timerT=E(function(){a.move(t,l[0])},1300):o&&(a.timerT=E(function(){a.move(t,$(jt,t,jt.dice,l))},o+2500)))}}var d},a.roll=function(e){if(!a.busy&&jt&&\"roll\"===jt.ph&&jt.turn===e){a.busy=!0,_(a.timerT),Ae();var n=1+D(6);6!==n&&jt.tok[e].every(function(t){return t<0||t>=56})&&Math.random()<.12&&(n=6);try{t.__vx9QA&&t.__vx9QA.dice&&(n=t.__vx9QA.dice)}catch(t){}try{window.__vx69P&&(n=window.__vx69P.roll(e,n,jt)||n)}catch(t){}jt.dice=n,jt.six=6===n?jt.six+1:0;var r={k:\"roll\",c:e,r:n},i=jt.six>=3,o=G(jt,e,n);i?(r.three=1,jt.six=0,jt.ph=\"pass\"):o.length?jt.ph=\"move\":jt.ph=\"pass\",a.emit(r),re(e,n,function(){je(e,n,i),E(function(){a.busy=!1,jt&&(\"pass\"===jt.ph?!i&&window.__vx69P&&window.__vx69P.extra(e,jt)?(jt.ph=\"roll\",jt.dice=0,a.emit(null),E(a.next,150)):(jt.turn=Q(jt,e),jt.ph=\"roll\",jt.six=0,jt.dice=0,a.emit(null),E(a.next,150)):a.next())},\"pass\"===jt.ph?Qe(jt)?300:750:150)})}},a.move=function(t,e){if(!a.busy&&jt&&\"move\"===jt.ph&&jt.turn===t&&H(jt,t,e,jt.dice)){a.busy=!0,_(a.timerT),It=[],Ee(-1);var n=JSON.parse(JSON.stringify(jt.tok)),r=Y(jt,t,e,jt.dice);try{window.__vx69P&&window.__vx69P.mv(jt,r,n,t)}catch(t){}jt.win.length&&(jt.q||function(t){return 0===Ye(t).length}(jt))?(Ye(jt).sort(function(t,e){return X(jt,e)-X(jt,t)}).forEach(function(t){jt.win.push(t)}),jt.ph=\"over\"):window.__vx69P&&window.__vx69P.dm(t,jt)?jt.ph=\"move\":r.extra||window.__vx69P&&window.__vx69P.extra(t,jt)?(jt.ph=\"roll\",jt.dice=0):(jt.turn=Q(jt,t),jt.ph=\"roll\",jt.six=0,jt.dice=0);var i=jt.tok;a.emit(r),jt.tok=n,ne(r,function(){jt&&(jt.tok=i,a.busy=!1,Ae(),function(t){t&&t.cap&&t.cap.length&&(Ve(t.c,\"cap\"),t.cap.forEach(function(t){Ve(t[0],\"got\")}))}(r),\"over\"!==jt.ph?E(a.next,160):ta())})}},a.tapDice=function(){jt&&\"roll\"===jt.ph&&a.isMine(jt.turn)&&a.roll(jt.turn)},a.tapToken=function(t){jt&&\"move\"===jt.ph&&a.isMine(jt.turn)&&a.move(jt.turn,t)}}function je(t,e,a){a?ae(\"3 sixes \u2014 turn lost \ud83d\ude2c\"):6===e&&ae(\"6!\",!0)}function Oe(a){var n=e.createElement(\"canvas\");n.className=\"cf\",a.insertBefore(n,a.firstChild);var r=a.getBoundingClientRect(),i=Math.min(l?1:1.5,t.devicePixelRatio||1);n.width=Math.max(10,r.width*i),n.height=Math.max(10,r.height*i);for(var o=[],s=l?45:110,c=[\"#ffd54a\",\"#ff3d77\",\"#22c55e\",\"#38bdf8\",\"#a855f7\",\"#fff\",\"#ff9f1c\"],d=0;d<s;d++)o.push({x:Math.random()*r.width,y:-20-Math.random()*r.height*.8,vx:60*(Math.random()-.5),vy:90+140*Math.random(),a:6*Math.random(),va:10*(Math.random()-.5),s:5+6*Math.random(),col:c[d%c.length],ph:6*Math.random()});Ht={cv:n,x:n.getContext(\"2d\"),P:o,dp:i,t:0,h:r.height},Ut()}var Ie=[\"\ud83e\udd47\",\"\ud83e\udd48\",\"\ud83e\udd49\",\"4\ufe0f\u20e3\"],Ne=[\"1st\",\"2nd\",\"3rd\",\"4th\"],We=0,Je=null,Be=null,Fe=!1,He=null,Ge=null;function Ye(t){return[0,1,2,3].filter(function(e){return t.act[e]&&t.win.indexOf(e)<0})}function Qe(t){var e=Ye(t);return t.win.length>0&&e.length>0&&e.every(function(e){var a=t.seat[e]||{};return\"b\"===a.k&&!a.was})}function Ue(){if(!a.querySelector(\"#g9rkCss\")){var t=e.createElement(\"style\");t.id=\"g9rkCss\",t.textContent='.g9l .rkp{position:absolute;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 42%,rgba(255,200,60,.28),rgba(10,6,30,.9) 62%);animation:g9rkIn .35s ease-out both;overflow:hidden}.g9l .rkp canvas.cf{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.g9l .rkb{position:relative;text-align:center;color:#fff;padding:18px 16px;max-width:320px}.g9l .rkr{position:relative;width:132px;height:132px;margin:14px auto 10px;animation:g9rkZoom 1s cubic-bezier(.2,1.5,.4,1) .15s both}.g9l .rkr:before{content:\"\";position:absolute;inset:-9px;border-radius:50%;background:conic-gradient(#ffd54a,#ff3d77,#a855f7,#38bdf8,#22c55e,#ffd54a);animation:g9rkSpin 2.4s linear infinite;filter:blur(1px)}.g9l .rkr:after{content:\"\";position:absolute;inset:-26px;border-radius:50%;background:radial-gradient(circle,rgba(255,213,74,.55),transparent 65%);animation:g9rkGlow 1.2s ease-in-out .8s infinite alternate}.g9l .rka{position:absolute;inset:0;border-radius:50%;border:5px solid #fff;background-color:#334;background-size:cover;background-position:center;z-index:2;box-shadow:0 8px 24px rgba(0,0,0,.5)}.g9l .rkc{position:absolute;left:50%;top:-46px;font-size:52px;font-style:normal;z-index:3;transform:translateX(-50%) rotate(-10deg);filter:drop-shadow(0 4px 6px rgba(0,0,0,.55));animation:g9rkDrop .7s cubic-bezier(.3,1.6,.5,1) 1.05s both}.g9l .rkt{font:900 23px/1.2 system-ui,sans-serif;text-shadow:0 3px 10px rgba(0,0,0,.6);animation:g9rkPop .55s cubic-bezier(.2,1.6,.4,1) 1.65s both}.g9l .rks{margin-top:6px;display:inline-block;padding:5px 14px;border-radius:99px;background:linear-gradient(90deg,#ffd54a,#ff9f1c);color:#3a2300;font:800 15px system-ui,sans-serif;box-shadow:0 4px 14px rgba(255,180,40,.5);animation:g9rkPop .5s cubic-bezier(.2,1.6,.4,1) 2.1s both}.g9l .rkgo{display:block;margin:18px auto 0;opacity:0;transform:translateY(8px);transition:opacity .35s,transform .35s;pointer-events:none}.g9l .rkp.rdy .rkgo{opacity:1;transform:none;pointer-events:auto}.g9l .rkp.lite{background:rgba(10,6,30,.9)}.g9l .rkp.lite .rkr:before{animation:none}.g9l .rkp.lite .rkr:after{animation:none}.g9l .pl.placed{opacity:.9}.g9l .pl .crn{font-size:20px;top:-15px;animation:g9rkBob 1.6s ease-in-out infinite alternate}.g9l .pdm{display:flex;align-items:flex-end;justify-content:center;gap:6px;margin:10px 0 8px}.g9l .pd{position:relative;flex:1 1 0;max-width:96px;text-align:center;color:#fff}.g9l .pd .ra{display:block;margin:0 auto 4px;width:52px;height:52px;border-radius:50%;border:3px solid;background-size:cover;background-position:center}.g9l .pd.p1 .ra{width:66px;height:66px;box-shadow:0 0 0 3px #ffd54a,0 0 18px rgba(255,213,74,.8)}.g9l .pd b{display:block;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g9l .pd .pc{position:absolute;left:50%;top:-24px;transform:translateX(-50%) rotate(-10deg);font-size:26px;font-style:normal}.g9l .pd .pb{margin-top:4px;border-radius:10px 10px 0 0;font:800 13px system-ui,sans-serif;padding-top:6px;background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.08))}.g9l .pd .pb i{display:block;font-style:normal;font-size:22px}.g9l .pd.p1 .pb{height:74px;background:linear-gradient(180deg,#ffd54a,#c98a00);color:#3a2300}.g9l .pd.p2 .pb{height:54px;background:linear-gradient(180deg,#e5e7eb,#9ca3af);color:#1f2937}.g9l .pd.p3 .pb{height:42px;background:linear-gradient(180deg,#f0a35e,#a0522d);color:#2b1300}@keyframes g9rkIn{from{opacity:0}to{opacity:1}}@keyframes g9rkZoom{from{transform:scale(.15);opacity:0}to{transform:scale(1);opacity:1}}@keyframes g9rkSpin{to{transform:rotate(360deg)}}@keyframes g9rkGlow{from{opacity:.55;transform:scale(.95)}to{opacity:1;transform:scale(1.08)}}@keyframes g9rkDrop{from{transform:translate(-50%,-160px) rotate(-30deg);opacity:0}to{transform:translateX(-50%) rotate(-10deg);opacity:1}}@keyframes g9rkPop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}@keyframes g9rkBob{from{transform:translateX(-50%) rotate(-14deg) translateY(0)}to{transform:translateX(-50%) rotate(-6deg) translateY(-2px)}}',a.appendChild(t)}}function Xe(t){if(!t.__rkOut){var e=t.createDynamicsCompressor(),a=t.createGain();a.gain.value=.8,a.connect(e),e.connect(t.destination),t.__rkOut=a}return t}function Ze(){if(!V())return null;try{return\"suspended\"===(Ge=Ge||cn&&R()||new(t.AudioContext||t.webkitAudioContext)).state&&Ge.resume(),Xe(Ge)}catch(t){return null}}function $e(t,e,a,n,r,i){var o=t.createOscillator(),l=t.createGain();o.type=r,o.frequency.setValueAtTime(e,a),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i,a+.02),l.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(l),l.connect(t.__rkOut),o.start(a),o.stop(a+n+.05)}function Ke(t){var e=t?Xe(t):Ze();if(e)try{var a,n=e.currentTime+.05;for([[392,0,.16],[523,.16,.16],[659,.32,.16],[784,.48,.42],[659,.8,.13],[784,.93,1]].forEach(function(t){$e(e,t[0],n+t[1],t[2]+.1,\"triangle\",.22),$e(e,2*t[0],n+t[1],t[2],\"square\",.025)}),[523,659,784,1047].forEach(function(t){$e(e,t,n+.93,1.3,\"sawtooth\",.03)}),a=0;a<14;a++)$e(e,1800+2200*Math.random(),n+1+.09*a,.18,\"sine\",.045);for(var r=Math.floor(2.3*e.sampleRate),i=e.createBuffer(1,r,e.sampleRate),o=i.getChannelData(0),l=0;l<420;l++)for(var s=Math.floor(Math.random()*Math.random()*.4*r+.6*Math.random()*r),c=.4+.6*Math.random(),d=0;d<320&&s+d<r;d++)o[s+d]+=(2*Math.random()-1)*c*Math.exp(-d/55);var f=e.createBufferSource(),u=e.createBiquadFilter(),p=e.createGain();f.buffer=i,u.type=\"bandpass\",u.frequency.value=1600,u.Q.value=.6,p.gain.setValueAtTime(1e-4,n+.75),p.gain.exponentialRampToValueAtTime(.32,n+1.35),p.gain.setValueAtTime(.32,n+2.3),p.gain.exponentialRampToValueAtTime(1e-4,n+3.05),f.connect(u),u.connect(p),p.connect(e.__rkOut),f.start(n+.75),f.stop(n+3.1)}catch(t){}}function ta(){if(jt)if(Fe||Be)He=ta;else{try{window.__vx69P&&window.__vx69P.over(jt,pe,ge)}catch(t){}Ue(),nn(),Ca();var t=jt.win[0],a=jt.seat[t]||{};Ee(-1),It=[],Xt();var o=[0,1,2,3].filter(function(t){return jt.act[t]}).sort(function(t,e){var a=jt.win.indexOf(t),n=jt.win.indexOf(e);return a>=0||n>=0?(a<0?9:a)-(n<0?9:n):X(jt,e)-X(jt,t)}),l=!!ve&&ve.isMine(t)&&(\"local\"!==pe||1===ge);c(l||\"local\"===pe&&\"h\"===a.k?\"win\":\"over\"),Pe(\"\");var s=o.length;if(!me){if(me=!0,j.p++,l){j.w++,z(\"vx9Ludo\",j);try{n.score(j.w)}catch(t){}try{n.announce(\"\ud83c\udfb2 <b>\"+i(n.name())+\"</b> won <b>VDJ Ludo</b> \"+(\"online\"===pe?\"(online \u00b7 \"+s+\" players\"+(he>1?\", \"+he+\" live\":\"\")+\")\":\"vs \"+(s-1)+\" computer\"+(s>2?\"s\":\"\"))+\"! \ud83c\udfc6\",\"ludo\")}catch(t){}}else if(z(\"vx9Ludo\",j),\"online\"===pe&&\"h\"!==a.k)try{n.localLine(\"\ud83c\udfb2 \"+i(a.n)+\" won a VDJ Ludo game\")}catch(t){}Ve(t,\"win\")}var d=l||\"local\"===pe&&ge>1,f=e.createElement(\"div\");f.className=\"ov\",f.innerHTML='<div class=\"ovb\"><div class=\"cr\">'+(l?\"\ud83d\udc51\":d?\"\ud83c\udfc6\":\"\ud83c\udfb2\")+'</div><div class=\"tt2\">'+(l?\"You won!\":i(_e(t))+\" won!\")+\"</div>\"+function(t){for(var e=function(e){var a=t[e];if(void 0===a)return\"\";var n=jt.seat[a]||{};return'<div class=\"pd p'+(e+1)+'\"><span class=\"ra\"'+vt(n,n.n||\"\")+' style=\"border-color:'+J(a)+\";\"+pt(n,n.n||v[a],\"b\"===n.k&&\"local\"===pe)+'\"></span>'+(0===e?'<i class=\"pc\">\ud83d\udc51</i>':\"\")+\"<b>\"+i(_e(a))+'</b><div class=\"pb\"><i>'+Ie[e]+\"</i>\"+Ne[e]+\"</div></div>\"},a='<div class=\"pdm\">'+e(1)+e(0)+e(2)+\"</div>\",n=3;n<t.length;n++){var r=t[n],o=jt.seat[r]||{};a+='<div class=\"rk\"><i>'+Ie[n]+'</i><span class=\"ra\"'+vt(o,o.n||\"\")+' style=\"border-color:'+J(r)+\";\"+pt(o,o.n||v[r],\"b\"===o.k&&\"local\"===pe)+'\"></span><span>'+i(_e(r))+\"</span><small>\"+jt.tok[r].filter(function(t){return t>=56}).length+\"/4 \ud83c\udfe0</small></div>\"}return a}(o)+'<div class=\"st\">Your wins: <b>'+j.w+\"</b> \u00b7 games: \"+j.p+'</div><div class=\"rmn\"></div><div class=\"rw\"><button type=\"button\" class=\"go2 again\">\ud83d\udd01 Rematch</button><button type=\"button\" class=\"go2 b mn\">\u2630 Menu</button></div></div>';var u=tt.querySelector(\".gm2\");u&&u.appendChild(f),(l||d)&&Oe(f),r&&function(t,a){if(r&&jt&&!jt.s42){jt.s42=1;try{var n=!(\"local\"===pe&&ge>1),o=z(\"vx42LudoSt\")||{cs:0,bs:0,m:{}},l=jt.q?\"q\":jt.tm?\"t\":\"c\";n&&(o.m=o.m||{},o.m[l]=o.m[l]||{w:0,p:0},o.m[l].p++,a?(o.cs=(o.cs||0)+1,o.bs=Math.max(o.bs||0,o.cs),o.m[l].w++,jt.lv&&(o.lv=o.lv||{},o.lv[jt.lv]=(o.lv[jt.lv]||0)+1)):o.cs=0,z(\"vx42LudoSt\",o)),a&&Cn([60,40,140]);var s=t.querySelector(\".st\"),d=\"\";n&&(d+='<div class=\"st s42\">\ud83d\udd25 Win streak <b>'+o.cs+\"</b> \u00b7 best \"+(o.bs||0)+\"</div>\"),jt.tm&&(d+='<div class=\"st s42\">\u23f1 Time\\'s up \u2014 ranked by steps moved: '+[0,1,2,3].filter(function(t){return jt.act[t]}).map(function(t){return i(_e(t))+\" \"+X(jt,t)}).join(\" \u00b7 \")+\"</div>\"),jt.q&&(d+='<div class=\"st s42\">\u26a1 Quick: first token home wins</div>'),s&&d&&s.insertAdjacentHTML(\"afterend\",d);var f=t.querySelector(\".rw\");if(f){var u=e.createElement(\"button\");u.type=\"button\",u.className=\"go2 b sh42\",u.textContent=\"\ud83d\udce4 Share\",u.onclick=function(t){t.stopPropagation(),c(\"tap\"),_n(a)},f.appendChild(u)}}catch(t){}}}(f,l),f.querySelector(\".again\").onclick=function(){c(\"tap\"),Tn(\"ludo_rematch\",aa,1)},f.querySelector(\".mn\").onclick=function(){c(\"tap\"),ia(),Tn(\"ludo_menu\",jn,1)};try{n.refresh()}catch(t){}}}function ea(t){var e=tt.querySelector(\".ov .rmn\");e&&(e.innerHTML=t)}function aa(){if(\"online\"!==pe){var t=be;return ia(),void(t?t():jn())}if(Aa.rmOffer)ra(Aa.rmOffer);else if(Aa.host)na();else{Aa.rmWant=!0,Aa.send({t:\"rmq\",n:n.name()}),ea(\"\u23f3 Asking the host for a rematch\u2026\");var e=Aa.rid;E(function(){\"online\"===pe&&Aa.rid===e&&Aa.rmWant&&!Aa.rmOffer&&na()},5e3)}}function na(){if(jt){var t=JSON.parse(JSON.stringify(jt.seat)),e=Aa.max,a=Aa.priv,r=Ea();Aa.send({t:\"rm\",nr:r,n:n.name()}),ia(),pe=\"online\",me=!1,Aa.max=e,be=function(){za(e)},Na(e,r,a,t)}}function ra(t){var e=Aa.max;ia(),pe=\"online\",me=!1,Aa.max=e,be=function(){za(e)},Qa(t,!0)}function ia(){qa(\"left\"),P();try{Aa.leave()}catch(t){}ve=null,jt=null,It=[],Rt=null,Ft=null,Ht=null,Jt=[],Je=null,Be=null,Fe=!1,He=null,ue()}var oa=\"https://vdjneshan-media.sites.tab.bot/m/\",la=null,sa={},ca=0,da=!1,fa=\"\",ua=0,pa=0;function va(){return!(!la||\"on\"!==la.state())}function ga(){try{return la?la.info():null}catch(t){return null}}function ha(t){if(va()){t.vc=1;var e=ga();t.vm=e&&e.mic?1:0}}function ba(t){if(window.__vx69A&&window.__vx69A[t]>Date.now()&&jt&&\"online\"===pe&&Aa.rid)return!0;if(!jt||\"online\"!==pe||!Aa.rid)return!1;for(var e=0;e<4;e++){var a=jt.seat[e];if(a&&a.cid===t&&\"h\"===a.k)return!0}return!1}function ma(a){if(t.vx13Voice)return a(!0);var n=e.querySelector(\"script[data-vx13]\");if(n)return n.addEventListener(\"load\",function(){a(!!t.vx13Voice)}),void n.addEventListener(\"error\",function(){a(!1)});(n=e.createElement(\"script\")).async=!0,n.setAttribute(\"data-vx13\",\"1\"),n.src=oa+\"g9-voice.js?v=\"+(t.__vx9V||1),n.onload=function(){a(!!t.vx13Voice)},n.onerror=function(){try{n.remove()}catch(t){}a(!1)},e.body.appendChild(n)}function xa(t){if(!M)if(\"spk\"!==t){if(\"locked\"===t&&ae(\"\ud83d\udee1 Staff muted your mic\"),\"unlocked\"===t&&ae(\"\ud83d\udee1 Staff unmuted you\"),\"denied\"===t)try{n.toast(\"\ud83c\udfa4 Mic blocked \u2014 you can still listen\")}catch(t){}if(\"on\"===t||\"mic\"===t||\"left\"===t||\"denied\"===t)try{var e={t:\"hb\",h:Aa.host?1:0};ct&&ct.ref()&&(e.a=ct.ref()),ha(e),Aa.send(e)}catch(t){}wa(),ka()}else ka()}function ya(t){t&&(da=!0),ca||(ca=E(function(){ca=0,da&&(da=!1,wa()),ka()},60))}function ka(){if(jt&&tt){for(var t=ga(),e=!(!t||\"on\"!==t.st),a=Date.now(),n=0;n<4;n++){var r=Me(n);if(r){var i=r.querySelector(\".avw\"),o=i&&i.querySelector(\".vcb\");if(i&&o){var l=jt.seat[n],s=!1,c=!1,d=!1,f=!1,u=!1,p=\"\ud83c\udfa7\";if(l&&jt.act[n]&&\"online\"===pe&&\"h\"===l.k)if(l.cid===_a)s=e,e&&(c=!!t.spk,d=!t.mic,p=t.locked?\"\ud83d\udee1\":t.mic?\"\ud83c\udf99\":\"\ud83d\udd07\");else{var v=e?t.peers[l.cid]:null,g=sa[l.cid];s=!!v||!!(g&&a-g.t<9e3),v?(c=!!v.spk&&!v.muted,f=v.muted,u=\"fail\"===v.st,d=!v.mic,p=v.staff?\"\ud83d\udee1\":v.muted?\"\ud83d\udd07\":u?\"\u26a0\ufe0f\":\"\ud83c\udfa7\"):g&&!g.m&&(d=!0)}i.classList.toggle(\"vc\",s),i.classList.toggle(\"spk\",s&&c),i.classList.toggle(\"vmu\",s&&f),i.classList.toggle(\"vmo\",s&&d&&!f),i.classList.toggle(\"vbad\",s&&u),o.textContent!==p&&(o.textContent=p)}}}var h=tt.querySelector(\".vbar .vm\");h&&h.classList.toggle(\"sp\",!!(e&&t.spk&&t.mic));var b=e?tt.querySelector(\".vbar .vt small\"):null;if(b){b.hasAttribute(\"data-h\")||b.setAttribute(\"data-h\",b.textContent);for(var m=[],x=0;x<4;x++){var y=jt.seat[x];if(y&&\"h\"===y.k&&y.cid!==_a){var k=t.peers[y.cid];k&&k.spk&&!k.muted&&m.push(y.n||\"Player\")}}var w=m.length?\"\ud83d\udde3 \"+m.slice(0,2).join(\", \")+(m.length>2?\" +\"+(m.length-2):\"\")+\" talking\":b.getAttribute(\"data-h\");b.textContent!==w&&(b.textContent=w)}}}function wa(){var a=tt&&tt.querySelector(\".vbar\");if(a){var r=ga(),o=r?r.st:\"off\",l=function(){var t=0,e=Date.now(),a=ga();for(var n in sa)e-sa[n].t<9e3&&ba(n)&&t++;if(a)for(var r in a.peers)!sa[r]&&ba(r)&&t++;return t}(),s=\"\";if(t.RTCPeerConnection&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)if(\"off\"!==o&&r)if(\"asking\"===o)s='<div class=\"spn\"></div><div class=\"vt\"><b>Allow the microphone\u2026</b><small>Tap \u201cAllow\u201d when your browser asks</small></div><button type=\"button\" class=\"vx\" aria-label=\"Cancel\">\u2715</button>';else if(\"nosupport\"===o)s='<div class=\"vt\">\ud83c\udfa4 Voice chat isn\\'t supported on this browser</div>';else{var d=Object.keys(r.peers).filter(ba).map(function(t){return r.peers[t]}),f=d.filter(function(t){return\"ok\"===t.st}),u=d.filter(function(t){return\"fail\"===t.st}),p=d.length?f.length?\"<b>\ud83d\udfe2 Live \u00b7 \"+(f.length+1)+\" in voice</b><small>\"+(u.length?\"\u26a0\ufe0f \"+u.length+\" couldn't connect (network)\":r.allMute?\"\ud83d\udd07 Speakers muted\":r.lo?\"\ud83c\udfa4 Mic blocked \u2014 listening only\":r.locked?\"\ud83d\udee1 Staff muted your mic\":\"Tap a photo to mute someone\")+\"</small>\":u.length&&u.length===d.length?\"<b>\u26a0\ufe0f Voice couldn't connect</b><small>Your network or theirs is blocking voice \u2014 try Wi-Fi</small>\":\"<b>\u23f3 Connecting voice\u2026</b><small>\"+d.length+\" player\"+(d.length>1?\"s\":\"\")+\" in voice</small>\":\"<b>\ud83c\udfa7 You're in voice</b><small>Waiting for other players to join voice</small>\";s='<button type=\"button\" class=\"vm'+(r.locked?\" lk\":r.mic?\"\":\" off\")+'\" aria-label=\"Microphone\">'+(r.locked?\"\ud83d\udee1\":r.mic?\"\ud83c\udfa4\":\"\ud83d\udd07\")+'</button><button type=\"button\" class=\"vs'+(r.allMute?\" off\":\"\")+'\" aria-label=\"Speakers\">'+(r.allMute?\"\ud83d\udd07\":\"\ud83d\udd08\")+\"</button>\"+(r.needTap?'<button type=\"button\" class=\"vtap\">\ud83d\udd0a Tap to hear</button><div class=\"vt\"></div>':'<div class=\"vt\">'+p+\"</div>\")+(n.staff&&n.staff.is&&n.staff.is()&&d.length?'<button type=\"button\" class=\"vst\" aria-label=\"Staff\">\ud83d\udee1</button>':\"\")+'<button type=\"button\" class=\"vx\" aria-label=\"Leave voice\">\u2715</button>'}else s='<button type=\"button\" class=\"vj\">\ud83c\udfa4 Join voice</button><div class=\"vt\">'+(fa?i(fa):\"Talk live with players\")+(l?' <span class=\"hs\">\ud83c\udfa7 '+l+\" in voice</span>\":\"\")+\"<small>\"+(jt&&\"over\"===jt.ph?\"Game over\":\"Nothing is recorded\")+\"</small></div>\";else s='<div class=\"vt\">\ud83c\udfa4 Voice chat isn\\'t supported on this browser<small>Open the site in Chrome or Safari to talk</small></div>';a.innerHTML=s;var v=function(t){return a.querySelector(t)};v(\".vj\")&&(v(\".vj\").onclick=function(){c(\"tap\"),Sa()}),v(\".vm\")&&(v(\".vm\").onclick=function(){if(la){var t=ga();if(t.locked)ae(\"\ud83d\udee1 Muted by staff\");else{var e=la.mic(!t.mic);c(\"tap\"),e&&e.then&&e.then(function(){wa()})}}}),v(\".vs\")&&(v(\".vs\").onclick=function(){la&&(la.unlock(),ae(la.muteAll(!ga().allMute)?\"\ud83d\udd07 All voices muted\":\"\ud83d\udd08 Voices on\"))}),v(\".vtap\")&&(v(\".vtap\").onclick=function(){la&&la.unlock(),E(wa,300)}),v(\".vst\")&&(v(\".vst\").onclick=function(){c(\"tap\"),function(){var t=tt.querySelector(\".gm2\");if(t&&la&&!t.querySelector(\".vsh\")){var a=e.createElement(\"div\");a.className=\"vsh\";var n=function(){var t=ga();if(t){var e=Object.keys(t.peers).filter(ba).map(function(e){for(var a=t.peers[e],n=\"\",r=0;r<4;r++)jt.seat[r]&&jt.seat[r].cid===e&&(n=jt.seat[r].n);return'<div class=\"vrow\"><span>'+i(n||a.n||\"Player\")+'</span><button type=\"button\" data-sm=\"'+i(e)+'\" class=\"'+(a.staff?\"on\":\"\")+'\">'+(a.staff?\"\ud83d\udee1 Unmute\":\"\ud83d\udee1 Mute for all\")+\"</button></div>\"}).join(\"\");a.innerHTML='<div class=\"vcd\"><h3>\ud83d\udee1 Staff voice control</h3><p>Mute a player\\'s mic for everyone in this room. Signed with your staff key.</p>'+(e||\"<p>No one else is in voice.</p>\")+'<button type=\"button\" class=\"vno\">Close</button></div>',a.querySelector(\".vno\").onclick=function(){a.remove()},a.querySelectorAll(\"[data-sm]\").forEach(function(t){t.onclick=function(){var e=t.getAttribute(\"data-sm\"),a=!t.classList.contains(\"on\");t.disabled=!0,la.staffMute(e,a).then(function(t){t||ae(\"\ud83d\udd10 Staff key needed\"),n()})}})}else a.remove()};n(),t.appendChild(a),a.addEventListener(\"click\",function(t){t.target===a&&a.remove()})}}()}),v(\".vx\")&&(v(\".vx\").onclick=function(){c(\"tap\"),qa(\"left\"),fa=\"\",wa()})}}function Sa(){if(\"online\"===pe&&jt&&Aa.rid)if(ma(function(){}),z(\"vx13VcOk\"))Ma();else{var t=tt.querySelector(\".gm2\");if(t&&!t.querySelector(\".vsh\")){var a=e.createElement(\"div\");a.className=\"vsh\",a.innerHTML='<div class=\"vcd\"><div class=\"vic\">\ud83c\udfa4</div><h3>Voice chat</h3><p>Talk live with the real players in this room while you play.</p><ul><li><i>\ud83c\udf99</i>Your browser will ask to use the microphone</li><li><i>\ud83d\udd07</i>Mute yourself, anyone, or everyone \u2014 any time</li><li><i>\ud83d\udd12</i>Only this room hears you \u00b7 nothing is recorded</li></ul><button type=\"button\" class=\"vok\">\ud83c\udfa4 Allow mic &amp; join</button><button type=\"button\" class=\"vno\">Not now</button></div>',t.appendChild(a),a.querySelector(\".vok\").onclick=function(){c(\"tap\"),a.remove(),z(\"vx13VcOk\",1),Ma()},a.querySelector(\".vno\").onclick=function(){c(\"tap\"),a.remove()},a.addEventListener(\"click\",function(t){t.target===a&&a.remove()})}}}function Ma(){var e=t.AudioContext||t.webkitAudioContext,a=null;if(!t.vx13Voice&&e)try{(a=new e).resume()}catch(t){}fa=\"\";var r=Aa.rid,i=function(e){if(e)if(!M&&\"online\"===pe&&Aa.rid===r&&jt)if(function(e){!la&&t.vx13Voice&&Aa.rid&&(la=t.vx13Voice.create({ac:e||null,net:o,topic:La+\"v/\"+Aa.rid,room:Aa.rid,cid:_a,name:n.name,allow:ba,onChange:xa,SI:t.__vdjRawSI||L,ST:t.setTimeout,clr:_,staff:n.staff||null}))}(a),la)la.join().then(function(){wa(),ka()}),wa();else try{a&&a.close()}catch(t){}else try{a&&a.close()}catch(t){}else{try{a&&a.close()}catch(t){}ae(\"\ud83d\udce1 Voice could not load\")}};if(t.vx13Voice)i(!0);else{var l=tt.querySelector(\".vbar\");l&&(l.innerHTML='<div class=\"spn\"></div><div class=\"vt\"><b>Starting voice\u2026</b></div>'),ma(function(t){i(t)})}}function qa(t){if(_(ua),ua=0,pa=0,la){var e=la;la=null;try{e.leave(t)}catch(t){}}\"hidden\"===t?fa=\"Voice ended while you were away\":\"over\"===t&&(fa=\"Voice ended (game over)\"),!M&&tt&&(wa(),ka())}function Ca(){va()&&!pa&&(pa=Date.now(),E(function(){pa&&qa(\"over\")},25e3))}function Ta(t,e,a){ia(),pe=\"local\",me=!1,ge=e||1,a=null==a?(0|z(\"vx9LudoCol\"))%4:a,be=function(){Ta(t,e,a)};var i=(2===t?[0,2]:3===t?[0,1,2]:[0,1,2,3]).map(function(t){return(t+a)%4}),o=i.map(function(t,e){var a=e<ge?{n:0===e?n.name():\"Player \"+(e+1),k:\"h\"}:{n:\"Computer \"+(e+1),k:\"b\"};return 0===e&&ct&&(a.a=ct.pid()),a});Vt=a,zt=(4-a)%4,xe=3e4,Le(),(ve=new Re({turnLimit:3e4,mine:function(t){var e=jt&&jt.seat[t];return!(!e||\"h\"!==e.k)}})).start(function(t){if(!r)return t;try{var e=t.seat.some(function(t){return t&&\"b\"===t.k});e&&(t.lv=yn),\"q\"===xn?(t.q=1,[0,1,2,3].forEach(function(e){t.act[e]&&(t.tok[e]=[0,0,-1,-1])})):\"t\"===xn&&(t.tm=Date.now()+3e5),t.m42=xn;var a=tt.querySelector(\".tb .ttl small\");a&&(a.textContent+=(\"q\"===xn?\" \u00b7 \u26a1 Quick\":\"t\"===xn?\" \u00b7 \u23f1 5 min\":\"\")+(e?\" \u00b7 \"+{e:\"Easy\",m:\"Medium\",h:\"Hard\"}[yn]:\"\")),t.tm&&Ln(t)}catch(t){}return t}(U(i,o)))}var La=(t.__vx9QA&&t.__vx9QA.ns?\"neshanrai/vdjg_qa/\":\"neshanrai/vdjg/\")+\"ludo/\",_a=\"c\"+Math.random().toString(36).slice(2,10),Aa={rid:\"\",host:!1,hostCid:\"\",seen:{},unsub:[],ivs:[],waitSeats:[],max:4,priv:!1,started:!1,deadline:0,total:16e3};function Ea(){for(var t=\"\",e=0;e<5;e++)t+=\"ABCDEFGHJKMNPQRSTUVWXYZ23456789\"[D(31)];return t}function Pa(){return\"https://neshanrai.blogspot.com/#ludo-\"+Aa.rid}function Da(t,e){tt.innerHTML='<div class=\"wt\">'+qe(\"Online\")+'<div class=\"wh\"><div class=\"spn\"></div><b>'+t+'</b></div><div class=\"st\">'+e+'</div><div class=\"seats\">'+[0,1,2,3].slice(0,2===Aa.max?2:4).map(function(t){return'<div class=\"seat\"><div class=\"sa q\" style=\"border-color:'+d[[0,2,1,3][t]]+'\">?</div><div><b>Searching\u2026</b><small>open seat</small></div></div>'}).join(\"\")+'</div><button type=\"button\" class=\"go2 g mn\">\u2715 Cancel</button></div>',Te(),tt.querySelector(\".mn\").onclick=function(){c(\"tap\"),ia(),jn()}}function za(t,e){ia(),pe=\"online\",me=!1,Aa.max=t,xe=15e3,be=function(){za(t)},Da(\"Finding players\u2026\",\"Connecting to the live game server\u2026\"),o.ready(function(a){if(!M&&\"online\"===pe){if(!a)return tt.innerHTML='<div class=\"wt\"><div class=\"wh\"><b>\ud83d\udce1 Offline</b></div><div class=\"st\">Could not reach the live server right now. You can still play vs computer.</div><button type=\"button\" class=\"go2 lc\">\ud83e\udd16 Play vs Computer</button><button type=\"button\" class=\"go2 b mn\">\u2630 Menu</button></div>',tt.querySelector(\".lc\").onclick=function(){Ta(t)},void(tt.querySelector(\".mn\").onclick=jn);if(\"NEW\"!==e)if(e)Qa(e,!0);else{var n={},r=o.on(La+\"lobby/+\",function(e){e&&e.rid&&e.open&&!e.priv&&Date.now()-(e.ts||0)<25e3&&e.max===t&&(e.seats||[]).length<t&&(n[e.rid]=e)});Aa.unsub.push(r),E(function(){if(r(),\"online\"===pe&&!Aa.rid){var e=Object.keys(n).map(function(t){return n[t]}).sort(function(t,e){return(e.seats||[]).length-(t.seats||[]).length});e.length?Qa(e[0].rid,!1):Na(t,Ea(),!1)}},2e3)}else Na(t,Ea(),!0)}})}Aa.send=function(t){if(Aa.rid){t.cid=_a,\"hb\"!==t.t&&(Aa.lastTx=Date.now());try{o.pub(La+\"r/\"+Aa.rid,t)}catch(t){}}},Aa.leave=function(){try{Aa.rid&&(Aa.send({t:\"bye\"}),Aa.host&&!Aa.started&&o.pub(La+\"lobby/\"+Aa.rid,null,!0))}catch(t){}Aa.unsub.forEach(function(t){try{t()}catch(t){}}),Aa.ivs.forEach(_),Aa.unsub=[],Aa.ivs=[],Aa.rid=\"\",Aa.host=!1,Aa.started=!1,Aa.waitSeats=[],Aa.seen={},Aa.hostCid=\"\",Aa.rmOffer=\"\",Aa.rmWant=!1,Aa.rmSeats=null};var Va=0,Ra=0;function ja(t){try{var a=tt&&tt.querySelector(\".v18net\");if(!t)return void(a&&a.remove());if(a)return;(a=e.createElement(\"div\")).className=\"v18net\",a.setAttribute(\"role\",\"status\"),a.textContent=\"\ud83d\udce1 Reconnecting\u2026 your seat is kept\",a.style.cssText=\"position:absolute;left:50%;top:8px;transform:translateX(-50%);z-index:60;background:#111827;color:#fde68a;border:1px solid #f59e0b;border-radius:999px;padding:6px 14px;font:600 13px/1.2 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.4);pointer-events:none;white-space:nowrap\",tt.appendChild(a)}catch(t){}}function Oa(){Aa.unsub.push(o.on(La+\"r/\"+Aa.rid,function(t){try{t&&t.cid&&t.cid!==_a&&function(t){var e=Date.now()-(Aa.lastRx||0);if(Aa.lastRx=Date.now(),Aa.waitAlone=0,\"rj\"!==t.t){if(Aa.seen[t.cid]=Date.now(),\"hb\"===t.t&&function(t){var e=!!sa[t.cid];t.vc?sa[t.cid]={t:Date.now(),m:t.vm?1:0}:delete sa[t.cid],e!==!!t.vc&&ya(!0)}(t),ct&&\"string\"==typeof t.a&&ct.ok(t.a)&&dt[t.cid]!==t.a&&(dt[t.cid]=t.a,In()),\"hb\"!==t.t)if(\"emo\"!==t.t){if(\"rm\"!==t.t){if(\"rmq\"!==t.t){if(\"join\"===t.t&&Aa.host&&!Aa.started){if(!Aa.waitSeats.some(function(e){return e.cid===t.cid})){if(Aa.waitSeats.length>=Aa.max){var a=-1;if(Aa.waitSeats.forEach(function(t,e){\"b\"===t.k&&(a=e)}),a<0)return;Aa.waitSeats.splice(a,1)}var r=n.cleanName&&n.cleanName(t.n)||\"Guest\"+(10+D(90));Aa.waitSeats.some(function(t){return t.n.toLowerCase()===r.toLowerCase()})&&(r=r.slice(0,14)+(2+D(8))),Aa.waitSeats.push({cid:t.cid,n:r,k:\"h\"}),c(\"pop\");try{n.vibrate(25)}catch(t){}Aa.deadline=Math.max(Aa.deadline,Date.now()+6e3)}return Ba(),Ia(),void(Aa.waitSeats.length>=Aa.max&&!Aa.waitSeats.some(function(t){return\"b\"===t.k})&&E(Fa,1200))}if(\"lob\"===t.t&&!Aa.host&&!Aa.started)return Aa.hostCid=t.cid,Aa.waitSeats=t.seats||[],Aa.max=t.max||Aa.max,Aa.deadline=Date.now()+(t.dl||0),void(Aa.waitSeats.some(function(t){return t.cid===_a})&&Ia());if(\"bye\"===t.t&&Aa.host&&!Aa.started)return Aa.waitSeats=Aa.waitSeats.filter(function(e){return e.cid!==t.cid}),Ba(),void Ia();if(\"st\"===t.t&&t.S&&t.S.seat){var o=t.S;if(!Aa.started){if(!o.seat.some(function(t){return t&&t.cid===_a}))return;return Aa.started=!0,Aa.hostCid=o.host,he=o.seat.filter(function(t){return t&&\"h\"===t.k}).length,void Ga(o,!1)}if(Aa.host)return void(o.host!==_a&&jt&&(o.seq>jt.seq||Aa.deafTake||e>9e3)&&(Aa.host=!1,Aa.deafTake=!1,Aa.hostCid=o.host,ve=new Ya(o)));if(o.host&&Aa.hostCid&&o.host!==Aa.hostCid&&t.cid!==Aa.hostCid&&Date.now()-(Aa.seen[Aa.hostCid]||0)<11e3)return;return Aa.hostCid=o.host||Aa.hostCid,void(ve&&ve.push&&ve.push(o))}if(\"act\"===t.t&&Aa.host&&Aa.started&&ve&&jt){var l=jt.turn,s=jt.seat[l];if(!s||s.cid!==t.cid||\"h\"!==s.k)return;if(ve.busy){var d=0,f=A(function(){M||!ve||++d>20?_(f):ve.busy||(_(f),Xa(t))},150);return void C.push(f)}Xa(t)}else\"bye\"===t.t&&Aa.started&&Za(t.cid)}else if(Aa.host&&jt&&\"over\"===jt.ph){ea(\"\ud83d\udd01 <b>\"+i(n.cleanName&&n.cleanName(t.n)||\"A player\")+\"</b> wants a rematch!\");var u=tt.querySelector(\".ov .again\");u&&(u.textContent=\"\ud83d\udd01 Rematch now\")}}else if(Aa.started&&jt&&\"over\"===jt.ph&&/^[A-Z0-9]{4,8}$/.test(String(t.nr||\"\")))if(Aa.rmOffer=String(t.nr),Aa.rmWant)ra(Aa.rmOffer);else{ea(\"\ud83d\udd01 <b>\"+i(n.cleanName&&n.cleanName(t.n)||\"A player\")+\"</b> wants a rematch \u2014 tap Rematch!\");var p=tt.querySelector(\".ov .again\");p&&(p.textContent=\"\u2705 Accept rematch\")}}else{var v=+t.k;if(!(v>=0&&v<ye.length&&jt&&\"online\"===pe))return;var g=Date.now();if(g-(we[t.cid]||0)<1e3)return;we[t.cid]=g;var h=-1;if(t.c>=0&&t.c<4&&t.cid===Aa.hostCid&&jt.seat[t.c]&&\"b\"===jt.seat[t.c].k)h=+t.c;else for(var b=0;b<4;b++)jt.seat[b]&&jt.seat[b].cid===t.cid&&(h=b);h>=0&&De(h,v)}}else!function(t){if(Aa.started&&jt)if(Aa.host){for(var e=-1,a=0;a<4;a++){var n=jt.seat[a];n&&n.cid===t.cid&&(e=a)}if(!(e<0||\"over\"===jt.ph)){Aa.seen[t.cid]=Date.now();var r=0,i=function(){if(M||!jt||!ve||!ve.emit)return!0;if(ve.busy&&++r<30)return!1;var t=jt.seat[e];return(\"h\"!==t.k||t.was)&&(t.k=\"h\",delete t.was,ae(\"\ud83d\udd04 \"+t.n+\" is back\")),ve.emit(null),jt.turn!==e||ve.busy||ve.next(),!0};if(!i()){var o=A(function(){i()&&_(o)},150);C.push(o)}}}else if(t.cid===Aa.hostCid){Aa.seen[t.cid]=0;try{$a()}catch(t){}}}(t)}(t)}catch(t){try{console.warn(\"[VDJ Ludo]\",t)}catch(t){}}})),Aa.ivs.push(A(function(){try{if(M||\"online\"!==pe||!Aa.rid||!Aa.started||!jt||\"over\"===jt.ph)return ja(0),void(Va=0);var t=Date.now();if(!o.ok()||!1===navigator.onLine){if(Va||(Va=t),t-Va>1500&&ja(1),t-Va>8e3&&!1!==navigator.onLine&&t-(Aa.kickT||0)>8e3&&o.kick){Aa.kickT=t;try{o.kick()}catch(t){}}return}if(Va&&(Va=0,ja(0),Ra=t,Aa.host||(Aa.seen[Aa.hostCid]=t,Aa.send({t:\"rj\",c:-1,n:n.name()}),s(\"rjask\",jt.seq))),Aa.host)return;for(var e=-1,a=0;a<4;a++)jt.seat[a]&&jt.seat[a].cid===_a&&(e=a);e>=0&&(\"h\"!==jt.seat[e].k||jt.seat[e].was)&&t-Ra>1500&&(Ra=t,Aa.send({t:\"rj\",c:e,n:n.name()}),s(\"rjask\",jt.seq))}catch(t){}},1e3)),Aa.ivs.push(A(function(){if(!M&&Aa.rid)if(en(),Date.now()-(Aa.lastTx||0)<2e3)try{$a()}catch(t){}else{var t={t:\"hb\",h:Aa.host?1:0};ct&&ct.ref()&&(t.a=ct.ref()),ha(t),Aa.send(t);try{$a()}catch(t){}}},3e3)),Aa.ivs.push(A(function(){if(!Aa.started&&Aa.rid){var t=Math.max(0,(Aa.deadline-Date.now())/1e3),e=tt.querySelector(\".cdr span\"),a=tt.querySelector(\".cdr .fgc\");e&&(e.textContent=Math.ceil(t));var n=tt.querySelector(\".jw b\");n&&(n.textContent=Ja(t)),a&&(a.style.strokeDashoffset=(100-Math.min(100,1e3*t/(Aa.total||16e3)*100)).toFixed(1))}},500))}function Ia(){if(!Aa.started&&Aa.rid){var a=Aa.waitSeats,r=Math.max(0,Math.ceil((Aa.deadline-Date.now())/1e3)),o=2===Aa.max?[0,2]:[0,1,2,3],l=i(Aa.rid);tt.innerHTML='<div class=\"wt\">'+qe(\"Online \u00b7 room \"+l)+'<div class=\"wh\">'+(a.length<Aa.max?'<div class=\"spn\"></div>':\"\u2705\")+\"<b>\"+(Aa.rm?\"Rematch room\":a.length<Aa.max?\"Waiting for players\u2026\":\"Room full!\")+'</b></div><div class=\"cdr\"><svg viewBox=\"0 0 36 36\"><circle class=\"bgc\" cx=\"18\" cy=\"18\" r=\"15.5\" pathLength=\"100\"></circle><circle class=\"fgc\" cx=\"18\" cy=\"18\" r=\"15.5\" pathLength=\"100\" style=\"stroke-dashoffset:'+(100-Math.min(100,1e3*r/(Aa.total||16e3)*100)).toFixed(1)+'\"></circle></svg><span>'+r+'</span></div><div class=\"seats\">'+o.map(function(t,e){var n=a[e];return'<div class=\"seat'+(n?\" f\":\"\")+'\" style=\"'+(n?\"border-color:\"+d[t]:\"\")+'\">'+(n?'<div class=\"sa\"'+vt(n,n.n)+' style=\"border-color:'+d[t]+\";\"+pt(n,n.n,!1)+'\"></div>':'<div class=\"sa q\" style=\"border-color:'+d[t]+'\">?</div>')+\"<div><b>\"+(n?i(n.cid===_a?n.n+\" (you)\":n.n):\"Searching\u2026\")+\"</b><small>\"+(n?\"\ud83d\udfe2 ready\":\"open seat\")+\"</small></div></div>\"}).join(\"\")+'</div><div class=\"shr\"><div class=\"st\">Invite a friend \u2014 room code</div><div class=\"rc\">'+l+'</div><div class=\"rw\"><button type=\"button\" class=\"go2 wa shw\">\ud83d\udfe2 Share on WhatsApp</button><button type=\"button\" class=\"go2 g cpy\">\ud83d\udccb Copy</button></div>'+(Aa.priv&&!Aa.rm?'<div class=\"jw\" style=\"margin-top:8px;font-weight:800;color:#ffd54a;font-size:15px\">\u23f3 Join within <b>'+Ja(r)+\"</b></div>\"+(Aa.host?'<button type=\"button\" class=\"go2 g p60\" style=\"margin-top:6px\">+60s \u23f1\ufe0f</button>':\"\"):\"\")+'</div><div class=\"st\">'+(Aa.host?\"Real visitors can join now. When the timer ends, empty seats are filled automatically.\":\"Waiting for the room to start\u2026\")+\"</div>\"+(Aa.host?'<button type=\"button\" class=\"go2 sn\">\u25b6 Start now</button>':\"\")+'<button type=\"button\" class=\"go2 g mn\">\u2715 Leave</button></div>',Te();var s=tt.querySelector(\".sn\");s&&(s.onclick=function(){c(\"tap\"),Fa()});var f=tt.querySelector(\".p60\");f&&(f.onclick=function(){c(\"tap\"),Wa(6e4,!1);try{n.toast(\"+60 s \u23f1\ufe0f room open longer\")}catch(t){}}),tt.querySelector(\".mn\").onclick=function(){c(\"tap\"),ia(),jn()},tt.querySelector(\".shw\").onclick=function(){c(\"tap\"),Aa.priv&&Wa(12e4,!0);var a=\"\ud83c\udfb2 Play VDJ Ludo with me! Room code: \"+Aa.rid+\" \ud83d\udc49 \"+Pa();try{var n=e.createElement(\"a\");n.href=\"https://wa.me/?text=\"+encodeURIComponent(a),n.target=\"_blank\",n.rel=\"noopener\",tt.appendChild(n),n.click(),n.remove()}catch(e){try{t.open(\"https://wa.me/?text=\"+encodeURIComponent(a),\"_blank\")}catch(t){}}},tt.querySelector(\".cpy\").onclick=function(){c(\"tap\"),Aa.priv&&Wa(12e4,!0);var t=Pa();try{navigator.clipboard.writeText(t).then(function(){n.toast(\"Link copied \u2705\")},function(){n.toast(t)})}catch(e){try{n.toast(t)}catch(t){}}}}}function Na(t,e,a,r){Aa.rid=e,Aa.host=!0,Aa.hostCid=_a,Aa.priv=!!a,Aa.max=t,Aa.started=!1,Aa.rm=!!r,Aa.rmSeats=r||null,Aa.waitSeats=[{cid:_a,n:n.name(),k:\"h\"}],Aa.total=r?14e3:a?12e4:16e3,Aa.deadline=Date.now()+Aa.total,Oa();var i=function(){Aa.started||Aa.rid!==e||o.pub(La+\"lobby/\"+e,{rid:e,open:1,priv:Aa.priv?1:0,max:t,seats:Aa.waitSeats.filter(function(t){return\"b\"!==t.k}).map(function(t){return t.n}),host:n.name(),ts:Date.now(),v:1},!0)};if(i(),Aa.ivs.push(A(i,4e3)),Aa.ivs.push(A(function(){M||Aa.started||Aa.rid!==e||Date.now()>=Aa.deadline&&Fa()},500)),!a&&!r){var l=[];try{l=n.pool().filter(function(t){return t&&t.length<17}).sort(function(){return Math.random()-.5})}catch(t){}var s=function(){if(!M&&!Aa.started&&Aa.rid===e){var a=Aa.deadline-Date.now();if(Aa.waitSeats.length<t-1&&a>2500){for(var n=\"\";l.length&&(!n||Aa.waitSeats.some(function(t){return t.n.toLowerCase()===n.toLowerCase()}));)n=l.shift();n&&(Aa.waitSeats.push({n,k:\"b\"}),c(\"pop\"),Ba(),Ia())}a>4e3&&E(s,3500+D(4e3))}};E(s,5e3+D(3500))}Ia()}function Wa(t,e){if(Aa.host&&!Aa.started&&Aa.rid){var a=Date.now();Aa.deadline=Math.min(a+3e5,e?Math.max(Aa.deadline,a+t):Math.max(Aa.deadline,a)+t),Aa.total=Math.max(Aa.total,Aa.deadline-a),Ba()}}function Ja(t){return t=Math.max(0,Math.ceil(t)),Math.floor(t/60)+\":\"+(\"0\"+t%60).slice(-2)}function Ba(){Aa.send({t:\"lob\",seats:Aa.waitSeats,dl:Math.max(0,Aa.deadline-Date.now()),max:Aa.max})}function Fa(){if(!Aa.started&&Aa.host){Aa.started=!0,o.pub(La+\"lobby/\"+Aa.rid,null,!0);var t=2===Aa.max?[0,2]:[0,1,2,3],e={},a=[],r=Aa.rmSeats;try{a=n.pool().filter(function(t){return t&&t.length<17}).sort(function(){return Math.random()-.5})}catch(t){}Aa.waitSeats.forEach(function(t){e[t.n.toLowerCase()]=1});var i,l=function(){for(var t=\"\";a.length&&(!t||e[t.toLowerCase()]);)t=a.shift();return t&&!e[t.toLowerCase()]||(t=\"Player\"+(100+D(900))),e[t.toLowerCase()]=1,t};if(r){var s=Aa.waitSeats.filter(function(t){return\"h\"===t.k}),c={};i=t.map(function(t){var a=r[t];if(!a)return null;var n=s.filter(function(t){return a.cid&&t.cid===a.cid})[0];return n?(c[n.cid]=1,{n:n.n,k:\"h\",cid:n.cid}):\"b\"!==a.k||a.was?null:(e[a.n.toLowerCase()]=1,{n:a.n,k:\"b\"})});var d=s.filter(function(t){return!c[t.cid]});i=i.map(function(t){if(t)return t;var e=d.shift();return e?{n:e.n,k:\"h\",cid:e.cid}:{n:l(),k:\"b\"}})}else i=t.map(function(t,e){var a=Aa.waitSeats[e];return a?\"b\"===a.k?{n:a.n,k:\"b\"}:{n:a.n,k:\"h\",cid:a.cid}:{n:l(),k:\"b\"}});he=i.filter(function(t){return\"h\"===t.k}).length;var f=U(t,i);f.host=_a,f.rid=Aa.rid,Ga(f,!0)}}function Ha(){return new Re({turnLimit:15e3,mine:function(t){var e=jt&&jt.seat[t];return!(!e||e.cid!==_a||\"h\"!==e.k)},onState:function(t){Aa.send({t:\"st\",S:t})}})}function Ga(t,e){Vt=0;for(var a=0;a<4;a++)t.seat[a]&&t.seat[a].cid===_a&&(Vt=a);zt=(4-Vt)%4,xe=15e3,Le(),c(\"good\"),Aa.rj=0,on=!1;try{history.state&&history.state.vx9l||history.pushState({vx9l:1},\"\")}catch(t){}E(function(){en(!0)},300),e?(Aa.host=!0,Aa.hostCid=_a,ve=Ha(),jt=t,Aa.send({t:\"st\",S:jt}),ve.start(t)):ve=new Ya(t)}function Ya(t){var a=this;function n(){if(It=[],Xt(),Ae(),_(a.autoT),jt&&\"over\"!==jt.ph){var t=jt.turn,e=jt.seat[t]||{};if(\"roll\"!==jt.ph&&\"move\"!==jt.ph||Ee(t,15e3),a.isMine(t)){if(\"roll\"===jt.ph)Pe(\"Your turn \u2014 tap the dice \ud83c\udfb2\"),c(\"turn\"),Cn(30);else if(\"move\"===jt.ph){var n=G(jt,t,jt.dice);if(n.length>1&&!n.every(function(e){return jt.tok[t][e]===jt.tok[t][n[0]]}))It=n,Xt(),Pe(\"Tap a token to move <b>\"+jt.dice+\"</b>\");else if(n.length){Pe(\"Moving\u2026\");var r=jt.seq;a.autoT=E(function(){jt&&jt.seq===r&&\"move\"===jt.ph&&!a.playing&&a.actMove(n[0])},250)}}}else Pe(\"h\"===e.k?\"Waiting for <b>\"+i(e.n)+\"</b>\u2026\":i(e.n)+\" is playing\u2026\")}}a.queue=[],a.playing=!1,a.lastSeq=t.seq,a.busy=!1,a.autoT=0,jt=JSON.parse(JSON.stringify(t)),a.isMine=function(t){var e=jt&&jt.seat[t];return!(!e||e.cid!==_a||\"h\"!==e.k)},a.push=function(t){t.seq<=a.lastSeq||(s(\"rx\",t.seq),a.lastSeq=t.seq,a.queue.push(t),a.playing||a.drain())},a.drain=function(){if(!M&&jt){var t=a.queue.shift();if(!t)return a.playing=!1,void n();a.playing=!0;var e=t.ev;if(_(a.autoT),a.queue.length>3)return jt=t,Ae(),void E(a.drain,0);if(e&&\"roll\"===e.k)return s(\"show\",t.seq),jt.turn=e.c,jt.ph=\"rolling\",Ae(),Ee(-1),void re(e.c,e.r,function(){jt=t,Ae(),je(e.c,e.r,e.three),E(a.drain,60)});if(e&&\"move\"===e.k&&a.pred){var r=a.pred;if(a.pred=null,r.c===e.c&&r.i===e.i&&r.to===e.to)return s(\"show\",t.seq),jt=t,It=[],Ae(),\"over\"===jt.ph?(a.playing=!1,void ta()):void E(a.drain,20)}if(e&&\"move\"===e.k){s(\"show\",t.seq);var i=JSON.parse(JSON.stringify(t));return i.tok[e.c][e.i]=e.from,(e.cap||[]).forEach(function(t){i.tok[t[0]][t[1]]=t[2]}),jt=i,It=[],Ae(),Ee(-1),void ne(e,function(){if(jt=t,Ae(),\"over\"===jt.ph)return a.playing=!1,void ta();E(a.drain,40)})}if(jt=t,Ae(),\"over\"===jt.ph)return a.playing=!1,void ta();E(a.drain,20)}},a.act=function(t){if(a.sent)return!1;s(\"tap\",t.seq),a.sent=1,E(function(){a.sent=0},1200),Aa.send(t);var e=t.seq;return E(function(){!M&&jt&&a.lastSeq<=e&&Aa.rid&&Aa.send(t)},1600),!0},a.optimistic=function(t){try{var e=jt.turn,n=JSON.parse(JSON.stringify(jt)),r=Y(n,e,t,jt.dice);a.pred={c:e,i:t,to:r.to},a.playing=!0,s(\"opt\",jt.seq),_(a.autoT),Ee(-1),ne(r,function(){jt&&(jt.tok=n.tok,jt.ph=\"sync\",a.playing=!1,Ae(),a.queue.length&&a.drain())})}catch(t){a.pred=null,a.playing=!1}},a.actMove=function(t){jt&&\"move\"===jt.ph&&a.isMine(jt.turn)&&!a.playing&&H(jt,jt.turn,t,jt.dice)&&(It=[],Xt(),a.act({t:\"act\",a:\"move\",i:t,seq:jt.seq})&&a.optimistic(t))},a.tapDice=function(){jt&&\"roll\"===jt.ph&&a.isMine(jt.turn)&&!a.playing&&a.act({t:\"act\",a:\"roll\",seq:jt.seq})&&(s(\"opt\",jt.seq),function(t){var a=tt.querySelector('.pl[data-k=\"'+Se(t)+'\"] .dz');if(a&&!e.hidden){Ft&&Ft.fin&&Ft.fin(),a.style.visibility=\"visible\",a.classList.remove(\"go\");var n=a.querySelector(\"canvas\"),r=!1;c(\"dice\"),Cn(12);var i={el:a,cv:n,n:Gt[t]||1,c:t,spin:!0,s0:performance.now(),t0:performance.now(),dur:620,dir:Math.random()<.5?-1:1,face:1+D(6),ft:0,cb:null,fin:function(){if(!r){r=!0,Ft===i&&(Ft=null);var e=i.n;Gt[t]=e;try{Ct(n,e,0,1,0)}catch(t){}if(a.style.transform=\"\",i.cb){c(6===e?\"six\":\"diceland\");try{i.cb()}catch(t){try{console.warn(\"[VDJ Ludo]\",t)}catch(t){}}}}}};Ft=i,Ut()}}(jt.turn))},a.tapToken=function(t){a.actMove(t)},n()}function Qa(t,e){if(!(t=String(t||\"\").toUpperCase().replace(/[^A-Z0-9]/g,\"\").slice(0,8)))return jn();Aa.rid=t,Aa.host=!1,Aa.started=!1,Aa.waitSeats=[],Aa.deadline=Date.now()+16e3,Aa.total=16e3,Oa(),Da(\"Joining \"+i(t)+\"\u2026\",\"Saying hello to the room\u2026\");var a=0,n=A(function(){if(M||Aa.rid!==t||Aa.started||Aa.waitSeats.some(function(t){return t.cid===_a}))_(n);else if(++a>(e?12:4))if(_(n),e)tt.innerHTML='<div class=\"wt\"><div class=\"wh\"><b>\ud83d\udd0e Room not found</b></div><div class=\"st\">Room '+i(t)+' was not found or has already started.</div><button type=\"button\" class=\"go2 b mn\">\u2630 Menu</button></div>',tt.querySelector(\".mn\").onclick=function(){ia(),jn()};else{var r=Aa.max;Aa.leave(),Na(r,Ea(),!1)}else Aa.send(Ua())},1200);Aa.ivs.push(n),Aa.send(Ua())}function Ua(){var t={t:\"join\",n:n.name()};return ct&&ct.ref()&&(t.a=ct.ref()),t}function Xa(t){if(s(\"hrx\",t.seq),jt&&ve){var e=jt.turn,a=jt.seat[e];a&&a.cid===t.cid&&(\"roll\"===t.a?ve.roll(e):\"move\"===t.a&&ve.move(e,+t.i))}}function Za(t){if(jt&&Aa.host)for(var e=0;e<4;e++){var a=jt.seat[e];a&&a.cid===t&&\"h\"===a.k&&(a.k=\"b\",a.was=1,ae(\"\ud83d\udcf6 \"+a.n+\" disconnected \u2014 auto-playing until they rejoin\"),ve&&ve.emit&&\"over\"!==jt.ph&&(ve.emit(null),jt.turn!==e||ve.busy||ve.next()))}}function $a(){var t=Date.now();if(Aa.started){if(jt&&\"over\"!==jt.ph){var e=o.ok()&&!1!==navigator.onLine;if(Aa.host){if(!e)return;for(var a=0;a<4;a++){var n=jt.seat[a];n&&\"h\"===n.k&&n.cid!==_a&&t-(Aa.seen[n.cid]||jt.t0||t)>12e3&&Za(n.cid)}}else if(e&&Aa.hostCid&&t-(Aa.seen[Aa.hostCid]||t)>11e3){for(var r=[],i=0,l=0,s=0;s<4;s++){var c=jt.seat[s];c&&\"h\"===c.k&&c.cid!==Aa.hostCid&&c.cid!==_a&&(i++,t-(Aa.seen[c.cid]||0)<9e3&&l++)}if(i&&!l&&(Aa.waitAlone||(Aa.waitAlone=t),t-Aa.waitAlone<3e4))return void(Aa.seen[Aa.hostCid]=t-6e3);for(var d=0;d<4;d++){var f=jt.seat[d];f&&\"h\"===f.k&&f.cid!==Aa.hostCid&&(f.cid===_a||t-(Aa.seen[f.cid]||0)<9e3)&&r.push(f.cid)}if(r[0]===_a){for(var u=0;u<4;u++){var p=jt.seat[u];p&&p.cid===Aa.hostCid&&(p.k=\"b\",p.was=1)}ae(\"\ud83d\udcf6 Host left \u2014 game continues\"),P(),Rt=null,Ft=null;var v=ve&&ve.queue&&ve.queue.length?ve.queue[ve.queue.length-1]:jt;\"rolling\"===(jt=v).ph&&(jt.ph=\"roll\"),\"pass\"===jt.ph&&(jt.turn=Q(jt,jt.turn),jt.ph=\"roll\",jt.dice=0),jt.host=_a,Aa.host=!0,Aa.deafTake=t-(Aa.lastRx||0)>9e3,Aa.hostCid=_a,It=[],(ve=Ha()).emit(null),ve.next()}else Aa.seen[Aa.hostCid]=t-6e3}}}else if(Aa.host){var g=Aa.waitSeats.length;Aa.waitSeats=Aa.waitSeats.filter(function(e){return e.cid===_a||\"b\"===e.k||t-(Aa.seen[e.cid]||t)<1e4}),Aa.waitSeats.length!==g&&(Ba(),Ia())}else if(Aa.hostCid&&t-(Aa.seen[Aa.hostCid]||t)>12e3&&Aa.waitSeats.some(function(t){return t.cid===_a})){var h=Aa.max;Aa.leave(),Na(h,Ea(),!1)}}var Ka=\"vx9LudoRJ\",tn=0;function en(t){try{if(\"online\"!==pe||!Aa.rid||!Aa.started||!jt||\"over\"===jt.ph)return;var e=Date.now();if(!t&&e-tn<2500)return;tn=e;for(var a=-1,r=0;r<4;r++)jt.seat[r]&&jt.seat[r].cid===_a&&(a=r);if(a<0)return;localStorage.setItem(Ka,JSON.stringify({rid:Aa.rid,cid:_a,c:a,ns:La,t:e,n:n.name(),h:Aa.host?1:0,S:JSON.stringify(jt)}))}catch(t){}}function an(){try{var t=JSON.parse(localStorage.getItem(Ka)||\"null\");if(t&&t.rid&&t.cid&&t.ns===La&&Date.now()-t.t<6e5)return t}catch(t){}return null}function nn(){try{localStorage.removeItem(Ka)}catch(t){}}function rn(t){ia(),pe=\"online\",me=!1,Aa.max=4,xe=15e3,be=function(){za(4)},Da(\"Rejoining room \"+i(t.rid)+\"\u2026\",\"Getting your seat back \u2014 the game kept going while you were away.\"),o.ready(function(e){if(!M&&\"online\"===pe){_a=t.cid,Aa.rid=t.rid,Aa.host=!1,Aa.started=!1,Aa.waitSeats=[],Aa.rj=1,Oa();var a=Date.now(),r=function(){Aa.send({t:\"rj\",c:t.c,n:n.name()})};e&&r();var i=A(function(){if(M||Aa.started||Aa.rid!==t.rid)_(i);else{var l=Date.now()-a,c=(Aa.lastRx||0)>a;if((!e&&l>2500||!c&&l>6e3||l>15e3)&&function(){if(M||Aa.started||Aa.rid!==t.rid||!t.S)return!1;var e=null;try{e=JSON.parse(t.S)}catch(t){}if(!e||!e.seat||\"over\"===e.ph)return!1;for(var a=0;a<4;a++){var n=e.seat[a];n&&(n.cid===_a?(n.k=\"h\",delete n.was):\"h\"===n.k&&(n.k=\"b\",n.was=1))}return\"rolling\"===e.ph&&(e.ph=\"roll\"),\"pass\"===e.ph&&(e.turn=Q(e,e.turn),e.ph=\"roll\",e.dice=0),e.host=_a,Aa.started=!0,Aa.hostCid=_a,Ga(e,!1),P(),Rt=null,Ft=null,jt=e,Aa.host=!0,Aa.hostCid=_a,It=[],(ve=Ha()).emit(null),ve.next(),s(\"rjsolo\",jt.seq),ae(\"\ud83d\udd04 Back in your game\"),!0}())_(i);else if(l>3e4){_(i),nn(),Aa.leave(),jn();try{n.toast(\"That game has ended \u2014 start a new one \ud83c\udfb2\")}catch(t){}}else o.ok()&&r()}},1500);Aa.ivs.push(i)}})}var on=!1;function ln(e){if(!on&&!M&&\"online\"===pe&&Aa.started&&jt&&\"over\"!==jt.ph){var a=!1;try{a=t.confirm(\"Leave this Ludo game?\\nYou can come back and rejoin your seat within 10 minutes.\")}catch(t){}if(a)on=!0;else{e.stopImmediatePropagation();try{history.pushState({vx9l:1},\"\")}catch(t){}}}}t.addEventListener(\"popstate\",ln,!0),t.__vx9LudoOpen=1;var sn=\"\",cn=!t.__VDJ_V61_OFF;try{(/[?&]vx61off=1/.test(location.search)||\"1\"===localStorage.getItem(\"vx61off\"))&&(cn=!1)}catch(t){}var dn={v:\"61.0\",on:cn,ring:null,rt:0,wd:0,sig:\"\",chg:Date.now(),k:0,n:0,stat:{rec:0,last:\"\"}};function fn(t,e){t&&(e=String(e),t.textContent!==e&&(t.textContent=e))}function un(){if(cn&&!dn.f){dn.f=1;try{t.__vx61n=(t.__vx61n||0)+1,e.documentElement.classList.add(\"vx61g\"),t.__vx61g=1}catch(t){}}}function pn(){if(dn.f){dn.f=0;try{t.__vx61n=Math.max(0,(t.__vx61n||1)-1),t.__vx61n||(e.documentElement.classList.remove(\"vx61g\"),t.__vx61g=0)}catch(t){}}}function vn(){var t=dn.ring;if(dn.ring=null,dn.rt&&(_(dn.rt),dn.rt=0),t)try{t.c.style.strokeDashoffset=\"\",t.c.style.stroke=\"\"}catch(t){}}function gn(){dn.rt=0;var t=dn.ring;if(t&&!M)if(t.c.isConnected){var a=Math.min(1,(performance.now()-t.t0)/t.d),n=Math.round(200*a)/2;e.hidden||n===t.q||(t.q=n,t.c.style.strokeDashoffset=n,t.c.style.stroke=function(t){var e,a,n;return t<.55?(e=[74,222,128],a=[250,204,21],n=t/.55):(e=[250,204,21],a=[239,68,68],n=(t-.55)/.45),\"rgb(\"+Math.round(e[0]+(a[0]-e[0])*n)+\",\"+Math.round(e[1]+(a[1]-e[1])*n)+\",\"+Math.round(e[2]+(a[2]-e[2])*n)+\")\"}(a)),a<1&&(dn.rt=E(gn,e.hidden?1e3:200))}else dn.ring=null}function hn(t){dn.stat.rec++,dn.stat.last=t+\"@\"+Date.now(),dn.k++,dn.chg=Date.now(),s(\"v61wd\",t);try{console.warn(\"[VDJ Ludo V61] recovered stuck game:\",t)}catch(t){}}function bn(){vn(),pn(),dn.wd&&(_(dn.wd),dn.wd=0)}if(cn){try{tt.classList.add(\"x61\");var mn=e.createElement(\"style\");mn.textContent=\".g9l.x61 .rg.tm circle{animation:none!important}\",tt.parentNode.appendChild(mn)}catch(t){}un(),dn.wd=A(function(){if(!M&&cn)try{if(!tt.isConnected)return void bn();if(++dn.n,!jt||!ve||\"over\"===jt.ph)return void(dn.sig=\"\");var t=Date.now(),a=jt.seq+\"|\"+jt.ph+\"|\"+jt.turn+\"|\"+jt.dice+\"|\"+(ve.busy?1:0)+(ve.playing?1:0)+(Rt?1:0)+(Ft?1:0);if(a!==dn.sig)return dn.sig=a,dn.chg=t,void(dn.k=0);if(e.hidden)return void(dn.chg=t);var n=t-dn.chg;if(\"local\"!==pe&&!Aa.host||void 0!==ve.queue)return void(ve.playing&&n>12e3&&dn.k<1&&(hn(\"client-anim\"),Ft&&Ft.fin&&Ft.fin(),Rt&&Rt.fin&&Rt.fin()));var r=jt.turn,i=\"b\"===(jt.seat[r]||{}).k;if(ve.busy||Rt||Ft){if(n>(dn.k?2e3:5e3))if(dn.k<1){hn(\"anim\");try{Ft&&Ft.fin&&Ft.fin()}catch(t){}try{Rt&&Rt.fin&&Rt.fin()}catch(t){}}else dn.k<4&&(hn(\"busy\"),ve.busy=!1,Ft=null,Rt=null,\"pass\"===jt.ph&&(jt.turn=Q(jt,r),jt.ph=\"roll\",jt.six=0,jt.dice=0,ve.emit(null)),ve.next());return}if(n>(dn.k?3e3:i?5e3:(xe||3e4)+8e3)&&dn.k<2){if(hn(\"stall-\"+jt.ph),\"pass\"===jt.ph)jt.turn=Q(jt,r),jt.ph=\"roll\",jt.six=0,jt.dice=0,ve.emit(null),ve.next();else if(\"roll\"===jt.ph)ve.roll(r);else if(\"move\"===jt.ph){var o=G(jt,r,jt.dice);o.length?ve.move(r,$(jt,r,jt.dice,o)):(jt.turn=Q(jt,r),jt.ph=\"roll\",jt.six=0,jt.dice=0,ve.emit(null),ve.next())}}else n>(dn.k?3e3:i?5e3:(xe||3e4)+8e3)&&dn.k<6&&(hn(\"next\"),ve.next())}catch(t){try{console.warn(\"[VDJ Ludo V61] wd\",t&&t.message)}catch(t){}}},1500)}try{!function(){var r=location.search;if(!t.__VDJ_V69_OFF&&!/[?&]vx69off=1(&|$)/.test(r)){try{if(\"1\"===localStorage.getItem(\"vx69off\"))return}catch(t){}if(t.__vx69L={v:1,root:a,K:function(){return tt},A:function(){return Aa},cid:function(){return _a},S:function(){return jt},pe:function(){return pe},ve:function(){return ge},ge:function(){return ve},net:o,api:n,La,lite:l,R:function(){return j},V:N,I:O,pal:[d,f,u,p],path:m,home:x,start:g,safe:b,Y:F,th:function(){return I},setTh:function(t){if(!(O.indexOf(t)<0)){z(\"vx9LudoTheme\",I=t);try{Qt()}catch(t){}}},redraw:function(){try{Qt()}catch(t){}try{Ae()}catch(t){}},toast:function(t,e){try{ae(t,e)}catch(t){}},snd:function(t){c(t)},vib:function(t){try{n.vibrate(t)}catch(t){}},menu:function(){try{ia(),jn()}catch(t){}},leave:function(){try{ia()}catch(t){}},isMine:function(t){try{return!!ve&&ve.isMine(t)}catch(t){return!1}},voice:function(){return la},legal:function(t,e){try{return G(jt,t,e)}catch(t){return[]}}},e.querySelector(\"script[data-vx69l]\")){if(t.__vx69Lmod)try{t.__vx69Lmod.attach()}catch(t){}}else{var i=e.createElement(\"script\");i.async=!0,i.setAttribute(\"data-vx69l\",\"1\"),i.src=\"https://vdjneshan-media.sites.tab.bot/m/vx69l.js?h=b542ff5c0d50\",e.head.appendChild(i)}}}()}catch(t){}var xn=\"c\",yn=\"m\",kn=[{id:\"w\",nm:\"Classic\",day:1,e:\"#9aa3b2\",a:\"#ffffff\",b:\"#d7dce5\",c:\"#f3f5f9\",p1:\"#ff6b6b\",q1:\"#b91c1c\",p:\"#4b5563\",q:\"#0b0f19\"},{id:\"g\",nm:\"Gold\",day:2,e:\"#8a6a10\",a:\"#fff4c2\",b:\"#e0b437\",c:\"#ffd966\",p1:\"#7a1d00\",q1:\"#3d0e00\",p:\"#5a3d00\",q:\"#2a1a00\"},{id:\"n\",nm:\"Neon\",day:3,e:\"#2a0f4a\",a:\"#4a2590\",b:\"#1a0b36\",c:\"#6b3cc0\",p1:\"#ff3bd4\",q1:\"#a3007f\",p:\"#39ffe0\",q:\"#008f7a\"},{id:\"r\",nm:\"Ruby\",day:5,e:\"#6b0f1a\",a:\"#ff7b8b\",b:\"#b3122e\",c:\"#e23a52\",p1:\"#ffffff\",q1:\"#f0d0d6\",p:\"#fff1f3\",q:\"#f3c0c8\"},{id:\"np\",nm:\"Nepal\",day:7,e:\"#0b2a6b\",a:\"#ffffff\",b:\"#ffe3e7\",c:\"#fff6f7\",p1:\"#003893\",q1:\"#001f55\",p:\"#dc143c\",q:\"#7a0019\"}],wn=null;try{r&&(xn=z(\"vx42LudoMode\")||\"c\",yn=z(\"vx42LudoLv\")||\"m\")}catch(t){}function Sn(t){var e=t||new Date;return e.getFullYear()+\"-\"+(e.getMonth()+1)+\"-\"+e.getDate()}function Mn(t){if(!r)return\"w\"===t.id;var e=z(\"vx42Daily\")||{b:0},a=z(\"vx42DiceTmp\");return(e.b||0)>=t.day||!!a&&a===Sn()}function qn(){if(!r)return kn[0];if(wn)return wn;var t=z(\"vx42Dice\")||\"w\",e=kn[0];return kn.forEach(function(a){a.id===t&&Mn(a)&&(e=a)}),wn=e}function Cn(t){if(r)try{if(0===z(\"vx42Hap\"))return;\"function\"==typeof n.vibrate?n.vibrate(t):navigator.vibrate&&navigator.vibrate(t)}catch(t){}}function Tn(e,a,n){if(r&&n&&\"online\"!==pe&&\"function\"==typeof t.vdjAdBreak)try{return void t.vdjAdBreak(\"next\",e,a,{pause:function(){try{var t=R();t&&t.suspend&&t.suspend()}catch(t){}},resume:function(){try{var t=R();t&&t.resume&&t.resume()}catch(t){}}})}catch(t){}a()}function Ln(t){var a=tt.querySelector(\".tb .ttl\");if(a){var n=e.createElement(\"i\");n.className=\"t42\",a.appendChild(n);var r=A(function(){if(jt!==t||!n.isConnected)return _(r);var e=Math.max(0,t.tm-Date.now()),a=Math.ceil(e/1e3);n.textContent=\"\u23f1 \"+Math.floor(a/60)+\":\"+(\"0\"+a%60).slice(-2),n.classList.toggle(\"lo\",a<=30),e<=0&&\"roll\"===t.ph&&ve&&!ve.busy&&\"over\"!==t.ph&&ve.next()},1e3)}}function _n(e){var a=\"https://neshanrai.blogspot.com/?vxgame=ludo#game-ludo\",n=jt&&jt.q?\" \u26a1Quick\":jt&&jt.tm?\" \u23f15-min\":\"\",r=jt&&jt.lv?\" vs \"+{e:\"Easy\",m:\"Medium\",h:\"Hard\"}[jt.lv]+\" computer\":\"\",i=e?\"\ud83c\udfb2\ud83d\udc51 I just won VDJ Ludo\"+n+r+\"! Can you beat me? Play free:\":\"\ud83c\udfb2 I'm playing VDJ Ludo on Vdjneshan \u2014 come play with me, it's free:\";try{if(navigator.share)return void navigator.share({title:\"VDJ Ludo\",text:i,url:a}).catch(function(){})}catch(t){}try{t.open(\"https://wa.me/?text=\"+encodeURIComponent(i+\" \"+a),\"_blank\",\"noopener\")}catch(t){}}function An(a,i){if(r&&a)try{var o=function(){var t={d:0,b:0,l:\"\"};try{t=z(\"vx42Daily\")||t;var e=Sn(),a=Sn(new Date(Date.now()-864e5));t.nw=!1,t.l!==e&&(t.d=t.l===a?(t.d||0)+1:1,t.b=Math.max(t.b||0,t.d),t.l=e,t.nw=!0,z(\"vx42Daily\",{d:t.d,b:t.b,l:t.l}))}catch(t){}return t}(),l=z(\"vx42LudoSt\")||{cs:0,bs:0},s=function(t,e,a,n,r){return'<div class=\"rw '+t+'\">'+e.map(function(t){return'<button type=\"button\" class=\"chip'+(t[0]===a?\" on\":\"\")+(t[2]?\" lk\":\"\")+'\" data-v42=\"'+t[0]+'\"'+(t[2]?' aria-disabled=\"true\"':\"\")+\">\"+t[1]+\"</button>\"}).join(\"\")+\"</div>\"},d=a.querySelector(\".sg\"),f=e.createElement(\"div\");f.className=\"x42\",f.innerHTML='<div class=\"lb\">Mode</div>'+s(\"m42\",[[\"c\",\"\ud83c\udfb2 Classic\"],[\"q\",\"\u26a1 Quick\"],[\"t\",\"\u23f1 5 min\"]],xn)+'<div class=\"hint42\">'+{c:\"Classic rules \u00b7 all 4 tokens home\",q:\"Ludo King-style quick: 2 tokens start out \u00b7 first token home wins\",t:\"Blitz: classic rules \u00b7 when 5:00 ends, most steps moved wins\"}[xn]+'</div><div class=\"lv42w\"><div class=\"lb\">Computer level</div>'+s(\"lv42\",[[\"e\",\"\ud83d\ude0a Easy\"],[\"m\",\"\ud83d\ude42 Medium\"],[\"h\",\"\ud83d\ude08 Hard\"]],yn)+'</div><div class=\"lb\">\ud83c\udfb2 Dice skin <small class=\"d42s\">\ud83d\udcc5 Day '+(o.d||1)+\" streak</small></div>\"+s(\"dk42\",kn.map(function(t){var e=Mn(t);return[t.id,(e?\"\":\"\ud83d\udd12 \")+t.nm+(e?\"\":\" \u00b7 day \"+t.day),!e]}),qn().id),d?a.insertBefore(f,d):a.appendChild(f);var u=f.querySelector(\".hint42\"),p=f.querySelector(\".lv42w\"),v=function(){p.style.display=\"pp\"===i()?\"none\":\"\"};v(),tt.querySelectorAll('[data-a=\"vc\"],[data-a=\"pp\"]').forEach(function(t){t.addEventListener(\"click\",function(){setTimeout(v,0)})}),f.querySelectorAll(\".m42 [data-v42]\").forEach(function(t){t.addEventListener(\"click\",function(){c(\"tap\"),z(\"vx42LudoMode\",xn=t.getAttribute(\"data-v42\")),f.querySelectorAll(\".m42 .chip\").forEach(function(e){e.classList.toggle(\"on\",e===t)}),u.textContent={c:\"Classic rules \u00b7 all 4 tokens home\",q:\"Ludo King-style quick: 2 tokens start out \u00b7 first token home wins\",t:\"Blitz: classic rules \u00b7 when 5:00 ends, most steps moved wins\"}[xn]})}),f.querySelectorAll(\".lv42 [data-v42]\").forEach(function(t){t.addEventListener(\"click\",function(){c(\"tap\"),z(\"vx42LudoLv\",yn=t.getAttribute(\"data-v42\")),f.querySelectorAll(\".lv42 .chip\").forEach(function(e){e.classList.toggle(\"on\",e===t)})})}),f.querySelectorAll(\".dk42 [data-v42]\").forEach(function(t){t.addEventListener(\"click\",function(){var e=t.getAttribute(\"data-v42\"),a=kn.filter(function(t){return t.id===e})[0];if(a&&Mn(a))c(\"pop\"),z(\"vx42Dice\",e),function(){try{wn=null,St=[null];for(var t=1;t<=6;t++)St.push(qt(t,Mt));Ae()}catch(t){}}(),f.querySelectorAll(\".dk42 .chip\").forEach(function(e){e.classList.toggle(\"on\",e===t)});else try{n.toast(\"\ud83d\udd12 \"+a.nm+\" dice unlock on day \"+a.day+\" of your daily streak\")}catch(t){}})});var g=tt.querySelector(\".me small\");g&&(g.innerHTML+=\" \u00b7 \ud83d\udd25 \"+(l.cs||0)+\" streak\");var h=tt.querySelector(\".lm\");if(h&&o.nw){var b=kn.filter(function(t){return t.day>(o.b||1)})[0],m=kn.filter(function(t){return t.day===o.d})[0],x=e.createElement(\"div\");x.className=\"d42\",x.innerHTML=\"<b>\ud83c\udf81 Day \"+o.d+\" daily bonus</b><small>\"+(m?m.nm+\" dice unlocked! Pick it in vs Computer / Pass & Play.\":\"Thanks for coming back!\")+(b?\" Come back for \"+b.nm+\" dice on day \"+b.day+\".\":\"\")+'</small><button type=\"button\" aria-label=\"Close\">\u2715</button>',x.querySelector(\"button\").onclick=function(t){t.stopPropagation(),x.remove()},h.insertBefore(x,h.children[1]||null),Cn(25)}var y=tt.querySelector(\".rules\");y&&(y.textContent+=\" \u00b7 \u26a1 Quick: 2 tokens start out, first token home wins \u00b7 \u23f1 5 min: most steps when time is up wins\"),function(a){try{\"function\"==typeof t.vdjAdReward&&t.vdjAdReward({name:\"ludo_dice_skins\",ready:function(t){if(a.isConnected&&!a.querySelector(\".rd42\")){var n=e.createElement(\"button\");n.type=\"button\",n.className=\"chip rd42\",n.textContent=\"\ud83c\udf81 Watch a short ad \u2192 try all dice skins today\",n.onclick=function(e){e.stopPropagation(),n.disabled=!0,t()};var r=a.querySelector(\".dk42\");r&&r.parentNode.insertBefore(n,r.nextSibling)}},granted:function(){z(\"vx42DiceTmp\",Sn()),wn=null;try{n.toast(\"\ud83c\udf81 All dice skins unlocked for today\")}catch(t){}var t=a.querySelector(\".rd42\");t&&t.remove(),a.querySelectorAll(\".dk42 .chip\").forEach(function(t){t.classList.remove(\"lk\"),t.textContent=t.textContent.replace(/^\ud83d\udd12 /,\"\").replace(/ \u00b7 day \\d+$/,\"\")})},done:function(){var t=a.querySelector(\".rd42\");t&&t.remove()}})}catch(t){}}(a)}catch(t){try{console.warn(\"[VDJ Ludo V42]\",t)}catch(t){}}}var En=r&&!t.__VDJ_V44_OFF,Pn=t.__vx44=t.__vx44||{b:{},l:0},Dn={0:\"s44-00-laugh-353f953433.mp3\",1:\"s44-01-grr-db2cd68ce2.mp3\",2:\"s44-02-ding-a64da491f3.mp3\",3:\"s44-03-fire-36716b043e.mp3\",4:\"s44-04-cry-8323f0d37f.mp3\",5:\"s44-05-bell-8a1fa5583e.mp3\",6:\"s44-06-whistle-2f5472db5d.mp3\",7:\"s44-07-alarm-9db9d06155.mp3\",8:\"s44-08-fanfare-6ebc2217df.mp3\",9:\"s44-09-oops-8e20a9f7ca.mp3\",10:\"s44-10-lucky-16fcd4477c.mp3\",11:\"s44-11-cheer-2e04fadc69.mp3\",12:\"s44-12-kiss-8da579ff47.mp3\",13:\"s44-13-popper-81807f29f2.mp3\",14:\"s44-14-wow-c73765b5f9.mp3\",15:\"s44-15-applause-bf221e6733.mp3\"};function zn(){if(En&&!Pn.l){var e=Rn();e&&t.fetch&&(Pn.l=1,Object.keys(Dn).forEach(function(a){t.fetch(\"https://vdjneshan-media.sites.tab.bot/m/\"+Dn[a],{mode:\"cors\",credentials:\"omit\"}).then(function(t){if(!t.ok)throw 0;return t.arrayBuffer()}).then(function(t){return new Promise(function(a,n){var r=e.decodeAudioData(t,a,n);r&&r.then&&r.then(a,n)})}).then(function(t){Pn.b[a]=t}).catch(function(){Pn.b[a]=0})}))}}En&&!Pn.l&&function(){var e=t.document,a=[\"pointerdown\",\"touchstart\",\"keydown\"],n=function(){V()&&(a.forEach(function(t){e.removeEventListener(t,n,!0)}),zn())};a.forEach(function(t){e.addEventListener(t,n,{capture:!0,passive:!0})})}();var Vn=null;function Rn(){try{var e=R();if(e)return e}catch(t){}try{return Vn=Vn||new(t.AudioContext||t.webkitAudioContext)}catch(t){return null}}function jn(){ia(),pe=\"\",Tt=null;var t=(0|z(\"vx9LudoCol\"))%4;tt.innerHTML='<div class=\"lm\"><div class=\"hero\"><canvas class=\"hb\"></canvas><div><span class=\"tt\">VDJ LUDO</span><small>Play live with visitors from all over Nepal \ud83c\uddf3\ud83c\uddf5</small></div></div><div class=\"me\"><span class=\"mav\" style=\"'+(ct&&ct.mine()?\"background-image:url(\"+ct.mine()+\")\":st(n.name(),!1))+'\"></span><div><b>'+i(n.name())+\"</b><small>\ud83c\udfc6 \"+j.w+\" wins \u00b7 \ud83c\udfb2 \"+j.p+' games</small></div><div class=\"thr\"><span>\ud83c\udfa8 Board</span>'+O.map(function(t){return'<button type=\"button\" class=\"chip thc'+(t===I?\" on\":\"\")+'\" data-t=\"'+t+'\">'+N[t].nm+\"</button>\"}).join(\"\")+'</div></div><div class=\"cards\"><button type=\"button\" class=\"cd2 c1\" data-a=\"on4\"><em>\u25cf LIVE</em><i>\ud83c\udf10</i><b>Play Online</b><small>4 players \u00b7 real visitors</small></button><button type=\"button\" class=\"cd2 c2\" data-a=\"on2\"><i>\u2694\ufe0f</i><b>1 vs 1</b><small>Quick online duel</small></button><button type=\"button\" class=\"cd2 c3\" data-a=\"vc\"><i>\ud83e\udd16</i><b>vs Computer</b><small>2\u20134 players \u00b7 offline</small></button><button type=\"button\" class=\"cd2 c4\" data-a=\"pp\"><i>\ud83d\udc65</i><b>Pass &amp; Play</b><small>Friends on one phone</small></button></div><div class=\"sheet\"><div class=\"lb\">Players</div><div class=\"rw np\">'+[2,3,4].map(function(t){return'<button type=\"button\" class=\"chip'+(4===t?\" on\":\"\")+'\" data-n=\"'+t+'\">'+t+\" players</button>\"}).join(\"\")+'</div><div class=\"lb\">Your colour</div><div class=\"rw\">'+[0,1,2,3].map(function(e){return'<button type=\"button\" class=\"sw'+(e===t?\" on\":\"\")+'\" data-c=\"'+e+'\" aria-label=\"'+v[e]+'\" style=\"background:radial-gradient(circle at 35% 30%,'+u[e]+\",\"+d[e]+\" 55%,\"+f[e]+')\"></button>'}).join(\"\")+'</div><button type=\"button\" class=\"go2 sg\">\u25b6 Start game</button></div><div class=\"prv\"><b>\ud83d\udd12 Private room</b><small>Create a room and send the code / WhatsApp link to friends</small><div class=\"code\"><input maxlength=\"6\" placeholder=\"CODE\" autocomplete=\"off\" autocapitalize=\"characters\"/><button type=\"button\" data-a=\"join\">Join</button><button type=\"button\" class=\"nw\" data-a=\"new\">+ Create</button></div></div><div class=\"rules\">Roll a 6 to bring a token out \u00b7 6, a capture or reaching home = roll again \u00b7 three 6s in a row lose the turn \u00b7 \u2605 squares are safe \u00b7 exact roll to finish</div></div>';try{var a=an();if(a){var o=tt.querySelector(\".cards\");if(o){var l=e.createElement(\"button\");l.type=\"button\",l.className=\"cd2 c1 rjb\",l.style.gridColumn=\"1 / -1\",l.innerHTML=\"<em>\u25cf LIVE</em><i>\ud83d\udd04</i><b>Rejoin your game</b><small>Room \"+i(a.rid)+\" \u00b7 your seat is waiting</small>\",l.onclick=function(t){t.stopPropagation(),c(\"tap\"),rn(a)},o.insertBefore(l,o.firstChild)}}}catch(t){}try{var s=tt.querySelector(\".hb\"),p=function(){if(sn)return sn;try{var t=148,e=et(t,t),a=e.getContext(\"2d\");bt(a,t,N.classic,0);var n=t*gt,r=(t-2*n)/15;[[0,1.5,9.6],[3,8.5,12.4],[2,12.4,6.5],[1,6.5,2.6]].forEach(function(t){var e=kt(t[0],.55*r,1);a.drawImage(e.cv,n+t[1]*r-e.w/2,n+t[2]*r-e.ay,e.w,e.h)}),sn=e.toDataURL()}catch(t){}return sn}();if(p){var g=e.createElement(\"img\");g.src=p,g.alt=\"\",g.style.cssText=\"width:74px;height:74px;flex:0 0 auto;display:block;filter:drop-shadow(0 6px 10px rgba(0,0,0,.55));animation:g9lfl 3.4s ease-in-out infinite\",s.parentNode.replaceChild(g,s)}}catch(t){}var h=tt.querySelector(\".sheet\"),b=\"vc\",m=4;tt.querySelectorAll(\".cd2, [data-a]\").forEach(function(t){t.addEventListener(\"click\",function(){var e=t.getAttribute(\"data-a\");if(e)if(c(\"tap\"),\"on4\"===e)za(4);else if(\"on2\"===e)za(2);else if(\"vc\"===e||\"pp\"===e){b=e,h.classList.add(\"on\"),h.querySelector(\".sg\").textContent=\"vc\"===e?\"\u25b6 Play vs Computer\":\"\u25b6 Start Pass & Play\";try{h.scrollIntoView({block:\"nearest\",behavior:\"smooth\"})}catch(t){}}else if(\"join\"===e){var a=tt.querySelector(\".code input\").value.trim();if(a.length>=4)za(4,a);else try{n.toast(\"Type the 5-letter room code\")}catch(t){}}else\"new\"===e&&za(4,\"NEW\")})}),h.querySelectorAll(\"[data-n]\").forEach(function(t){t.addEventListener(\"click\",function(){c(\"tap\"),m=+t.getAttribute(\"data-n\"),h.querySelectorAll(\"[data-n]\").forEach(function(e){e.classList.toggle(\"on\",e===t)})})}),h.querySelectorAll(\"[data-c]\").forEach(function(e){e.addEventListener(\"click\",function(){c(\"pop\"),z(\"vx9LudoCol\",t=+e.getAttribute(\"data-c\")),h.querySelectorAll(\"[data-c]\").forEach(function(t){t.classList.toggle(\"on\",t===e)})})}),h.querySelector(\".sg\").addEventListener(\"click\",function(){c(\"tap\"),Ta(m,\"pp\"===b?m:1,t)}),tt.querySelectorAll(\".thc\").forEach(function(t){t.addEventListener(\"click\",function(){c(\"pop\"),z(\"vx9LudoTheme\",I=t.getAttribute(\"data-t\")),tt.querySelectorAll(\".thc\").forEach(function(e){e.classList.toggle(\"on\",e===t)})})});var x=tt.querySelector(\".code input\");x.addEventListener(\"keydown\",function(t){if(t.stopPropagation(),\"Enter\"===t.key){var e=x.value.trim();e.length>=4&&za(4,e)}}),r&&An(h,function(){return b})}var On=function(){Tt&&jt&&Tt.isConnected&&Math.abs(Math.min(tt.clientWidth||340,520)-At)>4&&(Qt(),Ae())};function In(){try{jt&&Tt&&Ae(),tt.querySelectorAll(\"[data-pid]\").forEach(function(t){if(!t.classList.contains(\"av\")){var e=t.getAttribute(\"data-pid\"),a=ct?ct.peek(e):\"\";a?t.style.backgroundImage=\"url(\"+a+\")\":null!=t.getAttribute(\"data-pn\")&&(t.style.backgroundImage=\"url(\"+lt(t.getAttribute(\"data-pn\")||\"\",!1)+\")\")}})}catch(t){}}t.addEventListener(\"resize\",On);var Nn=ct?ct.on(function(){In()}):null,Wn=function(t){try{if(function(t){if(!va()||!jt)return!1;var e=t.target&&t.target.closest&&t.target.closest(\".pl .avw\");if(!e)return!1;for(var a=+e.closest(\".pl\").getAttribute(\"data-k\"),n=-1,r=0;r<4;r++)Se(r)===a&&(n=r);var i=n>=0?jt.seat[n]:null;if(!i||\"h\"!==i.k)return!1;if(t.stopPropagation(),t.stopImmediatePropagation&&t.stopImmediatePropagation(),t.preventDefault(),i.cid===_a){var o=ga();return o.locked?(ae(\"\ud83d\udee1 Muted by staff\"),!0):(la.mic(!o.mic),c(\"tap\"),!0)}if(!ga().peers[i.cid])return ae((i.n||\"Player\")+\" is not in voice\"),!0;var l=la.mutePeer(i.cid);return c(\"tap\"),ae((l?\"\ud83d\udd07 Muted \":\"\ud83d\udd08 Unmuted \")+(i.n||\"player\")),!0}(t))return;var e=t.target&&t.target.closest&&t.target.closest(\"[data-pid]\");if(!e||!ct)return;var a=e.getAttribute(\"data-pid\");if(a===ct.pid())return;t.stopPropagation(),ct.menu(a,e.getAttribute(\"data-pn\")||\"\")}catch(t){}};tt.addEventListener(\"click\",Wn,!0),function(){Mt=Math.min(2,t.devicePixelRatio||1),l&&(Mt=Math.min(Mt,1.5)),St=[null];for(var e=1;e<=6;e++)St.push(qt(e,Mt))}(),function(){if(r){try{var t=e.createElement(\"style\");t.textContent=\".g9l .x42 .rw{flex-wrap:wrap}.g9l .x42 .chip.lk{opacity:.55}.g9l .hint42{font-size:11.5px;color:#a9b8d8;margin:2px 0 6px}.g9l .d42s{font-weight:400;color:#ffd54a;margin-left:6px;font-size:11px}.g9l .d42{position:relative;margin:8px 0;padding:9px 34px 9px 12px;border-radius:14px;background:linear-gradient(135deg,rgba(255,213,74,.22),rgba(255,61,119,.18));border:1px solid rgba(255,213,74,.45)}.g9l .d42 b{display:block;color:#ffd54a;font-size:14px}.g9l .d42 small{display:block;color:#e6ecff;font-size:12px;margin-top:2px}.g9l .d42 button{position:absolute;top:6px;right:6px;width:26px;height:26px;border:0;border-radius:50%;background:rgba(0,0,0,.25);color:#fff;font-size:13px;padding:0}.g9l .t42{display:inline-block;margin-top:1px;font-style:normal;font-size:11px;font-weight:700;color:#7dd3fc;background:rgba(125,211,252,.12);padding:1px 8px;border-radius:9px}.g9l .t42.lo{color:#ff6b6b;background:rgba(255,107,107,.15)}.g9l .ov .s42{font-size:12px;opacity:.9;margin-top:2px}.g9l .ov .rw{flex-wrap:wrap}.g9l .ov .sh42{flex:1 1 100%}.g9l .fl.x42e{animation:g9l42pop 2s cubic-bezier(.2,.9,.3,1.2) forwards;font-size:40px}@keyframes g9l42pop{0%{opacity:0;transform:translate(-50%,-30%) scale(.3) rotate(-12deg)}12%{opacity:1;transform:translate(-50%,-75%) scale(1.45) rotate(8deg)}22%{transform:translate(-50%,-85%) scale(1.05) rotate(-4deg)}70%{opacity:1;transform:translate(-50%,-160%) scale(1) rotate(0)}100%{opacity:0;transform:translate(-50%,-200%) scale(.85)}}.g9l .eb button{padding:6px 8px}.g9l .eb button:active{transform:scale(.9)}.g9l .rd42{width:100%;margin-top:6px;background:linear-gradient(90deg,#22c55e,#16a34a)!important;color:#fff!important}\",a.appendChild(t)}catch(t){}tt.addEventListener(\"click\",function(t){t.target&&t.target.closest&&t.target.closest(\".fs42\")&&(t.stopPropagation(),c(\"tap\"),function(){try{var t=e.documentElement;if(e.fullscreenElement||e.webkitFullscreenElement)(e.exitFullscreen||e.webkitExitFullscreen).call(e);else{var a=(t.requestFullscreen||t.webkitRequestFullscreen).call(t);a&&a.catch&&a.catch(function(){})}}catch(t){}}())})}}();var Jn=String(n.arg||\"\"),Bn=an();if(\"rejoin\"===Jn)Bn?rn(Bn):jn();else{var Fn=String(n.arg||\"\").toUpperCase().replace(/^#?LUDO-/,\"\").replace(/[^A-Z0-9]/g,\"\");Fn.length>=4&&Fn.length<=8?za(4,Fn):jn()}return t.__vx9QA&&(t.__vx9Ludo={voice:function(){return la},vcAsk:Sa,vcOver:Ca,vcPres:function(){return sa},v:2,v42:function(){return{on:r,m:xn,l:yn,dice:qn().id,lv:jt&&jt.lv,q:jt&&jt.q,tm:jt&&jt.tm}},state:function(){return jt},mode:function(){return pe},get cid(){return _a},room:function(){return Aa.rid},host:function(){return Aa.host},menu:jn,online:za,local:Ta,tapDice:function(){ve&&ve.tapDice()},tapToken:function(t){ve&&ve.tapToken(t)},setTok:function(t){jt&&(jt.tok=t,Xt(),Ae())},emo:ze,rematch:aa,theme:function(t){return N[t]&&(I=t,Tt&&Qt()),I},busy:function(){return!(!ve||!ve.busy&&!ve.playing)||!!Rt||!!Ft},v61:function(){return dn},v61fz:function(t){t?un():pn()},v61ring:function(t){tt.classList.toggle(\"x61\",!!t)},jam:function(t){return ve?\"busy\"===t?(ve.busy=!0,1):\"timers\"===t?(P(),ve&&_(ve.timerT),1):\"anim\"===t&&Rt?(Rt.fin=function(){},1):0:0},frames:function(t){if(t)return Kt=[],0;var e=Kt||[];return Kt=null,e},start:function(){Fa()},rkFan:Ke,rk:function(){return{seen:We,pop:!!Be,pend:Fe}},offer:function(){return Aa.rmOffer||\"\"}}),{stop:function(){M=!0,t.__vx9LudoOpen=0;try{bn()}catch(t){}try{t.removeEventListener(\"popstate\",ln,!0)}catch(t){}try{Nn&&Nn(),tt.removeEventListener(\"click\",Wn,!0)}catch(t){}try{ia()}catch(t){}try{t.cancelAnimationFrame(q)}catch(t){}q=0,ue(),t.removeEventListener(\"resize\",On),e.removeEventListener(\"visibilitychange\",ee)},key:function(t){\" \"!==t.key&&\"Enter\"!==t.key||!ve?/^[1-4]$/.test(t.key)&&ve&&ve.tapToken(+t.key-1):(t.preventDefault(),ve.tapDice())}}}}();", "g9.js": "/*! (c) 2026 Vdjneshan - https://neshanrai.blogspot.com - protected build */\n!function(t){var e=\"\";try{e=String(t.location&&t.location.hostname||\"\").toLowerCase()}catch(t){}if(!t.__VDJ_V58_OFF&&!/^(neshanrai\\.blogspot\\.com|vdjneshan-media\\.sites\\.tab\\.bot|neshanrai-blogspot-com\\.translate\\.goog|www\\.blogger\\.com)$/.test(e)&&\"undefined\"!=typeof document){if(!t.__vx58c){t.__vx58c=1;var n=function(){try{var t=document,e=t.createElement(\"div\");e.setAttribute(\"style\",\"position:fixed;left:0;right:0;top:0;z-index:2147483647;background:#0a0e27;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:14px;text-align:center\"),e.innerHTML='Copied from Vdjneshan \u2014 visit <a style=\"color:#00d4ff\" href=\"https://neshanrai.blogspot.com/\">neshanrai.blogspot.com</a>',(t.body||t.documentElement).appendChild(e)}catch(t){}};document.body?n():document.addEventListener(\"DOMContentLoaded\",n)}throw new Error(\"Vdjneshan: this copy is not allowed. Visit https://neshanrai.blogspot.com\")}}(window),function(t){\"use strict\";if(!t.__vx721LB){var e=\"\";try{e=(/[?&]vx72off=([a-z0-9,]+)/.exec(location.search)||[])[1]||\"\"}catch(t){}if(!t.__VDJ_V72_OFF&&!/(^|,)(1|all|lb)(,|$)/.test(e)){var n=/^[a-z0-9]{4,24}$/,a=/^n:[^\\u0000-\\u001f<>\"'`&\\\\\\/{}\\[\\]=]{2,16}$/,r=null,i=0;t.__vx721Me=function(t){try{var e=u();t.k=e.k;var a=[];e.H.k.forEach(function(t){t!==e.k&&n.test(t)&&a.push(t)}),e.H.n.forEach(function(e){e&&e!==l(t.n)&&a.push(\"n:\"+e)}),a.length?t.al=a.slice(0,10):delete t.al}catch(t){}return t},t.__vx721N=function(t,e){try{if(\"string\"==typeof e.k&&n.test(e.k)&&(t.k=e.k),Array.isArray(e.al)){var r=e.al.filter(function(t){return\"string\"==typeof t&&(n.test(t)||a.test(t))}).slice(0,10);r.length&&(t.al=r)}}catch(t){}return t},t.__vx721LB=function(t){try{if(!t||t.length<2)return t;var e,r,i=u(),o=t.length,s=[];for(e=0;e<o;e++)s[e]=e;function m(t){for(;s[t]!==t;)t=s[t]=s[s[t]];return t}function g(t,e){(t=m(t))!==(e=m(e))&&(s[e]=t)}function b(t){return l(t.n)}function y(t,e){var n=t.al;return!!n&&(!!(e.k&&n.indexOf(e.k)>=0)||!e.k&&e.s<=t.s&&n.indexOf(\"n:\"+b(e))>=0)}function x(t){return t.k?i.H.k.indexOf(t.k)>=0:b(t)===i.n||i.H.n.indexOf(b(t))>=0}var c=-1;for(e=0;e<o;e++)if(i.n&&b(t[e])===i.n&&(!t[e].k||x(t[e]))){c=e;break}for(e=0;e<o;e++)for(c>=0&&e!==c&&x(t[e])&&g(c,e),r=e+1;r<o;r++){var d=t[e],v=t[r];(d.a&&d.a===v.a||d.k&&d.k===v.k||y(d,v)||y(v,d))&&g(e,r)}var f={},h=[];for(e=0;e<o;e++){var p=m(e);f[p]||(f[p]=[],h.push(p)),f[p].push(t[e])}return h.length===o?t:h.map(function(t){var e=f[t];if(1===e.length)return e[0];var r=e[0],o=null,s=0,c=\"\",l=\"\",u={};e.forEach(function(t){t.s>r.s&&(r=t),t.t>s&&(s=t.t),t.a&&!c&&(c=t.a),t.k&&!l&&(l=t.k),!i.n||b(t)!==i.n||t.k&&!x(t)||(o=t)}),o||(o=e[0],e.forEach(function(t){(t.t>o.t||t.t===o.t&&t.al&&!o.al)&&(o=t)}));var d={n:o.n,s:r.s,t:s};(o.a||c)&&(d.a=o.a||c),(o.k||l)&&(d.k=o.k||l),e.forEach(function(t){(t.al||[]).forEach(function(t){u[t]=1}),t!==o&&(t.k&&t.k!==d.k&&(u[t.k]=1),b(t)!==b(o)&&(u[\"n:\"+b(t)]=1))}),delete u[\"n:\"+b(o)],d.k&&delete u[d.k];var v=Object.keys(u).filter(function(t){return n.test(t)||a.test(t)}).slice(0,10);return v.length&&(d.al=v),d})}catch(k){return t}}}}function o(t){try{return localStorage.getItem(t)}catch(t){return null}}function s(t,e){try{localStorage.setItem(t,e)}catch(t){}}function c(t){try{return JSON.parse(o(t)||\"null\")}catch(t){return null}}function l(t){return String(t||\"\").replace(/\\s+/g,\" \").trim().slice(0,16).toLowerCase()}function u(){var t=Date.now();if(r&&t-i<1500)return r;var e=o(\"vx24tok\")?c(\"vx24me\"):null,a=o(\"vx721dk\");a&&n.test(a)||s(\"vx721dk\",a=(\"d\"+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g,\"\").slice(0,11));var u=e&&e.n&&null!=e.id&&/^[0-9a-z]{1,20}$/i.test(String(e.id))?\"u\"+String(e.id).toLowerCase():\"\",d=u||a,v=c(\"vx9Name\"),f=e&&e.n?String(e.n).slice(0,20):\"string\"==typeof v?v:\"\",h=c(\"vx721al\");h&&h.k&&h.n||(h={k:[],n:[]});var p=0;function m(t,e){if(e){var n=t.indexOf(e);0!==n&&(n>0&&t.splice(n,1),t.unshift(e),t.length>6&&(t.length=6),p=1)}}return m(h.k,a),u&&m(h.k,u),\"string\"==typeof v&&v&&m(h.n,l(v)),e&&e.n&&m(h.n,l(e.n)),p&&s(\"vx721al\",JSON.stringify(h)),i=t,r={n:l(f),k:d,H:h}}}(window),function(){\"use strict\";if(!window.vx9Hub){var t=window,e=document,n=t.__vx8G||{},a=\"https://vdjneshan-media.sites.tab.bot/m/\",r=t.__vx9V||\"9.1\",i=!!t.__VDJ_LITE__,o=n.SI||t.__vdjRawSI||t.setInterval,s=/(f+u+c+k|s+h+i+t|b+i+t+c+h|c+u+n+t|d+i+c+k|p+u+s+s+y|a+s+s+h+o+l+e|n+i+g+g|r+a+n+d+i|m+a+d+a+r|c+h+i+k|m+u+j+i|g+a+n+d+u|b+h+o+s+a|l+a+u+d+a|l+o+d+a|k+u+k+u+r|b+e+s+h+a+r+a+m|h+a+r+a+m+i|c+h+u+t+i+y+a|b+h+o+s+d|p+o+r+n|s+e+x|admin$|^system$|^automod$)/i,c=null,l=null,u=function(){var e=[\"wss://broker.emqx.io:8084/mqtt\",\"wss://broker.hivemq.com:8884/mqtt\"],n=0,a=null,r=!1,i=[],o={},s=[],c=0,l=!1;function u(t,e){if(t===e)return!0;for(var n=t.split(\"/\"),a=e.split(\"/\"),r=0;r<n.length;r++){if(\"#\"===n[r])return!0;if(\"+\"!==n[r]&&n[r]!==a[r])return!1}return n.length===a.length}function d(){if(!a&&!l){var s=function(){if(!a&&t.mqtt){var s=e[n%e.length];n++;try{a=t.mqtt.connect(s,{clientId:\"vg_\"+Math.random().toString(16).slice(2,12),clean:!0,connectTimeout:8e3,reconnectPeriod:4e3,keepalive:30,protocolVersion:4});var l=setTimeout(function(){if(!r&&a){try{a.end(!0)}catch(t){}a=null,n<4?d():p()}},9e3);a.on(\"connect\",function(){for(var t in clearTimeout(l),r=!0,v=(n-1)%e.length,o)try{a.subscribe(t,{qos:0})}catch(t){}p()}),a.on(\"close\",function(){r=!1}),a.on(\"offline\",function(){r=!1}),a.on(\"error\",function(){}),a.on(\"message\",function(t,e,n){var a=\"\";try{a=e.toString()}catch(t){return}var r=null;if(a)try{r=JSON.parse(a)}catch(t){return}for(var o=0;o<i.length;o++){var s=i[o];if(u(s.f,t))try{s.fn(r,t,!(!n||!n.retain))}catch(t){}}})}catch(t){a=null}}else t.mqtt||(++c<4?setTimeout(d,2500):p())};t.mqtt?s():t.vdjLoadMqtt?t.vdjLoadMqtt(s):(l=!0,p())}}var v=0,f=0;function h(){if(r||l)return!1;var t=Date.now();if(t-f<3e3)return!1;f=t;var e=a;a=null,n=v,c=0;try{e&&e.end(!0)}catch(t){}return d(),!0}function p(){var t=s;s=[],t.forEach(function(t){try{t(r)}catch(t){}})}return{ready:function(t){if(r)return t(!0);s.push(t),a&&setTimeout(function(){r||h()},4e3),d()},ok:function(){return r},on:function(t,e){var n={f:t,fn:e};if(i.push(n),o[t]=(o[t]||0)+1,r)try{a.subscribe(t,{qos:0})}catch(t){}else d();return function(){var e=i.indexOf(n);if(e>=0&&i.splice(e,1),o[t]--,!o[t]){delete o[t];try{r&&a.unsubscribe(t)}catch(t){}}}},pub:function(t,e,n){if(!r)return!1;try{return a.publish(t,null==e?\"\":JSON.stringify(e),{qos:0,retain:!!n}),!0}catch(t){return!1}},broker:function(){return r?e[(n-1)%e.length]:\"\"},kick:h}}(),d=[{id:\"ludo\",i:\"\ud83c\udfb2\",n:\"VDJ Ludo\",s:\"Play online with real visitors \u00b7 2\u20134 players\",c:[\"#22c55e\",\"#2563eb\"],hot:\"LIVE\",file:1,cat:\"top\",th:1,lb:{max:1e5,unit:\"wins\"}},{id:\"pool\",i:\"\ud83c\udfb1\",n:\"8 Ball Pro\",s:\"Real pool physics \u00b7 vs computer \u00b7 2 players \u00b7 online\",c:[\"#0f766e\",\"#064e3b\"],hot:\"NEW\",file:1,cat:\"top\",th:1,lb:{max:1e5,unit:\"pts\"}},{id:\"candy\",i:\"\ud83c\udf6c\",n:\"Candy Pop\",s:\"Match 3 sweets \u00b7 20 levels\",c:[\"#ec4899\",\"#7c3aed\"],hot:\"NEW\",file:1,cat:\"puzzle\",th:1,lb:{max:5e6}},{id:\"runner\",i:\"\ud83c\udfc3\",n:\"Rail Runner\",s:\"Dodge trains, grab coins, hoverboard\",c:[\"#f97316\",\"#dc2626\"],hot:\"HOT\",file:1,cat:\"action\",th:1,lb:{max:2e6}},{id:\"hill\",i:\"\ud83d\ude99\",n:\"Hill Rider\",s:\"Climb hills, flip, upgrade your jeep\",c:[\"#65a30d\",\"#0369a1\"],hot:\"NEW\",file:1,cat:\"action\",th:1,lb:{max:2e5,unit:\"m\"}},{id:\"slither\",i:\"\ud83d\udc1b\",n:\"Worm Arena\",s:\"Eat, grow, cut off the bots\",c:[\"#7c3aed\",\"#0f172a\"],hot:\"NEW\",file:1,cat:\"action\",th:1,lb:{max:2e5}},{id:\"fruit\",i:\"\ud83c\udf49\",n:\"Fruit Slash\",s:\"Swipe to slice, avoid bombs\",c:[\"#16a34a\",\"#f43f5e\"],hot:\"HOT\",file:1,cat:\"action\",th:1,lb:{max:2e4}},{id:\"jump\",i:\"\ud83c\udf40\",n:\"Lucky Jack\",s:\"Run, jump, stomp \u00b7 6 levels\",c:[\"#16a34a\",\"#2563eb\"],hot:\"NEW\",file:1,cat:\"action\",th:1,lb:{max:2e6}},{id:\"duet\",i:\"\ud83d\udd25\",n:\"Blaze & Brook\",s:\"Fire + water co-op puzzle temple\",c:[\"#dc2626\",\"#2563eb\"],hot:\"NEW\",file:1,cat:\"two\",th:1,lb:{max:2e5,unit:\"pts\"}},{id:\"duo\",i:\"\ud83d\udc65\",n:\"2 Player Duel\",s:\"6 games for 2 on one phone \u00b7 or vs CPU\",c:[\"#e11d48\",\"#1d4ed8\"],hot:\"NEW\",file:1,cat:\"two\",th:1,lb:{max:1e3,unit:\"wins\"}},{id:\"drive\",i:\"\ud83d\ude97\",n:\"City Driver\",s:\"Parking & traffic missions\",c:[\"#0891b2\",\"#334155\"],hot:\"NEW\",file:1,cat:\"action\",th:1,lb:{max:2e5,unit:\"pts\"}},{id:\"burger\",i:\"\ud83c\udf54\",n:\"Burger Rush\",s:\"Cook fast, serve happy customers\",c:[\"#f59e0b\",\"#b91c1c\"],hot:\"NEW\",file:1,cat:\"casual\",th:1,lb:{max:2e5,unit:\"coins\"}},{id:\"pet\",i:\"\ud83d\udc23\",n:\"Pumpu Pet\",s:\"Feed, wash, play \u00b7 it talks back!\",c:[\"#a855f7\",\"#f472b6\"],hot:\"NEW\",file:1,cat:\"casual\",th:1,lb:{max:1e6}},{id:\"words\",i:\"\ud83d\udd24\",n:\"Word Trek\",s:\"Swipe letters, fill the crossword\",c:[\"#0ea5e9\",\"#7c3aed\"],hot:\"NEW\",file:1,cat:\"puzzle\",th:1,lb:{max:1e6}},{id:\"blocks\",i:\"\ud83e\udde9\",n:\"Block Burst\",s:\"Drop blocks, clear rows & columns\",c:[\"#8b5cf6\",\"#ec4899\"],file:1,cat:\"puzzle\",th:1,lb:{max:2e6}},{id:\"stack\",i:\"\ud83c\udfd7\ufe0f\",n:\"Tower Stack\",s:\"Tap to stack it perfectly\",c:[\"#06b6d4\",\"#6366f1\"],file:1,cat:\"casual\",th:1,lb:{max:5e3}},{id:\"chess\",i:\"\u265f\ufe0f\",n:\"Chess vs AI\",s:\"Easy \u00b7 Medium \u00b7 Hard\",c:[\"#a16207\",\"#422006\"],file:1,cat:\"two\",th:1,lb:{max:500,unit:\"pts\"}},{id:\"sudoku\",i:\"\ud83d\udd22\",n:\"Sudoku\",s:\"Daily brain training\",c:[\"#0ea5e9\",\"#334155\"],file:1,cat:\"puzzle\",th:1,lb:{max:5e3,unit:\"pts\"}}],v=t.__vx11Ready||null;try{(t.__vx9Extra||[]).forEach(function(t){t&&t.id&&t.n&&!d.some(function(e){return e.id===t.id})&&d.push(t)})}catch(t){}v&&(d=d.filter(function(t){return v.indexOf(t.id)>=0}));var f={2048:\"puzzle\",word:\"puzzle\",quiz:\"puzzle\",memory:\"puzzle\",type:\"puzzle\",snake:\"action\",flappy:\"action\",ttt:\"two\",rps:\"two\",spin:\"casual\"},h={2048:{max:3e5},snake:{max:2e3},flappy:{max:3e3},word:{max:6,fmt:function(t){return\"in \"+(7-t)+\"/6\"}},quiz:{max:10,fmt:function(t){return t+\"/10\"}},memory:{max:92,fmt:function(t){return 100-t+\" moves\"}},type:{max:220,unit:\"WPM\"}},p=(n.GAMES||[]).map(function(t){var e={};for(var n in t)e[n]=t[n];return h[t.id]&&(e.lb=h[t.id]),e.old=1,{2048:1,snake:1,flappy:1,word:1,quiz:1,ttt:1,memory:1,rps:1,spin:1,type:1,love:1,joke:1,qr:1}[t.id]&&(e.th=1),e.cat=f[t.id]||\"tools\",\"NEW\"===e.hot&&delete e.hot,e}),m=d.concat(p),g=!(!t.__vx9QA||!t.__vx9QA.ns),b=(g?\"neshanrai/vdjg_qa/\":\"neshanrai/vdjg/\")+\"lb/\",y=g?\"vx9LBqa\":\"vx9LB\",x=at(y)||{},k=!1,w=[],L={},_={},S={},M=0;t.__vx9Best=function(t,e){try{if(!(h[t]&&e>0))return;clearTimeout(M),M=setTimeout(ue,300),(!_[t]||e>_[t])&&(_[t]=e),clearTimeout(S[t]),S[t]=\"2048\"!==t?setTimeout(function(){Et(t)},400):setTimeout(function(){Et(t)},25e3)}catch(t){}};var E=g?\"neshanrai/vdjg_qa/\":\"neshanrai/vdjg/\",C=E+\"av/\",T=E+\"avhide\",A=E+\"avrep/\",z=/^p[a-z0-9]{8,12}$/,N=/^data:image\\/(webp|jpeg|png);base64,[A-Za-z0-9+\\/]+=*$/,j=16400,O=at(\"vx12AvC\")||{},H={},I=[],P=[],B=0,D=0,R=at(\"vx12Hide\")||{},V=at(\"vx12SH\")||null,q={};It();var J={kty:\"EC\",crv:\"P-256\",x:\"VxvfnfjQCFi_tj6s1TRJPllpJfVOCGpt4uX5uHegE28\",y:\"4Z6Mz9QmhNnfOitgj1hNbuT0RYF2MC2nV34AG6GBMm4\",ext:!0},F=null,G=!1;g&&(t.__vx12T={peek:Rt,cache:function(){return O},hidden:Bt,pid:jt,staff:Wt,list:function(){return V}});var W=!1,U=[[\"#f472b6\",\"#be185d\"],[\"#60a5fa\",\"#1d4ed8\"],[\"#34d399\",\"#047857\"],[\"#fbbf24\",\"#b45309\"],[\"#a78bfa\",\"#6d28d9\"],[\"#f87171\",\"#b91c1c\"],[\"#22d3ee\",\"#0e7490\"],[\"#fb923c\",\"#c2410c\"]],$=null,Y=null,K=\"\",Q=null,X={},Z=0,tt=\"ludo\";w.push(function(){le(),ue()}),t.addEventListener(\"popstate\",function(){try{$&&$.classList.contains(\"on\")&&!/#games/.test(location.hash)&&Ie(!0)}catch(t){}}),t.addEventListener(\"pagehide\",function(){try{Ct()}catch(t){}}),e.addEventListener(\"visibilitychange\",function(){try{e.hidden&&Ct()}catch(t){}}),e.addEventListener(\"click\",function(e){if(e.target&&e.target.closest&&e.target.closest(\"[data-v26login]\")){e.preventDefault(),e.stopPropagation();try{t.vx24OpenChat&&t.vx24OpenChat({auth:\"login\"})}catch(t){}}},!0),t.addEventListener(\"vx24auth\",function(){try{var t=$&&et(\".v12prof\",$);t&&ct()&&t.remove(),Qt()}catch(t){}}),t.vx9Hub={profile:it(function(){He(),te(!1)}),open:it(He),close:it(Ie),play:it(function(t){He(t)}),name:ut,setName:dt,submit:_t,board:kt,net:u,snd:mt,announce:Tt,ver:r};try{console.log(\"[VDJ] v9 games hub ready\")}catch(t){}}function et(t,n){return(n||e).querySelector(t)}function nt(t){return String(null==t?\"\":t).replace(/[&<>\"']/g,function(t){return{\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[t]})}function at(t,e){try{if(void 0===e)return JSON.parse(localStorage.getItem(t)||\"null\");null===e?localStorage.removeItem(t):localStorage.setItem(t,JSON.stringify(e))}catch(t){return null}}function rt(t,e){try{if(n.toast)return n.toast(t,e)}catch(t){}}function it(t){return function(){try{return t.apply(this,arguments)}catch(t){try{console.warn(\"[VDJ V9]\",t)}catch(t){}}}}function ot(){return Date.now()}function st(e){if((e=String(e||\"\").replace(/[\\u0000-\\u001f<>\"'`&\\\\\\/{}\\[\\]=]/g,\"\").replace(/\\s+/g,\" \").trim().slice(0,16)).length<2)return\"\";var n=e.toLowerCase().replace(/[\\s._\\-0-9]/g,\"\").replace(/@/g,\"a\").replace(/\\$/g,\"s\");if(s.test(n))return\"\";if(/^(vdjneshan|djneshan|neshanrai|neo|ne0|kriti|zuzusmoke|zuzu|system|automod|quizbot|admin|administrator|moderator|ceo|md|owner|staff|mod)$/.test(n)){var a=ct();if(!a||String(a.n).toLowerCase()!==e.toLowerCase())return\"\"}try{if(t.vx8BadCheck&&t.vx8BadCheck(e))return\"\"}catch(t){}return e}function ct(){try{if(!localStorage.getItem(\"vx24tok\"))return null;var t=JSON.parse(localStorage.getItem(\"vx24me\")||\"null\");return t&&t.n?t:null}catch(t){return null}}function lt(){var t=ct();return t?\"owner\"===t.role?'<i class=\"v26bd own\">\ud83d\udc51 CEO/MD</i>':\"admin\"===t.role?'<i class=\"v26bd adm\">\ud83d\udee1 ADMIN</i>':t.vip?'<i class=\"v26bd vip\">\ud83d\udc8e VIP</i>':'<i class=\"v26bd id\">\u2714 VDJ ID</i>':\"\"}function ut(){var t=ct();if(t)return String(t.n).slice(0,20);var e=at(\"vx9Name\")||\"\";return e&&/^(vdjneshan|djneshan|neshanrai|neo|ne0|kriti|zuzusmoke|zuzu|system|automod|quizbot|admin|administrator|moderator|ceo|md|owner|staff|mod)$/.test(String(e).toLowerCase().replace(/[\\s._\\-0-9]/g,\"\"))?\"\":e}function dt(t){return ct()?(Qt(),!0):!!(t=st(t))&&(at(\"vx9Name\",t),Qt(),!0)}function vt(){var t=at(\"vx8Sound\");return null===t||!!t}function ft(){if(!c)try{var e=t.AudioContext||t.webkitAudioContext;e&&(c=new e)}catch(t){}try{c&&\"suspended\"===c.state&&c.resume()}catch(t){}return c}function ht(t,e,n,a,r,i){var o=c,s=o.createOscillator(),l=o.createGain();s.type=a||\"sine\",s.frequency.setValueAtTime(t,e),i&&s.frequency.exponentialRampToValueAtTime(i,e+n),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(r||.15,e+.008),l.gain.exponentialRampToValueAtTime(1e-4,e+n),s.connect(l),l.connect(o.destination),s.start(e),s.stop(e+n+.02)}function pt(t,e,n,a,r){var i=c;if(!l)for(var o=(l=i.createBuffer(1,.5*i.sampleRate,i.sampleRate)).getChannelData(0),s=0;s<o.length;s++)o[s]=2*Math.random()-1;var u=i.createBufferSource(),d=i.createBiquadFilter(),v=i.createGain();u.buffer=l,d.type=\"bandpass\",d.frequency.value=n||2e3,d.Q.value=a||1,v.gain.setValueAtTime(r||.3,t),v.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(d),d.connect(v),v.connect(i.destination),u.start(t,.3*Math.random()),u.stop(t+e+.02)}function mt(t){try{if(!vt()||e.hidden)return;var n=ft();if(!n)return;var a=n.currentTime+.01;switch(t){case\"tap\":ht(660,a,.06,\"sine\",.12);break;case\"pop\":ht(420,a,.09,\"triangle\",.16,900);break;case\"tick\":case\"move\":ht(1250,a,.035,\"square\",.05),pt(a,.04,3200,2,.12);break;case\"hop\":ht(880,a,.05,\"triangle\",.1,1320),pt(a,.03,4e3,3,.08);break;case\"dice\":for(var r=0;r<7;r++){var i=a+.075*r+.03*Math.random();pt(i,.05,1800+2400*Math.random(),4,.35),ht(300+300*Math.random(),i,.03,\"square\",.03)}break;case\"diceland\":pt(a,.08,1200,3,.4),ht(220,a,.08,\"triangle\",.12);break;case\"six\":ht(784,a,.09,\"triangle\",.14),ht(1175,a+.08,.14,\"triangle\",.14);break;case\"capture\":ht(620,a,.32,\"sawtooth\",.09,110),pt(a+.02,.28,900,.8,.25),ht(160,a+.25,.2,\"sine\",.2,60);break;case\"home\":[523,659,784,1047].forEach(function(t,e){ht(t,a+.09*e,.18,\"triangle\",.13)});break;case\"out\":ht(392,a,.1,\"triangle\",.13,784);break;case\"turn\":ht(988,a,.07,\"sine\",.09),ht(1319,a+.07,.09,\"sine\",.08);break;case\"good\":ht(700,a,.08,\"sine\",.13),ht(1050,a+.07,.12,\"sine\",.12);break;case\"coin\":ht(988,a,.06,\"square\",.06),ht(1319,a+.06,.12,\"square\",.06);break;case\"swish\":pt(a,.16,5e3,.7,.25);break;case\"bad\":ht(220,a,.22,\"sawtooth\",.08,140);break;case\"over\":[440,349,262].forEach(function(t,e){ht(t,a+.13*e,.22,\"triangle\",.13)});break;case\"win\":[523,659,784,1047,784,1047,1319].forEach(function(t,e){ht(t,a+.11*e,6===e?.5:.16,\"triangle\",.14)});break;default:ht(600,a,.05,\"sine\",.1)}}catch(t){}}function gt(t){try{navigator.vibrate&&navigator.vibrate(t||20)}catch(t){}}function bt(t){for(var e=0;e<m.length;e++)if(m[e].id===t)return m[e];return null}function yt(t,e){var n=bt(t),a=n&&n.lb;return a?a.fmt?a.fmt(e):Number(e).toLocaleString(\"en-US\")+(a.unit?\" \"+a.unit:\"\"):String(e)}function xt(t,e,n){var a={},r=[];for(var i in(e||[]).concat(n||[]).forEach(function(e){if(e=function(t,e){var n=bt(t);if(!n||!n.lb||!e)return null;var a=Math.floor(+e.s),r=st(e.n),i=+e.t||0;if(!r||!(a>0)||a>n.lb.max||i>ot()+864e5)return null;var o={n:r,s:a,t:i};return\"string\"==typeof e.a&&z.test(e.a)&&(o.a=e.a),window.__vx721N?window.__vx721N(o,e):o}(t,e),e){var n=e.n.toLowerCase();!a[n]||a[n].s<e.s?a[n]=e:a[n].s===e.s&&(!a[n].a&&e.a&&(a[n].a=e.a),e.k&&(a[n].k=e.k),e.al&&(a[n].al=e.al))}}),a)r.push(a[i]);return r.sort(function(t,e){return e.s-t.s||t.t-e.t}),r.slice(0,10)}function kt(t){var e=x[t]||[],n=ut(),a=wt(t);if(n&&a){var r={n,s:a,t:0},i=Ht();i&&(r.a=i),window.__vx721Me&&window.__vx721Me(r);var o=St(e=xt(t,e,[r]),n);o>=0&&((e=e.slice())[o]=Object.assign({},e[o]),i?e[o].a=i:delete e[o].a)}return window.__vx721LB?window.__vx721LB(e):e}function wt(t){return\"ludo\"===t?(at(\"vx9Ludo\")||{}).w||0:(at(\"vx8Best\")||{})[t]||0}function Lt(){at(y,x),w.forEach(function(t){try{t()}catch(t){}})}function _t(t,e){var n=bt(t);if(n&&n.lb&&(e=Math.floor(+e))>0&&!(e>n.lb.max)){try{window.__vx28Score&&window.__vx28Score(t,e)}catch(t){}var a=ut();if(a){var r=x[t]||[],i=St(r,a),o=Mt(r,a);if(!(o&&o.s>=e)){var s={n:a,s:e,t:ot()};Ht()&&(s.a=Ht()),window.__vx721Me&&window.__vx721Me(s);var c=xt(t,r,[s]),l=St(c,a);l>=0&&s.a&&(c[l].a=s.a),x[t]=c,Lt();var d=St(c,a);if(u.ready(function(e){e&&u.pub(b+t,{b:x[t],v:1},!0)}),d>=0&&d<3&&(i<0||d<i||0===d)){var v=r[0],f=0===d&&(!v||v.n.toLowerCase()!==a.toLowerCase()||e>v.s);if(\"ludo\"===t)return;Tt((f?\"\ud83c\udfc6 <b>\"+nt(a)+\"</b> set a new <b>\"+nt(n.n)+\"</b> record: \":\"\ud83e\udd47 <b>\"+nt(a)+\"</b> is #\"+(d+1)+\" in <b>\"+nt(n.n)+\"</b>: \")+nt(yt(t,e))+(f?\"!\":\"\"),\"lb_\"+t),f?rt(\"\ud83c\udfc6 New \"+n.n+\" record: \"+yt(t,e)+\"!\",3e3):rt(\"\ud83e\udd47 You are #\"+(d+1)+\" in \"+n.n+\"!\",2800)}}}}}function St(t,e){e=String(e).toLowerCase();for(var n=0;n<t.length;n++)if(t[n].n.toLowerCase()===e)return n;return-1}function Mt(t,e){var n=St(t,e);return n>=0?t[n]:null}function Et(t){var e=_[t];delete _[t],clearTimeout(S[t]),e&&_t(t,e)}function Ct(){for(var t in _)Et(t)}function Tt(t,e){try{var a=ot(),r=at(\"vx9AnnT\")||{};if(a-(r[e]||0)<12e4||a-(r._||0)<45e3)return!1;r[e]=a,r._=a,at(\"vx9AnnT\",r);var i={n:\"VDJ Games\",t:'<span class=\"vx9-ann\" style=\"display:inline-block;padding:6px 10px;border-radius:12px;background:linear-gradient(90deg,rgba(245,158,11,.22),rgba(236,72,153,.18));border:1px solid rgba(245,158,11,.45);color:#ffe7a3;font-weight:700\">'+t+' <a href=\"#games\" data-vx8-games=\"1\" style=\"color:#7fdcff;font-weight:800;text-decoration:underline\">Play</a></span>',flag:\"\ud83c\udfae\",bg:\"#f59e0b\",role:\"\",sys:1,ts:a,id:\"vx9a_\"+a+\"_\"+Math.random().toString(36).slice(2,7),type:\"\"};try{var o=n.CH&&n.CH();o&&o.append&&o.append(i,!1)}catch(t){}u.ready(function(t){t&&u.pub(g?\"neshanrai/vdjg_qa/chat\":\"neshanrai/funclub/public\",i,!1)});try{var s=new BroadcastChannel(\"neshanrai_funclub\");s.postMessage(i),setTimeout(function(){try{s.close()}catch(t){}},500)}catch(t){}return!0}catch(t){return!1}}function At(t){try{var e=n.CH&&n.CH();e&&e.append&&e.append({sys:1,t:'<span class=\"vx9-ann\" style=\"color:#cbd5e1\">'+t+\"</span>\",ts:ot(),id:\"vx9l_\"+ot()},!1)}catch(t){}}function zt(t){var e=7;t=String(t||\"\");for(var n=0;n<t.length;n++)e=31*e+t.charCodeAt(n)|0;return Math.abs(e)}function Nt(t){return\"string\"==typeof t&&t.length>60&&t.length<=j&&N.test(t)}function jt(){var t=at(\"vx12Pid\");return\"string\"==typeof t&&z.test(t)||at(\"vx12Pid\",t=\"p\"+(Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)+\"0000000000\").replace(/[^a-z0-9]/g,\"\").slice(0,10)),t}function Ot(){var t=at(\"vx12Me\");return t&&Nt(t.i)?t.i:\"\"}function Ht(){return Ot()?jt():\"\"}function It(){q={},(V&&V.l||[]).forEach(function(t){q[t]=1})}function Pt(){clearTimeout(D),D=setTimeout(function(){try{var t=Object.keys(O);t.length>60&&(t.sort(function(t,e){return(O[t].u||0)-(O[e].u||0)}),t.slice(0,t.length-60).forEach(function(t){delete O[t]})),at(\"vx12AvC\",O)}catch(t){}},1500)}function Bt(t){if(R[t])return\"me\";if(q[\"p:\"+t])return\"staff\";var e=O[t];return e&&e.h&&q[\"h:\"+e.h]?\"staff\":\"\"}function Dt(t){!function(t){if($)try{$.querySelectorAll('.v12av[data-av=\"'+t+'\"]').forEach(function(e){var n=Rt(t);e.classList.toggle(\"ph\",!!n),n?e.style.setProperty(\"background-image\",\"url(\"+n+\")\",\"important\"):e.style.removeProperty(\"background-image\"),e.textContent=n?\"\":$t(e.getAttribute(\"data-n\"))})}catch(t){}}(t),P.slice().forEach(function(e){try{e(t)}catch(t){}})}function Rt(t){if(\"string\"!=typeof t||!z.test(t))return\"\";if(t===jt())return Ot();var e=O[t];return(!e||ot()-(e.t||0)>18e5)&&function(t){H[t]||I.indexOf(t)>=0||(I.push(t),Vt())}(t),e&&e.i&&e.ok?(e.u=ot(),Bt(t)?\"\":e.i):\"\"}function Vt(){for(;B<8&&I.length;)(function(t){B++,H[t]=1;var e=!1,n=null,a=0,r=function(r,i){if(!e){e=!0,B--,delete H[t],clearTimeout(a);try{n&&n()}catch(t){}if(i){var o=O[t];o?o.t=ot()-15e5:O[t]={t:ot()-15e5,u:ot()}}else qt(t,r);Vt()}};u.ready(function(i){if(!e){if(!i)return r(null,!0);n=u.on(C+t,function(t){r(t)}),a=setTimeout(function(){r(null)},9e3)}})})(I.shift())}function qt(t,e){var n=O[t]||{},a={t:ot(),u:n.u||ot()};if(e&&Nt(e.i)&&(a.i=e.i,a.h=function(t){var e=2166136261;t=String(t||\"\");for(var n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return(e>>>0).toString(36)}(e.i),a.n=st(e.n)||\"\",a.ok=n.i===e.i&&n.ok?1:0),O[t]=a,Pt(),a.i&&!a.ok){var r=new Image;r.onload=function(){try{var e=O[t];if(!e||e.i!==a.i)return;r.naturalWidth>0&&r.naturalWidth<=256&&r.naturalHeight>0&&r.naturalHeight<=256?(e.ok=1,Pt(),Dt(t)):(delete e.i,Pt())}catch(t){}},r.onerror=function(){try{var e=O[t];e&&e.i===a.i&&(delete e.i,Pt())}catch(t){}},r.src=a.i}else(n.i||\"\")!==(a.i||\"\")&&Dt(t)}function Jt(){var t=Ot();u.ready(function(e){e&&(t?u.pub(C+jt(),{v:1,n:ut(),i:t,ts:ot()},!0):u.pub(C+jt(),{v:1,x:1,ts:ot()},!0))})}function Ft(e,n){try{var a=t.crypto&&t.crypto.subtle;if(!a)return Promise.resolve(!1);for(var r=String(n).replace(/-/g,\"+\").replace(/_/g,\"/\");r.length%4;)r+=\"=\";for(var i=atob(r),o=new Uint8Array(i.length),s=0;s<i.length;s++)o[s]=i.charCodeAt(s);return(F?Promise.resolve(F):a.importKey(\"jwk\",J,{name:\"ECDSA\",namedCurve:\"P-256\"},!1,[\"verify\"]).then(function(t){return F=t,t})).then(function(t){return a.verify({name:\"ECDSA\",hash:{name:\"SHA-256\"}},t,o,(new TextEncoder).encode(e))}).catch(function(){return!1})}catch(t){return Promise.resolve(!1)}}function Gt(t,e){var n;try{n=JSON.parse(t.t)}catch(t){return}if(n&&\"avhide\"===n.a&&Array.isArray(n.l)&&+n.ts>0)if(V&&V.ts>=+n.ts)V.ts>+n.ts&&!G&&V.t&&V.s&&(G=!0,setTimeout(function(){u.pub(T,{v:1,t:V.t,s:V.s},!0)},2e3+5e3*Math.random()));else{var a=function(){at(\"vx12SH\",V={t:t.t,s:t.s,ts:+n.ts,l:n.l.filter(function(t){return\"string\"==typeof t&&t.length<24}).slice(-400)}),It(),function(){for(var t in O)Dt(t);Dt(jt())}()};e?a():Ft(t.t,t.s).then(function(t){t&&a()})}}function Wt(){try{return!!(t.vx8IsStaff&&t.vx8IsStaff()&&t.vx8StaffSign)}catch(t){return!1}}function Ut(e,n){if(!Wt())return rt(\"\ud83d\udd10 Staff only\");var a=O[e]||{},r=(V&&V.l||[]).slice(),i=[\"p:\"+e];a.h&&i.push(\"h:\"+a.h),n?i.forEach(function(t){r.indexOf(t)<0&&r.push(t)}):r=r.filter(function(t){return i.indexOf(t)<0});var o=JSON.stringify({a:\"avhide\",l:r.slice(-400),ts:Math.max(ot(),(V&&V.ts||0)+1)});t.vx8StaffSign(o).then(function(t){var a={v:1,t:o,s:t};Gt(a,!0),u.ready(function(t){if(!t)return rt(\"Offline \u2014 try again\");u.pub(T,a,!0),n&&u.pub(A+e,null,!0),rt(n?\"\ud83d\udee1 Photo hidden for everyone\":\"\ud83d\udee1 Photo visible again\")})}).catch(function(){rt(\"\ud83d\udd10 Staff key needed\")})}function $t(t){var e=String(t||\"?\").trim().split(/\\s+/);return((Array.from(e[0]||\"?\")[0]||\"?\")+(e[1]&&Array.from(e[1])[0]||\"\")).toUpperCase()}function Yt(t,e,n){var a=t?Rt(t):\"\",r=U[zt(String(e||\"\").toLowerCase())%8];return'<span class=\"v12av'+(n?\" \"+n:\"\")+(a?\" ph\":\"\")+'\"'+(t?' data-av=\"'+nt(t)+'\"':\"\")+' data-n=\"'+nt(e)+'\" style=\"--a1:'+r[0]+\";--a2:\"+r[1]+(a?\";background-image:url(\"+a+\")!important\":\"\")+'\">'+(a?\"\":nt($t(e)))+\"</span>\"}function Kt(){var t=$&&et(\".v9snd\",$);t&&(t.textContent=vt()?\"\ud83d\udd0a\":\"\ud83d\udd07\")}function Qt(){var t=$&&et(\".v9me\",$);t&&(t.innerHTML=(Ot()?Yt(jt(),ut(),\"xs\"):\"<span>\ud83d\udc64</span>\")+\"<em>\"+nt(ut()||\"Name\")+\"</em>\");try{var e=et(\".v12hi\",$);e&&(e.outerHTML=Xt())}catch(t){}}function Xt(){var t=ut();return'<div class=\"v12hi\">'+Yt(t?jt():\"\",t||\"Player\",\"md me\")+'<div class=\"v12ht\">Hi <b>'+nt(t||\"player\")+\"</b>\"+lt()+\" \ud83d\udc4b<small>\"+(Ot()?\"Your photo shows to other players\":\"Add a photo so friends can see you\")+\"</small></div>\"+(ct()?\"\":'<button type=\"button\" class=\"v26login\" data-v26login=\"1\">\ud83d\udd10 Login with your VDJ ID</button>')+'<button type=\"button\" class=\"v12mp\" data-prof=\"1\">\ud83d\udc64 My Profile</button></div>'}function Zt(t,n){if($&&\"string\"==typeof t&&z.test(t)){if(t===jt())return te(!1);var a=et(\".v12menu\",$);a&&a.remove(),n=st(n)||O[t]&&O[t].n||\"Player\";var r=O[t]||{},i=Bt(t),o=Wt(),s=at(\"vx12Rep\")||{},c=e.createElement(\"div\");c.className=\"v9modal v12menu\";var l=!i&&r.i&&r.ok?'<span class=\"v12av xl ph\" style=\"background-image:url('+r.i+')!important\"></span>':Yt(\"\",n,\"xl\");c.innerHTML='<div class=\"v9box\">'+l+\"<b>\"+nt(n)+\"</b><small>\"+(\"staff\"===i?\"\ud83d\udee1 Hidden by staff for everyone\":\"me\"===i?\"\ud83d\ude48 You hid this photo on your phone\":r.i?\"Not OK? Hide it on your phone or report it to staff.\":\"This player has no photo\")+\"</small>\"+(r.i||\"me\"===i?\"me\"===i?'<button type=\"button\" class=\"v9go\" data-x=\"show\">\ud83d\udc41 Show photo again</button>':i?\"\":'<button type=\"button\" class=\"v9go v12red\" data-x=\"hide\">\ud83d\ude48 Hide this photo</button>':\"\")+(r.i&&\"staff\"!==i?'<button type=\"button\" class=\"v12b2\" data-x=\"rep\"'+(s[t]?\" disabled\":\"\")+\">\"+(s[t]?\"\ud83d\udea9 Reported \u2014 thank you\":\"\ud83d\udea9 Report bad photo to staff\")+\"</button>\":\"\")+(o&&(r.i||\"staff\"===i)?q[\"p:\"+t]?'<button type=\"button\" class=\"v12b2 st\" data-x=\"sunhide\">\ud83d\udee1 Staff: show again for everyone</button>':'<button type=\"button\" class=\"v12b2 st\" data-x=\"shide\">\ud83d\udee1 Staff: hide for everyone</button>':\"\")+'<button type=\"button\" class=\"v9cancel\" data-x=\"x\">Close</button></div>',$.appendChild(c),c.addEventListener(\"click\",it(function(e){if(e.target===c)return c.remove();var a=e.target.closest&&e.target.closest(\"[data-x]\");if(a&&!a.disabled){var r=a.getAttribute(\"data-x\");mt(\"tap\"),\"hide\"===r?(R[t]=1,at(\"vx12Hide\",R),Dt(t),rt(\"\ud83d\ude48 Photo hidden on your phone\")):\"show\"===r?(delete R[t],at(\"vx12Hide\",R),Dt(t)):\"rep\"===r?(s[t]=ot(),at(\"vx12Rep\",s),R[t]=1,at(\"vx12Hide\",R),Dt(t),u.ready(function(e){e&&u.pub(A+t,{v:1,n,by:ut(),ts:ot()},!0)}),rt(\"\ud83d\udea9 Reported to staff \u00b7 hidden on your phone\")):\"shide\"===r?Ut(t,!0):\"sunhide\"===r&&Ut(t,!1),c.remove()}}))}}function te(a,r){var i=et(\".v12prof\",$);i&&i.remove();var o=e.createElement(\"div\");o.className=\"v9modal v12prof\";var s=ut()||function(){try{return st(n.myName&&n.myName()||t.fcMyName||\"\")}catch(t){return\"\"}}()||\"\",c=Ot(),l=!1,d=[\"Player\"+(100+Math.floor(900*Math.random())),\"Gamer_\"+[\"KTM\",\"PKR\",\"BRT\",\"Nepal\",\"Dubai\"][Math.floor(5*Math.random())]+(10+Math.floor(90*Math.random()))];o.innerHTML='<div class=\"v9box\"><div class=\"v12pic\"><button type=\"button\" class=\"v12big\" data-x=\"pick\" aria-label=\"Add your photo\"></button><span class=\"v12cam\">\ud83d\udcf7</span></div><b>'+(a?\"Welcome! Make your player card\":\"My Profile\")+'</b><small>Your name and photo show on the leaderboards and in Ludo &amp; 8 Ball rooms. Family-friendly only.</small><div class=\"v12acts\"></div>'+(ct()?'<div class=\"v26acct\">'+nt(ct().n)+lt()+'<small>Your VDJ ID name is used in every game</small></div><input class=\"v12name\" type=\"hidden\" value=\"'+nt(s)+'\"/>':'<button type=\"button\" class=\"v26login\" data-v26login=\"1\">\ud83d\udd10 Login with your VDJ ID</button><small class=\"v26or\">or play as guest:</small><input class=\"v12name\" maxlength=\"16\" placeholder=\"Your name\" autocomplete=\"nickname\" value=\"'+nt(s)+'\"/>')+'<div class=\"v9sug\">'+d.map(function(t){return'<button type=\"button\" class=\"v9chip\">'+t+\"</button>\"}).join(\"\")+'</div><div class=\"v9err\"></div><button type=\"button\" class=\"v9go\" data-x=\"save\">'+(a?\"Let's play \u25b6\":\"Save \u2713\")+\"</button>\"+(a?\"\":'<button type=\"button\" class=\"v9cancel\" data-x=\"x\">Cancel</button>')+'<div class=\"v12priv\">\ud83d\udd12 Your photo is shrunk to a tiny picture on this phone and shared only with other players through the game relay. Tap anyone\\'s photo to hide or report it.'+(Wt()?' \u00b7 <a data-x=\"reps\">\ud83d\udee1 Reported photos</a>':\"\")+'</div><input type=\"file\" accept=\"image/*\" class=\"v12file\" tabindex=\"-1\" aria-hidden=\"true\"></div>',$.appendChild(o);var v=et(\".v12name\",o),f=et(\".v9err\",o),h=et(\".v12file\",o),p=et(\".v12acts\",o),g=et(\".v12big\",o),y=function(){var t=v.value.trim()||s||\"?\",e=U[zt(t.toLowerCase())%8];g.style.cssText=c?\"background-image:url(\"+c+\")!important;background-size:cover!important\":\"background-image:linear-gradient(135deg,\"+e[0]+\",\"+e[1]+\")!important\",g.textContent=c?\"\":$t(t),g.classList.toggle(\"ph\",!!c),p.innerHTML=c?'<button type=\"button\" class=\"v12add\" data-x=\"pick\">\ud83d\udd04 Change photo</button><button type=\"button\" class=\"v12rm\" data-x=\"rm\">\ud83d\uddd1 Remove</button>':l?'<button type=\"button\" class=\"v12add sm\" data-x=\"pick\">\ud83d\udcf8 Add photo (optional)</button>':'<button type=\"button\" class=\"v12add\" data-x=\"pick\">\ud83d\udcf8 Add your photo</button>'+(a?'<button type=\"button\" class=\"v12rm\" data-x=\"skip\">Skip</button>':\"\")};y(),v.addEventListener(\"input\",function(){c||y()}),h.addEventListener(\"change\",it(function(){var n=h.files&&h.files[0];if(h.value=\"\",n)return/^image\\//.test(n.type||\"image/\")?void function(n,a){var r=\"\";try{r=URL.createObjectURL(n)}catch(t){return a(\"\")}var i=new Image;i.onerror=function(){try{URL.revokeObjectURL(r)}catch(t){}rt(\"Could not open that photo \u2014 try another one\"),a(\"\")},i.onload=it(function(){try{URL.revokeObjectURL(r)}catch(t){}var n=i.naturalWidth,o=i.naturalHeight;if(!n||!o)return i.onerror();var s=Math.min(1,720/Math.max(n,o)),c=e.createElement(\"canvas\");c.width=Math.max(1,Math.round(n*s)),c.height=Math.max(1,Math.round(o*s)),c.getContext(\"2d\").drawImage(i,0,0,c.width,c.height);var l=240,u=Math.min(2,t.devicePixelRatio||1),d=Math.max(l/c.width,l/c.height),v=1,f=0,h=0,p=e.createElement(\"div\");p.className=\"v9modal v12crop\",p.innerHTML='<div class=\"v9box\"><b>Move &amp; zoom</b><small>Drag the photo, pinch or use the slider to zoom.</small><div class=\"v12stage\"><canvas width=\"'+Math.round(l*u)+'\" height=\"'+Math.round(l*u)+'\"></canvas><i class=\"v12ring\"></i></div><div class=\"v12zr\"><span>\u2796</span><input type=\"range\" class=\"v12zoom\" min=\"100\" max=\"400\" step=\"1\" value=\"100\" aria-label=\"Zoom\"><span>\u2795</span></div><button type=\"button\" class=\"v9go\" data-x=\"ok\">Use this photo \u2713</button><button type=\"button\" class=\"v9cancel\" data-x=\"x\">Cancel</button></div>',$.appendChild(p);var m=et(\"canvas\",p),g=m.getContext(\"2d\"),b=et(\".v12zoom\",p),y={},x=0,k=1,w=0,L=function(){var t=c.width*d*v,e=c.height*d*v,n=Math.max(0,(t-l)/2),a=Math.max(0,(e-l)/2);f=Math.max(-n,Math.min(n,f)),h=Math.max(-a,Math.min(a,h))},_=function(t,e){var n=e/l,a=c.width*d*v*n,r=c.height*d*v*n;t.fillStyle=\"#16213f\",t.fillRect(0,0,e,e),t.imageSmoothingEnabled=!0;try{t.imageSmoothingQuality=\"high\"}catch(t){}t.drawImage(c,e/2-a/2+f*n,e/2-r/2+h*n,a,r)},S=function(){w=0,g.setTransform(1,0,0,1,0,0),_(g,m.width)},M=function(){w||(w=requestAnimationFrame(S))},E=function(t){v=Math.max(1,Math.min(4,t)),b.value=Math.round(100*v),L(),M()};S(),b.addEventListener(\"input\",function(){E(+b.value/100)}),m.style.touchAction=\"none\";var C=function(){var t=Object.keys(y).map(function(t){return y[t]});return t.length<2?0:Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)};m.addEventListener(\"pointerdown\",function(t){try{m.setPointerCapture(t.pointerId)}catch(t){}y[t.pointerId]={x:t.clientX,y:t.clientY},2===Object.keys(y).length&&(x=C(),k=v),t.preventDefault()}),m.addEventListener(\"pointermove\",function(t){var e=y[t.pointerId];if(e){var n=Object.keys(y).length;if(1===n){var a=m.getBoundingClientRect(),r=l/(a.width||l);f+=(t.clientX-e.x)*r,h+=(t.clientY-e.y)*r,L(),M()}e.x=t.clientX,e.y=t.clientY,2===n&&x>0&&E(k*C()/x),t.preventDefault()}});var T=function(t){delete y[t.pointerId],Object.keys(y).length<2&&(x=0)};m.addEventListener(\"pointerup\",T),m.addEventListener(\"pointercancel\",T),m.addEventListener(\"wheel\",function(t){t.preventDefault(),E(v*(t.deltaY<0?1.08:.93))},{passive:!1}),p.addEventListener(\"click\",it(function(t){var n=t.target.closest&&t.target.closest(\"[data-x]\");if(n){if(\"x\"===n.getAttribute(\"data-x\"))return p.remove(),a(\"\");for(var r=\"\",i=[96,80,64],o=0;o<i.length&&!r;o++){var s=e.createElement(\"canvas\");s.width=s.height=i[o],_(s.getContext(\"2d\"),i[o]);for(var c=[.82,.72,.62,.52,.42,.34],l=0;l<c.length;l++){var u=\"\";try{u=s.toDataURL(\"image/webp\",c[l])}catch(t){}if(0!==u.indexOf(\"data:image/webp\"))try{u=s.toDataURL(\"image/jpeg\",c[l])}catch(t){u=\"\"}if(Nt(u)&&(r=u,u.length<=8200))break}}p.remove(),r||rt(\"Could not shrink that photo \u2014 try another one\"),a(r)}}))}),i.src=r}(n,function(t){t&&(c=t,mt(\"good\"),y())}):rt(\"Please choose a photo\")}));var w=function(){var t=v.value;if(!dt(t))return f.textContent=t.trim().length<2?\"Please type at least 2 letters\":\"Please choose another name\",mt(\"bad\"),void v.focus();c!==Ot()&&function(t){if(t&&!Nt(t))return!1;at(\"vx12Me\",t?{i:t,t:ot()}:null),Jt(),Qt(),Dt(jt());try{var e=ut();e&&m.forEach(function(t){if(t.lb&&x[t.id]){var n=Mt(x[t.id],e);if(n){var a=Ht();(n.a||\"\")!==a&&(a?n.a=a:delete n.a,Lt(),u.ready(function(e){e&&u.pub(b+t.id,{b:x[t.id],v:1},!0)}))}}})}catch(t){}}(c),at(\"vx12Nudge\",9),mt(\"good\"),o.remove();try{k&&m.forEach(function(t){if(t.lb){var e=wt(t.id);e&&_t(t.id,e)}})}catch(t){}r?r():K||ce()};o.addEventListener(\"click\",it(function(t){var n=t.target.closest&&t.target.closest(\".v9chip\");if(n)return v.value=n.textContent,mt(\"tap\"),void(c||y());var a=t.target.closest&&t.target.closest(\"[data-x]\");if(a){var r=a.getAttribute(\"data-x\");if(\"pick\"===r){mt(\"tap\");try{h.click()}catch(t){}}else if(\"rm\"===r)mt(\"tap\"),c=\"\",y();else if(\"skip\"===r){mt(\"tap\"),l=!0,y();try{v.focus()}catch(t){}}else\"save\"===r?w():\"reps\"===r?function(){var t=e.createElement(\"div\");t.className=\"v9modal v12menu\",$.appendChild(t);var n={},a=null,r=function(){var e=Object.keys(n);t.innerHTML='<div class=\"v9box\"><b>\ud83d\udee1 Reported photos</b><small>Reports come from players. Hiding works on every phone that opens the games.</small><div class=\"v12reps\">'+(e.length?e.map(function(t){var e=n[t];return'<div class=\"v12rep\">'+Yt(t,e.n,\"md\")+\"<span>\"+nt(e.n||t)+\"<small>by \"+nt(e.by||\"?\")+'</small></span><button type=\"button\" class=\"v12b2 st\" data-h=\"'+nt(t)+'\">'+(q[\"p:\"+t]?\"Hidden \u2713\":\"Hide\")+\"</button></div>\"}).join(\"\"):'<div class=\"v9lbe\">No reports right now \u2705</div>')+'</div><button type=\"button\" class=\"v9cancel\" data-x=\"x\">Close</button></div>'};r(),a=u.on(A+\"+\",function(t,e){var a=e.slice(A.length);z.test(a)&&(t&&t.v?n[a]={n:st(t.n)||\"Player\",by:st(t.by)||\"\"}:delete n[a],r())}),t.addEventListener(\"click\",it(function(e){var n=e.target.closest&&e.target.closest(\"[data-h]\");if(n){var i=n.getAttribute(\"data-h\");return Rt(i),q[\"p:\"+i]||Ut(i,!0),void setTimeout(r,1500)}if(e.target===t||e.target.closest&&e.target.closest(\"[data-x]\")){try{a()}catch(t){}t.remove()}}))}():\"x\"===r&&o.remove()}})),v.addEventListener(\"keydown\",function(t){\"Enter\"===t.key&&w(),t.stopPropagation()})}function ee(t,e){te(!t,e)}function ne(n){try{if(t.vx7MakeAd)return t.vx7MakeAd(\"vx8-ad v9ad \"+(n||\"\"))}catch(t){}var a=e.createElement(\"div\");return a.className=\"v9ad\",a}function ae(t,e,n){var a=kt(t).slice(0,e||10),r=(ut()||\"\").toLowerCase();return a.length?a.map(function(e,n){var a=e.n.toLowerCase()===r,i=a?Ht():e.a||\"\";return'<div class=\"v9lr'+(a?\" me\":\"\")+'\"><i>'+([\"\ud83e\udd47\",\"\ud83e\udd48\",\"\ud83e\udd49\"][n]||n+1)+\"</i>\"+Yt(i,e.n,\"sm\")+\"<span>\"+nt(e.n)+\"</span><b>\"+nt(yt(t,e.s))+\"</b></div>\"}).join(\"\"):'<div class=\"v9lbe\">No scores yet \u2014 be the first! \ud83c\udfc1</div>'}function re(){var t=$&&et(\".v9lbh\",$);if(t){var e=m.filter(function(t){return t.lb});t.innerHTML='<div class=\"v9tabs\">'+e.map(function(t){return'<button type=\"button\" data-lbt=\"'+t.id+'\" class=\"'+(t.id===tt?\"on\":\"\")+'\">'+t.i+\" \"+nt(t.n)+\"</button>\"}).join(\"\")+'</div><div class=\"v9lb\">'+ae(tt,10)+'</div><div class=\"v9net\">'+(u.ok()?\"\ud83d\udfe2 Live leaderboard \u00b7 shared with all visitors\":\"\ud83d\udfe1 Offline \u2014 showing scores saved on this phone\")+\"</div>\"}}function ie(t){return a+\"th-\"+t.id+\".webp?v=\"+r}function oe(t){return function(t,e){try{if(!e)return e;var n=(-(7*t.id.length+t.id.charCodeAt(0))%9*.37).toFixed(2);return e=e.replace('class=\"gc ','class=\"gc v29t v29m-'+xe[ke(t)]+\" \").replace('style=\"--c1:','style=\"--d:'+n+\"s;--c1:\"),e=(e=\"LIVE\"===t.hot?e.replace(/<span class=\"hot[^\"]*\">LIVE<\\/span>/,\"\"):e).indexOf('<span class=\"v11im\">')>=0?e.replace('<span class=\"v11im\">','<span class=\"v11im\">'+Se+Me):e.indexOf('<span class=\"v11hi\">')>=0?e.replace('<span class=\"v11hi\">','<span class=\"v11hi\">'+Se+Me):e.replace(\"<b>\",Se+\"<b>\")}catch(t){return e}}(t,function(t){var e=wt(t.id),n=t.lb?se(t.id):\"\";return\"top\"===t.cat?'<button class=\"gc v11hero'+(\"ludo\"===t.id?\" v9hero\":\"\")+'\" type=\"button\" data-g=\"'+t.id+'\" style=\"--c1:'+t.c[0]+\";--c2:\"+t.c[1]+'\">'+(t.th?'<span class=\"v11hi\"><img alt=\"\" decoding=\"async\" src=\"'+ie(t)+'\"></span>':\"\")+(t.hot?'<span class=\"hot\">'+t.hot+\"</span>\":\"\")+(t.th?\"\":\"<i>\"+t.i+\"</i>\")+\"<b>\"+nt(t.n)+\"</b><small>\"+nt(t.s)+(e&&t.lb?\" \u00b7 best \"+nt(yt(t.id,e)):\"\")+\"</small>\"+(t.lb?'<em class=\"v9top\">'+n+\"</em>\":\"\")+\"</button>\":t.th||t.old||t.file?'<button class=\"gc v11t\" type=\"button\" data-g=\"'+t.id+'\" style=\"--c1:'+t.c[0]+\";--c2:\"+t.c[1]+'\"><span class=\"v11im\">'+(t.th?'<img alt=\"\" loading=\"lazy\" decoding=\"async\" src=\"'+ie(t)+'\" onerror=\"this.outerHTML=\\'<i>'+nt(t.i)+\"</i>'\\\">\":\"<i>\"+t.i+\"</i>\")+(t.hot?'<span class=\"hot'+(\"NEW\"===t.hot?\" nw\":\"\")+'\">'+t.hot+\"</span>\":\"\")+\"</span><b>\"+nt(t.n)+\"</b>\"+(t.lb?'<em class=\"v9top\">'+(n||(e?\"best \"+nt(yt(t.id,e)):\"\"))+\"</em>\":\"<small>\"+nt(t.s)+\"</small>\")+\"</button>\":void 0}(t))}function se(t){var e=kt(t)[0];return e?\"\ud83d\udc51 \"+nt(e.n)+\" \u00b7 \"+nt(yt(t,e.s)):\"\"}function ce(){var t=K,e=window.__vx42gt||0;de(),Ct();try{t&&e&&Date.now()-e>9e4&&\"function\"==typeof window.vdjAdBreak&&window.vdjAdBreak(\"browse\",\"hub_\"+t)}catch(t){}var n=et(\".gm\",$);$.classList.remove(\"in-game\"),K=\"\",et(\".gtt b\",$).innerHTML=\"\ud83c\udfae Games &amp; Fun\",et(\".gtt small\",$).textContent=\"Free \u00b7 play with real visitors\";var a='<div class=\"ad-top\"></div>'+Xt(),r=+(at(\"vx12Nudge\")||0);ut()&&!Ot()&&(r<3||Z)&&(Z||(Z=1,at(\"vx12Nudge\",r+1)),a+='<div class=\"v12nudge\"><span class=\"v12nc\">\ud83d\udcf8</span><div><b>Add your photo</b><small>Show your face in Ludo, 8 Ball and on the leaderboards.</small></div><button type=\"button\" class=\"v12ny\" data-prof=\"1\">Add</button><button type=\"button\" class=\"v12nx\" aria-label=\"Dismiss\">\u2715</button></div>'),a+='<div class=\"gh\">Tap a game. Top scores are shared live with every visitor and announced in the Fun Club chat.</div>';var i;m.filter(function(t){return\"top\"===t.cat});a+=(i=m.filter(function(t){return\"top\"===t.cat}),'<div class=\"v29s\"><input class=\"v29q\" type=\"search\" autocomplete=\"off\" enterkeyhint=\"search\" aria-label=\"Search games\" placeholder=\"\ud83d\udd0d Search '+m.length+' games\u2026\"><button type=\"button\" class=\"v29lb\" data-cat=\"lb\">\ud83c\udfc6 Top scores</button></div>'+(i.length?'<div class=\"gg v9g1 v11tops\">'+i.map(oe).join(\"\")+\"</div>\":\"\")+'<div class=\"gs v29gs\">\ud83d\udcc1 Game folders <span class=\"v29lv st\"><i></i>LIVE</span></div><div class=\"v29box\">'+(fe?Te(fe,!1):Ee(!1))+'</div><div class=\"gs\" data-sec=\"lb\">\ud83c\udfc6 Leaderboards</div><div class=\"v9lbh\"></div>'),a+='<div class=\"ad-bot\"></div>',n.innerHTML=a,n.scrollTop=0;try{et(\".ad-top\",n).appendChild(ne(\"v9top-ad\")),et(\".ad-bot\",n).appendChild(ne())}catch(t){}try{if(!kt(tt).length){var o=m.filter(function(t){return t.lb&&kt(t.id).length})[0];o&&(tt=o.id)}}catch(t){}re(),function(t){try{var e=et(\".v29q\",t);e&&(e.value=he||\"\",e.addEventListener(\"input\",function(){he=e.value;var n=et(\".v29box\",$);n&&(t.classList.toggle(\"v29srch\",!!he.trim()),n.innerHTML=he.trim()?Ae(he):fe?Te(fe,!1):Ee(!0),ze(),Oe())}),e.addEventListener(\"keydown\",function(t){if(t.stopPropagation(),\"Enter\"===t.key)try{e.blur()}catch(t){}})),ze(),Oe()}catch(t){}}(n)}function le(){if($&&!K)try{$.querySelectorAll(\".gc[data-g] .v9top\").forEach(function(t){t.innerHTML=se(t.parentNode.getAttribute(\"data-g\"))}),re()}catch(t){}}function ue(){var t=$&&et(\".v9lbbar\",$);if(t&&K){et(\".v9lbl\",t).innerHTML=ae(K,10);var e=kt(K)[0],n=ut(),a=wt(K),r=St(kt(K),n);et(\".v9lbs\",t).innerHTML=\"\ud83c\udfc6 \"+(e?Yt(e.n.toLowerCase()===(n||\"\").toLowerCase()?Ht():e.a||\"\",e.n,\"xs\")+\" <b>\"+nt(e.n)+\"</b> \"+nt(yt(K,e.s)):\"No record yet\")+\" \u00b7 You: \"+(a?nt(yt(K,a))+(r>=0?\" (#\"+(r+1)+\")\":\"\"):\"\u2014\")+\" <u>Top 10 \u25be</u>\"}}function de(){try{Y&&Y.stop&&Y.stop()}catch(t){}Y=null,P.length=0,K&&Et(K)}function ve(s){var c=bt(s);if(c){if(!ut())return ee(!1,function(){ve(s)});de(),$.classList.add(\"in-game\"),K=s,window.__vx42gt=Date.now(),et(\".gtt b\",$).textContent=c.i+\" \"+c.n,et(\".gtt small\",$).textContent=c.s;var l=et(\".gm\",$);l.innerHTML='<div class=\"v9adtop\"></div><div class=\"gv\"></div>'+(c.lb?'<div class=\"v9lbbar\"><div class=\"v9lbs\"></div><div class=\"v9lbl\"></div></div>':\"\"),l.scrollTop=0;try{et(\".v9adtop\",l).appendChild(ne(\"v9game-ad\"))}catch(t){}ue();var d=et(\".gv\",l);if(c.old){var v=n.IMPL||{};try{Y=v[s](d)||{}}catch(t){d.innerHTML='<div class=\"gh\">Could not start this game.</div>'}}else d.innerHTML='<div class=\"v9load\"><i></i>Loading '+nt(c.n)+\"\u2026</div>\",function(n,i){if(t.vx9G&&t.vx9G[n])return i(!0);if(X[n])X[n].push(i);else{X[n]=[i];var o=e.createElement(\"script\");o.async=!0,o.src=a+\"g9-\"+n+\".js?v=\"+r;var s=function(t){var e=X[n]||[];delete X[n],e.forEach(function(e){try{e(t)}catch(t){}})};o.onload=function(){s(!(!t.vx9G||!t.vx9G[n]))},o.onerror=function(){try{o.remove()}catch(t){}s(!1)},e.body.appendChild(o)}}(s,function(n){if(K===s)if(n){d.innerHTML=\"\";var a=e.createElement(\"div\"),r=e.createElement(\"div\");a.className=\"v9sh\",a.style.cssText=\"width:100%;display:block\",d.appendChild(a),r.style.cssText='width:100%;color:#e8eefc;font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;font-size:15px;line-height:1.35';try{var l=a.attachShadow({mode:\"open\"}),v=e.createElement(\"style\");v.textContent=\":host{display:block;width:100%}*{box-sizing:border-box}button{font-family:inherit}\",l.appendChild(v),l.appendChild(r)}catch(t){a.appendChild(r)}try{Y=t.vx9G[s](r,function(e){return{name:function(){return ut()||\"Player\"},best:function(){return wt(e.id)},score:function(t){try{if(!((t=Math.floor(+t))>0))return;if(\"ludo\"!==e.id){var n=at(\"vx8Best\")||{};t>(n[e.id]||0)&&(n[e.id]=t,at(\"vx8Best\",n))}_t(e.id,t),ue()}catch(t){}},snd:mt,toast:rt,vibrate:gt,lite:i,esc:nt,ls:at,net:u,announce:Tt,localLine:At,cleanName:st,SI:o,pool:function(){return(t.__vx8Pool||[]).map(function(t){return t[0]})},refresh:ue,ac:function(){return ft()},sndOn:vt,topic:(g?\"neshanrai/vdjg_qa/\":\"neshanrai/vdjg/\")+e.id+\"/\",lb:function(t){try{t(kt(e.id).slice(0,10))}catch(t){}},exit:function(){try{ce()}catch(t){}},setTimeout:function(e,n){return t.setTimeout(e,n)},clearTimeout:function(e){t.clearTimeout(e)},setInterval:function(e,n){return o.call(t,e,n)},clearInterval:function(e){t.clearInterval(e)},staff:{is:Wt,sign:function(e){return t.vx8StaffSign(e)},verify:Ft},av:{pid:jt,mine:Ot,ref:Ht,peek:Rt,ok:function(t){return\"string\"==typeof t&&z.test(t)},menu:it(Zt),on:function(t){return P.push(t),function(){var e=P.indexOf(t);e>=0&&P.splice(e,1)}}},arg:function(){try{var n=t.__vx9Arg;if(n&&n[e.id]){var a=n[e.id];return delete n[e.id],a}}catch(t){}return null}()}}(c))||{}}catch(t){Y=null,d.innerHTML='<div class=\"gh\">Could not start this game.</div>';try{console.warn(\"[VDJ V9]\",t)}catch(t){}}}else{d.innerHTML='<div class=\"gh\">Could not load this game \u2014 check your internet and try again.</div><button class=\"vx8-btn\" type=\"button\">Retry</button>';var f=et(\"button\",d);f&&(f.onclick=function(){ve(s)})}})}}var fe,he,pe,me,ge,be=[[\"board\",\"\ud83c\udfb2\",\"Board & Online\",\"#16a34a\",\"#1d4ed8\",[\"ludo\",\"pool\",\"chess\",\"duo\",\"duet\",\"ttt\",\"rps\"]],[\"action\",\"\u26a1\",\"Action & Racing\",\"#f97316\",\"#be123c\",[\"runner\",\"hill\",\"drive\",\"slither\",\"fruit\",\"jump\",\"snake\",\"flappy\"]],[\"puzzle\",\"\ud83e\udde9\",\"Puzzle & Brain\",\"#8b5cf6\",\"#0284c7\",[\"candy\",\"blocks\",\"words\",\"sudoku\",\"2048\",\"word\",\"memory\",\"quiz\",\"type\"]],[\"casual\",\"\ud83c\udf54\",\"Casual & Pets\",\"#f59e0b\",\"#db2777\",[\"burger\",\"pet\",\"stack\",\"spin\"]],[\"fun\",\"\ud83d\udc98\",\"Fun & Love\",\"#ec4899\",\"#7c3aed\",[\"love\",\"joke\",\"qr\"]],[\"all\",\"\ud83d\udcc2\",\"All games\",\"#0891b2\",\"#4338ca\",null]],ye={top:\"board\",two:\"board\",action:\"action\",puzzle:\"puzzle\",casual:\"casual\",tools:\"fun\"},xe={board:\"tilt\",action:\"dash\",puzzle:\"pop\",casual:\"bob\",fun:\"beat\"};function ke(t){for(var e=0;e<be.length-1;e++)if(be[e][5].indexOf(t.id)>=0)return be[e][0];return ye[t.cat]||\"fun\"}function we(t){for(var e=0;e<be.length;e++)if(be[e][0]===t)return be[e];return null}function Le(t){return\"all\"===t?m.slice():m.filter(function(e){return ke(e)===t})}function _e(){try{return!(!t.matchMedia||!t.matchMedia(\"(prefers-reduced-motion: reduce)\").matches)}catch(t){return!1}}var Se='<span class=\"v29lv\"><i></i>LIVE</span>',Me='<span class=\"v29sp\" aria-hidden=\"true\"><i>\u2726</i><i>\u2726</i><i>\u2727</i></span>';function Ee(t){return'<div class=\"v29fold'+(t?\" v29in\":\"\")+'\">'+be.map(function(t,e){var n=Le(t[0]);if(!n.length)return\"\";var a=n.map(function(t){return t.id});return'<button type=\"button\" class=\"v29f\" data-f=\"'+t[0]+'\"'+(a.length>4?' data-ids=\"'+a.join(\",\")+'\" data-k=\"4\"':\"\")+' style=\"--i:'+e+\";--c1:\"+t[3]+\";--c2:\"+t[4]+'\"><span class=\"v29col\">'+[0,1,2,3].map(function(t){return function(t){return t?\"<span>\"+(t.th?'<img alt=\"\" loading=\"lazy\" decoding=\"async\" src=\"'+ie(t)+'\">':\"<i>\"+t.i+\"</i>\")+\"</span>\":\"<span><i>\u2728</i></span>\"}(n[t])}).join(\"\")+\"</span>\"+Se+\"<b>\"+t[1]+\" \"+nt(t[2])+\"</b><small>\"+n.length+\" games \u00b7 tap to open</small></button>\"}).join(\"\")+\"</div>\"}function Ce(t){return'<div class=\"gg v11g v29fg\">'+t.map(function(t,e){return oe(t).replace('style=\"','style=\"--i:'+Math.min(e,14)+\";\")}).join(\"\")+\"</div>\"}function Te(t,e){var n,a=we(t);if(!a)return Ee(e);if(\"all\"===t){n=be.slice(0,-1).map(function(t){var e=Le(t[0]);return e.length?'<div class=\"gs\">'+t[1]+\" \"+nt(t[2])+\"</div>\"+Ce(e):\"\"}).join(\"\")}else n=Ce(Le(t));return'<div class=\"v29fv'+(e?\" v29in\":\"\")+'\" style=\"--c1:'+a[3]+\";--c2:\"+a[4]+'\"><div class=\"v29fh\"><button type=\"button\" class=\"v29bk\" data-v29back=\"1\">\u2039 Folders</button><div class=\"v29ft\"><b>'+a[1]+\" \"+nt(a[2])+\"</b><small>\"+Le(t).length+' games \u00b7 tap one to play</small></div><span class=\"v29lv st\"><i></i>LIVE</span></div>'+n+\"</div>\"}function Ae(t){var e=String(t||\"\").toLowerCase().trim();if(!e)return\"\";var n=m.filter(function(t){return(t.n+\" \"+t.id).toLowerCase().indexOf(e)>=0});return n.length||(n=m.filter(function(t){var n=we(ke(t));return(t.s+\" \"+(n?n[2]:\"\")).toLowerCase().indexOf(e)>=0})),'<div class=\"v29fv v29in\" style=\"--c1:#0891b2;--c2:#4338ca\"><div class=\"v29fh\"><button type=\"button\" class=\"v29bk\" data-v29back=\"1\">\u2039 Folders</button><div class=\"v29ft\"><b>\ud83d\udd0d \u201c'+nt(t)+\"\u201d</b><small>\"+n.length+\" found</small></div></div>\"+(n.length?Ce(n):'<div class=\"v9lbe\">No game found \u2014 try another word \ud83d\ude42</div>')+\"</div>\"}function ze(){try{pe&&pe.disconnect()}catch(t){}pe=null;var e=$?$.querySelectorAll(\".gm .v29t,.gm .v29f\"):[];if(\"IntersectionObserver\"in t){pe=new IntersectionObserver(function(t){t.forEach(function(t){t.target.classList.toggle(\"v29on\",t.isIntersecting)})},{root:null,rootMargin:\"30px 0px\"});for(var n=0;n<e.length;n++)pe.observe(e[n])}else for(var a=0;a<e.length;a++)e[a].classList.add(\"v29on\")}function Ne(t){if(!t&&fe&&history.state&&history.state.vx29f)try{return void history.back()}catch(t){}var e=$&&et(\".v29box\",$);if(fe=null,he&&!t){he=\"\";var n=et(\".v29q\",$);n&&(n.value=\"\");var a=et(\".gm\",$);a&&a.classList.remove(\"v29srch\")}if(e){e.innerHTML=he?Ae(he):Ee(!0),ze(),Oe();try{var r=et(\".gm\",$).getBoundingClientRect();e.getBoundingClientRect().top<r.top&&e.scrollIntoView({block:\"start\"})}catch(t){}}}function je(t){var e=t.target.closest&&t.target.closest(\".v29f[data-f]\");return e?(mt(\"pop\"),function(t,e){var n=et(\".v29box\",$);if(n){var a=e.getBoundingClientRect(),r=n.getBoundingClientRect();fe=t,n.innerHTML=Te(t,!0);var i=n.firstChild;try{i.style.setProperty(\"--ox\",Math.round(a.left+a.width/2-r.left)+\"px\"),i.style.setProperty(\"--oy\",Math.round(a.top+a.height/2-r.top)+\"px\")}catch(t){}try{history.pushState({vx29f:1},\"\",location.href)}catch(t){}ze();try{var o=et(\".gm\",$).getBoundingClientRect();(r.top<o.top||r.top>o.top+.45*o.height)&&n.scrollIntoView({behavior:_e()?\"auto\":\"smooth\",block:\"start\"})}catch(t){}}}(e.getAttribute(\"data-f\"),e),!0):!(!t.target.closest||!t.target.closest(\"[data-v29back]\"))&&(mt(\"tap\"),Ne(),!0)}function Oe(){me||_e()||(me=o.call(t,function(){try{if(!$||!$.classList.contains(\"on\")||K||fe||he||!$.querySelector(\".v29f\"))return clearInterval(me),void(me=0);if(e.hidden)return;var t=$.querySelectorAll(\".v29f.v29on[data-ids]\");if(!t.length)return;var n=t[(ge=(ge||0)+1)%t.length],a=n.getAttribute(\"data-ids\").split(\",\"),r=+n.getAttribute(\"data-k\")||4,i=bt(a[r%a.length]),o=n.querySelectorAll(\".v29col>span\")[r%4];if(n.setAttribute(\"data-k\",r+1),!i||!i.th||!o)return;var s=new Image;s.decoding=\"async\",s.onload=function(){try{o.innerHTML='<img alt=\"\" src=\"'+s.src+'\">',o.classList.remove(\"v29sw\"),o.offsetWidth,o.classList.add(\"v29sw\")}catch(t){}},s.src=ie(i)}catch(t){}},1500))}function He(a){fe=null,he=\"\",function(){if($)return $;window.addEventListener(\"popstate\",function(){try{if(!$||!$.classList.contains(\"on\"))return;if(K)return void ce();fe&&Ne(!0)}catch(t){}});var t=e.getElementById(\"vx8G\");if(t)try{t.remove()}catch(t){}($=e.createElement(\"div\")).id=\"vx8G\",$.className=\"vx9 notranslate-no\",$.setAttribute(\"role\",\"dialog\"),$.setAttribute(\"aria-label\",\"Games and Fun\"),$.innerHTML='<div class=\"gt\"><button class=\"gb\" type=\"button\" aria-label=\"Back\">\u2039 Back</button><div class=\"gtt\"><b>\ud83c\udfae Games &amp; Fun</b><small>Free \u00b7 play with real visitors</small></div><button class=\"v9me\" type=\"button\" aria-label=\"Player name\"></button><button class=\"v9snd\" type=\"button\" aria-label=\"Sound\"></button><button class=\"gx\" type=\"button\" aria-label=\"Close\">\u2715</button></div><div class=\"gm\"></div>',e.body.appendChild($),et(\".gx\",$).addEventListener(\"click\",function(){Ie()}),et(\".gb\",$).addEventListener(\"click\",function(){mt(\"tap\"),K||!fe&&!he?ce():Ne()}),et(\".v9me\",$).addEventListener(\"click\",function(){mt(\"tap\"),te(!1)}),et(\".v9snd\",$).addEventListener(\"click\",function(){at(\"vx8Sound\",!vt()),Kt(),mt(\"tap\");try{var t=n.SND&&n.SND();t&&t.set&&t.set(vt())}catch(t){}}),et(\".gm\",$).addEventListener(\"click\",it(function(t){if(!je(t)){var e=t.target.closest&&t.target.closest(\".gc[data-g]\");if(e)return mt(\"pop\"),void ve(e.getAttribute(\"data-g\"));if(t.target.closest&&t.target.closest(\"[data-prof]\"))return mt(\"tap\"),void te(!1);var n=t.target.closest&&t.target.closest(\".v12nx\");if(n){mt(\"tap\"),at(\"vx12Nudge\",9);var a=n.closest(\".v12nudge\");a&&a.remove()}else{var r=t.target.closest&&t.target.closest(\".v9lr .v12av[data-av]\");if(r)return t.stopPropagation(),mt(\"tap\"),void Zt(r.getAttribute(\"data-av\"),r.getAttribute(\"data-n\"));var i=t.target.closest&&t.target.closest(\"[data-lbt]\");if(i)return mt(\"tap\"),tt=i.getAttribute(\"data-lbt\"),void re();var o=t.target.closest&&t.target.closest(\".v9lbbar\");o&&o.classList.toggle(\"open\");var s=t.target.closest&&t.target.closest(\"[data-cat]\");if(s){mt(\"tap\");var c=$.querySelector('[data-sec=\"'+s.getAttribute(\"data-cat\")+'\"]');if(c)try{c.scrollIntoView({behavior:\"smooth\",block:\"start\"})}catch(t){c.scrollIntoView()}}}}})),Kt(),Qt()}(),$.classList.add(\"on\"),e.documentElement.classList.add(\"vx8-lock\"),ft(),k||(k=!0,u.on(b+\"+\",function(t,e){var n=e.slice(b.length);if(bt(n)&&t&&t.b){var a,r,i=ut(),o=wt(n),s=xt(n,t.b,[]),c=xt(n,s,x[n]||[]);if(i&&o){var l={n:i,s:o,t:(x[n]||[]).reduce(function(t,e){return e.n.toLowerCase()===i.toLowerCase()?e.t:t},ot())};Ht()&&(l.a=Ht()),window.__vx721Me&&window.__vx721Me(l),c=xt(n,c,[l])}x[n]=c,Lt(),a=s,r=c,JSON.stringify(a||[])!==JSON.stringify(r||[])?(clearTimeout(L[n]),L[n]=setTimeout(function(){u.pub(b+n,{b:x[n],v:1},!0)},1500+4e3*Math.random())):clearTimeout(L[n])}}));try{W||(W=!0,u.on(T,function(t){try{t&&t.t&&t.s&&Gt(t,!1)}catch(t){}}),u.ready(function(t){if(t){var e=Ot(),n=!1,a=null;a=u.on(C+jt(),function(t){n||(n=!0,(e?!t||t.i!==e:t&&t.i)&&Jt(),setTimeout(function(){try{a&&a()}catch(t){}},0))}),setTimeout(function(){!n&&e&&Jt();try{a&&a()}catch(t){}},9e3)}}))}catch(t){}u.ready(function(){le(),ue()}),a&&bt(a)?ve(a):ce(),ut()||ee(!1);try{/#games/.test(location.hash)||history.pushState({vx9g:1},\"\",\"#games\")}catch(t){}Q||(Q=function(t){if($&&$.classList.contains(\"on\")){var e=t.target&&t.target.tagName;if(\"Escape\"===t.key){var n=et(\".v9modal\",$);return n?void n.remove():void(K?ce():fe||he?Ne():Ie())}if(\"INPUT\"!==e&&\"TEXTAREA\"!==e&&Y&&Y.key)try{Y.key(t)}catch(t){}}},t.addEventListener(\"keydown\",Q,!0))}function Ie(t){if($){de(),Ct(),K=\"\",$.classList.remove(\"on\"),e.documentElement.classList.remove(\"vx8-lock\"),et(\".gm\",$).innerHTML=\"\";var n=et(\".v9modal\",$);if(n&&n.remove(),!t)try{/#games/.test(location.hash)&&history.go(history.state&&history.state.vx29f?-2:-1)}catch(t){}}}}(),function(){var t=window;if(!t.__vx28Score){var e={};try{e=JSON.parse(localStorage.getItem(\"vx28sc\")||\"{}\")||{}}catch(t){}t.__vx28Score=function(n,a){try{a=Math.floor(+a);var r=localStorage.getItem(\"vx24tok\");if(!r||!(a>0)||(e[n]||0)>=a)return;e[n]=a;try{localStorage.setItem(\"vx28sc\",JSON.stringify(e))}catch(t){}var i=(t.__vx24Base||\"https://vdjneshan-media.sites.tab.bot/m/\").replace(/\\/m\\/?$/,\"\");fetch(i+\"/chat/api/score\",{method:\"POST\",headers:{\"Content-Type\":\"application/json\",Authorization:\"Bearer \"+r},body:JSON.stringify({g:String(n),s:a}),keepalive:!0}).then(function(t){return t.json()}).then(function(e){if(e&&e.announced&&t.vx8Toast)try{t.vx8Toast(\"\ud83c\udfc6 Announced in Fun Club!\")}catch(t){}}).catch(function(){delete e[n]})}catch(t){}}}}(),function(){\"use strict\";var t=window;if(!t.vdjAdBreak){var e=null,n=0,a=[],r=0,i=0,o=0;t.vdjAdBreak=function(n,a,r,d){var v=0,f=function(){if(!v){v=1;try{d&&d.resume&&d.resume()}catch(t){}try{r&&r()}catch(t){try{console.warn(\"[VDJ ads]\",t)}catch(t){}}}};if(s())return f();if(!e)return c(function(){}),f();if(!l(e))return f();var h=+e.minGapMs||12e4;if(Date.now()-i<h||o>=(+e.maxPerVisit||6))return f();u(),i=Date.now();var p=setTimeout(f,+e.safetyMs||45e3);try{t.adBreak({type:\"browse\"===n?\"browse\":\"next\",name:String(a||\"break\").replace(/[^a-z0-9_]/gi,\"_\").slice(0,40),beforeAd:function(){o++;try{d&&d.pause&&d.pause()}catch(t){}},afterAd:function(){try{d&&d.resume&&d.resume()}catch(t){}},adBreakDone:function(){clearTimeout(p),f()}})}catch(t){clearTimeout(p),f()}},t.vdjAdReward=function(e){!s()&&e&&c(function(n){if(l(n)&&!0===n.rewarded){u();try{t.adBreak({type:\"reward\",name:String(e.name||\"reward\").replace(/[^a-z0-9_]/gi,\"_\").slice(0,40),beforeAd:function(){try{e.pause&&e.pause()}catch(t){}},afterAd:function(){try{e.resume&&e.resume()}catch(t){}},beforeReward:function(t){try{e.ready&&e.ready(t)}catch(t){}},adDismissed:function(){try{e.dismissed&&e.dismissed()}catch(t){}},adViewed:function(){try{e.granted&&e.granted()}catch(t){}},adBreakDone:function(){try{e.done&&e.done()}catch(t){}}})}catch(t){}}})},t.vdjAdStatus=function(){return{off:s(),cfg:e,inited:r,last:i,shown:o}};try{s()||c(function(){})}catch(t){}}function s(){return!!t.__VDJ_V42_OFF}function c(t){if(e)return t(e);if(a.push(t),!n){n=1;var r=function(t){e=t&&t.ok?t:{ok:!1,h5:!1};var n=a;a=[],n.forEach(function(t){try{t(e)}catch(t){}})};try{var i=new XMLHttpRequest;i.open(\"GET\",\"https://vdjneshan-media.sites.tab.bot/v42/cfg\",!0),i.timeout=5e3,i.onload=function(){var t=null;try{t=JSON.parse(i.responseText)}catch(t){}r(t)},i.onerror=i.ontimeout=function(){r(null)},i.send()}catch(t){r(null)}}}function l(t){return!s()&&!!t&&!0===t.h5&&\"ca-pub-8000689386239000\"===t.client}function u(e){if(!r){r=1,t.adsbygoogle=t.adsbygoogle||[],t.adBreak=t.adBreak||function(e){t.adsbygoogle.push(e)},t.adConfig=t.adConfig||function(e){t.adsbygoogle.push(e)};try{t.adConfig({preloadAdBreaks:\"on\",sound:\"on\"})}catch(t){}}}}(),function(t,e){try{if(t.__vx75L)return;if(t.__vx75L=1,t.addEventListener(\"popstate\",function(e){try{t.__vx75Gate&&t.__vx75Gate(e)&&e.stopImmediatePropagation()}catch(t){}}),t.addEventListener(\"keydown\",function(e){try{t.__vx75Key&&t.__vx75Key(e)&&e.stopImmediatePropagation()}catch(t){}},!0),t.__VDJ_V75_OFF||/[?&]vx75off=(1|all|on|true)(&|,|$)/.test(location.search))return;try{if(\"1\"===localStorage.getItem(\"vx75off\"))return}catch(o){}var n=0,a=0,r=t.__vdjRawST||t.setTimeout;function i(t){if(!n&&t.classList.contains(\"in-game\")){n=1;var a=e.createElement(\"script\");a.async=!0,a.src=\"https://vdjneshan-media.sites.tab.bot/m/vx75.js?v=75.0\",a.onerror=function(){try{a.remove()}catch(t){}},(e.body||e.documentElement).appendChild(a)}}!function t(){var o=e.getElementById(\"vx8G\");if(o){var s=new MutationObserver(function(){i(o),n&&s.disconnect()});return s.observe(o,{attributes:!0,attributeFilter:[\"class\"]}),i(o),void(n&&s.disconnect())}++a<120&&r(t,500)}()}catch(s){}}(window,document);", "vx69l.js": "/*! (c) 2026 Vdjneshan - https://neshanrai.blogspot.com - protected build */\n!function(t){var e=\"\";try{e=String(t.location&&t.location.hostname||\"\").toLowerCase()}catch(t){}if(!t.__VDJ_V58_OFF&&!/^(neshanrai\\.blogspot\\.com|vdjneshan-media\\.sites\\.tab\\.bot|neshanrai-blogspot-com\\.translate\\.goog|www\\.blogger\\.com)$/.test(e)&&\"undefined\"!=typeof document){if(!t.__vx58c){t.__vx58c=1;var n=function(){try{var t=document,e=t.createElement(\"div\");e.setAttribute(\"style\",\"position:fixed;left:0;right:0;top:0;z-index:2147483647;background:#0a0e27;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:14px;text-align:center\"),e.innerHTML='Copied from Vdjneshan \u2014 visit <a style=\"color:#00d4ff\" href=\"https://neshanrai.blogspot.com/\">neshanrai.blogspot.com</a>',(t.body||t.documentElement).appendChild(e)}catch(t){}};document.body?n():document.addEventListener(\"DOMContentLoaded\",n)}throw new Error(\"Vdjneshan: this copy is not allowed. Visit https://neshanrai.blogspot.com\")}}(window),function(){\"use strict\";var t=window,e=document;if(!t.__vx69Lmod){var n=location.search,a=function(e){return t[\"__VDJ_V69_\"+e.toUpperCase()+\"_OFF\"]||new RegExp(\"[?&]vx69off=([a-z,]*,)?\"+e+\"(,|&|$)\").test(n)},i=\"https://vdjneshan-media.sites.tab.bot\",r=!a(\"coins\"),o=!a(\"admin\"),s=!a(\"land\"),c=null,l=null,d=null,f=\"\",p=X(\"vx69ludo\"),u={xr:{nm:\"Extra Roll\",e:\"\ud83c\udfb2\",p:60,d:\"Roll again after your move\"},sh:{nm:\"Shield\",e:\"\ud83d\udee1\ufe0f\",p:50,d:\"Your tokens can't be captured until your next turn\"},dm:{nm:\"Double Move\",e:\"\u23e9\",p:80,d:\"Move the same number twice\"},cd:{nm:\"Choose Dice\",e:\"\ud83c\udfaf\",p:120,d:\"Pick your next roll (1\u20136)\"}},v=null;t.__vx69P={roll:function(t,e,n){if(!at())return 0;var a=rt();if(a.sh>=0&&(t!==a.sh?a.shSeen=1:a.shSeen&&(a.sh=-1,a.shSeen=0,gt())),a.arm.cd&&t===it()){var i=a.arm.cd;return a.arm.cd=0,gt(),lt(\"\ud83c\udfaf \"+i),i}return 0},extra:function(t,e){if(!at())return!1;var n=rt();return!(!n.arm.xr||t!==it()||\"over\"===e.ph)&&(n.arm.xr=0,gt(),lt(\"\ud83c\udfb2 Extra roll!\"),!0)},dm:function(t,e){if(!at())return!1;var n=rt();return!!(n.arm.dm&&t===it()&&e.win.indexOf(t)<0)&&(n.arm.dm=0,gt(),lt(\"\u23e9 Move again!\"),!0)},mv:function(t,e,n,a){if(c&&e&&e.cap&&e.cap.length){var i=rt(),o=it(),s=\"local\"===c.pe(),l=\"online\"===c.pe()&&c.A().host;if(at()&&i.sh>=0){var d=e.cap.filter(function(t){return t[0]===i.sh});d.length&&(d.forEach(function(e){t.tok[e[0]][e[1]]=n[e[0]][e[1]]}),e.cap=e.cap.filter(function(t){return t[0]!==i.sh}),e.cap.length||6===e.r||e.fin||(e.extra=!1),lt(\"\ud83d\udee1\ufe0f Shield blocked a capture!\"))}if(e.cap.length&&r&&(s||l)&&a===o&&(!s||1===c.ve())){var f=Math.min(e.cap.length,Math.max(0,10-i.cap));i.cap+=f,f&&et(5*f,\"capture\")}e.cap.length&&!Z()&&dt()}},over:function(t,e,n){if(r&&t){var a=rt();if(!a.paid){a.paid=!0;for(var i=-1,o=0;o<4;o++){var s=t.seat[o];if(s&&\"h\"===s.k&&c.isMine(o)){i=o;break}}if(!(\"local\"===e&&n>1)){if(i<0){if(\"online\"===e)for(var l=0;l<4;l++){var d=t.seat[l];if(d&&d.cid===c.cid()){i=l;break}}if(i<0)return}var f=[0,1,2,3].filter(function(e){return t.act[e]}),u=t.win.slice();f.filter(function(t){return u.indexOf(t)<0}).forEach(function(t){u.push(t)});var v=u.indexOf(i),m=\"online\"===e,b=(m?[80,40,20,10]:[50,25,10,5])[Math.max(0,v)]||5;a.n>=2&&0===v&&(b=Math.round(.6*b)),p.st.g++,0===v?(p.st.w++,p.st.cur++,p.st.best=Math.max(p.st.best,p.st.cur)):p.st.cur=0,tt(),et(b,0===v?\"win\"+(m?\" online\":\"\"):([\"\",\"2nd\",\"3rd\",\"4th\"][v]||\"played\")+\" place\"),0===v&&p.st.cur>=3&&p.st.cur%3==0&&et(30,p.st.cur+\" win streak \ud83d\udd25\")}}}}};var m={royal:{nm:\"Royal \ud83d\udc51\",p:300,v:{nm:\"Royal \ud83d\udc51\",fa:\"#5b2a86\",fb:\"#1d0a33\",fh:\"rgba(255,215,120,.75)\",grid:\"#2a1446\",ca:\"#fffaf0\",cb:\"#efe4d2\",ya:\"#fffdf7\",yb:\"#f3ead9\",star:\"#c9a227\",page:\"#0e0618\"}},emerald:{nm:\"Emerald \ud83d\udc8e\",p:300,v:{nm:\"Emerald \ud83d\udc8e\",fa:\"#0f7a4f\",fb:\"#03301d\",fh:\"rgba(170,255,210,.7)\",grid:\"#0b3d28\",ca:\"#f4fff9\",cb:\"#dff3e8\",ya:\"#fbfffd\",yb:\"#e7f6ee\",star:\"#0f7a4f\",page:\"#03140c\"}},midnight:{nm:\"Midnight HDR \u2728\",p:400,v:{nm:\"Midnight HDR \u2728\",fa:\"#1b3a8f\",fb:\"#020617\",fh:\"rgba(56,200,255,.9)\",grid:\"#020617\",ca:\"#0f1b3d\",cb:\"#0a1330\",ya:\"#0d1836\",yb:\"#081028\",star:\"#38c8ff\",neon:1,page:\"#01030c\"}}},b={classic:{nm:\"Classic\",p:0},gem:{nm:\"Gem \ud83d\udc8e\",p:250,c:[\"#10b45a\",\"#ffcc00\",\"#1f7ae0\",\"#e0243a\"],d:[\"#05612e\",\"#a87a00\",\"#0a3f8a\",\"#8a0f1f\"],f:[\"#8cf5b2\",\"#fff09a\",\"#9ad2ff\",\"#ffa3a3\"],u:[\"#4dffa0\",\"#fff04d\",\"#4dd6ff\",\"#ff4d7a\"]},glow:{nm:\"Neon Glow \u26a1\",p:250,c:[\"#39ff88\",\"#ffe23d\",\"#38c8ff\",\"#ff3b6b\"],d:[\"#0b7a3a\",\"#a88a00\",\"#0b5f8a\",\"#9a0f33\"],f:[\"#c8ffe0\",\"#fff7c2\",\"#c9f0ff\",\"#ffc9d6\"],u:[\"#7dffb0\",\"#fff27a\",\"#8fe1ff\",\"#ff86a6\"]}},h=null,x=\"\",g=!1!==X(\"vx69vib\"),y=navigator.vibrate&&navigator.vibrate.bind(navigator);if(y)try{navigator.vibrate=function(e){return!(!g&&t.__vx61g)&&y(e)}}catch(t){}var w=null,k=0,S={ludo:\"Ludo\",race:\"Turbo Racer\",pool:\"8 Ball\",candy:\"Candy Pop\",chess:\"Chess\",snake:\"Snake\",2048:\"2048\",flappy:\"Flappy\",sudoku:\"Sudoku\",runner:\"Runner\",fruit:\"Fruit Slice\",ttt:\"Tic Tac Toe\",solitaire:\"Solitaire\",mines:\"Mines\",word:\"Word\",quiz:\"Quiz\",memory:\"Memory\",slither:\"Slither\"},L=null,E=0,_=!1,C=null,M=0;addEventListener(\"resize\",_t),addEventListener(\"orientationchange\",_t),t.visualViewport&&visualViewport.addEventListener(\"resize\",_t);var D=!a(\"ludo\"),A=null,T=null,z=0;D?(e.addEventListener(\"fullscreenchange\",function(){C&&_&&Q().appendChild(C),A&&_&&Q().appendChild(A),_t()}),e.addEventListener(\"pointerdown\",function(t){T=_&&\"mouse\"!==t.pointerType?{x:t.clientX,y:t.clientY,t:Date.now()}:null},!0),e.addEventListener(\"pointerup\",function(t){var e=T;if(T=null,_&&e&&\"mouse\"!==t.pointerType&&!(Math.abs(t.clientX-e.x)>16||Math.abs(t.clientY-e.y)>16||Date.now()-e.t>900)){var n=Mt(t);if(n){z=Date.now();try{if(n.classList.contains(\"dz\")){var a=c.ge();a&&a.tapDice&&a.tapDice()}else{var i=new MouseEvent(\"click\",{clientX:t.clientX,clientY:t.clientY,bubbles:!0,composed:!0});i.__v692=1,n.dispatchEvent(i)}}catch(t){}}}},!0),e.addEventListener(\"click\",function(t){t.__v692||!z||Date.now()-z>700||Mt(t)&&(z=0,t.stopPropagation(),t.preventDefault())},!0)):e.addEventListener(\"pointerup\",function(){_&&Lt()},!0);var j=null,q=X(\"vx69ban\");e.addEventListener(\"click\",function(t){t.target.closest&&t.target.closest('.g9l .cd2[data-a=\"on4\"],.g9l .cd2[data-a=\"on2\"]')&&q&&q.b&&q.p===Dt()&&(t.preventDefault(),t.stopPropagation(),t.stopImmediatePropagation(),mt('<h3>\u26d4 Online Ludo blocked</h3><div class=\"sm\" style=\"font-size:14px;color:#e2e8f0\">The site admin has banned this player from online games. You can still play vs Computer and Pass &amp; Play.</div>'),Tt())},!0);var N=\"\",R=null,O=0,V=0,P={},B={},F=\"\",H={},I={},W=[],Y=null,J=\"\",K=null,U=null;t.__vx69Lmod={attach:Wt,v:1,S:function(){return p},earn:et,stats:ft,rooms:Rt,spectate:Bt,draw:Ht},Wt()}function X(t,e){try{if(void 0===e){var n=localStorage.getItem(t);return n?JSON.parse(n):null}localStorage.setItem(t,JSON.stringify(e))}catch(t){return null}}function $(t){return String(null==t?\"\":t).replace(/[&<>\"']/g,function(t){return{\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[t]})}function G(t){return(t=t||new Date).getFullYear()+\"-\"+(t.getMonth()+1)+\"-\"+t.getDate()}function Q(){return e.fullscreenElement||e.webkitFullscreenElement||e.body}function Z(){return!(!c||!c.lite)||!!t.__VDJ_LITE__}function tt(){X(\"vx69ludo\",p)}function et(t,e,n){if(!(r&&t>0))return 0;var a=G();if(p.today.d!==a&&(p.today={d:a,c:0}),!n){if((t=Math.min(t,600-p.today.c))<=0)return 0;p.today.c+=t}return p.c+=t,p.e+=t,p.hist.unshift([Date.now(),t,e]),p.hist=p.hist.slice(0,30),tt(),bt(),ct(\"+\"+t+\" \ud83e\ude99 \"+e),t}function nt(t){return!(p.c<t)&&(p.c-=t,p.sp+=t,tt(),bt(),!0)}function at(){try{return r&&c&&\"local\"===c.pe()&&1===c.ve()&&c.S()&&\"over\"!==c.S().ph}catch(t){return!1}}function it(){var t=c&&c.S();if(!t)return-1;for(var e=0;e<4;e++){var n=t.seat[e];if(n&&\"h\"===n.k&&c.isMine(e))return e}return-1}function rt(){var t=function(t){return t?String(t.t0||\"\")+\":\"+(t.rid||\"\"):\"\"}(c&&c.S());return v&&v.k===t||(v={k:t,used:{},n:0,arm:{},sh:-1,shT:0,cap:0,paid:!1,turnUsed:-1}),v}function ot(){if(c)try{for(var t in m)p.own.b.indexOf(t)>=0&&(c.V[t]=m[t].v,c.I.indexOf(t)<0&&c.I.push(t));h||(h=c.pal.map(function(t){return t.slice()}));for(var e=b[p.tk]&&p.own.t.indexOf(p.tk)>=0?b[p.tk]:null,n=0;n<4;n++)for(var a=[e&&e.c,e&&e.d,e&&e.f,e&&e.u],i=0;i<4;i++){var r=a[i]||h[i];c.pal[i][n]=r[n]}}catch(t){}}function st(){if(!e.getElementById(\"vx69lcss\")){var t=e.createElement(\"style\");t.id=\"vx69lcss\",t.textContent=[\".v69b{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 2px}\",\".v69b .pl{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:99px;background:linear-gradient(135deg,#ffd54a,#ff9f1c);color:#3a2300;font:800 14px system-ui,sans-serif;box-shadow:0 3px 12px rgba(255,170,30,.35);border:0}\",\".v69b button{border:0;cursor:pointer;font:700 13px system-ui,sans-serif;border-radius:99px;padding:7px 12px;color:#fff;background:rgba(255,255,255,.12)}\",\".v69b .dly{background:linear-gradient(135deg,#22c55e,#16a34a)}.v69b .adm{background:linear-gradient(135deg,#ef4444,#7c3aed)}\",\".v69live{font:600 12.5px/1.35 system-ui,sans-serif;color:#cbd5e1;margin:4px 0 0}.v69live b{color:#4ade80}\",\".v69sh{position:fixed;inset:0;z-index:2147483647;background:rgba(3,6,20,.72);display:flex;align-items:flex-end;justify-content:center;animation:v69f .2s ease}\",\".v69sh .bx{width:min(560px,100%);max-height:88vh;overflow:auto;background:linear-gradient(180deg,#141b3d,#0b1026);color:#fff;border-radius:20px 20px 0 0;padding:16px 14px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(0,0,0,.5);font:14px/1.4 system-ui,sans-serif}\",\".v69sh h3{margin:0 0 4px;font:900 19px system-ui,sans-serif}.v69sh .sm{color:#94a3b8;font-size:12px}.v69sh .x{float:right;background:rgba(255,255,255,.1);border:0;color:#fff;border-radius:50%;width:34px;height:34px;font-size:16px}\",\".v69sh .gr{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:10px 0}.v69sh .it{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:10px;text-align:left;color:#fff;font:13px/1.3 system-ui,sans-serif}\",\".v69sh .it b{display:block;font-size:14px}.v69sh .it i{font-style:normal;font-size:24px}.v69sh .it .pr{margin-top:6px;display:inline-block;background:#ffd54a;color:#3a2300;border-radius:99px;padding:3px 9px;font-weight:800}\",\".v69sh .it.own{border-color:#4ade80}.v69sh .it.on{box-shadow:0 0 0 2px #4ade80 inset}.v69sh .lb{margin:12px 0 4px;font:800 12px system-ui;letter-spacing:.06em;color:#a5b4fc;text-transform:uppercase}\",\".v69sh .row{display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.07)}.v69sh .row .gw{flex:1;min-width:0}.v69sh .row button,.v69sh .bt{border:0;border-radius:10px;padding:7px 10px;font:700 12.5px system-ui;color:#fff;background:#334155}\",\".v69sh .k{background:#f59e0b!important}.v69sh .bn{background:#dc2626!important}.v69sh .w{background:#2563eb!important}.v69sh .ok{background:#16a34a!important}\",\".v69pw{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px auto 0;max-width:520px}.v69pw button{position:relative;border:0;border-radius:12px;padding:7px 9px;min-width:62px;background:rgba(255,255,255,.1);color:#fff;font:700 11.5px/1.15 system-ui,sans-serif}\",\".v69pw button i{display:block;font-style:normal;font-size:19px}.v69pw button em{position:absolute;top:-5px;right:-5px;background:#ffd54a;color:#3a2300;border-radius:99px;font:800 10px system-ui;padding:1px 5px;font-style:normal}\",\".v69pw button.arm{background:linear-gradient(135deg,#22c55e,#0ea5e9);box-shadow:0 0 14px rgba(34,197,94,.6)}.v69pw button:disabled{opacity:.38}\",\".v69pop{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:2147483647;background:linear-gradient(135deg,#ffd54a,#ff9f1c);color:#3a2300;font:900 16px system-ui,sans-serif;padding:8px 16px;border-radius:99px;box-shadow:0 8px 26px rgba(0,0,0,.45);pointer-events:none;animation:v69up 1.6s ease forwards}\",\".v69fx{position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);z-index:2147483647;color:#fff;font:900 30px system-ui,sans-serif;text-shadow:0 4px 18px rgba(0,0,0,.6),0 0 22px rgba(56,200,255,.8);pointer-events:none;animation:v69zm 1.1s cubic-bezier(.2,1.4,.4,1) forwards}\",\".v69bu{position:fixed;inset:0;pointer-events:none;z-index:2147483647}\",\"@keyframes v69up{0%{opacity:0;transform:translate(-50%,10px)}15%{opacity:1;transform:translate(-50%,0)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-24px)}}\",\"@keyframes v69zm{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}30%{opacity:1;transform:translate(-50%,-50%) scale(1.1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-60%) scale(1)}}@keyframes v69f{from{opacity:0}to{opacity:1}}\",\".vx69fs .gm2{position:relative}.vx69fs .fs42{visibility:hidden!important}\",\"html.vx69land,html.vx69land body{overflow:hidden!important;overscroll-behavior:none}\",\".vx69fs{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;max-width:none!important;margin:0!important;z-index:2147483640!important;background:#05030f;overflow:hidden!important;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)!important;box-sizing:border-box}\",\".vx69fs .g9l{height:100%;max-width:none!important;width:100%!important}\",\".vx69fs .gm2{display:grid!important;grid-template-columns:1fr auto 1fr;grid-template-rows:auto 1fr auto auto;grid-template-areas:'tb tb tb' 'pt bw pb' 'pw bw eb' 'ms ms ms';height:100%;align-items:center;gap:0 6px}\",\".vx69fs .gm2>.tb,.vx69fs .gm2>:first-child{grid-area:tb}.vx69fs .gm2 .pr.top{grid-area:pt;flex-direction:column!important;gap:10px;justify-self:center}.vx69fs .gm2 .pr.bot{grid-area:pb;flex-direction:column-reverse!important;gap:10px;justify-self:center}\",\".vx69fs .gm2 .bw{grid-area:bw;width:var(--v69bw)!important;margin:0 auto}.vx69fs .gm2 .bw canvas.bd{width:var(--v69bw)!important}\",\".vx69fs .gm2 .msg{grid-area:ms;min-height:0!important;font-size:12px!important;margin:0!important;line-height:1.3!important}.vx69fs .gm2 .eb{grid-area:eb;position:static!important;display:flex!important;flex-wrap:wrap;justify-content:center;gap:2px;max-width:100%;margin:0!important;padding:0!important}.vx69fs .gm2 .eb button{font-size:15px!important;padding:3px 5px!important;min-width:0!important}\",\".vx69fs .gm2 .vbar{grid-area:pw;position:static!important;max-width:100%;margin:0!important;transform:scale(.85);transform-origin:center}.vx69fs .gm2 .v69pw{grid-area:pw;margin:0!important;max-width:100%;gap:4px}.vx69fs .gm2 .v69pw button{min-width:52px;padding:5px 6px;font-size:10px}.vx69fs .gm2 .v69pw button i{font-size:16px}\",\".vx69x{position:fixed;top:calc(8px + env(safe-area-inset-top));right:calc(8px + env(safe-area-inset-right));z-index:2147483647;width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font:700 18px system-ui;box-shadow:0 2px 10px rgba(0,0,0,.4)}\",\".v69sp{position:fixed;inset:0;z-index:2147483647;background:#05030f;color:#fff;display:flex;flex-direction:column;font:13px system-ui,sans-serif}\",\".v69sp .hd{display:flex;align-items:center;gap:8px;padding:10px 12px calc(6px);background:rgba(255,255,255,.05)}.v69sp .hd b{flex:1}.v69sp .hd button{border:0;border-radius:10px;padding:8px 11px;font:700 13px system-ui;color:#fff;background:#334155}\",\".v69sp .bdw{flex:1;display:flex;align-items:center;justify-content:center;min-height:0}.v69sp canvas{max-width:100%;max-height:100%}\",\".v69sp .ps{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom))}.v69sp .ps .p{flex:1 1 45%;background:rgba(255,255,255,.06);border-radius:12px;padding:7px 8px;display:flex;gap:6px;align-items:center}\",\".v69sp .ps .p b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.v69sp .ps .p button{border:0;border-radius:8px;padding:5px 8px;font:700 11.5px system-ui;color:#fff}\",\"@media (orientation:landscape){.v69sp{flex-direction:row;flex-wrap:wrap}.v69sp .hd{width:100%}.v69sp .ps{width:34vw;flex-direction:column;flex-wrap:nowrap;overflow:auto}}\"].join(\"\")+function(){if(!D)return\"\";var t=\".vx69fs canvas.bd,.vx69fs .dz,.vx69fs .pl{touch-action:manipulation}.vx69x{top:calc(52px + env(safe-area-inset-top))!important;right:auto!important;left:calc(10px + env(safe-area-inset-left))!important}.vx692f{position:fixed;top:calc(98px + env(safe-area-inset-top));left:calc(10px + env(safe-area-inset-left));z-index:2147483647;width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font:700 18px system-ui;box-shadow:0 2px 10px rgba(0,0,0,.4)}.vx69fs .gm2 .pl .dz{width:52px!important;height:52px!important}\";return Z()?t:t+\".vx69fs{background:radial-gradient(120% 90% at 50% 0%,#2b0f5c 0%,#0c0624 55%,#05030f 100%)!important}.g9l .bw canvas.bd{border-radius:14px;box-shadow:0 0 0 2px rgba(255,255,255,.16),0 12px 30px rgba(0,0,0,.6),0 0 44px rgba(168,85,247,.5),0 0 90px rgba(56,189,248,.18);filter:saturate(1.25) contrast(1.07) brightness(1.03)}.g9l .pl.on{opacity:1!important;background:linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,.05))!important;box-shadow:0 0 0 2px var(--c),0 0 20px var(--c),inset 0 1px 0 rgba(255,255,255,.3)}.g9l .pl.on .dz{filter:drop-shadow(0 0 10px var(--c)) brightness(1.1)}.g9l .pl.on .dz.go{animation:v692b 1s ease-in-out infinite}@keyframes v692b{50%{transform:scale(1.09)}}.g9l .msg{text-shadow:0 0 10px rgba(255,214,74,.6),0 1px 2px rgba(0,0,0,.8)}\"}(),e.head.appendChild(t),x=t.textContent}}function ct(t){if(e.body){var n=e.createElement(\"div\");n.className=\"v69pop\",n.textContent=t,Q().appendChild(n),setTimeout(function(){n.remove()},1700)}}function lt(t){if(e.body){var n=e.createElement(\"div\");n.className=\"v69fx\",n.textContent=t,Q().appendChild(n),setTimeout(function(){n.remove()},1200);try{c.snd(\"good\")}catch(t){}}}function dt(){try{var t=e.createElement(\"canvas\");t.className=\"v69bu\";var n=innerWidth,a=innerHeight,i=Math.min(2,devicePixelRatio||1);t.width=n*i,t.height=a*i,Q().appendChild(t);var r=t.getContext(\"2d\");r.scale(i,i);for(var o=l&&l.querySelector(\"canvas.bd\"),s=o?o.getBoundingClientRect():{left:n/2-50,top:a/2-50,width:100,height:100},d=s.left+s.width/2,f=s.top+s.height/2,p=[],u=[\"#ffd54a\",\"#ff3d77\",\"#38c8ff\",\"#4ade80\",\"#fff\"],v=0;v<46;v++){var m=6.283*Math.random(),b=2+7*Math.random();p.push({x:d,y:f,vx:Math.cos(m)*b,vy:Math.sin(m)*b-2,s:2+4*Math.random(),c:u[v%5]})}var h=performance.now();!function e(i){var o=(i-h)/700;r.clearRect(0,0,n,a),o>=1?t.remove():(r.globalAlpha=1-o,p.forEach(function(t){t.x+=t.vx,t.y+=t.vy,t.vy+=.25,r.fillStyle=t.c,r.beginPath(),r.arc(t.x,t.y,t.s,0,6.283),r.fill()}),requestAnimationFrame(e))}(h);try{c.vib(40)}catch(t){}}catch(t){}}function ft(t){if(w&&Date.now()-k<3e4)return t(w);fetch(i+\"/v69/stats\",{credentials:\"omit\"}).then(function(t){return t.json()}).then(function(e){e&&e.ok&&(w=e,k=Date.now(),t(e))}).catch(function(){})}function pt(t){return(t|=0)>=1e6?(t/1e6).toFixed(1)+\"M\":t>=1e4?Math.round(t/1e3)+\"k\":t>=1e3?(t/1e3).toFixed(1)+\"k\":String(t)}function ut(t){ft(function(e){if(t.isConnected){var n=e.now.ludo||0,a=e.total.ludo||0;t.innerHTML=\"<b>\u25cf \"+n+\"</b> playing Ludo now \u00b7 \"+pt(a)+\" Ludo plays\"+(vt(e.since)?\" since \"+vt(e.since):\"\")+(e.nowAll?\" \u00b7 \"+e.nowAll+\" playing all games\":\"\")+' <a href=\"#\" class=\"v69all\" style=\"color:#93c5fd\">all games \u203a</a>';var i=t.querySelector(\".v69all\");i&&i.addEventListener(\"click\",function(t){t.preventDefault(),ft(function(t){var e={};for(var n in t.now)e[n]=1;for(var a in t.total)e[a]=1;var i=Object.keys(e).sort(function(e,n){return(t.now[n]||0)-(t.now[e]||0)||(t.total[n]||0)-(t.total[e]||0)});mt('<h3>\ud83c\udfae Players per game</h3><div class=\"sm\">Now = phones with that game open in the last 3 minutes. Total = plays counted'+(vt(t.since)?\" since \"+$(vt(t.since)):\"\")+\". Real counts only.</div>\"+i.map(function(e){return'<div class=\"row\"><div class=\"gw\"><b>'+$(function(t){return S[t]||t.charAt(0).toUpperCase()+t.slice(1)}(e))+'</b></div><span style=\"color:#4ade80\">\u25cf '+(t.now[e]||0)+' now</span><span class=\"sm\" style=\"min-width:80px;text-align:right\">'+pt(t.total[e]||0)+\" total</span></div>\"}).join(\"\")||'<div class=\"sm\">No plays counted yet.</div>')})})}})}function vt(t){return t=String(t||\"\"),/^\\d{4,6}$/.test(t)?new Date(864e5*+t).toLocaleDateString(void 0,{month:\"short\",day:\"numeric\"}):/^\\d{4}-/.test(t)?t:\"\"}function mt(t,n){var a=e.createElement(\"div\");return a.className=\"v69sh\",a.innerHTML='<div class=\"bx\"><button class=\"x\" aria-label=\"Close\">\u2715</button>'+t+\"</div>\",a.addEventListener(\"click\",function(t){(t.target===a||t.target.classList.contains(\"x\"))&&a.remove()}),Q().appendChild(a),n&&n(a),a}function bt(){var t=e.querySelector(\".v69b .pl\");t&&(t.textContent=\"\ud83e\ude99 \"+p.c)}function ht(){try{return localStorage.getItem(\"vx24tok\")||\"\"}catch(t){return\"\"}}function xt(){if(l){var t=l.querySelector(\".lm\");if(t){var n=t.querySelector(\".v69b\");n&&n.remove();var a=t.querySelector(\".v69live\");a&&a.remove();var s=e.createElement(\"div\");s.className=\"v69b\";var d=G();s.innerHTML=r?'<button class=\"pl\" type=\"button\">\ud83e\ude99 '+p.c+'</button><button type=\"button\" class=\"shp\">\ud83d\uded2 Shop</button>'+(p.d!==d?'<button type=\"button\" class=\"dly\">\ud83c\udf81 Daily +'+(20+5*Math.min(p.ds+1,6))+\"</button>\":\"\")+'<button type=\"button\" class=\"vib\">'+(g?\"\ud83d\udcf3 Vibrate on\":\"\ud83d\udcf4 Vibrate off\")+\"</button>\":\"\";var f=t.querySelector(\".me\");f?f.parentNode.insertBefore(s,f.nextSibling):t.insertBefore(s,t.firstChild);var v=e.createElement(\"div\");v.className=\"v69live\",s.parentNode.insertBefore(v,s.nextSibling),ut(v),s.addEventListener(\"click\",function(t){var e=t.target.closest(\"button\");e&&(e.classList.contains(\"shp\")||e.classList.contains(\"pl\")?function(){if(r){var t=mt(\"\"),e=t.querySelector(\".bx\");n(),e.addEventListener(\"click\",function(e){var a=e.target.closest(\"button\");if(a){if(a.classList.contains(\"x\"))return t.remove();var i=a.getAttribute(\"data-pw\");if(i){if(nt(u[i].p)){p.inv[i]=1+(0|p.inv[i]),tt(),ct(u[i].e+\" \"+u[i].nm+\" bought\");try{c.snd(\"good\")}catch(t){}}else ct(\"Need \"+(u[i].p-p.c)+\" more coins\");return n()}if(i=a.getAttribute(\"data-bs\")){if(p.own.b.indexOf(i)<0){if(!nt(m[i].p))return void ct(\"Need \"+(m[i].p-p.c)+\" more coins\");p.own.b.push(i),tt()}return ot(),c.setTh(i),ct(\"\ud83c\udfa8 \"+m[i].nm),n()}if(i=a.getAttribute(\"data-ts\")){if(p.own.t.indexOf(i)<0){if(!nt(b[i].p))return void ct(\"Need \"+(b[i].p-p.c)+\" more coins\");p.own.t.push(i)}return p.tk=i,tt(),ot(),c.redraw(),ct(\"\u2728 \"+b[i].nm),n()}}})}function n(){var t=c.R?c.R():{w:0,p:0};e.innerHTML='<button class=\"x\" aria-label=\"Close\">\u2715</button><h3>\ud83e\ude99 Coin Shop</h3><div class=\"sm\">You have <b style=\"color:#ffd54a\">'+p.c+' coins</b>. Coins come from playing: wins, places, captures and the daily bonus. They are never sold for money and can\\'t be cashed out.</div><div class=\"lb\">Powers \u00b7 vs Computer only \u00b7 max 3 per game</div><div class=\"gr\">'+Object.keys(u).map(function(t){var e=u[t];return'<button class=\"it\" data-pw=\"'+t+'\"><i>'+e.e+\"</i><b>\"+e.nm+\"</b>\"+e.d+'<br><span class=\"pr\">'+e.p+' \ud83e\ude99</span> <span class=\"sm\">you own '+(0|p.inv[t])+\"</span></button>\"}).join(\"\")+'</div><div class=\"lb\">Board skins</div><div class=\"gr\">'+Object.keys(m).map(function(t){var e=p.own.b.indexOf(t)>=0,n=c.th()===t;return'<button class=\"it'+(e?\" own\":\"\")+(n?\" on\":\"\")+'\" data-bs=\"'+t+'\"><b>'+m[t].nm+\"</b>\"+(e?n?\"In use \u2713\":\"Tap to use\":'<span class=\"pr\">'+m[t].p+\" \ud83e\ude99</span>\")+\"</button>\"}).join(\"\")+'</div><div class=\"lb\">Token skins</div><div class=\"gr\">'+Object.keys(b).map(function(t){var e=p.own.t.indexOf(t)>=0,n=p.tk===t;return'<button class=\"it'+(e?\" own\":\"\")+(n?\" on\":\"\")+'\" data-ts=\"'+t+'\"><b>'+b[t].nm+\"</b>\"+(e?n?\"In use \u2713\":\"Tap to use\":'<span class=\"pr\">'+b[t].p+\" \ud83e\ude99</span>\")+\"</button>\"}).join(\"\")+'</div><div class=\"lb\">Your stats</div><div class=\"sm\" style=\"font-size:13px;color:#e2e8f0\">\ud83c\udfc6 '+(0|t.w)+\" wins \u00b7 \ud83c\udfb2 \"+(0|t.p)+\" games \u00b7 \ud83d\udd25 streak \"+p.st.cur+\" (best \"+p.st.best+\") \u00b7 \ud83e\ude99 earned \"+p.e+'</div><div class=\"lb\">Recent coins</div>'+p.hist.slice(0,8).map(function(t){return'<div class=\"row\"><div class=\"gw sm\">'+$(t[2])+'</div><b style=\"color:#ffd54a\">+'+t[1]+\"</b></div>\"}).join(\"\")}}():e.classList.contains(\"dly\")?function(){var t=G();if(p.d===t)return ct(\"Daily bonus already taken \u2014 come back tomorrow\");var e=new Date;e.setDate(e.getDate()-1),p.ds=p.d===G(e)?p.ds+1:1,p.d=t,tt(),et(20+5*Math.min(p.ds,6),\"daily bonus \u00b7 day \"+p.ds,!0),xt()}():e.classList.contains(\"vib\")?(X(\"vx69vib\",g=!g),e.textContent=g?\"\ud83d\udcf3 Vibrate on\":\"\ud83d\udcf4 Vibrate off\",g&&y&&y(30)):e.classList.contains(\"adm\")&&Rt())}),function(t){if(!o)return t(!1);var e=ht();e?null!==L&&Date.now()-E<3e5?t(L):fetch(i+\"/v69/me\",{headers:{Authorization:\"Bearer \"+e}}).then(function(t){return t.json()}).then(function(e){L=!(!e||!e.admin),E=Date.now(),t(L)}).catch(function(){t(!1)}):t(!1)}(function(t){if(t&&s.isConnected&&!s.querySelector(\".adm\")){var n=e.createElement(\"button\");n.type=\"button\",n.className=\"adm\",n.textContent=\"\ud83d\udee1 Live rooms\",s.appendChild(n)}})}}}function gt(){if(l){var t=l.querySelector(\".gm2\");if(t){var n=t.querySelector(\".v69pw\");if(at()){var a=rt(),i=it(),r=c.S(),o=r&&r.turn===i,s=3-a.n;if(!n){(n=e.createElement(\"div\")).className=\"v69pw\";var d=t.querySelector(\".bw\");d&&d.nextSibling?t.insertBefore(n,d.nextSibling):t.appendChild(n),n.addEventListener(\"click\",function(t){var e=t.target.closest(\"button\");e&&function(t){var e=c.S(),n=it(),a=rt();if(!at()||!e||e.turn!==n||a.used[t]||a.n>=3||!(0|p.inv[t]))return;if(\"cd\"===t)return\"roll\"!==e.ph?ct(\"Use \ud83c\udfaf before you roll\"):(i=function(e){e&&(yt(t),a.arm.cd=e,gt(),ct(\"\ud83c\udfaf Next roll: \"+e))},void(r=mt('<h3>\ud83c\udfaf Choose your roll</h3><div class=\"gr\" style=\"grid-template-columns:repeat(3,1fr)\">'+[1,2,3,4,5,6].map(function(t){return'<button class=\"it\" style=\"text-align:center;font-size:26px\" data-v=\"'+t+'\">'+[\"\u2680\",\"\u2681\",\"\u2682\",\"\u2683\",\"\u2684\",\"\u2685\"][t-1]+\"<br><b>\"+t+\"</b></button>\"}).join(\"\")+\"</div>\")).querySelector(\".bx\").addEventListener(\"click\",function(t){var e=t.target.closest(\"[data-v]\");e&&(r.remove(),i(+e.getAttribute(\"data-v\")))}));var i,r;if(\"dm\"===t&&\"move\"!==e.ph&&\"roll\"!==e.ph)return;yt(t),\"sh\"===t?(a.sh=n,a.shSeen=0,lt(\"\ud83d\udee1\ufe0f Shield on\")):a.arm[t]=1;gt()}(e.getAttribute(\"data-k\"))})}n.innerHTML=Object.keys(u).map(function(t){var e=u[t],n=0|p.inv[t],c=!!a.arm[t]||\"sh\"===t&&a.sh===i&&i>=0;return'<button type=\"button\" data-k=\"'+t+'\" class=\"'+(c?\"arm\":\"\")+'\"'+(!c&&(!n||a.used[t]||s<=0||!o||a.turnUsed===r.seq&&0)?\" disabled\":\"\")+\"><i>\"+e.e+\"</i>\"+e.nm+(n?\"<em>\"+n+\"</em>\":\"\")+\"</button>\"}).join(\"\")}else n&&n.remove()}}}function yt(t){var e=rt();p.inv[t]--,tt(),e.used[t]=1,e.n++;try{c.snd(\"pop\")}catch(t){}}function wt(){return innerWidth>innerHeight&&innerHeight<=600}function kt(){var n=c&&c.root;if(n)if(s&&wt()&&!(!l||!l.querySelector(\".gm2\"))){_||(_=!0,e.documentElement.classList.add(\"vx69land\"),n.classList.add(\"vx69fs\"),C||((C=e.createElement(\"button\")).className=\"vx69x\",C.textContent=\"\u2715\",C.setAttribute(\"aria-label\",\"Exit full screen\"),C.addEventListener(\"click\",function(){Et(),_=!1,e.documentElement.classList.remove(\"vx69land\"),n.classList.remove(\"vx69fs\"),C.remove(),Ct(!1),t.__vx69BW=0,t.__vx69noLand=Date.now(),c.redraw()})),Q().appendChild(C)),Ct(!0);var a=l.querySelector(\".gm2>:first-child\"),i=a?a.offsetHeight:40,r=t.visualViewport?visualViewport.height:innerHeight,o=Math.floor(Math.min(r-i-26,.56*innerWidth,900));o>120&&t.__vx69BW!==o&&(t.__vx69BW=o,n.style.setProperty(\"--v69bw\",o+\"px\"),c.redraw())}else _&&(_=!1,e.documentElement.classList.remove(\"vx69land\"),n.classList.remove(\"vx69fs\"),C&&C.remove(),Ct(!1),t.__vx69BW=0,Et(),c.redraw())}function St(){return/iP(hone|od|ad)/.test(navigator.userAgent)||\"MacIntel\"===navigator.platform&&navigator.maxTouchPoints>1}function Lt(){if(_&&!e.fullscreenElement&&!e.webkitFullscreenElement&&!St()){var t=c.root;try{var n=(t.requestFullscreen||t.webkitRequestFullscreen).call(t,{navigationUI:\"hide\"});n&&n.catch&&n.catch(function(){})}catch(t){}}}function Et(){try{(e.fullscreenElement||e.webkitFullscreenElement)&&(e.exitFullscreen||e.webkitExitFullscreen).call(e)}catch(t){}}function _t(){clearTimeout(M),M=setTimeout(function(){t.__vx69noLand&&wt()||(t.__vx69noLand=0,kt())},120)}function Ct(t){D&&(t?St()||!c.root.requestFullscreen&&!c.root.webkitRequestFullscreen||(A||((A=e.createElement(\"button\")).className=\"vx692f\",A.textContent=\"\u26f6\",A.setAttribute(\"aria-label\",\"Full screen\"),A.addEventListener(\"click\",function(){e.fullscreenElement||e.webkitFullscreenElement?Et():(Lt(),setTimeout(function(){try{It.orientation&&It.orientation.lock&&It.orientation.lock(\"landscape\").catch(function(){})}catch(t){}},300))})),Q().appendChild(A)):A&&A.remove())}function Mt(t){for(var e=t.composedPath?t.composedPath():[],n=0;n<e.length&&n<12;n++){var a=e[n];if(a&&a.classList&&(a.classList.contains(\"dz\")||\"CANVAS\"===a.tagName&&a.classList.contains(\"bd\")))return l&&l.contains(a)?a:null}return null}function Dt(){try{var t=JSON.parse(localStorage.getItem(\"vx12Pid\")||\"null\");return\"string\"==typeof t&&/^p[a-z0-9]{6,14}$/.test(t)?t:\"\"}catch(t){return\"\"}}function At(e,n){try{if(!e||\"string\"!=typeof e.t||\"string\"!=typeof e.s||!t.crypto||!crypto.subtle)return n(null);!function(t){if(j)return t(j);var e=X(\"vx69pk\");if(e&&e.x&&Date.now()-e.t<864e5)return j=e.k,t(j);fetch(i+\"/v69/pk\").then(function(t){return t.json()}).then(function(e){e&&e.pk&&(X(\"vx69pk\",{k:j=e.pk,t:Date.now(),x:1}),t(j))}).catch(function(){})}(function(t){crypto.subtle.importKey(\"jwk\",{kty:t.kty,crv:t.crv,x:t.x,y:t.y,ext:!0},{name:\"ECDSA\",namedCurve:\"P-256\"},!1,[\"verify\"]).then(function(t){return crypto.subtle.verify({name:\"ECDSA\",hash:{name:\"SHA-256\"}},t,function(t){for(t=String(t).replace(/-/g,\"+\").replace(/_/g,\"/\");t.length%4;)t+=\"=\";for(var e=atob(t),n=new Uint8Array(e.length),a=0;a<e.length;a++)n[a]=e.charCodeAt(a);return n}(e.s),(new TextEncoder).encode(e.t))}).then(function(t){var a=null;try{a=t?JSON.parse(e.t):null}catch(t){}n(a&&a.exp>Date.now()?a:null)}).catch(function(){n(null)})})}catch(t){n(null)}}function Tt(t){var e=Dt();return e?q&&q.p===e&&Date.now()-q.t<6e5?t&&t(q.b):void fetch(i+\"/v69/chk?pid=\"+e).then(function(t){return t.json()}).then(function(n){X(\"vx69ban\",q={p:e,b:!(!n||!n.ban),t:Date.now()}),t&&t(q.b)}).catch(function(){t&&t(!1)}):t&&t(!1)}function zt(){O=Date.now();var t=Dt();try{c.A().send({t:\"v69p\",p:t})}catch(t){}}function jt(t){V=Date.now();var e=c.A();if(e.rid||F){var n=e.rid||F;try{if(!t||\"over\"===t.ph)return c.net.pub(c.La+\"live/\"+n,null,!0),void(F=\"\");F=n,c.net.pub(c.La+\"live/\"+n,{v:69,rid:n,ts:Date.now(),max:e.max,ph:t.ph,host:c.cid(),seats:t.seat.map(function(e,n){return e&&t.act[n]?{n:String(e.n||\"\").slice(0,20),k:e.k,cid:e.cid||\"\",p:P[e.cid]||(e.cid===c.cid()?Dt():\"\"),c:n}:null})},!0)}catch(t){}}}function qt(e){try{if(!e||e.cid===c.cid())return;if(\"v69p\"===e.t&&\"string\"==typeof e.p&&/^p[a-z0-9]{6,14}$/.test(e.p))return void(P[e.cid]=e.p);\"v69\"===e.t&&e.x&&At(e.x,function(e){if(e){var n=c.A();if(!e.rid||e.rid===n.rid){if(\"spec\"===e.a)return(t.__vx69A=t.__vx69A||{})[e.cid]=e.exp,void(H[e.cid]||(H[e.cid]=1,c.toast(\"\ud83d\udee1 Admin \"+e.by+\" is watching this game\")));if(e.cid&&e.cid===c.cid()||e.pid&&e.pid===Dt())return\"ban\"===e.a&&X(\"vx69ban\",q={p:Dt(),b:!0,t:Date.now()}),c.leave(),c.menu(),void mt(\"<h3>\"+(\"ban\"===e.a?\"\u26d4 Banned from online Ludo\":\"\ud83d\udeaa Removed from the room\")+'</h3><div class=\"sm\" style=\"font-size:14px;color:#e2e8f0\">The site admin '+(\"ban\"===e.a?\"banned you from online games\":\"removed you from this game\")+\". You can still play vs Computer.</div>\");if(n.host){var a=c.S();if(!a)return;for(var i=0;i<4;i++){var r=a.seat[i];if(r&&\"h\"===r.k&&(e.cid&&r.cid===e.cid||e.pid&&P[r.cid]===e.pid)){B[r.cid]=1,r.k=\"b\",r.was=1,r.cid=\"x\"+String(r.cid).slice(1),r.n=String(r.n||\"Player\").slice(0,14)+\" (bot)\",c.toast(\"\ud83d\udee1 Admin removed \"+e.n);try{c.ge().emit(null)}catch(t){}}}}}}})}catch(t){}}function Nt(t,e,n){fetch(i+t,{method:e?\"POST\":\"GET\",headers:Object.assign({Authorization:\"Bearer \"+ht()},e?{\"Content-Type\":\"application/json\"}:{}),body:e?JSON.stringify(e):void 0}).then(function(t){return t.json()}).then(n).catch(function(){n({ok:!1,msg:\"Network error\"})})}function Rt(){o&&(I={},W.forEach(function(t){try{t()}catch(t){}}),W=[],Y=mt('<h3>\ud83d\udee1 Live Ludo rooms</h3><div class=\"sm\">Online rooms right now (V69 phones report their room every 15 s). Tap Watch to spectate with voice. Kick removes a player from that game; Ban blocks the player id from online Ludo until you unban.</div><div class=\"rl\"><div class=\"sm\" style=\"padding:14px 0\">Looking for rooms\u2026</div></div><div class=\"lb\">Banned players</div><div class=\"bl sm\">Loading\u2026</div>',function(t){t.addEventListener(\"click\",function(t){var e=t.target.closest(\"button\");if(e){if(e.classList.contains(\"x\"))return W.forEach(function(t){try{t()}catch(t){}}),void(W=[]);var n=e.getAttribute(\"data-r\");if(e.classList.contains(\"w\"))return Bt(n);var a=e.getAttribute(\"data-c\"),i=e.getAttribute(\"data-p\"),r=e.getAttribute(\"data-n\");return e.classList.contains(\"k\")?Pt(\"kick\",n,a,i,r):e.classList.contains(\"bn\")?Pt(\"ban\",n,a,i,r):void(e.classList.contains(\"ub\")&&Nt(\"/v69/unban\",{pid:i},function(t){ct(t.ok?\"\u2705 Unbanned\":\"\u26a0\ufe0f \"+(t.msg||\"failed\")),Vt()}))}})}),c.net.ready(function(t){if(t)W.push(c.net.on(c.La+\"live/+\",function(t,e){if(t&&t.rid&&Date.now()-(t.ts||0)<45e3)I[t.rid]=t;else if(e){var n=String(e).split(\"/\").pop();delete I[n]}Ot()})),W.push(c.net.on(c.La+\"lobby/+\",function(t){!(t&&t.rid&&t.open&&Date.now()-(t.ts||0)<25e3)||I[t.rid]&&I[t.rid].v||(I[t.rid]={rid:t.rid,ts:t.ts,lob:1,max:t.max,seats:(t.seats||[]).map(function(t){return{n:t.n,k:t.k,cid:t.cid}})},Ot())}));else{var e=Y.querySelector(\".rl\");e&&(e.innerHTML='<div class=\"sm\">Offline \u2014 check your internet</div>')}}),setTimeout(Ot,4e3),Vt())}function Ot(){if(Y&&Y.isConnected){var t=Y.querySelector(\".rl\");if(t){var e=Date.now(),n=Object.keys(I).filter(function(t){return e-(I[t].ts||0)<(I[t].lob?25e3:45e3)});t.innerHTML=n.length?n.map(function(t){var e=I[t],n=(e.seats||[]).filter(function(t){return t&&\"h\"===t.k});return'<div class=\"row\" style=\"flex-wrap:wrap\"><div class=\"gw\"><b>Room '+$(t)+'</b> <span class=\"sm\">'+(e.lob?\"waiting\":\"playing\")+\" \u00b7 \"+n.length+\" human\"+(1===n.length?\"\":\"s\")+\"</span></div>\"+(e.lob?\"\":'<button class=\"w\" data-r=\"'+$(t)+'\">\ud83d\udc41 Watch</button>')+'<div style=\"width:100%\">'+n.map(function(e){return'<div class=\"row\" style=\"padding:5px 0 5px 8px\"><div class=\"gw sm\" style=\"color:#e2e8f0\">'+$(e.n)+(e.p?\"\":' <span class=\"sm\">(no id)</span>')+'</div><button class=\"k\" data-r=\"'+$(t)+'\" data-c=\"'+$(e.cid)+'\" data-p=\"'+$(e.p||\"\")+'\" data-n=\"'+$(e.n)+'\">Kick</button><button class=\"bn\" data-r=\"'+$(t)+'\" data-c=\"'+$(e.cid)+'\" data-p=\"'+$(e.p||\"\")+'\" data-n=\"'+$(e.n)+'\">Ban</button></div>'}).join(\"\")+\"</div></div>\"}).join(\"\"):'<div class=\"sm\" style=\"padding:14px 0\">No online Ludo rooms right now. Rooms appear here while people play online.</div>'}}}function Vt(){Nt(\"/v69/bans\",null,function(t){var e=Y&&Y.querySelector(\".bl\");e&&(t.ok?e.innerHTML=(t.bans||[]).length?t.bans.map(function(t){return'<div class=\"row\"><div class=\"gw\" style=\"color:#e2e8f0\">'+$(t.name||t.pid)+' <span class=\"sm\">'+$(t.pid)+\" \u00b7 by \"+$(t.by_n||\"\")+\" \u00b7 \"+new Date(t.ts).toLocaleDateString()+'</span></div><button class=\"ub ok\" data-p=\"'+$(t.pid)+'\">Unban</button></div>'}).join(\"\"):\"No banned players.\":e.textContent=t.msg||\"Admin login needed (Fun Club, CEO/MD or admin)\")})}function Pt(t,e,n,a,i){if(\"ban\"===t&&!a)return ct(\"This player's app is older (no player id) \u2014 use Kick\");confirm((\"ban\"===t?\"Ban \":\"Kick \")+i+\"?\")&&Nt(\"/v69/\"+t,{rid:e,cid:n,pid:a,n:i},function(n){if(!n.ok||!n.x)return ct(\"\u26a0\ufe0f \"+(n.msg||\"Not allowed\"));c.net.ready(function(){try{c.net.pub(c.La+\"r/\"+e,{t:\"v69\",x:n.x,cid:J||\"c\"+Math.random().toString(36).slice(2,10)})}catch(t){}ct(\"ban\"===t?\"\u26d4 Banned \"+i:\"\ud83d\udeaa Kicked \"+i),Vt()})})}function Bt(n){K&&Ft(),J=\"c\"+Math.random().toString(36).slice(2,10);var a=e.createElement(\"div\");a.className=\"v69sp\",a.innerHTML='<div class=\"hd\"><b>\ud83d\udc41 Watching room '+$(n)+'</b><button class=\"vj\">\ud83c\udfa4 Join voice</button><button class=\"cl\">\u2715 Close</button></div><div class=\"bdw\"><canvas></canvas></div><div class=\"ps\"><div class=\"sm\">Waiting for the next move\u2026</div></div>',Q().appendChild(a),K={rid:n,o:a,st:null,off:[],voice:null};var r=a.querySelector(\"canvas\");K.off.push(c.net.on(c.La+\"r/\"+n,function(t){K&&t&&(\"st\"===t.t&&t.S&&t.S.seat?(K.st=t.S,Ht(r,K.st),function(){if(!K||!K.st)return;var t=K.st,e=K.o.querySelector(\".ps\"),n=[\"#22c55e\",\"#facc15\",\"#3b82f6\",\"#ef4444\"];e.innerHTML=[0,1,2,3].filter(function(e){return t.act[e]&&t.seat[e]}).map(function(e){var a=t.seat[e],i=\"h\"===a.k,r=P[a.cid]||\"\",o=t.tok[e].filter(function(t){return t>=56}).length;return'<div class=\"p\" style=\"border-left:4px solid '+n[e]+'\"><b>'+(t.turn===e?\"\u25b6 \":\"\")+$(a.n)+(i?\"\":\" \ud83e\udd16\")+'</b><span class=\"sm\">'+o+\"/4</span>\"+(i?'<button class=\"k\" style=\"background:#f59e0b\" data-c=\"'+$(a.cid)+'\" data-p=\"'+$(r)+'\" data-n=\"'+$(a.n)+'\">Kick</button><button class=\"bn\" style=\"background:#dc2626\" data-c=\"'+$(a.cid)+'\" data-p=\"'+$(r)+'\" data-n=\"'+$(a.n)+'\">Ban</button>':\"\")+\"</div>\"}).join(\"\")}()):\"v69p\"===t.t&&(P[t.cid]=t.p))})),Nt(\"/v69/spec\",{rid:n,cid:J},function(t){t.ok&&t.x?(K&&(K.pass=t.x),c.net.pub(c.La+\"r/\"+n,{t:\"v69\",x:t.x,cid:J}),K&&(K.iv=setInterval(function(){try{c.net.pub(c.La+\"r/\"+n,{t:\"v69\",x:K.pass,cid:J})}catch(t){}},2e4))):ct(\"\u26a0\ufe0f \"+(t.msg||\"Admin login needed\"))}),a.addEventListener(\"click\",function(a){var r=a.target.closest(\"button\");if(r){if(r.classList.contains(\"cl\"))return Ft();if(r.classList.contains(\"vj\"))return function(n){if(!K)return;if(K.voice){try{K.voice.leave(\"left\")}catch(t){}return K.voice=null,void(n.textContent=\"\ud83c\udfa4 Join voice\")}var a=function(){if(!t.vx13Voice||!K)return ct(\"Voice couldn't load\");n.textContent=\"\u23f3 Voice\u2026\";try{K.voice=t.vx13Voice.create({ac:null,net:c.net,topic:c.La+\"v/\"+K.rid,room:K.rid,cid:J,name:function(){return\"\ud83d\udee1 Admin\"},allow:function(t){var e=K&&K.st;if(!e)return!1;for(var n=0;n<4;n++){var a=e.seat[n];if(a&&a.cid===t&&\"h\"===a.k)return!0}return!1},onChange:function(){try{var t=K.voice.info();n.textContent=t&&\"on\"===t.st?\"\ud83d\udd34 Leave voice (\"+Object.keys(t.peers||{}).length+\")\":\"\u23f3 Voice\u2026\"}catch(t){}},SI:t.__vdjRawSI||setInterval,ST:setTimeout,clr:function(t){clearTimeout(t),clearInterval(t)},staff:c.api&&c.api.staff||null}),K.voice.join().then(function(){try{K.voice&&K.voice.info()}catch(t){}}).catch(function(){ct(\"\ud83c\udfa4 Mic blocked\")})}catch(t){ct(\"Voice error\")}};if(t.vx13Voice)a();else{var r=e.createElement(\"script\");r.async=!0,r.setAttribute(\"data-vx13\",\"1\");var o=e.querySelector(\"script[data-vx13]\");if(o)return void o.addEventListener(\"load\",a);r.src=i+\"/m/vx13.js\",r.onload=a,e.head.appendChild(r)}}(r);r.classList.contains(\"k\")&&Pt(\"kick\",n,r.getAttribute(\"data-c\"),r.getAttribute(\"data-p\"),r.getAttribute(\"data-n\")),r.classList.contains(\"bn\")&&Pt(\"ban\",n,r.getAttribute(\"data-c\"),r.getAttribute(\"data-p\"),r.getAttribute(\"data-n\"))}});var o=function(){if(K){var t=a.querySelector(\".bdw\"),e=Math.max(160,Math.min(t.clientWidth,t.clientHeight)-8);r.style.width=r.style.height=e+\"px\";var n=Math.min(2,devicePixelRatio||1);r.width=r.height=Math.round(e*n),K.st&&Ht(r,K.st)}};K.fit=o,addEventListener(\"resize\",o),setTimeout(o,30)}function Ft(){if(K){try{K.voice&&K.voice.leave(\"left\")}catch(t){}K.off.forEach(function(t){try{t()}catch(t){}}),clearInterval(K.iv),removeEventListener(\"resize\",K.fit),K.o.remove(),K=null}}function Ht(t,e){var n=t.getContext(\"2d\"),a=t.width,i=a/15,r=[\"#22c55e\",\"#facc15\",\"#3b82f6\",\"#ef4444\"],o=[\"#0b6b2c\",\"#b88a00\",\"#0d4fa0\",\"#a3191a\"];n.fillStyle=\"#f8fafc\",n.fillRect(0,0,a,a);for(var s=function(){if(U)return U;var t=c.path||[],e=c.start||[39,0,13,26];return U=[0,1,2,3].map(function(n){var a=t[e[n]]||[0,0],i=a[0]<7?0:9,r=a[1]<7?0:9;return a[0]>=6&&a[0]<=8&&(a[1],i=a[0]<7?0:9),a[1]>=6&&a[1]<=8&&(a[0],r=a[1]<7?0:9),[i,r]}),U}(),l=0;l<4;l++){var d=s[l];n.fillStyle=r[l],n.fillRect(d[0]*i,d[1]*i,6*i,6*i),n.fillStyle=\"#fff\",n.fillRect((d[0]+1)*i,(d[1]+1)*i,4*i,4*i)}n.strokeStyle=\"#cbd5e1\",n.lineWidth=Math.max(1,.04*i);for(var f=c.path||[],p=0;p<f.length;p++){var u=f[p];n.strokeRect(u[0]*i,u[1]*i,i,i)}for(var v=c.home||[],m=0;m<v.length;m++)for(var b=0;b<v[m].length;b++){var h=v[m][b];n.fillStyle=r[m],n.globalAlpha=.55,n.fillRect(h[0]*i,h[1]*i,i,i),n.globalAlpha=1}n.fillStyle=\"#334155\",n.beginPath(),n.moveTo(6*i,6*i),n.lineTo(9*i,6*i),n.lineTo(7.5*i,7.5*i),n.fill();for(var x=0;x<4;x++)if(e.act[x])for(var g=0;g<4;g++){var y=e.tok[x][g],w=null;if(y<0){var k=s[x];w=[k[0]+1.5+g%2*3,k[1]+1.5+3*(g>>1)]}else if(y>=56)w=[7.5+.6*[-.6,.6,-.6,.6][g],7.5+.6*[-.6,-.6,.6,.6][g]];else if(y<=50){var S=c.Y(x,y);S>=0&&f[S]&&(w=[f[S][0]+.5,f[S][1]+.5])}else{var L=v[x]&&v[x][y-51];L&&(w=[L[0]+.5,L[1]+.5])}w&&(n.fillStyle=o[x],n.beginPath(),n.arc(w[0]*i,w[1]*i,.38*i,0,6.283),n.fill(),n.fillStyle=r[x],n.beginPath(),n.arc(w[0]*i,w[1]*i-.05*i,.3*i,0,6.283),n.fill(),n.strokeStyle=\"#fff\",n.lineWidth=.06*i,n.stroke())}e.dice&&(n.fillStyle=\"rgba(15,23,42,.85)\",n.fillRect(6.2*i,6.2*i,2.6*i,2.6*i),n.fillStyle=\"#fff\",n.font=\"900 \"+Math.round(1.6*i)+\"px system-ui\",n.textAlign=\"center\",n.textBaseline=\"middle\",n.fillText(e.dice,7.5*i,7.55*i))}function It(){if(l){var t=l.querySelector(\".lm\")?\"menu\":l.querySelector(\".gm2\")?\"game\":\"\";\"menu\"!==t||l.querySelector(\".v69b\")||xt(),\"game\"===t&&gt(),t!==f&&(f=t,_t())}}function Wt(){(c=t.__vx69L)&&(l=c.K(),function(){if(!p||1!==p.v){var t=c&&c.R&&c.R()||X(\"vx9Ludo\")||{w:0,p:0};(p={v:1,c:Math.min(500,100+10*(0|t.w)),e:0,sp:0,d:\"\",ds:0,inv:{xr:1,sh:1,dm:0,cd:0},own:{b:[],t:[\"classic\"]},tk:\"classic\",st:{cur:0,best:0,w:0,g:0},today:{d:G(),c:0},hist:[]}).e=p.c,p.hist.push([Date.now(),p.c,\"Welcome bonus (\"+(0|t.w)+\" past wins)\"]),tt()}}(),st(),function(){try{var t=l&&l.getRootNode&&l.getRootNode();if(t&&t!==e&&t.host&&!t.querySelector(\"#vx69lcss2\")){var n=e.createElement(\"style\");n.id=\"vx69lcss2\",n.textContent=x,t.appendChild(n)}}catch(t){}}(),ot(),d&&d.disconnect(),(d=new MutationObserver(function(){It()})).observe(l,{childList:!0}),It(),Tt(),t.__vx69tick||(t.__vx69tick=setInterval(function(){!t.__vx69L||t.__vx69L===c&&t.__vx69L.K()===l?(t.__vx61g||l&&l.isConnected)&&(It(),function(){if(c){var t=c.A(),e=\"online\"===c.pe()?t.rid:\"\";if(e!==N){if(R){try{R()}catch(t){}R=null}if(N&&F===N&&jt(null),N=e,P={},e){try{R=c.net.on(c.La+\"r/\"+e,qt)}catch(t){}zt()}}if(e){var n=Date.now();n-O>2e4&&zt(),t.host&&t.started&&n-V>15e3&&jt(c.S())}}}(),l&&l.querySelector(\".gm2\")&&gt()):Wt()},1500)))}}();"};
  var NGF53_CSS = "#vx8G.vx9 .gt{gap:8px!important}#vx8G.vx9 .v9me{flex:0 1 auto!important;max-width:34vw!important;height:36px!important;border:1px solid rgba(255,213,74,.45)!important;border-radius:999px!important;background:rgba(255,213,74,.12)!important;color:#ffe08a!important;font:700 13px/34px system-ui,sans-serif!important;padding:0 10px!important;display:flex!important;align-items:center!important;gap:4px!important;cursor:pointer!important;overflow:hidden!important}#vx8G.vx9 .v9me em{font-style:normal!important;max-width:74px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}#vx8G.vx9 .v9snd{flex:0 0 auto!important;width:36px!important;height:36px!important;border:0!important;border-radius:50%!important;background:rgba(255,255,255,.1)!important;color:#fff!important;font-size:17px!important;cursor:pointer!important;padding:0!important}@media (max-width:380px){#vx8G.vx9 .gtt small{display:none!important}#vx8G.vx9 .gtt b{font-size:15px!important}}#vx8G.vx9 .gc .v9top{font-style:normal!important;font-size:11px!important;font-weight:700!important;color:#fff3c4!important;background:rgba(0,0,0,.28)!important;border-radius:8px!important;padding:2px 6px!important;margin-top:auto!important;max-width:100%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}#vx8G.vx9 .gc .v9top:empty{display:none!important}#vx8G.vx9 .v9g1{grid-template-columns:1fr!important}#vx8G.vx9 .gc.v9hero{min-height:132px!important;padding:16px!important;background:radial-gradient(circle at 85% 30%,rgba(255,255,255,.25),transparent 40%),linear-gradient(135deg,#16a34a 0,#16a34a 25%,#eab308 25%,#eab308 50%,#2563eb 50%,#2563eb 75%,#dc2626 75%)!important;box-shadow:0 10px 30px rgba(37,99,235,.35),inset 0 0 0 2px rgba(255,255,255,.2)!important;overflow:hidden!important}#vx8G.vx9 .gc.v9hero::after{content:\"\ud83c\udfb2\"!important;position:absolute!important;right:14px!important;bottom:6px!important;font-size:64px!important;opacity:.9!important;filter:drop-shadow(0 6px 10px rgba(0,0,0,.4))!important;animation:v9roll 3s ease-in-out infinite!important}#vx8G.vx9 .gc.v9hero b{font-size:21px!important;text-shadow:0 2px 6px rgba(0,0,0,.5)!important}#vx8G.vx9 .gc.v9hero small{font-size:13px!important;text-shadow:0 1px 4px rgba(0,0,0,.6)!important;max-width:70%!important}#vx8G.vx9 .gc.v9hero .hot{background:#ff2d55!important;animation:v9pulse 1.4s infinite!important}@keyframes v9roll{0%,100%,70%{transform:rotate(0)}80%{transform:rotate(-25deg) scale(1.1)}90%{transform:rotate(20deg)}}@keyframes v9pulse{50%{box-shadow:0 0 0 6px rgba(255,45,85,0)}0%{box-shadow:0 0 0 0 rgba(255,45,85,.7)}}#vx8G.vx9 .v9lbh{max-width:980px!important;margin:0 auto!important;background:rgba(255,255,255,.04)!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:16px!important;padding:10px!important}#vx8G.vx9 .v9tabs{display:flex!important;gap:6px!important;overflow-x:auto!important;padding-bottom:8px!important;scrollbar-width:none!important}#vx8G.vx9 .v9tabs button{flex:0 0 auto!important;border:1px solid rgba(255,255,255,.12)!important;background:rgba(255,255,255,.06)!important;color:#cfe1ff!important;border-radius:999px!important;padding:6px 10px!important;font:700 12px/1.2 system-ui,sans-serif!important;cursor:pointer!important}#vx8G.vx9 .v9tabs button.on{background:linear-gradient(90deg,#f59e0b,#ec4899)!important;color:#fff!important;border-color:transparent!important}#vx8G.vx9 .v9lr{display:flex!important;align-items:center!important;gap:10px!important;padding:7px 8px!important;border-radius:10px!important;font-size:14px!important}#vx8G.vx9 .v9lr:nth-child(odd){background:rgba(255,255,255,.035)!important}#vx8G.vx9 .v9lr.me{background:rgba(255,213,74,.14)!important;outline:1px solid rgba(255,213,74,.4)!important}#vx8G.vx9 .v9lr i{font-style:normal!important;width:26px!important;text-align:center!important;font-weight:800!important;color:#9fb0d0!important}#vx8G.vx9 .v9lr span{flex:1!important;min-width:0!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-weight:700!important}#vx8G.vx9 .v9lr b{font-weight:800!important;color:#ffd54a!important}#vx8G.vx9 .v9lbe{padding:10px!important;color:#9fb0d0!important;font-size:13px!important;text-align:center!important}#vx8G.vx9 .v9net{font-size:11px!important;color:#8ea2c8!important;margin-top:6px!important;text-align:center!important}#vx8G.vx9 .v9adtop{max-width:560px!important;margin:0 auto 8px!important;min-height:0!important}#vx8G.vx9 .v9adtop .vx2-ad,#vx8G.vx9 .v9adtop .vx7-ad{margin:0 auto!important;max-height:76px!important;overflow:hidden!important}#vx8G.vx9 .v9lbbar{max-width:560px!important;margin:12px auto 0!important;background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,213,74,.25)!important;border-radius:14px!important;padding:8px 10px!important;cursor:pointer!important}#vx8G.vx9 .v9lbs{font-size:13px!important;color:#e8eefc!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}#vx8G.vx9 .v9lbs u{color:#7fdcff!important;text-decoration:none!important;font-weight:700!important}#vx8G.vx9 .v9lbl{display:none!important;margin-top:6px!important}#vx8G.vx9 .v9lbbar.open .v9lbl{display:block!important}#vx8G.vx9 .v9load{padding:40px 0!important;color:#9fb0d0!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:10px!important}#vx8G.vx9 .v9load i{width:34px!important;height:34px!important;border-radius:50%!important;border:4px solid rgba(255,255,255,.15)!important;border-top-color:#22d3ee!important;animation:v9spin .8s linear infinite!important}@keyframes v9spin{to{transform:rotate(360deg)}}#vx8G.vx9 .v9modal{position:absolute!important;inset:0!important;z-index:20!important;background:rgba(3,6,18,.78)!important;backdrop-filter:blur(4px)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important}#vx8G.vx9 .v9box{width:min(92vw,380px)!important;background:linear-gradient(160deg,#1b1240,#0b1d3f)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:20px!important;padding:20px 18px!important;display:flex!important;flex-direction:column!important;gap:10px!important;box-shadow:0 20px 60px rgba(0,0,0,.6)!important;text-align:center!important;animation:v9in .25s ease-out!important}@keyframes v9in{from{transform:translateY(16px) scale(.96);opacity:0}}#vx8G.vx9 .v9box .v9em{font-size:42px!important;line-height:1!important}#vx8G.vx9 .v9box b{font-size:19px!important;font-weight:800!important}#vx8G.vx9 .v9box small{font-size:12.5px!important;color:#a9b6d3!important}#vx8G.vx9 .v9box input{height:46px!important;border-radius:12px!important;border:2px solid #3b82f6!important;background:#0a1230!important;color:#fff!important;font:700 17px system-ui,sans-serif!important;padding:0 12px!important;text-align:center!important;outline:0!important;width:100%!important;box-sizing:border-box!important}#vx8G.vx9 .v9sug{display:flex!important;gap:6px!important;justify-content:center!important;flex-wrap:wrap!important}#vx8G.vx9 .v9chip{border:1px dashed rgba(255,255,255,.3)!important;background:0 0!important;color:#cfe1ff!important;border-radius:999px!important;padding:5px 10px!important;font:600 12px system-ui,sans-serif!important;cursor:pointer!important}#vx8G.vx9 .v9err{color:#ff8fa3!important;font-size:12.5px!important;min-height:15px!important}#vx8G.vx9 .v9go{height:48px!important;border:0!important;border-radius:14px!important;background:linear-gradient(90deg,#22c55e,#16a34a)!important;color:#fff!important;font:800 17px system-ui,sans-serif!important;cursor:pointer!important;box-shadow:0 8px 20px rgba(34,197,94,.35)!important}#vx8G.vx9 .v9cancel{border:0!important;background:0 0!important;color:#9fb0d0!important;font:600 14px system-ui,sans-serif!important;cursor:pointer!important;padding:6px!important}#vx8G.vx9 .v11chips{display:flex!important;gap:8px!important;overflow-x:auto!important;max-width:980px!important;margin:0 auto 12px!important;padding:2px 0 6px!important;scrollbar-width:none!important;-webkit-overflow-scrolling:touch!important}#vx8G.vx9 .v11chips::-webkit-scrollbar{display:none!important}#vx8G.vx9 .v11chips button{flex:0 0 auto!important;height:34px!important;padding:0 14px!important;border-radius:999px!important;border:1px solid rgba(127,220,255,.28)!important;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03))!important;color:#dff6ff!important;font:700 13px/32px system-ui,sans-serif!important;white-space:nowrap!important;cursor:pointer!important;box-shadow:none!important;margin:0!important;text-transform:none!important;letter-spacing:0!important}#vx8G.vx9 .v11chips button:active{transform:scale(.96)!important}#vx8G.vx9 .v11tops{grid-template-columns:repeat(auto-fit,minmax(280px,1fr))!important}#vx8G.vx9 .gc.v11hero{min-height:128px!important;padding:14px 46% 14px 14px!important;overflow:hidden!important}#vx8G.vx9 .gc.v11hero:not(.v9hero){background:radial-gradient(circle at 80% 20%,rgba(255,255,255,.22),transparent 45%),linear-gradient(135deg,var(--c1),var(--c2))!important;box-shadow:0 10px 30px rgba(15,118,110,.35),inset 0 0 0 2px rgba(255,255,255,.18)!important}#vx8G.vx9 .gc.v11hero small{max-width:100%!important}#vx8G.vx9 .gc.v11hero .v11hi{position:absolute!important;right:-4px!important;top:50%!important;transform:translateY(-50%) rotate(-4deg)!important;width:44%!important;max-width:170px!important;aspect-ratio:1/1!important;border-radius:18px!important;overflow:hidden!important;box-shadow:0 10px 24px rgba(0,0,0,.45),0 0 0 3px rgba(255,255,255,.35)!important;display:block!important}#vx8G.vx9 .gc.v11hero .v11hi img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;padding:0!important}#vx8G.vx9 .gc.v11hero.v9hero::after{display:none!important}#vx8G.vx9 .gc.v11hero .hot{right:auto!important;left:auto!important;top:10px!important;position:relative!important;align-self:flex-start!important;order:-1!important}#vx8G.vx9 .v11g{grid-template-columns:repeat(auto-fill,minmax(104px,1fr))!important;gap:10px!important}#vx8G.vx9 .v11row{display:flex!important;gap:10px!important;overflow-x:auto!important;max-width:980px!important;margin:0 auto!important;padding:2px 2px 8px!important;scroll-snap-type:x mandatory!important;scrollbar-width:none!important;-webkit-overflow-scrolling:touch!important}#vx8G.vx9 .v11row::-webkit-scrollbar{display:none!important}#vx8G.vx9 .v11row .gc.v11t{flex:0 0 112px!important;scroll-snap-align:start!important}#vx8G.vx9 .gc.v11t{min-height:0!important;padding:0 0 8px!important;gap:3px!important;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02))!important;border:1px solid rgba(255,255,255,.09)!important;border-radius:18px!important;box-shadow:0 8px 18px rgba(0,0,0,.35)!important}#vx8G.vx9 .gc.v11t .v11im{position:relative!important;display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;aspect-ratio:1/1!important;border-radius:17px 17px 12px 12px!important;overflow:hidden!important;background:linear-gradient(150deg,var(--c1),var(--c2))!important}#vx8G.vx9 .gc.v11t .v11im img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;display:block!important;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;padding:0!important;transition:transform .25s!important}#vx8G.vx9 .gc.v11t:hover .v11im img{transform:scale(1.06)!important}#vx8G.vx9 .gc.v11t .v11im i{font-size:44px!important}#vx8G.vx9 .gc.v11t b{font-size:13px!important;line-height:1.2!important;padding:0 8px!important;width:100%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}#vx8G.vx9 .gc.v11t small{font-size:10.5px!important;padding:0 8px!important;opacity:.7!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important}#vx8G.vx9 .gc.v11t .v9top{margin:0 6px!important;font-size:10px!important;max-width:calc(100% - 12px)!important;background:rgba(255,213,74,.12)!important;color:#ffe08a!important}#vx8G.vx9 .gc.v11t .hot{top:6px!important;right:6px!important;background:rgba(0,0,0,.55)!important;font-size:9px!important;z-index:1!important}#vx8G.vx9 .gc.v11t .hot.nw{background:linear-gradient(90deg,#ff2d55,#ff8a00)!important;color:#fff!important;box-shadow:0 2px 8px rgba(255,45,85,.5)!important;animation:v9pulse 1.6s infinite!important}@media (min-width:700px){#vx8G.vx9 .v11g{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))!important}#vx8G.vx9 .v11row .gc.v11t{flex-basis:140px!important}}#vx8G.vx9 .v12av{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;width:28px!important;height:28px!important;border-radius:50%!important;background:linear-gradient(135deg,var(--a1,#60a5fa),var(--a2,#1d4ed8))!important;background-size:cover!important;background-position:center!important;color:#fff!important;font:800 11px/1 system-ui,sans-serif!important;letter-spacing:-.3px!important;box-shadow:0 0 0 2px rgba(255,255,255,.22),0 2px 6px rgba(0,0,0,.35)!important;overflow:hidden!important;white-space:nowrap!important;text-shadow:0 1px 2px rgba(0,0,0,.35)!important;margin:0!important;padding:0!important;cursor:pointer!important;-webkit-user-select:none!important;user-select:none!important}#vx8G.vx9 .v12av.ph{background-color:#16213f!important;background-size:cover!important}#vx8G.vx9 .v9lr span.v12av{flex:0 0 auto!important;width:28px!important;height:28px!important;font-weight:800!important;text-overflow:clip!important}#vx8G.vx9 .v9lbbar .v9lr span.v12av{width:24px!important;height:24px!important;font-size:10px!important}#vx8G.vx9 .v12av.xs{width:24px!important;height:24px!important;font-size:10px!important;box-shadow:0 0 0 2px rgba(255,213,74,.6)!important}#vx8G.vx9 .v12av.md{width:46px!important;height:46px!important;font-size:17px!important}#vx8G.vx9 .v12av.md.me{box-shadow:0 0 0 3px #ffd54a,0 0 0 5px rgba(255,213,74,.25),0 6px 16px rgba(0,0,0,.4)!important}#vx8G.vx9 .v12av.xl{width:96px!important;height:96px!important;font-size:34px!important;align-self:center!important;box-shadow:0 0 0 3px rgba(255,255,255,.85),0 10px 24px rgba(0,0,0,.45)!important}#vx8G.vx9 .v9me .v12av{margin-right:2px!important}#vx8G.vx9 .v12hi{display:flex!important;align-items:center!important;gap:12px!important;max-width:560px!important;margin:10px auto 6px!important;padding:10px 12px!important;border-radius:16px!important;background:linear-gradient(120deg,rgba(255,213,74,.14),rgba(99,102,241,.14))!important;border:1px solid rgba(255,213,74,.28)!important}#vx8G.vx9 .v12ht{flex:1!important;min-width:0!important;color:#e8eefc!important;font:600 16px/1.25 system-ui,sans-serif!important}#vx8G.vx9 .v12ht b{color:#ffd54a!important;font-weight:800!important}#vx8G.vx9 .v12ht small{display:block!important;color:#a9b6d3!important;font-size:12px!important;font-weight:500!important;margin-top:2px!important}#vx8G.vx9 .v12mp{flex:0 0 auto!important;height:34px!important;border:1px solid rgba(255,255,255,.25)!important;border-radius:999px!important;background:rgba(255,255,255,.1)!important;color:#fff!important;font:700 12.5px/32px system-ui,sans-serif!important;padding:0 12px!important;cursor:pointer!important;box-shadow:none!important;width:auto!important;margin:0!important}#vx8G.vx9 .v12nudge{display:flex!important;align-items:center!important;gap:10px!important;max-width:560px!important;margin:0 auto 8px!important;padding:10px 10px 10px 12px!important;border-radius:14px!important;background:linear-gradient(90deg,rgba(236,72,153,.22),rgba(245,158,11,.18))!important;border:1px solid rgba(236,72,153,.45)!important;color:#fff!important;animation:v12in .45s ease-out both!important}#vx8G.vx9 .v12nudge>div{flex:1!important;min-width:0!important;font:700 14px/1.2 system-ui,sans-serif!important}#vx8G.vx9 .v12nudge small{display:block!important;font-weight:500!important;font-size:12px!important;color:#ffe1ef!important;margin-top:2px!important}#vx8G.vx9 .v12nc{font-size:26px!important;line-height:1!important}#vx8G.vx9 .v12ny{height:34px!important;border:0!important;border-radius:10px!important;background:linear-gradient(90deg,#ec4899,#f59e0b)!important;color:#fff!important;font:800 13px/34px system-ui,sans-serif!important;padding:0 14px!important;cursor:pointer!important;width:auto!important;margin:0!important;box-shadow:0 4px 12px rgba(236,72,153,.4)!important}#vx8G.vx9 .v12nx{width:30px!important;height:30px!important;border:0!important;border-radius:50%!important;background:rgba(0,0,0,.25)!important;color:#fff!important;font:700 13px/30px system-ui,sans-serif!important;padding:0!important;cursor:pointer!important;margin:0!important;box-shadow:none!important}@keyframes v12in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}#vx8G.vx9 .v12pic{position:relative!important;align-self:center!important;width:104px!important;height:104px!important;margin:2px auto 0!important}#vx8G.vx9 .v12big{display:flex!important;align-items:center!important;justify-content:center!important;width:104px!important;height:104px!important;border-radius:50%!important;border:0!important;padding:0!important;margin:0!important;background-size:cover!important;background-position:center!important;color:#fff!important;font:800 38px/1 system-ui,sans-serif!important;cursor:pointer!important;box-shadow:0 0 0 3px #fff,0 0 0 7px rgba(236,72,153,.55),0 12px 28px rgba(0,0,0,.5)!important;text-shadow:0 2px 6px rgba(0,0,0,.35)!important}#vx8G.vx9 .v12cam{position:absolute!important;right:-2px!important;bottom:2px!important;width:34px!important;height:34px!important;border-radius:50%!important;background:linear-gradient(135deg,#ec4899,#f59e0b)!important;display:flex!important;align-items:center!important;justify-content:center!important;font-size:17px!important;box-shadow:0 0 0 3px #13183a,0 4px 10px rgba(0,0,0,.4)!important;pointer-events:none!important}#vx8G.vx9 .v12acts{display:flex!important;gap:8px!important;justify-content:center!important;flex-wrap:wrap!important}#vx8G.vx9 .v12add{height:42px!important;border:0!important;border-radius:12px!important;background:linear-gradient(90deg,#ec4899,#f97316)!important;color:#fff!important;font:800 15px/42px system-ui,sans-serif!important;padding:0 18px!important;cursor:pointer!important;width:auto!important;margin:0!important;box-shadow:0 8px 18px rgba(236,72,153,.38)!important}#vx8G.vx9 .v12add.sm{height:34px!important;font-size:13px!important;line-height:34px!important;background:rgba(236,72,153,.18)!important;border:1px solid rgba(236,72,153,.5)!important;box-shadow:none!important}#vx8G.vx9 .v12rm{height:42px!important;border:1px solid rgba(255,255,255,.22)!important;border-radius:12px!important;background:rgba(255,255,255,.06)!important;color:#cfe1ff!important;font:700 14px/40px system-ui,sans-serif!important;padding:0 16px!important;cursor:pointer!important;width:auto!important;margin:0!important;box-shadow:none!important}#vx8G.vx9 .v12priv{font:500 11.5px/1.4 system-ui,sans-serif!important;color:#8fa0c4!important;text-align:center!important;margin-top:2px!important}#vx8G.vx9 .v12priv a{color:#7fdcff!important;text-decoration:underline!important;cursor:pointer!important}#vx8G.vx9 .v12file{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important;left:-9999px!important}#vx8G.vx9 .v12stage{position:relative!important;width:240px!important;height:240px!important;align-self:center!important;border-radius:18px!important;overflow:hidden!important;background:#16213f!important;touch-action:none!important}#vx8G.vx9 .v12stage canvas{display:block!important;width:240px!important;height:240px!important;cursor:grab!important;touch-action:none!important;max-width:none!important}#vx8G.vx9 .v12ring{position:absolute!important;inset:12px!important;border-radius:50%!important;border:3px solid #fff!important;box-shadow:0 0 0 400px rgba(5,8,22,.62)!important;pointer-events:none!important}#vx8G.vx9 .v12zr{display:flex!important;align-items:center!important;gap:8px!important;font-size:14px!important}#vx8G.vx9 .v9box input.v12zoom{flex:1!important;height:28px!important;border:0!important;background:0 0!important;padding:0!important;accent-color:#ec4899!important;width:auto!important}#vx8G.vx9 .v12b2{height:44px!important;border:1px solid rgba(255,255,255,.2)!important;border-radius:12px!important;background:rgba(255,255,255,.07)!important;color:#fff!important;font:700 14.5px/42px system-ui,sans-serif!important;padding:0 14px!important;cursor:pointer!important;width:100%!important;margin:0!important;box-shadow:none!important}#vx8G.vx9 .v12b2[disabled]{opacity:.55!important;cursor:default!important}#vx8G.vx9 .v12b2.st{border-color:rgba(255,77,109,.6)!important;background:rgba(255,77,109,.14)!important;color:#ffd0d8!important}#vx8G.vx9 .v9go.v12red{background:linear-gradient(90deg,#64748b,#475569)!important;box-shadow:0 8px 20px rgba(0,0,0,.3)!important}#vx8G.vx9 .v12menu .v9box{align-items:stretch!important;text-align:center!important}#vx8G.vx9 .v12reps{display:flex!important;flex-direction:column!important;gap:8px!important;max-height:50vh!important;overflow:auto!important}#vx8G.vx9 .v12rep{display:flex!important;align-items:center!important;gap:10px!important;text-align:left!important}#vx8G.vx9 .v12rep>span:not(.v12av){flex:1!important;min-width:0!important;font-weight:700!important}#vx8G.vx9 .v12rep small{display:block!important;font-weight:500!important}#vx8G.vx9 .v12rep .v12b2{width:auto!important}#vx8G.vx9 .v9me .v12av+em{max-width:60px!important}#vx8G.vx9 .v9me{gap:5px!important}#vx8G.vx9 .v9lbs .v12av{vertical-align:middle!important;margin:-3px 2px 0 0!important;width:20px!important;height:20px!important;font-size:9px!important}#vx8G.vx9 .gc.v11t .hot.nw,#vx8G.vx9 .gc.v9hero .hot{animation:none!important}#vx8G.vx9 .gc.v11t .hot.nw::after,#vx8G.vx9 .gc.v9hero .hot::after{content:''!important;position:absolute!important;left:0;top:0;right:0;bottom:0;border-radius:inherit;box-shadow:0 0 0 5px rgba(255,45,85,.5);opacity:0;pointer-events:none;animation:v15ring 1.6s ease-out infinite;will-change:transform,opacity}@keyframes v15ring{0%{opacity:.85;transform:scale(.92)}70%{opacity:0;transform:scale(1.18)}100%{opacity:0;transform:scale(1.18)}}html.vx-low #vx8G.vx9 .gc.v11t .hot.nw::after,html.vx-low #vx8G.vx9 .gc.v9hero .hot::after{animation-iteration-count:3}\n/* V26: HD game art feel \u2014 soft glow + light sweep on the thumbnails (transform/opacity only, cheap) */\n#vx8G.vx9 .gc.v11t .v11im:after{content:\"\"!important;position:absolute!important;top:0!important;left:0!important;width:45%!important;height:100%!important;background:linear-gradient(100deg,transparent,rgba(255,255,255,.32),transparent)!important;transform:translateX(-140%) skewX(-12deg)!important;animation:v26sweep 5.5s ease-in-out infinite!important;pointer-events:none!important;z-index:2!important}\n#vx8G.vx9 .gc.v11t:nth-child(3n+1) .v11im:after{animation-delay:.6s!important}#vx8G.vx9 .gc.v11t:nth-child(3n+2) .v11im:after{animation-delay:1.9s!important}#vx8G.vx9 .gc.v11t:nth-child(3n) .v11im:after{animation-delay:3.2s!important}\n#vx8G.vx9 .gc.v11t .v11im img{animation:v26float 4.2s ease-in-out infinite!important}\n#vx8G.vx9 .gc.v11t:nth-child(even) .v11im img{animation-delay:-2.1s!important}\n#vx8G.vx9 .gc.v11t .v11im{box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 4px 14px rgba(0,0,0,.28)!important}\n@keyframes v26sweep{0%,62%{transform:translateX(-140%) skewX(-12deg)}100%{transform:translateX(330%) skewX(-12deg)}}\n@keyframes v26float{0%,100%{transform:scale(1.04) translateY(0)}50%{transform:scale(1.07) translateY(-2px)}}\n@media (prefers-reduced-motion:reduce){#vx8G.vx9 .v11im:after,#vx8G.vx9 .v11im img{animation:none!important}}\n#vx8G.vx9 .v26bd{display:inline-block!important;margin-left:6px!important;padding:1px 7px!important;border-radius:999px!important;font:900 10px/1.5 system-ui,sans-serif!important;font-style:normal!important;vertical-align:middle!important;color:#fff!important;background:linear-gradient(90deg,#60a5fa,#2563eb)!important}\n#vx8G.vx9 .v26bd.own{background:linear-gradient(90deg,#ffe58a,#ffb703)!important;color:#2a1600!important}#vx8G.vx9 .v26bd.adm{background:linear-gradient(90deg,#ff8fa3,#ff2d55)!important}#vx8G.vx9 .v26bd.vip{background:linear-gradient(90deg,#ffd1f4,#ff4fbf)!important}\n#vx8G.vx9 .v26login{margin:6px 6px 0 0!important;padding:7px 12px!important;border-radius:20px!important;border:0!important;background:linear-gradient(135deg,#00d4ff,#3d55ef)!important;color:#0a0e27!important;font:800 12px system-ui,sans-serif!important;cursor:pointer!important}\n#vx8G.vx9 .v26acct{margin:10px 0!important;font:900 18px system-ui,sans-serif!important;color:#fff!important}#vx8G.vx9 .v26acct small{display:block!important;margin-top:4px!important;font:600 11.5px system-ui,sans-serif!important;color:#9fb0d0!important}\n#vx8G.vx9 .v26or{display:block!important;margin:8px 0 6px!important;font-size:11.5px!important;color:#9fb0d0!important}\n\n/* ===== V29: game folders + \"GIF-feel\" moving logos + blinking LIVE (transform/opacity only; runs only while a tile is on screen) ===== */\n#vx8G.vx9 .gm .gc.v11t:not(.v29on) .v11im img,#vx8G.vx9 .gm .gc.v11t:not(.v29on) .v11im:after,#vx8G.vx9 .gm .gc:not(.v29on) .hot,#vx8G.vx9 .gm .gc:not(.v29on) .hot::after,#vx8G.vx9 .gm .gc.v9hero:not(.v29on)::after{animation:none!important}\n#vx8G.vx9 .gm .gc.v29t.v29on .v11im img,#vx8G.vx9 .gm .gc.v29t.v29on .v11hi img{animation:v29pop 3s ease-in-out infinite!important;animation-delay:var(--d,0s)!important;transform-origin:50% 55%!important}\n#vx8G.vx9 .gm .gc.v29t.v29on.v29m-dash .v11im img,#vx8G.vx9 .gm .gc.v29t.v29on.v29m-dash .v11hi img{animation-name:v29dash!important;animation-duration:2.6s!important}\n#vx8G.vx9 .gm .gc.v29t.v29on.v29m-tilt .v11im img,#vx8G.vx9 .gm .gc.v29t.v29on.v29m-tilt .v11hi img{animation-name:v29tilt!important;animation-duration:3.4s!important}\n#vx8G.vx9 .gm .gc.v29t.v29on.v29m-bob .v11im img,#vx8G.vx9 .gm .gc.v29t.v29on.v29m-bob .v11hi img{animation-name:v29bob!important;animation-duration:2.4s!important}\n#vx8G.vx9 .gm .gc.v29t.v29on.v29m-beat .v11im img,#vx8G.vx9 .gm .gc.v29t.v29on.v29m-beat .v11hi img{animation-name:v29beat!important;animation-duration:1.9s!important}\n#vx8G.vx9 .gm .gc.v29t.v29on .v11im:after{animation-duration:3.8s!important}\n#vx8G.vx9 .gc.v29t .v11hi{position:absolute!important}\n#vx8G.vx9 .gc.v29t .v11hi:after{content:\"\"!important;position:absolute!important;top:0;left:0;width:45%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:translateX(-140%) skewX(-12deg);pointer-events:none;z-index:2}\n#vx8G.vx9 .gm .gc.v29t.v29on .v11hi:after{animation:v26sweep 3.8s ease-in-out infinite}\n@keyframes v29pop{0%,62%,100%{transform:scale(1.05)}72%{transform:scale(1.16)}80%{transform:scale(1.01)}88%{transform:scale(1.09)}}\n@keyframes v29dash{0%,100%{transform:scale(1.08) translateX(-3%) rotate(-1deg)}50%{transform:scale(1.15) translateX(3%) rotate(1.5deg)}}\n@keyframes v29tilt{0%,100%{transform:scale(1.09) rotate(-3.5deg)}50%{transform:scale(1.13) rotate(3.5deg)}}\n@keyframes v29bob{0%,100%{transform:scale(1.08) translateY(3%)}50%{transform:scale(1.13) translateY(-4%)}}\n@keyframes v29beat{0%,44%,100%{transform:scale(1.05)}10%{transform:scale(1.15)}20%{transform:scale(1.05)}30%{transform:scale(1.13)}}\n/* LIVE badge */\n#vx8G.vx9 .v29lv{position:absolute!important;left:6px!important;bottom:6px!important;z-index:3!important;display:inline-flex!important;align-items:center!important;gap:4px!important;margin:0!important;padding:2px 7px 2px 6px!important;border-radius:999px!important;background:#e5172f!important;color:#fff!important;font:800 9.5px/14px system-ui,-apple-system,\"Segoe UI\",sans-serif!important;letter-spacing:.07em!important;box-shadow:0 2px 8px rgba(229,23,47,.6),inset 0 0 0 1px rgba(255,255,255,.35)!important;pointer-events:none!important;width:auto!important;height:auto!important;white-space:nowrap!important;text-shadow:none!important}\n#vx8G.vx9 .v29lv i{display:block!important;width:6px!important;height:6px!important;border-radius:50%!important;background:#fff!important;font-size:0!important;box-shadow:0 0 6px #fff!important}\n#vx8G.vx9 .v29lv.st{position:relative!important;left:auto!important;bottom:auto!important;vertical-align:middle!important;margin-left:6px!important}\n#vx8G.vx9 .v29on .v29lv,#vx8G.vx9 .v29lv.st{animation:v29blink 1.1s ease-in-out infinite!important}\n#vx8G.vx9 .v29on .v29lv i,#vx8G.vx9 .v29lv.st i{animation:v29dot .55s steps(2,jump-none) infinite alternate!important}\n@keyframes v29blink{0%,100%{opacity:1}50%{opacity:.4}}\n@keyframes v29dot{from{opacity:1}to{opacity:.15}}\n#vx8G.vx9 .v11hero .v11hi .v29lv{left:8px!important;bottom:8px!important}\n/* sparkles */\n#vx8G.vx9 .v29sp{position:absolute!important;inset:0!important;z-index:2!important;pointer-events:none!important;display:block!important}\n#vx8G.vx9 .v29sp i{position:absolute!important;font:normal 15px/1 system-ui,sans-serif!important;color:#fff!important;text-shadow:0 0 6px #fff,0 0 12px #ffd54a!important;opacity:0!important}\n#vx8G.vx9 .v29sp i:nth-child(1){top:9%;right:12%}\n#vx8G.vx9 .v29sp i:nth-child(2){top:40%;left:9%;font-size:11px!important}\n#vx8G.vx9 .v29sp i:nth-child(3){bottom:24%;right:20%;font-size:13px!important;color:#ffe680!important}\n#vx8G.vx9 .v29on .v29sp i{animation:v29tw 2.4s ease-in-out infinite!important;animation-delay:var(--d,0s)!important}\n#vx8G.vx9 .v29on .v29sp i:nth-child(2){animation-delay:calc(var(--d,0s) - .8s)!important}\n#vx8G.vx9 .v29on .v29sp i:nth-child(3){animation-delay:calc(var(--d,0s) - 1.6s)!important}\n@keyframes v29tw{0%,55%,100%{opacity:0;transform:scale(.2) rotate(0)}70%{opacity:1;transform:scale(1.1) rotate(90deg)}85%{opacity:0;transform:scale(.4) rotate(160deg)}}\nhtml.vx-low #vx8G.vx9 .v29sp{display:none!important}\n/* search + top row */\n#vx8G.vx9 .v29s{display:flex!important;gap:8px!important;max-width:980px!important;margin:0 auto 12px!important;min-width:0!important}\n#vx8G.vx9 .v29q{flex:1 1 auto!important;min-width:0!important;width:100%!important;height:40px!important;padding:0 14px!important;border-radius:999px!important;border:1px solid rgba(127,220,255,.3)!important;background:rgba(255,255,255,.07)!important;color:#fff!important;font:600 16px/38px system-ui,-apple-system,sans-serif!important;outline:0!important;box-shadow:none!important;-webkit-appearance:none!important;appearance:none!important;margin:0!important}\n#vx8G.vx9 .v29q::placeholder{color:rgba(223,246,255,.6)!important}\n#vx8G.vx9 .v29q:focus{border-color:#7dd3fc!important;background:rgba(255,255,255,.11)!important}\n#vx8G.vx9 .v29lb{flex:0 0 auto!important;height:40px!important;padding:0 14px!important;border-radius:999px!important;border:1px solid rgba(255,213,74,.4)!important;background:linear-gradient(180deg,rgba(255,213,74,.18),rgba(255,213,74,.05))!important;color:#ffe08a!important;font:700 13px/38px system-ui,sans-serif!important;white-space:nowrap!important;cursor:pointer!important;margin:0!important}\n#vx8G.vx9 .gm.v29srch .v11tops{display:none!important}\n#vx8G.vx9 .v29gs{display:flex!important;align-items:center!important}\n/* folders */\n#vx8G.vx9 .v29box{max-width:980px!important;margin:0 auto!important;min-width:0!important}\n#vx8G.vx9 .v29fold{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:20px 12px!important;padding:12px 0 6px!important;min-width:0!important}\n@media (min-width:640px){#vx8G.vx9 .v29fold{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:24px 16px!important}}\n#vx8G.vx9 .v29f{position:relative!important;display:block!important;width:100%!important;min-width:0!important;margin:0!important;padding:10px 10px 10px!important;border:0!important;border-radius:4px 18px 18px 18px!important;background:radial-gradient(circle at 85% 0%,rgba(255,255,255,.28),transparent 46%),linear-gradient(155deg,var(--c1),var(--c2))!important;color:#fff!important;text-align:left!important;cursor:pointer!important;box-shadow:0 10px 22px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.4)!important;font-family:inherit!important;-webkit-tap-highlight-color:transparent!important;transition:transform .15s!important;overflow:visible!important}\n#vx8G.vx9 .v29f:active{transform:scale(.96)!important}\n#vx8G.vx9 .v29f:before{content:\"\"!important;position:absolute!important;left:0!important;top:-10px!important;width:42%!important;height:14px!important;border-radius:9px 12px 0 0!important;background:var(--c1)!important;filter:brightness(1.18)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.4)!important}\n#vx8G.vx9 .v29f:after{content:\"\"!important;position:absolute!important;inset:-2px!important;border-radius:6px 20px 20px 20px!important;box-shadow:0 0 0 2px rgba(255,255,255,.55),0 0 22px 4px var(--c1)!important;opacity:0!important;pointer-events:none!important}\n#vx8G.vx9 .v29f.v29on:after{animation:v29glow 2.4s ease-in-out infinite!important}\n@keyframes v29glow{0%,100%{opacity:.1}50%{opacity:.85}}\n#vx8G.vx9 .v29col{position:relative!important;display:grid!important;grid-template-columns:1fr 1fr!important;gap:5px!important;width:100%!important;aspect-ratio:1/1!important;padding:5px!important;border-radius:13px!important;background:rgba(0,0,0,.28)!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.35)!important;box-sizing:border-box!important}\n#vx8G.vx9 .v29col>span{position:relative!important;display:flex!important;align-items:center!important;justify-content:center!important;min-width:0!important;border-radius:9px!important;overflow:hidden!important;background:rgba(255,255,255,.14)!important}\n#vx8G.vx9 .v29col img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important;max-width:none!important;margin:0!important;border:0!important;padding:0!important;border-radius:0!important}\n#vx8G.vx9 .v29col i{font-style:normal!important;font-size:28px!important}\n#vx8G.vx9 .v29col>span:after{content:\"\"!important;position:absolute!important;inset:0!important;background:#fff!important;opacity:0!important;pointer-events:none!important}\n#vx8G.vx9 .v29f.v29on .v29col>span{animation:v29cell 3.2s ease-in-out infinite!important}\n#vx8G.vx9 .v29f.v29on .v29col>span:after{animation:v29flash 3.2s ease-in-out infinite!important}\n#vx8G.vx9 .v29f.v29on .v29col>span:nth-child(2),#vx8G.vx9 .v29f.v29on .v29col>span:nth-child(2):after{animation-delay:.8s!important}\n#vx8G.vx9 .v29f.v29on .v29col>span:nth-child(4),#vx8G.vx9 .v29f.v29on .v29col>span:nth-child(4):after{animation-delay:1.6s!important}\n#vx8G.vx9 .v29f.v29on .v29col>span:nth-child(3),#vx8G.vx9 .v29f.v29on .v29col>span:nth-child(3):after{animation-delay:2.4s!important}\n@keyframes v29cell{0%,26%,100%{transform:scale(1)}10%{transform:scale(1.09)}}\n@keyframes v29flash{0%,22%,100%{opacity:0}8%{opacity:.38}}\n#vx8G.vx9 .v29col>span.v29sw img{animation:v29flip .5s ease-out!important}\n@keyframes v29flip{from{transform:perspective(300px) rotateY(90deg);opacity:.3}to{transform:none;opacity:1}}\n#vx8G.vx9 .v29f .v29lv{left:auto!important;right:9px!important;bottom:auto!important;top:9px!important}\n#vx8G.vx9 .v29f b{display:block!important;margin:8px 2px 0!important;font:800 14px/1.2 system-ui,-apple-system,sans-serif!important;color:#fff!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;text-shadow:0 1px 3px rgba(0,0,0,.45)!important}\n#vx8G.vx9 .v29f small{display:block!important;margin:2px 2px 0!important;font:600 11px/1.25 system-ui,sans-serif!important;color:rgba(255,255,255,.88)!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}\n#vx8G.vx9 .v29fold.v29in .v29f{animation:v29in .42s cubic-bezier(.2,.9,.3,1.25) backwards!important;animation-delay:calc(var(--i)*55ms)!important}\n@keyframes v29in{from{opacity:0;transform:scale(.6) translateY(14px)}to{opacity:1;transform:none}}\n/* open folder */\n#vx8G.vx9 .v29fv{position:relative!important;margin:6px 0 4px!important;padding:12px 10px 14px!important;border-radius:20px!important;background:linear-gradient(160deg,color-mix(in srgb,var(--c1) 30%,transparent),color-mix(in srgb,var(--c2) 22%,transparent))!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 12px 28px rgba(0,0,0,.35)!important;min-width:0!important}\n@supports not (background:color-mix(in srgb,red 50%,blue)){#vx8G.vx9 .v29fv{background:rgba(255,255,255,.06)!important}}\n#vx8G.vx9 .v29fv.v29in{animation:v29open .42s cubic-bezier(.2,.9,.25,1.12) both!important;transform-origin:var(--ox,50%) var(--oy,0px)!important}\n@keyframes v29open{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}\n#vx8G.vx9 .v29fv.v29in .v29fg .gc{animation:v29in .4s cubic-bezier(.2,.9,.3,1.3) backwards!important;animation-delay:calc(var(--i,0)*40ms + .15s)!important}\n#vx8G.vx9 .v29fh{display:flex!important;align-items:center!important;gap:10px!important;margin:0 0 12px!important;min-width:0!important}\n#vx8G.vx9 .v29bk{flex:0 0 auto!important;height:34px!important;padding:0 12px!important;border-radius:999px!important;border:1px solid rgba(255,255,255,.25)!important;background:rgba(0,0,0,.3)!important;color:#fff!important;font:700 13px/32px system-ui,sans-serif!important;cursor:pointer!important;margin:0!important}\n#vx8G.vx9 .v29ft{flex:1 1 auto!important;min-width:0!important;display:block!important}\n#vx8G.vx9 .v29ft b{display:block!important;font:800 16px/1.2 system-ui,-apple-system,sans-serif!important;color:#fff!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}\n#vx8G.vx9 .v29ft small{display:block!important;font:600 11.5px/1.3 system-ui,sans-serif!important;color:rgba(255,255,255,.75)!important}\n#vx8G.vx9 .v29fh .v29lv.st{margin:0!important;flex:0 0 auto!important}\n#vx8G.vx9 .v29fv .gs{margin-top:14px!important}\n#vx8G.vx9 .v29fg{margin:0!important}\n@media (prefers-reduced-motion:reduce){#vx8G.vx9 .v29t *,#vx8G.vx9 .v29f,#vx8G.vx9 .v29f *,#vx8G.vx9 .v29f:after,#vx8G.vx9 .v29fv,#vx8G.vx9 .v29fv .gc,#vx8G.vx9 .v29lv,#vx8G.vx9 .v29lv i,#vx8G.vx9 .v29col>span:after{animation:none!important}#vx8G.vx9 .v29sp{display:none!important}}\n#vx8G.vx9 .gm .v12hi{flex-wrap:wrap!important;row-gap:8px!important}\n#vx8G.vx9 .gm .v12hi .v12ht{flex:1 1 150px!important;min-width:0!important;width:auto!important}\n#vx8G.vx9 .gm .v12hi>button{flex:1 1 auto!important;width:auto!important;max-width:100%!important;white-space:nowrap!important;margin:0!important}\n@media (min-width:900px){#vx8G.vx9 .v29fold{grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:24px 14px!important}#vx8G.vx9 .v29f b{font-size:13px!important}}\n#vx8G.vx9 .v11hero .v11hi .v29lv{top:8px!important;bottom:auto!important;left:8px!important}\n";
  var ngf53Done = {};
  function ngf53Exec(file) {
    if (ngf53Done[file]) return true;
    var code = NGF53_INLINE[file];
    if (!code) return false;
    try {
      var sc = document.createElement("script");
      sc.setAttribute("data-ngf53-inline", file);
      if (file === "vx69l.js") sc.setAttribute("data-vx69l", "1");
      sc.textContent = code;
      (document.body || document.documentElement).appendChild(sc);
      ngf53Done[file] = true;
      return true;
    } catch (e) { return false; }
  }
  window.__ngf53Exec = ngf53Exec;
  /* v39 earliest: vxgame stripped by vx8 before Retry -> preserve
     target + reload count in sessionStorage at script load. */
  var ngf41Target = "", ngf41OpenId = "", ngf41Reloads = 0;
  try {
    var ngf41M = /[?&](?:vxgame|ngfopen)=([a-z0-9]+)/.exec(location.search)
      || /^#game-([a-z0-9]+)$/.exec(location.hash || "");
    if (/[?&]ngfopen=/.test(location.search) && ngf41M) ngf41OpenId = ngf41M[1];
    if (ngf41M) sessionStorage.setItem("ngf46target", ngf41M[1]);
    ngf41Target = sessionStorage.getItem("ngf46target") || "";
    ngf41Reloads = parseInt(sessionStorage.getItem("ngf46reloads") || "0", 10) || 0;
  } catch (e) {}
  /* v48: ludo deep-link markers strip immediately (target saved
     above) -> vx8/g9 auto-open blank dialog hudaina; own dialog
     ngf48DeepLudo flag bata khulchha, reload chhaina */
  var ngf48DeepLudo = false;
  try {
    if (/[?&](?:vxgame|ngfopen)=ludo(?:&|$)/.test(location.search)
        || /#game-ludo/.test(location.hash || "")) {
      ngf48DeepLudo = true;
      var ngf48Q = location.search
        .replace(/([?&])(?:vxgame|ngfopen)=ludo(&|$)/g,
                 function (m, a, b) { return b === "&" ? a : ""; })
        .replace(/[?&]$/, "");
      var ngf48H = (location.hash || "").replace(/#game-ludo.*$/, "");
      history.replaceState(null, "",
        location.pathname + ngf48Q + ngf48H);
    }
  } catch (e) {}

  /* v50 deep-link immediate shell: script start mai kill CSS +
     own dialog spinner + guard, mirror load pachhi matra.
     vx8 blank cover le kahilei jitdaina, mirror slow/fail bhaye
     pani spinner/Retry dekhchha. Pachhi ngf46OpenLudo le yo
     shell adopt garera lobby render garchha. */
  try {
    if (ngf48DeepLudo && !window.__ngf46Open) {
      window.__ngf46Open = true;
      window.__ngf50Shell = true;
      window.__ngf50Adopted = false;
      var ngf50Hub = null, ngf50Attempt = 0, ngf50Loading = false;
      /* v51 text-based blank sweep: fixed dialog, text ma
         Games & Fun + Login/Register, body khali (tile/Play
         Online chhaina) -> remove, id/class/shadow j sukai */
      var ngf51SweepBusy = false;
      var ngf51BlankSweep = function () {
        if (ngf51SweepBusy || !window.__ngf46Open) return;
        ngf51SweepBusy = true;
        try {
          var own = document.getElementById("ngf46-ludo");
          var els = document.querySelectorAll(
            "html > *, body > *, body > * > *");
          var hits = [];
          for (var i = 0; i < els.length; i++) {
            var el = els[i];
            if (!el || el === own) continue;
            if (own && (el.contains(own) || own.contains(el)))
              continue;
            var id = el.id || "";
            if (id.indexOf("ngf") === 0) continue;
            if (el.tagName === "SCRIPT" || el.tagName === "STYLE"
                || el.tagName === "LINK" || el.tagName === "HEAD"
                || el.tagName === "BODY") continue;
            var txt = (el.textContent || "")
              .replace(/\s+/g, " ");
            if (el.shadowRoot)
              txt += " " + (el.shadowRoot.textContent || "")
                .replace(/\s+/g, " ");
            if (!/Games\s*&\s*Fun/.test(txt)) continue;
            if (!/Login/.test(txt) || !/Register/.test(txt))
              continue;
            if (/Play Online|vs Computer/.test(txt)) continue;
            if (el.querySelector
                && el.querySelector('.gc[data-g], [data-g="ludo"]'))
              continue;
            if (txt.length > 500) continue; /* body khali hoina */
            var fixed = id === "vx8G" || id === "vx22Load"
              || el.getAttribute("role") === "dialog";
            if (!fixed) {
              try {
                fixed = window.getComputedStyle(el).position
                  === "fixed";
              } catch (e) {}
            }
            if (!fixed) continue;
            hits.push(el);
          }
          hits.forEach(function (el) {
            /* topmost matra: parent pani hit bhaye parent le
               nai hatauchha */
            for (var j = 0; j < hits.length; j++)
              if (hits[j] !== el && hits[j].contains(el)) return;
            if ((el.id || "") === "vx8G") ngf50Hub = el;
            try { el.remove(); } catch (e) {
              el.style.setProperty("display", "none", "important");
            }
          });
        } catch (e) {}
        ngf51SweepBusy = false;
      };
      window.__ngf51BlankSweep = ngf51BlankSweep;
      var ngf50Kill = function () {
        try {
          if (!document.getElementById("ngf49-kill")) {
            var st = document.createElement("style");
            st.id = "ngf49-kill";
            st.textContent =
              "body #vx8G,body #vx22Load,body [id^=\"vx8\"],"
              + "body [id^=\"vx22\"],body [class*=\"vx8\"],html>#vx8G,html>#vx22Load,html>[id^=\"vx8\"],html>[id^=\"vx22\"]"
              + "{display:none!important;visibility:hidden!important;"
              + "pointer-events:none!important}"
              + "html>#ngf46-ludo,body #ngf46-ludo{display:block!important;"
              + "visibility:visible!important;pointer-events:auto!important}";
            (document.head || document.documentElement).appendChild(st);
          }
          try { window.__vx22Deep = null; } catch (e) {}
          var ld = document.getElementById("vx22Load");
          if (ld) ld.remove();
          var hub = document.getElementById("vx8G");
          if (hub) { ngf50Hub = hub; hub.remove(); }
          ngf51BlankSweep();
          var own = document.getElementById("ngf46-ludo");
          /* v52 shell stays until user X: kasaile remove gare
             guard le feri halchha (spinner/Retry visible) */
          if (!own && window.__ngf46Open
              && !window.__ngf52UserClosed
              && typeof ngf52ReviveShell === "function") {
            ngf52ReviveShell();
            own = document.getElementById("ngf46-ludo");
          }
          if (own && document.documentElement
              && document.documentElement.lastElementChild !== own)
            document.documentElement.appendChild(own);
        } catch (e) {}
      };
      window.__ngf50StopGuard = function () {
        try {
          if (window.__ngf50GuardTimer)
            clearInterval(window.__ngf50GuardTimer);
          window.__ngf50GuardTimer = null;
          var st = document.getElementById("ngf49-kill");
          if (st) st.remove();
          try {
            window.__ngf51Obs && window.__ngf51Obs.disconnect();
          } catch (e) {}
          window.__ngf51Obs = null;
          if (ngf50Hub && !document.getElementById("vx8G")
              && document.body) {
            ngf50Hub.classList.remove("on", "in-game");
            document.body.appendChild(ngf50Hub);
          }
          ngf50Hub = null;
        } catch (e) {}
      };
      var ngf50Close = function () {
        window.__ngf52UserClosed = true;
        window.__ngf46Open = false;
        window.__ngf50Shell = false;
        window.__ngf50Adopted = false;
        window.__ngf50StopGuard();
        try {
          var own = document.getElementById("ngf46-ludo");
          if (own) own.remove();
        } catch (e) {}
      };
      var ngf50D = document.createElement("div");
      ngf50D.id = "ngf46-ludo";
      ngf50D.style.cssText = "position:fixed;inset:0;z-index:2147483647;"
        + "overflow-y:auto;-webkit-overflow-scrolling:touch;color:#fff;"
        + "background:linear-gradient(160deg,#12082e,#071426 60%,#04101f);"
        + "font-family:system-ui,-apple-system,Roboto,sans-serif";
      ngf50D.innerHTML =
        '<style>@keyframes ngf50spin{to{transform:rotate(360deg)}}'
        + '.ngf50-spinner{width:52px;height:52px;margin:18px auto;'
        + 'border:6px solid rgba(255,255,255,.25);border-top-color:#f59e0b;'
        + 'border-radius:50%;animation:ngf50spin .8s linear infinite}</style>'
        + '<div style="display:flex;align-items:center;gap:10px;'
        + 'padding:14px 16px;position:sticky;top:0;z-index:2;'
        + 'background:rgba(10,8,40,.92)"><div style="font-size:20px;'
        + 'font-weight:900">🎲 VDJ Ludo</div>'
        + '<div style="opacity:.75;font-size:13px">Free · play with real visitors</div>'
        + '<button type="button" id="ngf46-x" aria-label="Close" style="margin-left:auto;'
        + 'width:44px;height:44px;border:0;border-radius:50%;background:#f43f5e;'
        + 'color:#fff;font-size:20px;font-weight:900;cursor:pointer">✕</button></div>'
        + '<div id="ngf46-body" style="padding:6px 8px 40px">'
        + '<div id="ngf50-loading" style="text-align:center;padding:48px 16px;'
        + 'font-weight:800"><div class="ngf50-spinner"></div>'
        + 'Loading VDJ Ludo…</div></div>';
      document.documentElement.appendChild(ngf50D);
      ngf50D.querySelector("#ngf46-x").onclick = ngf50Close;
      var ngf52ReviveShell = function () {
        try {
          if (document.getElementById("ngf46-ludo")) return;
          var d = ngf50D.cloneNode(true);
          document.documentElement.appendChild(d);
          var x = d.querySelector("#ngf46-x");
          if (x) x.onclick = ngf50Close;
          var rb = d.querySelector("#ngf50-retry");
          if (rb) rb.onclick = function () {
            window.__ngf50LoadRetry && window.__ngf50LoadRetry();
          };
        } catch (e) {}
      };
      window.__ngf52ReviveShell = ngf52ReviveShell;
      ngf50Kill();
      try {
        if (window.MutationObserver && !window.__ngf51Obs) {
          window.__ngf51Obs = new MutationObserver(function () {
            if (window.__ngf46Open) ngf51BlankSweep();
          });
          window.__ngf51Obs.observe(document.documentElement,
            { childList: true, subtree: true });
        }
      } catch (e) {}
      window.__ngf50GuardTimer = setInterval(function () {
        if (window.__ngf46Open) ngf50Kill();
      }, 150);
      /* mirror GitHub first, tab.bot alternating, register nabhai
         samma retry (cache-bust pachhilla attempt ma) */
      var ngf50Ready = function () {
        try { return !!(window.vx9G && window.vx9G.ludo); }
        catch (e) { return false; }
      };
      var ngf50LoadNext = function () {
        if (!window.__ngf46Open || ngf50Ready()) {
          ngf50Loading = false; return;
        }
        /* v53: inline g9-ludo register turuntai, network chhaina;
           register bhayena bhane matra tala multi-host fallback */
        if (ngf53Exec("g9-ludo.js") && ngf50Ready()) {
          ngf50Loading = false; return;
        }
        ngf50Loading = true;
        /* v52 multi-host: jsdelivr -> github.io -> githack ->
           tab.bot, device/VPN ma euta host block bhaye arko */
        var ngf52Hosts = ["https://cdn.jsdelivr.net/gh/Nepalianonymous/whatsnap@main/games-mirror/","https://nepalianonymous.github.io/whatsnap/games-mirror/","https://rawcdn.githack.com/Nepalianonymous/whatsnap/main/games-mirror/","https://vdjneshan-media.sites.tab.bot/m/"];
        var ngf52Host = ngf52Hosts[ngf50Attempt % ngf52Hosts.length];
        var bust = ngf50Attempt > 3 ? "&r=" + Date.now() : "";
        var url = ngf52Host + "g9-ludo.js?v=53" + bust;
        ngf50Attempt++;
        var sc = document.createElement("script");
        sc.async = true; sc.src = url;
        sc.setAttribute("data-ngf50-ludo", "1");
        var fin = false;
        var next = function () {
          if (fin) return; fin = true;
          if (ngf50Ready()) { ngf50Loading = false; return; }
          setTimeout(ngf50LoadNext, 400);
        };
        var to = setTimeout(next, 6000);
        sc.onload = function () { clearTimeout(to); next(); };
        sc.onerror = function () {
          clearTimeout(to);
          try { sc.remove(); } catch (e) {}
          next();
        };
        (document.body || document.documentElement).appendChild(sc);
      };
      window.__ngf50LoadRetry = function () {
        /* Retry tap = turuntai feri load, pending attempt parkhai chhaina */
        ngf50Attempt = 0;
        ngf50LoadNext();
      };
      ngf50LoadNext();
      /* 15s load bhayena: own dialog bhitra Retry, blank hoina */
      var ngf50ShowRetry = function () {
        try {
          if (!window.__ngf46Open || ngf50Ready()) return;
          var body = document.getElementById("ngf46-body");
          if (!body || body.querySelector(".ngf46-host")
              || document.getElementById("ngf50-retry")) return;
          var box = document.createElement("div");
          box.id = "ngf50-retry-box";
          box.style.cssText = "text-align:center;padding:8px 16px 32px";
          box.innerHTML = "Ludo load dhilo bhayo (internet/VPN check garnus). "
            + '<button type="button" id="ngf50-retry" style="padding:12px 22px;'
            + 'border:0;border-radius:999px;background:#f59e0b;'
            + 'font-weight:900;cursor:pointer">Retry</button>';
          body.appendChild(box);
          box.querySelector("#ngf50-retry").onclick = function () {
            try { box.remove(); } catch (e) {}
            window.__ngf50LoadRetry();
            setTimeout(ngf50ShowRetry, window.__ngf50RetryMs || 15000);
          };
        } catch (e) {}
      };
      setTimeout(ngf50ShowRetry, window.__ngf50RetryMs || 15000);
    }
  } catch (e) {}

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
    if (m.target && m.target.id === "ngf17-frame") return true;
    var lists = [m.addedNodes, m.removedNodes];
    for (var i = 0; i < 2; i++) {
      var L = lists[i]; if (!L) continue;
      for (var j = 0; j < L.length; j++) {
        var nd = L[j];
        if (nd && (nd.id === "ngf17-frame" || nd.id === "ngf15-bar"))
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
    '<div id="ngf-bar"><button id="ngf-btn" type="button">🏆 v52 · <span id="ngf-btn-points">0</span> pts · 🪙 <span id="ngf-btn-coins">0</span></button>'
    + '<button id="ngf-fm-btn" type="button">📻 FM</button></div>'
    + '<div id="ngf-record-card" role="status">🏆 0 wins · 🎮 0 plays · 🪙 0 · ⭐ 0 pts · 🔥 0<span class="ngf-rc-recent"></span></div>' 
    + '<div id="ngf-entry" role="status"></div>'
    + '<div id="ngf-panel">'
    + '<h3>🏆 Neshan Games Points <span style="background:#f59e0b;color:#111;border-radius:6px;padding:1px 6px;font-size:11px">v52</span></h3>'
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
      if ((fixed || dlg) && ngf32IsGameDialog(up, c) && ngfVisibleEl(up)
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
    if (ngf15Bar.previousElementSibling !== media) // move change ma matra
      media.parentNode.insertBefore(ngf15Bar, media.nextSibling);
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

  function ngf32IsGameDialog(dlg, media) { // v32 strict: post reader hoina
    try {
      var t = ngfElText(dlg).slice(0, 1500);
      if (/[?&]vxgame=/.test(location.search)) return true;
      if (/copy link|🌐 original|translate|नेपाली|min read|views/i.test(t)
          && !/search\s+\d+\s+games/i.test(t)) return false; // blog post reader
      if (/search\s+\d+\s+games|game folders|all games/i.test(t)) return false;
      return /VDJ Ludo|8 Ball Pro|Turbo Racer|Candy Pop|Rail Runner|Hill Rider|Worm Arena|Fruit Slash|Lucky Jack|Blaze|2 Player Duel|City Driver|Burger Rush|Pumpu|Word Trek|Block Burst|Tower Stack|Chess vs AI|Sudoku|Daily Connect|Solitaire|Minesweeper|Flag Quiz|2048|Snake|Flappy|Tic-Tac|Memory Match|Rock Paper|Spin the Wheel|Typing Speed|Love Calculator|Nepal GK|Word Guess/i.test(t)
        || (media && media.tagName === "CANVAS"
            && /score|level|start|play|game over|you win|restart|pause/i.test(t));
    } catch (e) { return false; }
  }
  function ngf17DialogFor(media) { // strict: fixed/dialog/modal ancestor matra
    if (!media || !media.isConnected || !ngfVisibleEl(media)) return null;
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
      if ((fixed || dlg) && ngf32IsGameDialog(up, media) && ngfVisibleEl(up)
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
  function ngfSyncV17Inner() {
    if (document.hidden) return;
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
  function ngf18PolishList() {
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

  /* ---------- v31: invisible game-loading fix ----------
     All 37 games tested OK; stuck = hub loads g9-<id>.js on tap with
     no timeout from slow tab.bot. Preload invisibly so tap = instant.
     No card/overlay/frame, original look untouched. */
  var ngf31Games = ["ludo","pool","race","candy","runner","chess","hill",
    "slither","fruit","jump","duet","duo","drive","burger","pet","words",
    "blocks","stack","sudoku","daily","connect","solitaire","mines","flags"];
  var ngf31Names = {"VDJ Ludo":"ludo","8 Ball Pro":"pool","Turbo Racer 3D":"race",
    "Candy Pop":"candy","Rail Runner":"runner","Hill Rider":"hill",
    "Worm Arena":"slither","Fruit Slash":"fruit","Lucky Jack":"jump",
    "Blaze & Brook":"duet","2 Player Duel":"duo","City Driver":"drive",
    "Burger Rush":"burger","Pumpu Pet":"pet","Word Trek":"words",
    "Block Burst":"blocks","Tower Stack":"stack","Chess vs AI":"chess",
    "Sudoku":"sudoku","Vdjneshan Daily":"daily","Daily Connect":"connect",
    "Solitaire":"solitaire","Minesweeper":"mines","Flag Quiz":"flags"};
  var ngf31State = {}, ngf31Queue = ngf31Games.slice(), ngf31Busy = false;
  var ngf31SpinId = "", ngf31SpinSince = 0, ngf31Retried = {};
  function ngf31Ready(id){ try{return !!(window.vx9G&&window.vx9G[id]);}catch(e){return false;} }
  /* v44 mirror: GitHub Pages copy of Dfn own g9/g9-ludo/g9.css/
     vx69l. Mirror first, 6s timeout, fallback tab.bot. */
  var NGF44_MIRROR = "https://nepalianonymous.github.io/whatsnap/games-mirror/";
  var NGF44_TAB = "https://vdjneshan-media.sites.tab.bot/m/";
  /*NGF44-PURE-START*/
  function ngf44PickUrl(mirrorOk) {
    return mirrorOk ? NGF44_MIRROR : NGF44_TAB;
  }
  function ngf44MirrorFile(id) {
    return id === "ludo" ? "g9-ludo.js" : "";
  }
  function ngf45DeepId(search, hash) {
    var m = /[?&](?:vxgame|ngfopen)=([a-z0-9]+)/.exec(search || "")
      || /^#game-([a-z0-9]+)$/.exec(hash || "")
      || /#game-([a-z0-9]+)/.exec(hash || "");
    return m ? m[1] : "";
  }
  function ngf45ShouldWatchPlay(ready, dialogOn, inGame, hasContent, done) {
    return !!(ready && dialogOn && inGame && !hasContent && !done);
  }
  /*NGF44-PURE-END*/
  var ngf45LoadWaiters = {};
  function ngf44Load(file, check, done, timeoutMs) {
    /* v45 single-flight per file: concurrent preload+retry share
       one script chain; try mirror, then tab.bot */
    if (check()) { done(true); return; }
    /* v53 inline first: embedded code execute, register turuntai;
       check pass bhaye network fetch kahilei hudaina */
    if (NGF53_INLINE[file] && ngf53Exec(file) && check()) {
      done(true); return;
    }
    if (ngf45LoadWaiters[file]) {
      ngf45LoadWaiters[file].push(done); return;
    }
    ngf45LoadWaiters[file] = [done];
    var finish = function (ok) {
      var w = ngf45LoadWaiters[file] || [];
      delete ngf45LoadWaiters[file];
      w.forEach(function (cb) { try { cb(ok); } catch (e) {} });
    };
    done = finish;
    var ngf52Bases = ["https://cdn.jsdelivr.net/gh/Nepalianonymous/whatsnap@main/games-mirror/","https://nepalianonymous.github.io/whatsnap/games-mirror/","https://rawcdn.githack.com/Nepalianonymous/whatsnap/main/games-mirror/","https://vdjneshan-media.sites.tab.bot/m/"];
    var urls = ngf52Bases.map(function (b, bi) {
      return b + file + "?v=53" + (bi === 3 ? "&r=" + Date.now() : "");
    });
    var i = 0;
    (function next() {
      if (check()) { done(true); return; }
      if (i >= urls.length) { done(check()); return; }
      var sc = document.createElement("script");
      sc.async = true; sc.src = urls[i++];
      if (file === "vx69l.js") sc.setAttribute("data-vx69l", "1");
      var fin = false;
      var to = setTimeout(function () {
        if (fin) return; fin = true;
        /* v45: do NOT remove script on timeout; a slow mirror
           script may still execute+register, watcher recovers */
        if (check()) done(true); else next();
      }, timeoutMs || 10000);
      sc.onload = function () {
        if (fin) return; fin = true; clearTimeout(to);
        if (check()) done(true); else next();
      };
      sc.onerror = function () {
        if (fin) return; fin = true; clearTimeout(to);
        try { sc.remove(); } catch (e) {}
        next();
      };
      (document.body || document.documentElement).appendChild(sc);
    })();
  }
  function ngf44Css() {
    try {
      if (document.querySelector('[data-ngf46-css]')) return;
      /* v53 inline css: embedded g9.css, network chhaina */
      var st53 = document.createElement("style");
      st53.setAttribute("data-ngf46-css", "1");
      st53.textContent = NGF53_CSS;
      (document.head || document.documentElement).appendChild(st53);
      return;
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.setAttribute("data-ngf46-css", "1");
      var ngf52CssBases = ["https://cdn.jsdelivr.net/gh/Nepalianonymous/whatsnap@main/games-mirror/","https://nepalianonymous.github.io/whatsnap/games-mirror/","https://rawcdn.githack.com/Nepalianonymous/whatsnap/main/games-mirror/","https://vdjneshan-media.sites.tab.bot/m/"];
      var ngf52CssI = 0;
      l.href = ngf52CssBases[0] + "g9.css?v=53";
      l.onerror = function () {
        ngf52CssI++;
        if (ngf52CssI < ngf52CssBases.length)
          l.href = ngf52CssBases[ngf52CssI] + "g9.css?v=53"
            + (ngf52CssI === 3 ? "&r=" + Date.now() : "");
      };
      document.head.appendChild(l);
    } catch (e) {}
  }
  function ngf31Load(id, bust, done){
    if (ngf31Ready(id)) { if (done) done(); return; }
    if (id === "ludo") {
      ngf31State[id] = 1;
      ngf44Load("g9-ludo.js", function () { return ngf31Ready("ludo"); },
        function (ok) {
          ngf31State[id] = ok ? 2 : 0;
          if (ok) ngf44PreloadVoice();
          if (done) done();
        });
      return;
    }
    if (ngf31State[id] === 1 && !bust) { if (done) done(); return; }
    ngf31State[id] = 1;
    var sc = document.createElement("script"); sc.async = true;
    sc.src = "https://vdjneshan-media.sites.tab.bot/m/g9-" + id + ".js?v="
      + (window.__vx9V || "29.0") + (bust ? "&r=" + Date.now() : "");
    var fin = false;
    var to = setTimeout(function(){ if (fin) return; fin = true;
      ngf31State[id] = 0; try{sc.remove();}catch(e){}
      if (!bust) ngf31Load(id, true, done); else if (done) done(); }, 8000);
    sc.onload = function(){ if (fin) return; fin = true; clearTimeout(to);
      ngf31State[id] = ngf31Ready(id) ? 2 : 0;
      if (!ngf31Ready(id) && !bust) ngf31Load(id, true, done);
      else if (done) done(); };
    sc.onerror = function(){ if (fin) return; fin = true; clearTimeout(to);
      ngf31State[id] = 0; try{sc.remove();}catch(e){}
      if (!bust) setTimeout(function(){ ngf31Load(id, true, done); }, 1200);
      else if (done) done(); };
    (document.body || document.documentElement).appendChild(sc);
  }
  function ngf31SlowNet(){
    try{ var c = navigator.connection || {};
      return !!(c.saveData || /(^|-)2g$/.test(c.effectiveType || "")); }
    catch(e){ return false; }
  }
  /* v33: sequential preload REMOVED — sabai game script agadi load
     garda shared init/guard state bigriyo, game body black/blank
     bhayo (Dfn screenshot + v31 browser test). Hub kai original
     tap-load behavior farkiyo; watchdog matra baki. */

  /* v33: black/blank body watchdog + container collapse rokne.
     Hub le game shadow DOM (.v9sh) bhitra render garchha; body
     khali/collapse bhaye header matra dekhine black screen huncha.
     Shadow bhitra ko content height <80px 6s samma bhaye ekchoti
     auto deep-link reload, feri blank bhaye Retry button. */
  var ngf33BlankSince = 0, ngf33BlankId = "";
  /* v36 root fix: v35 ngf33IsBlank still required !hasLoad, so a
     stuck .v9load (hub script loader has NO timeout; a hung
     tab.bot request never fires onload/onerror) never triggered
     re-open/Retry. Height also false-OKs on empty wrappers.
     Now: real content = non-style text/buttons/canvas in shadow
     or light DOM, loader excluded; stuck loader counts blank. */
  function ngf33IsBlank(inGame, hasLoad, hasContent) {
    return !!(inGame && !hasContent);
  }
  function ngf33GameId(hub) {
    var m = /[?&]vxgame=([a-z0-9]+)/.exec(location.search);
    if (m && ngf31Games.indexOf(m[1]) >= 0) return m[1];
    var hd = hub && hub.querySelector(".gtt b");
    var t = hd ? (hd.textContent || "") : "";
    for (var k in ngf31Names) if (t.indexOf(k) >= 0) return ngf31Names[k];
    return "";
  }
  function ngf37Visible(el) {
    try {
      if (!el || !el.getBoundingClientRect) return true;
      var r = el.getBoundingClientRect();
      if (r.height < 40 || r.width < 40) return false;
      var cs = window.getComputedStyle ? getComputedStyle(el) : null;
      if (cs && (cs.display === "none" || cs.visibility === "hidden"
        || +cs.opacity === 0)) return false;
      return true;
    } catch (e) { return true; }
  }
  function ngf36NodeContent(root) {
    if (!root) return false;
    var kids = root.children || [], txt = "";
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.tagName === "STYLE" || el.tagName === "SCRIPT") continue;
      if (el.id === "ngf33-retry" || el.id === "ngf31-retry") continue;
      if (el.classList && (el.classList.contains("v9load")
        || el.classList.contains("v9adtop"))) continue;
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      /* Back/Login/Register chrome is NOT game content */
      if (/^(‹?\s*Back|✕|🔐?\s*Login.*|Register.*|Login\/Register.*)$/i.test(t))
        continue;
      txt += " " + t.replace(/‹?\s*Back|✕|🔐?\s*Login(\/Register)?|Register|Retry/gi, " ");
      if (el.querySelector && el.querySelector("canvas,img,iframe"))
        return true;
      if (el.querySelector) {
        var btns = el.querySelectorAll("button");
        for (var j = 0; j < btns.length; j++) {
          var bt = (btns[j].textContent || "").trim();
          if (bt && !/^(‹?\s*Back|✕|.*Login.*|.*Register.*|.*Retry.*)$/i.test(bt))
            return true;
        }
      }
    }
    return txt.replace(/\s+/g, " ").trim().length > 20;
  }
  function ngf45Shown(el) {
    try {
      var cs = window.getComputedStyle ? getComputedStyle(el) : null;
      return !(cs && (cs.display === "none"
        || cs.visibility === "hidden" || +cs.opacity === 0));
    } catch (e) { return true; }
  }
  function ngf36HasContent(gv) {
    if (!gv) return false;
    /* v45: shadow text/buttons = content even if host rect
       collapsed (<40px); rect gate caused false-blank re-play
       loop resetting a rendered lobby */
    var host = gv.querySelector(".v9sh");
    if (host && host.shadowRoot)
      return ngf45Shown(host) && ngf36NodeContent(host.shadowRoot);
    return ngf45Shown(gv) && ngf36NodeContent(gv);
  }
  function ngf36LoadHub(id, done) {
    if (window.vx9Hub && window.vx9Hub.play) { done(true); return; }
    ngf44Css();
    ngf44Load("g9.js",
      function () { return !!(window.vx9Hub && window.vx9Hub.play); },
      function (ok) { done(ok); });
  }
  function ngf36Recover(id) {
    var play = function () {
      try {
        if (window.vx9Hub && window.vx9Hub.play && id)
          window.vx9Hub.play(id);
        else if (window.vx9Hub && window.vx9Hub.open)
          window.vx9Hub.open();
        else if (window.vx8OpenGames) window.vx8OpenGames(id || undefined);
      } catch (e) {}
    };
    if (window.vx9Hub) {
      if (id && !ngf31Ready(id)) ngf31Load(id, true, play);
      else play();
    } else ngf36LoadHub(id, function (ok) {
      if (ok && id && !ngf31Ready(id)) ngf31Load(id, true, play);
      else play();
    });
  }
  /* v37 deep-link supervisor state */
  var ngf37DeepId = (function () {
    var m = /[?&]vxgame=([a-z0-9]+)/.exec(location.search);
    return m && ngf31Games.indexOf(m[1]) >= 0 ? m[1] : "";
  })();
  var ngf37UserBack = false, ngf37BlankSince = 0, ngf37Tries = 0,
      ngf37LastTry = 0, ngf37ModalSeen = false;
  try {
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest("#vx8G .gb")) ngf37UserBack = true;
      else if (t.closest("#vx8G .gc[data-g]")) ngf37UserBack = false;
    }, true);
  } catch (e) {}
  function ngf37Recover(state, id) {
    ngf37Tries++; ngf37LastTry = Date.now();
    var wantGame = id && id !== "hub" && !ngf37UserBack;
    if (state === "hub" && !wantGame) {
      /* Back -> hub blank: re-render hub list, never force play */
      if (window.vx9Hub && window.vx9Hub.open) {
        try { window.vx9Hub.open(); } catch (e) {}
      } else ngf36LoadHub("", function () {
        try { window.vx9Hub && window.vx9Hub.open(); } catch (e) {}
      });
      return;
    }
    ngf36Recover(wantGame ? id : (ngf37DeepId || ""));
  }
  function ngf33BlankCheck(hub) {
    try {
      if (window.__ngf46Open) return; /* v46 own Ludo dialog */
      if (document.hidden) return;
      var deepId = ngf33GameId(hub);
      var gv = hub && hub.querySelector(".gv");
      var gm = hub && hub.querySelector(".gm");
      var hubOn = !!(hub && hub.classList.contains("on"));
      var inGame = !!(hubOn && hub.classList.contains("in-game") && gv);
      var hasLoad = !!(gv && gv.querySelector(".v9load"));
      var state = "", id = deepId;
      /* guest player-card: expected, not blank; after it closes
         deep-link play resumes below (g9 callback-loss fix) */
      if (hubOn && hub.querySelector(".v9modal")) {
        var md = hub.querySelector(".v9modal");
        md.style.display = "flex"; md.style.opacity = "1";
        md.style.visibility = "visible";
        ngf37ModalSeen = true;
        ngf37BlankSince = 0; ngf37Tries = 0; return;
      }
      if (inGame) {
        if (ngf36HasContent(gv)) state = "";
        else state = hasLoad ? "loader" : "blank";
      } else if (hubOn) {
        var tiles = gm ? gm.querySelectorAll(".gc[data-g]").length : 0;
        if (tiles > 0) {
          /* hub list OK; deep game still pending (race/modal) */
          if (ngf37DeepId && !ngf37UserBack
              && Date.now() - ngf37LastTry > 4000 && ngf37Tries < 3) {
            ngf37Recover("deep", ngf37DeepId);
          } else if (!ngf37DeepId || ngf37UserBack) {
            ngf37BlankSince = 0; ngf37Tries = 0;
          }
          var ok0 = document.getElementById("ngf33-retry");
          if (ok0 && (!ngf37DeepId || ngf37UserBack)) ok0.remove();
          return;
        }
        state = "hub"; id = ngf37UserBack ? "hub" : (deepId || "hub");
      } else if (deepId) state = "absent";
      if (!state) {
        ngf37BlankSince = 0; ngf37Tries = 0;
        var ok = document.getElementById("ngf33-retry");
        if (ok) ok.remove();
        return;
      }
      /* single blank clock: state-tag flips never reset it */
      if (!ngf37BlankSince) { ngf37BlankSince = Date.now(); return; }
      var blankFor = Date.now() - ngf37BlankSince;
      var firstWait = state === "absent" ? 5000 : 4000;
      if (blankFor >= firstWait && ngf37Tries < 3
          && Date.now() - ngf37LastTry >= 4500) {
        ngf37Recover(state, id);
        return;
      }
      if (blankFor >= 10000
          && !document.getElementById("ngf33-retry")) {
        var b = document.createElement("button");
        b.id = "ngf33-retry"; b.type = "button";
        b.textContent = "↻ Game feri load garnus (Retry)";
        b.style.cssText = "display:block;margin:18px auto;padding:13px 24px;border:0;border-radius:999px;background:#f59e0b;color:#111827;font-weight:900;font-size:15px;cursor:pointer;position:relative;z-index:99999";
        b.onclick = function () {
          ngf37Tries = 0; ngf37LastTry = 0; ngf37BlankSince = Date.now();
          b.remove();
          ngf37Recover(state, id);
          setTimeout(function () {
            var h2 = document.getElementById("vx8G");
            var gv2 = h2 && h2.querySelector(".gv");
            var tiles2 = h2 ? h2.querySelectorAll(".gc[data-g]").length : 0;
            if (!(gv2 && ngf36HasContent(gv2)) && !tiles2)
              location.href = location.pathname
                + (id && id !== "hub" ? "?vxgame=" + id : "")
                + "&cb=" + Date.now() + "#games";
          }, 6000);
        };
        /* Retry in .gm (visible), never inside collapsed .gv */
        (gm || hub || document.body).appendChild(b);
      }
    } catch (e) {}
  }
  try {
    var ngf33Style = document.createElement("style");
    ngf33Style.id = "ngf37-style";
    ngf33Style.textContent =
      "#vx8G.in-game .gv{width:100%!important;max-width:560px!important;"
      + "margin:0 auto!important;min-height:320px!important;height:auto!important;"
      + "transform:none!important;opacity:1!important;visibility:visible!important}"
      + "#vx8G .v9sh{display:block!important;width:100%!important;max-width:100%!important;"
      + "min-height:320px!important;height:auto!important;transform:none!important;"
      + "opacity:1!important;visibility:visible!important}"
      + "#vx8G.in-game .gm{overflow-y:auto!important;-webkit-overflow-scrolling:touch!important}";
    (document.head || document.documentElement).appendChild(ngf33Style);
  } catch (e) {}
  function ngf31Sync(){
    try{
      var hub = document.getElementById("vx8G");
      ngf33BlankCheck(hub);
      var loadEl = document.querySelector("#vx8G .v9load");
      var m = loadEl && /Loading\s+(.+?)…/.exec(loadEl.textContent || "");
      if (!m) { ngf31SpinId = ""; ngf31SpinSince = 0;
        var old = document.getElementById("ngf31-retry");
        if (old) old.remove(); return; }
      var id = ngf31Names[m[1].trim()] || "";
      if (!id) return;
      if (ngf31SpinId !== id) { ngf31SpinId = id; ngf31SpinSince = Date.now(); }
      var waited = Date.now() - ngf31SpinSince;
      if (waited > 9000 && !ngf31Ready(id) && !ngf31Retried[id]) {
        ngf31Retried[id] = 1; ngf31Load(id, true, function(){ try{window.vx9Hub&&window.vx9Hub.play(id);}catch(e){} });
      }
      if (waited > 12000 && !document.getElementById("ngf31-retry")) {
        var b = document.createElement("button");
        b.id = "ngf31-retry"; b.type = "button";
        b.textContent = "↻ Feri load garnus (Retry)";
        b.style.cssText = "display:block;margin:14px auto;padding:12px 22px;border:0;border-radius:999px;background:#f59e0b;color:#111827;font-weight:900;font-size:15px;cursor:pointer";
        b.onclick = function(){
          location.href = location.pathname + "?vxgame=" + id
            + "&cb=" + Date.now() + "#game-" + id; };
        loadEl.appendChild(b);
      }
    }catch(e){}
  }
  try{
    var ngf31Pc = document.createElement("link");
    ngf31Pc.rel = "preconnect";
    ngf31Pc.href = "https://vdjneshan-media.sites.tab.bot";
    ngf31Pc.crossOrigin = "anonymous";
    (document.head || document.documentElement).appendChild(ngf31Pc);
    /* v33: touch/hover preload pani removed (black/blank karan) */
  }catch(e){}
  ngf18Every(ngf31Sync, 2000); ngf31Sync();

  /* ---------- v41: simplified entry + supervisor ----------
     v40 regressions (live): intercept matched top-nav too and
     prevent+stopImmediate killed vx8's own lazy-load sequence;
     replacement loaded g9.js alone cache-bust (hub DOM/globals
     not initialised by vx8) so vx9Hub.open() did nothing ->
     Games & Fun button dead, overlay Retry re-ran same dead
     load. Supervisor armed on any dialog title and hub tiles
     did not count as content -> overlay leaked over hub/home.
     v41 simplify:
     1) Games & Fun button -> simulate exact top-nav Games click
        (proven instant new hub). Nav itself never intercepted.
        No nav + no vx9Hub -> do not prevent (old behaviour).
     2) Supervisor arms ONLY dialog open with target title, or
        ngfopen param. Overlay only dialog open + blank >=10s;
        hidden immediately when tiles/lobby/board/guest visible;
        never homepage/post.
     3) Cold deep-link blank dialog: auto sequence at 6s =
        close/reset dialog, simulate nav Games click, wait tiles,
        click target tile. Retry = same sequence visibly. */
  /*NGF41-PURE-START*/
  /*NGF43-PURE-START*/
  function ngf41ShouldOverlay(armed, dialogOn, visible, blankMs) {
    return !!(armed && dialogOn && !visible && blankMs >= 8000);
  }
  function ngf43AttemptDue(attempts, blankMs, sinceLastMs) {
    return attempts < 3 && blankMs >= 6000 && sinceLastMs >= 7000;
  }
  function ngf43TilesCount(inGame, anyVisibleTile) {
    return !!(!inGame && anyVisibleTile);
  }
  /*NGF43-PURE-END*/
  function ngf41IsButtonEntry(href, cls, hasData, inHub, isNav) {
    if (inHub || isNav) return false;
    return href === "#games" || !!hasData
      || /(^|\s)(v31gm|vx8-tool)(\s|$)/.test(cls || "");
  }
  function ngf41PickTile(tiles, id) {
    for (var i = 0; i < (tiles || []).length; i++) {
      var t = tiles[i];
      if (t && t.id === id && t.visible && t.text) return t.el || t;
    }
    return null;
  }
  /*NGF41-PURE-END*/
  var ngf41Id = ngf37DeepId || ngf41OpenId || (function () {
    var m = /^#game-([a-z0-9]+)$/.exec(location.hash || "");
    return m && ngf31Games.indexOf(m[1]) >= 0 ? m[1] : "";
  })();
  var ngf41ParamId = ngf41Id, ngf41Armed = !!ngf41Id, ngf41ArmAt = Date.now(), ngf41BlankSince = 0,
      ngf41Overlay = null, ngf41UserTile = false,
      ngf41SeqAt = 0, ngf41SeqCount = 0, ngf41TileClicked = false,
      ngf41Simulating = false, ngf43Attempts = 0, ngf43LastAttempt = 0,
      ngf43WantHub = false, ngf45WatchDone = false;
  try {
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest || !e.isTrusted) return;
      var tile = t.closest("#vx8G .gc[data-g]");
      if (tile) {
        ngf41UserTile = true;
        ngf41Id = tile.getAttribute("data-g") || ngf41Id;
        ngf41Armed = true; ngf43WantHub = false;
        ngf43Attempts = 0; ngf43LastAttempt = Date.now();
        ngf41BlankSince = Date.now(); ngf41TileClicked = true;
        try { sessionStorage.setItem("ngf46target", ngf41Id); } catch (e2) {}
      } else if (t.closest("#vx8G .gb")) {
        /* Back: hub must re-render; arm hub recovery */
        ngf43WantHub = true; ngf41Armed = true;
        ngf43Attempts = 0; ngf43LastAttempt = Date.now();
        ngf41BlankSince = Date.now();
      }
    }, true);
  } catch (e) {}
  function ngf41Hub() { return document.getElementById("vx8G"); }
  function ngf41Cls(el) {
    return el && el.className && el.className.baseVal !== undefined
      ? el.className.baseVal : (el && el.className) || "";
  }
  function ngf41NavEl(exclude) {
    var els = [];
    try {
      els = document.querySelectorAll(
        '.vx8-nav, a[href="#games"], [data-vx8-games]');
    } catch (e) {}
    var fallback = null;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el === exclude) continue;
      if (el.closest && el.closest("#vx8G")) continue;
      var cls = ngf41Cls(el);
      if (/(^|\s)vx8-nav(\s|$)/.test(cls)) return el;
      if (!fallback && !/(^|\s)(v31gm|vx8-tool)(\s|$)/.test(cls)
          && /game/i.test(el.textContent || "")) fallback = el;
    }
    return fallback;
  }
  function ngf41SimulateNav(exclude) {
    var nav = ngf41NavEl(exclude);
    if (nav) {
      ngf41Simulating = true;
      try { nav.click(); } catch (e) {}
      ngf41Simulating = false;
      return true;
    }
    if (window.vx9Hub && window.vx9Hub.open) {
      try { window.vx9Hub.open(); return true; } catch (e) {}
    }
    return false;
  }
  function ngf41ModalVisible(hub) {
    var md = hub && hub.querySelector(".v9modal");
    return !!(md && ngf37Visible(md)
      && (md.textContent || "").replace(/\s+/g, " ").trim().length > 10);
  }
  function ngf41Tiles(hub) {
    var out = [];
    if (!hub) return out;
    var els = hub.querySelectorAll(".gc[data-g]");
    for (var i = 0; i < els.length; i++) {
      var r = null;
      try { r = els[i].getBoundingClientRect(); } catch (e) {}
      out.push({ id: els[i].getAttribute("data-g"), el: els[i],
        visible: !!(r && r.height > 30 && r.width > 30
          && ngf37Visible(els[i])),
        text: (els[i].textContent || "").replace(/\s+/g, " ").trim() });
    }
    return out;
  }
  function ngf41GameContent(hub) {
    if (!hub || !hub.classList.contains("on")) return false;
    if (ngf41ModalVisible(hub)) return true; /* guest card */
    if (!hub.classList.contains("in-game")) return false;
    var gv = hub.querySelector(".gv");
    return !!(gv && ngf36HasContent(gv));
  }
  function ngf41RemoveOverlay() {
    if (ngf41Overlay) { try { ngf41Overlay.remove(); } catch (e) {} }
    ngf41Overlay = null;
    var old = document.getElementById("ngf46-overlay");
    if (old) old.remove();
  }
  function ngf41CloseDialog(hub) {
    if (!hub) return;
    var btn = null;
    try { btn = hub.querySelector(".gx,.gclose,[data-close]"); } catch (e) {}
    if (btn) { try { btn.click(); return; } catch (e) {} }
    try {
      hub.classList.remove("on");
      hub.classList.remove("in-game");
    } catch (e) {}
  }
  /* v42 ensure g9: only after vx8 init (__vx8G), exact URL
     vx8 itself loads, so vx9Hub exists before any tap and the
     9s old-hub fallback never fires. */
  var ngf42G9Waiters = [], ngf42G9Loading = false;
  function ngf42EnsureG9(cb) {
    if (window.vx9Hub && window.vx9Hub.open) { cb(true); return; }
    ngf42G9Waiters.push(cb);
    if (ngf42G9Loading) return;
    ngf42G9Loading = true;
    var tries = 0;
    (function waitVx8() {
      if (window.vx9Hub && window.vx9Hub.open) return ngf42G9Done(true);
      if (!(window.__vx8G && window.vx8OpenGames)
          && ++tries <= 2) /* v53 inline: vx8 0.8s matra parkhne */
        return setTimeout(waitVx8, 400);
      /* v51: vx8 dhilo bhaye pani mirror g9 load (mirror
         first, tab fallback, 6s+6s); old-hub fallback duwai
         fail bhaye matra (ngf42Open ma) */
      ngf44Css();
      ngf44Load("g9.js",
        function () { return !!(window.vx9Hub && window.vx9Hub.open); },
        function (ok) { ngf42G9Done(ok); }, 6000);
    })();
  }
  function ngf42G9Done(ok) {
    if (!ngf42G9Loading && !ngf42G9Waiters.length) return;
    ngf42G9Loading = false;
    var w = ngf42G9Waiters; ngf42G9Waiters = [];
    w.forEach(function (cb) { try { cb(ok); } catch (e) {} });
  }
  /* v43 preload g9-ludo idle after vx8/g9 ready: tap-load race
     hataune. Ludo matra (v33 sabai-game preload le blank garyo). */
  var ngf44VoicePreloaded = false;
  function ngf44PreloadVoice() {
    if (ngf44VoicePreloaded || window.__vx69Lmod) return;
    ngf44VoicePreloaded = true;
    ngf44Load("vx69l.js", function () { return !!window.__vx69Lmod; },
      function () {});
  }
  var ngf43LudoPreloaded = false;
  function ngf43PreloadLudo() {
    if (ngf43LudoPreloaded || ngf31Ready("ludo")) return;
    ngf43LudoPreloaded = true;
    /* v45 jsdom-proven: g9-ludo registration independent of
       vx8/g9 (ludo-first order renders lobby), so mirror load
       starts immediately, no vx8-ready/idle gate race */
    ngf31Load("ludo", false, function () {});
    ngf42EnsureG9(function () {});
  }
  /* v51: mirror g9 ALWAYS preload (harek page) — tap agadi
     vx9Hub ready, vx8 9s old-hub fallback kahilei fire
     hudaina. Fail bhaye 20s ma feri, 3 choti samma. */
  var ngf51HubPreloadTries = 0;
  function ngf51PreloadHub() {
    if (window.vx9Hub && window.vx9Hub.open) return;
    if (++ngf51HubPreloadTries > 3) return;
    ngf42EnsureG9(function (ok) {
      if (!ok && !(window.vx9Hub && window.vx9Hub.open))
        setTimeout(ngf51PreloadHub, 20000);
    });
  }
  try { ngf51PreloadHub(); } catch (e) {}
  /* ludo preload homepage/games/deep-link so tap is instant */
  try {
    if (location.pathname === "/" || ngf41Id
        || ngf45DeepId(location.search, location.hash))
      ngf43PreloadLudo();
  } catch (e) {}
  function ngf51ClearOldHub() {
    /* old/simple hub (Ludo tile chhaina) khuleko chha bhane
       banda garne; #vx8G remove hoina (g9 cache), aru remove */
    try {
      var els = document.querySelectorAll("html > *, body > *");
      for (var i = 0; i < els.length; i++) {
        var el = els[i], id = el.id || "";
        if (id.indexOf("ngf") === 0) continue;
        var txt = (el.textContent || "").replace(/\s+/g, " ");
        if (!/Games\s*&\s*Fun/.test(txt)) continue;
        if (el.querySelector
            && el.querySelector('[data-g="ludo"]')) continue;
        if (id === "vx8G") {
          el.classList.remove("on", "in-game");
        } else if (el.getAttribute("role") === "dialog"
            || id === "vx22Load") {
          try { el.remove(); } catch (e) {}
        }
      }
    } catch (e) {}
  }
  function ngf42Open(id, exclude) {
    ngf42EnsureG9(function (ok) {
      if (ok && window.vx9Hub && window.vx9Hub.open) {
        ngf51ClearOldHub();
        try { window.vx9Hub.open(id || undefined); } catch (e) {}
        /* Ludo tile chha ki check; chhaina bhane ekchoti
           clear + re-open (stale old hub render bhaye) */
        setTimeout(function () {
          try {
            if (window.__ngf46Open) return;
            var hub = document.getElementById("vx8G");
            var on = hub && hub.classList.contains("on");
            var tile = hub && hub.querySelector('[data-g="ludo"]');
            if (on && !tile && !id) {
              ngf51ClearOldHub();
              window.vx9Hub.open(undefined);
            }
          } catch (e) {}
        }, 600);
        return;
      }
      /* mirror+tab duwai fail (12s) pachhi matra old fallback */
      ngf41SimulateNav(exclude);
    });
  }
  function ngf43PlayAttempt() {
    ngf43Attempts++; ngf43LastAttempt = Date.now();
    var id = ngf41Id;
    ngf42EnsureG9(function (ok) {
      if (!ok) { ngf41SimulateNav(null); return; }
      var play = function () {
        try {
          if (id && window.vx9Hub.play) window.vx9Hub.play(id);
          else if (window.vx9Hub.open) window.vx9Hub.open(id || undefined);
        } catch (e) {}
      };
      if (id && !ngf31Ready(id)) ngf31Load(id, true, play);
      else play();
    });
  }
  function ngf41Sequence() {
    ngf41SeqCount++;
    ngf41SeqAt = Date.now();
    ngf41TileClicked = false;
    if (!(ngf41BlankSince && Date.now() - ngf41BlankSince >= 8000))
      ngf41RemoveOverlay();
    var hub = ngf41Hub();
    if (ngf41NavEl(null) && hub && hub.classList.contains("on")
        && !ngf41GameContent(hub)
        && !ngf41Tiles(hub).some(function (t) {
             return t.visible && t.text; })) {
      ngf41CloseDialog(hub); /* reset poisoned blank dialog */
    }
    if (hub && hub.classList.contains("on")
        && !ngf41GameContent(hub)) {
      ngf41CloseDialog(hub); /* close, never remove: g9 caches #vx8G */
    }
    ngf42Open(ngf41Id || undefined, null);
  }
  function ngf41Retry() {
    if (ngf41SeqCount >= 3 && ngf41Id && ngf41Reloads < 1) {
      ngf41Reloads++;
      try {
        sessionStorage.setItem("ngf46target", ngf41Id);
        sessionStorage.setItem("ngf46reloads", String(ngf41Reloads));
      } catch (e) {}
      location.href = location.pathname + "?m=1&ngfopen=" + ngf41Id
        + "&cb=" + Date.now() + "#games";
      return;
    }
    ngf43Attempts = 0; ngf43LastAttempt = 0;
    ngf41BlankSince = Date.now() - 8000; /* overlay stays due */
    if (ngf43WantHub) {
      ngf42EnsureG9(function (ok) {
        try {
          if (ok && window.vx9Hub.open) window.vx9Hub.open();
          else ngf41SimulateNav(null);
        } catch (e) {}
      });
    } else ngf43PlayAttempt();
  }
  function ngf41ShowOverlay() {
    if (ngf41Overlay || document.getElementById("ngf46-overlay")) return;
    var d = document.createElement("div");
    d.id = "ngf46-overlay";
    d.style.cssText = "position:fixed;left:50%;bottom:84px;"
      + "transform:translateX(-50%);z-index:2147483647;display:flex;"
      + "align-items:center;gap:12px;background:rgba(17,24,39,.96);"
      + "color:#fff;padding:12px 16px;border-radius:999px;"
      + "box-shadow:0 8px 30px rgba(0,0,0,.45);font:700 14px system-ui,"
      + "-apple-system,sans-serif;max-width:92vw";
    var span = document.createElement("span");
    span.textContent = "Loading game…";
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = "↻ Retry";
    b.style.cssText = "border:0;border-radius:999px;background:#f59e0b;"
      + "color:#111827;font-weight:900;font-size:14px;padding:9px 18px;"
      + "cursor:pointer";
    b.onclick = ngf41Retry;
    d.appendChild(span); d.appendChild(b);
    (document.body || document.documentElement).appendChild(d);
    ngf41Overlay = d;
  }
  function ngf41Tick() {
    try {
      if (window.__ngf46Open) return; /* v46 own Ludo dialog */
      var hub = ngf41Hub();
      var dialogOn = !!(hub && hub.classList.contains("on"));
      /* v45: arm continuously from vxgame/ngfopen/#game-<id>
         (hash may arrive/change after script load; user phone
         ?vxgame=ludo#game-ludo blank) */
      var deepNow = ngf45DeepId(location.search, location.hash);
      if (deepNow && ngf31Games.indexOf(deepNow) >= 0
          && !ngf37UserBack) {
        if (ngf41Id !== deepNow) {
          ngf41Id = deepNow; ngf41ParamId = deepNow;
          ngf41BlankSince = 0; ngf43Attempts = 0;
        }
        ngf41Armed = true;
      }
      if (!ngf41Armed) {
        if (ngf41OpenId) ngf41Armed = true;
        else if (dialogOn && !ngf41UserTile) {
          var hid = ngf33GameId(hub);
          if (hid) { ngf41Id = hid; ngf41Armed = true; }
        }
      }
      /* v45 registration watcher: mirror registers while hub
         loader queued on hung tab.bot (X callback never fires)
         -> new play() call renders lobby immediately, once */
      if (ngf41Id && dialogOn && hub.classList.contains("in-game")
          && ngf45ShouldWatchPlay(ngf31Ready(ngf41Id), dialogOn,
               true, ngf41GameContent(hub), ngf45WatchDone)) {
        ngf45WatchDone = true;
        try { window.vx9Hub && window.vx9Hub.play(ngf41Id); }
        catch (e) {}
        return;
      }
      if (ngf41Id && !ngf31Ready(ngf41Id)) ngf45WatchDone = false;
      if (!ngf41Armed) { ngf41RemoveOverlay(); return; }
      if (!dialogOn) {
        ngf41RemoveOverlay(); /* overlay dialog-only */
        /* cold deep-link: arm from param regardless dialog;
           5s no dialog/game -> sequence (nav-equivalent open) */
        if (ngf41ParamId && !ngf37UserBack
            && Date.now() - ngf41ArmAt >= 5000
            && ngf41SeqCount < 2
            && Date.now() - ngf41SeqAt >= 6000) ngf41Sequence();
        return;
      }
      var tiles = ngf41Tiles(hub);
      var anyTile = ngf43TilesCount(
        hub.classList.contains("in-game"),
        tiles.some(function (t) { return t.visible && t.text; }));
      var game = ngf41GameContent(hub);
      if (game || anyTile) ngf41RemoveOverlay();
      if (game) {
        try { sessionStorage.removeItem("ngf46target");
              sessionStorage.removeItem("ngf46reloads"); } catch (e) {}
        ngf41Reloads = 0;
        ngf41BlankSince = 0;
        ngf43Attempts = 0; ngf43WantHub = false;
        ngf41Armed = false;
        return;
      }
      if (anyTile) {
        if (ngf43WantHub || ngf37UserBack) {
          ngf43WantHub = false; ngf41Armed = false;
          ngf41BlankSince = 0; ngf43Attempts = 0; return;
        }
        var tile = ngf41PickTile(tiles, ngf41Id);
        if (tile && !ngf41TileClicked) {
          ngf41TileClicked = true;
          ngf41BlankSince = Date.now();
          try { tile.click(); } catch (e) {}
        } else if (!tile) {
          /* hub visible but target tile absent: overlay stays
             hidden (tiles visible); sequence once after 6s */
          if (!ngf41BlankSince) ngf41BlankSince = Date.now();
          if (Date.now() - ngf41BlankSince >= 6000
              && ngf41SeqCount < 2
              && Date.now() - ngf41SeqAt >= 6000) ngf41Sequence();
        }
        return;
      }
      /* dialog open, no tiles, no game content: blank.
         Overlay MUST show >8s; recovery attempts spaced, max 3. */
      if (!ngf41BlankSince) ngf41BlankSince = Date.now();
      var blankMs = Date.now() - ngf41BlankSince;
      if (ngf41ShouldOverlay(ngf41Armed, dialogOn, false, blankMs))
        ngf41ShowOverlay();
      if (ngf43WantHub) {
        if (blankMs >= 2500
            && ngf43AttemptDue(ngf43Attempts, blankMs + 3500,
                 Date.now() - ngf43LastAttempt)) {
          ngf43Attempts++; ngf43LastAttempt = Date.now();
          ngf42EnsureG9(function (ok) {
            try {
              if (ok && window.vx9Hub.open) window.vx9Hub.open();
              else ngf41SimulateNav(null);
            } catch (e) {}
          });
        }
        return;
      }
      if (!ngf37UserBack
          && ngf43AttemptDue(ngf43Attempts, blankMs,
               Date.now() - ngf43LastAttempt)) {
        /* 1st attempt: full sequence (close poisoned dialog +
           open target); later: cache-bust script + play(id) */
        if (ngf43Attempts === 0 && ngf41SeqCount < 2) {
          ngf43Attempts++; ngf43LastAttempt = Date.now();
          ngf41Sequence();
        } else ngf43PlayAttempt();
      }
    } catch (e) {}
  }
  setInterval(ngf41Tick, 400);
  try { window.addEventListener("hashchange", ngf41Tick); } catch (e) {}
  ngf41Tick();

  /* v41 entry: homepage Games & Fun button simulates top-nav
     Games click; nav itself untouched (proven instant hub). */
  try {
    window.addEventListener("click", function (e) {
      if (ngf41Simulating) return; /* v51 isTrusted gate chhaina */
      var t = e.target;
      if (!t || !t.closest) return;
      var el = t.closest(
        'a[href="#games"],[data-vx8-games],.v31gm,.vx8-tool');
      if (!el) return;
      var isNav = /(^|\s)vx8-nav(\s|$)/.test(ngf41Cls(el))
        || !!(el.closest && el.closest(".vx8-nav"));
      if (!ngf41IsButtonEntry(
            el.getAttribute && el.getAttribute("href"),
            ngf41Cls(el),
            el.hasAttribute && el.hasAttribute("data-vx8-games"),
            !!(el.closest && el.closest("#vx8G")), isNav)) return;
      var txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      var exactBtn = /Games\s*&\s*Fun/i.test(txt)
        || /(^|\s)(v31gm|vx8-tool)(\s|$)/.test(ngf41Cls(el));
      if (!exactBtn) return;
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      ngf42Open(undefined, el);
    }, true);
  } catch (e) {}



  /* ---------- v46 LUDO HUB BYPASS ----------
     User phone v45: hub dialog header on, body completely blank.
     Stop depending on vx8/g9 hub body for Ludo: own fullscreen
     dialog, mirror g9-ludo renders straight into own shadow host
     via vx9G.ludo(el, api) -- same call g9 hub makes. Mirror g9
     loaded only for real net (online MQTT) + submit; if it hangs,
     stub net after 4s, lobby/vsComputer still render. Domain
     lock in mirror allows neshanrai.blogspot.com execution. */
  /*NGF46-PURE-START*/
  function ngf46IsLudoTile(dataG, text) {
    if (dataG) return dataG === "ludo";
    return /VDJ\s*Ludo/i.test(String(text || ""));
  }
  function ngf46Name(acct, saved) {
    if (acct && acct.n) return String(acct.n).slice(0, 20);
    if (saved) return String(saved).slice(0, 20);
    return "";
  }
  /*NGF46-PURE-END*/
  var ngf46El = null, ngf46Stop = null, ngf46Opening = false;
  function ngf46Ls(k, v) {
    try {
      if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null");
      if (v === null) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function ngf46PlayerName() {
    var acct = null;
    try {
      if (localStorage.getItem("vx24tok"))
        acct = JSON.parse(localStorage.getItem("vx24me") || "null");
    } catch (e) {}
    return ngf46Name(acct, ngf46Ls("vx9Name"))
      || ("Player" + Math.floor(100 + Math.random() * 900));
  }
  function ngf46Toast(msg) {
    try {
      var t = document.createElement("div");
      t.textContent = String(msg || "");
      t.style.cssText = "position:fixed;left:50%;bottom:84px;transform:translateX(-50%);"
        + "z-index:2147483001;background:#111827;color:#fff;padding:10px 18px;"
        + "border-radius:999px;font:700 14px system-ui;max-width:90vw;text-align:center";
      document.body.appendChild(t);
      setTimeout(function () { try { t.remove(); } catch (e) {} }, 2600);
    } catch (e) {}
  }
  function ngf46Api() {
    var hub = window.vx9Hub || {};
    return {
      name: function () { return ngf46PlayerName(); },
      best: function () { return 0; },
      score: function (t) {
        try { hub.submit && hub.submit("ludo", t); } catch (e) {}
      },
      snd: function () {},
      toast: ngf46Toast,
      vibrate: function (p) {
        try { navigator.vibrate && navigator.vibrate(p || 30); } catch (e) {}
      },
      lite: false,
      esc: function (t) {
        return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
          return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
        });
      },
      ls: ngf46Ls,
      net: hub.net || {
        ready: function (cb) { try { cb(false); } catch (e) {} },
        ok: function () { return false; },
        on: function () { return function () {}; },
        pub: function () {}
      },
      announce: function () {}, localLine: function () {},
      cleanName: function (e) {
        return String(e || "").replace(/[\u0000-\u001f<>"'`&\\\/{}[\]=]/g, "")
          .replace(/\s+/g, " ").trim().slice(0, 16);
      },
      SI: function (fn, ms) { return setInterval(fn, ms); },
      pool: function () {
        try { return (window.__vx8Pool || []).map(function (x) { return x[0]; }); }
        catch (e) { return []; }
      },
      refresh: function () {},
      ac: function () { return null; },
      sndOn: function () { var v = ngf46Ls("vx8Sound"); return v == null || !!v; },
      topic: "neshanrai/vdjg/ludo/",
      lb: function (cb) { try { cb([]); } catch (e) {} },
      exit: function () { ngf46Close(); },
      setTimeout: function (fn, ms) { return setTimeout(fn, ms); },
      clearTimeout: function (id) { clearTimeout(id); },
      setInterval: function (fn, ms) { return setInterval(fn, ms); },
      clearInterval: function (id) { clearInterval(id); },
      staff: {
        is: function () {
          try { return !!(window.vx8IsStaff && window.vx8IsStaff()
            && window.vx8StaffSign); } catch (e) { return false; }
        },
        sign: function (e) {
          try { return window.vx8StaffSign(e); } catch (err) { return null; }
        },
        verify: function () { return false; }
      },
      av: { pid: function () {
              var t = ngf46Ls("vx12Pid");
              if (!(typeof t === "string" && /^p[a-z0-9]{8,12}$/.test(t))) {
                t = "p" + (Math.random().toString(36).slice(2)
                  + Math.random().toString(36).slice(2) + "0000000000")
                  .replace(/[^a-z0-9]/g, "").slice(0, 10);
                ngf46Ls("vx12Pid", t);
              }
              return t;
            },
            peek: function () { return null; },
            mine: function () { return null; },
            ref: function () { return ""; },
            ok: function (t) {
              return typeof t === "string" && /^p[a-z0-9]{8,12}$/.test(t);
            },
            menu: function () {}, on: function () { return function () {}; } },
      arg: (function () {
        try {
          var a = window.__vx9Arg;
          if (a && a.ludo) { var v = a.ludo; delete a.ludo; return v; }
        } catch (e) {}
        return null;
      })()
    };
  }
  var ngf47HubTimer = null, ngf47HubObs = null;
  /* v49 blunt kill: guard scan live ma match bhayena. Exact
     culprits #vx8G.vx9 (g9 dialog) + #vx22Load (vx22 deep
     loading overlay). Own dialog open huda CSS !important le
     sabai vx8/vx22 overlay hide; element outright remove pani.
     Hub ref rakhinchha, close ma re-append (g9 le element cache
     garchha, tile route hub feri khulchha). */
  var ngf49RemovedHub = null;
  function ngf49KillCss(on) {
    try {
      var st = document.getElementById("ngf49-kill");
      if (on) {
        if (!st) {
          st = document.createElement("style");
          st.id = "ngf49-kill";
          st.textContent =
            "body #vx8G,body #vx22Load,body [id^=\"vx8\"],"
            + "body [id^=\"vx22\"],body [class*=\"vx8\"],html>#vx8G,html>#vx22Load,html>[id^=\"vx8\"],html>[id^=\"vx22\"]"
            + "{display:none!important;visibility:hidden!important;"
            + "pointer-events:none!important}"
            + "html>#ngf46-ludo,body #ngf46-ludo{display:block!important;"
            + "visibility:visible!important;pointer-events:auto!important}";
          (document.head || document.documentElement).appendChild(st);
        }
        try { window.__vx22Deep = null; } catch (e) {}
        var load = document.getElementById("vx22Load");
        if (load) load.remove();
        var hub = document.getElementById("vx8G");
        if (hub) { ngf49RemovedHub = hub; hub.remove(); }
      } else {
        if (st) st.remove();
        if (ngf49RemovedHub && !document.getElementById("vx8G")
            && document.body) {
          ngf49RemovedHub.classList.remove("on", "in-game");
          ngf49RemovedHub.style.removeProperty("display");
          ngf49RemovedHub.style.removeProperty("visibility");
          ngf49RemovedHub.style.removeProperty("pointer-events");
          document.body.appendChild(ngf49RemovedHub);
        }
        ngf49RemovedHub = null;
      }
    } catch (e) {}
  }
  function ngf47HideHub() {
    try {
      var hub = document.getElementById("vx8G");
      if (!hub) return;
      /* idempotent: MutationObserver loop rokne (jsdom hang) */
      if (hub.classList.contains("on")) hub.classList.remove("on");
      if (hub.classList.contains("in-game")) hub.classList.remove("in-game");
      if (hub.style.getPropertyValue("display") !== "none")
        hub.style.setProperty("display", "none", "important");
      if (hub.style.getPropertyValue("visibility") !== "hidden")
        hub.style.setProperty("visibility", "hidden", "important");
      if (hub.style.getPropertyValue("pointer-events") !== "none")
        hub.style.setProperty("pointer-events", "none", "important");
    } catch (e) {}
  }
  /* v48: #vx8G matra hoina, stacked blank dialogs sabai.
     Fixed overlay, Games/VDJ Ludo header, Play Online chhaina,
     own dialog hoina -> hide (#vx8G, g9 cache) / remove (aru).
     Idempotent: observer loop rokne. */
  var ngf48GuardBusy = false;
  function ngf48HideStacked() {
    if (ngf48GuardBusy) return;
    ngf48GuardBusy = true;
    try {
      ngf49KillCss(true);
      ngf47HideHub();
      try {
        window.__ngf51BlankSweep && window.__ngf51BlankSweep();
      } catch (e) {}
      var own = document.getElementById("ngf46-ludo");
      var els = document.querySelectorAll(
        "html > *, body > *, body > * > *");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (!el || el === own) continue;
        if (own && (el.contains(own) || own.contains(el))) continue;
        var id = el.id || "";
        if (id.indexOf("ngf") === 0) continue;
        var txt = (el.textContent || "").slice(0, 4000);
        if (!/Games|VDJ Ludo/.test(txt)) continue;
        if (/Play Online/.test(txt)) continue; /* real lobby chhodne */
        var pos = "";
        try { pos = window.getComputedStyle(el).position; } catch (e) {}
        if (pos !== "fixed" && id !== "vx8G"
            && !(el.classList && (el.classList.contains("on")
                                  || el.classList.contains("in-game"))))
          continue;
        /* fullscreen-cover matra: site fixed header (Games link)
           kahile remove nagarne */
        var big = id === "vx8G";
        try {
          var r = el.getBoundingClientRect();
          if (r.width >= window.innerWidth * 0.8
              && r.height >= window.innerHeight * 0.5) big = true;
          var stl = el.getAttribute("style") || "";
          if (/inset:\s*0|height:\s*100(%|vh|dvh)/.test(stl)) big = true;
        } catch (e) {}
        if (!big) continue;
        if (id === "vx8G") { ngf47HideHub(); continue; }
        try { el.remove(); } catch (e) {
          el.style.setProperty("display", "none", "important");
        }
      }
      /* own dialog topmost + documentElement ko last child */
      if (own) {
        if (own.style.zIndex !== "2147483647")
          own.style.zIndex = "2147483647";
        if (document.documentElement
            && document.documentElement.lastElementChild !== own)
          document.documentElement.appendChild(own);
      }
    } catch (e) {}
    ngf48GuardBusy = false;
  }
  function ngf47HubGuard(on) {
    if (on) {
      ngf49KillCss(true);
      ngf48HideStacked();
      if (!ngf47HubTimer)
        ngf47HubTimer = setInterval(function () {
          if (window.__ngf46Open) ngf48HideStacked();
        }, 150);
      try {
        if (window.MutationObserver && !ngf47HubObs) {
          ngf47HubObs = new MutationObserver(function () {
            if (window.__ngf46Open) ngf48HideStacked();
          });
          ngf47HubObs.observe(document.documentElement,
            { childList: true, subtree: true, attributes: true,
              attributeFilter: ["class", "style"] });
        }
      } catch (e) {}
    } else {
      if (ngf47HubTimer) { clearInterval(ngf47HubTimer); ngf47HubTimer = null; }
      try { ngf47HubObs && ngf47HubObs.disconnect(); } catch (e) {}
      ngf47HubObs = null;
      ngf49KillCss(false);
      try {
        var hub2 = document.getElementById("vx8G");
        if (hub2) {
          hub2.classList.remove("on", "in-game");
          hub2.style.removeProperty("display");
          hub2.style.removeProperty("visibility");
          hub2.style.removeProperty("pointer-events");
        }
      } catch (e) {}
    }
  }
  function ngf46Close() {
    window.__ngf52UserClosed = true;
    window.__ngf46Open = false; ngf46Opening = false;
    window.__ngf50Shell = false; window.__ngf50Adopted = false;
    try { window.__ngf50StopGuard && window.__ngf50StopGuard(); }
    catch (e) {}
    ngf47HubGuard(false);
    try { ngf46Stop && ngf46Stop.stop && ngf46Stop.stop(); } catch (e) {}
    ngf46Stop = null;
    try { ngf46El && ngf46El.remove(); } catch (e) {}
    ngf46El = null;
    try {
      if (/[?&](vxgame|ngfopen)=ludo/.test(location.search)
          || /#game-ludo/.test(location.hash))
        history.replaceState(null, "", location.pathname + "?m=1");
    } catch (e) {}
  }
  function ngf46Render(body) {
    body.innerHTML = "";
    var host = document.createElement("div");
    host.className = "v9sh ngf46-host";
    host.style.cssText = "width:100%;max-width:560px;margin:0 auto;display:block";
    var inner = document.createElement("div");
    inner.style.cssText = 'width:100%;color:#e8eefc;font-family:system-ui,'
      + '-apple-system,"Segoe UI",Roboto,sans-serif;font-size:15px;line-height:1.35';
    body.appendChild(host);
    try {
      var sh = host.attachShadow({ mode: "open" });
      var st = document.createElement("style");
      st.textContent = ":host{display:block;width:100%}*{box-sizing:border-box}"
        + "button{font-family:inherit}";
      sh.appendChild(st); sh.appendChild(inner);
    } catch (e) { host.appendChild(inner); }
    try { ngf53Exec("vx69l.js"); } catch (e) {}
    ngf46Stop = window.vx9G.ludo(inner, ngf46Api()) || null;
    try { ngf44PreloadVoice(); } catch (e) {}
  }
  function ngf46OpenLudo() {
    /* v50: script-start shell chha bhane adopt, feri banaune hoina */
    var ngf50Adopt = !!(window.__ngf50Shell && !window.__ngf50Adopted
      && document.getElementById("ngf46-ludo"));
    if ((window.__ngf46Open || ngf46Opening) && !ngf50Adopt) return;
    if (ngf50Adopt) window.__ngf50Adopted = true;
    ngf46Opening = true; window.__ngf46Open = true;
    ngf47HubGuard(true);
    /* hub dialog banda: blank body mathi own dialog matra */
    try { window.vx9Hub && window.vx9Hub.close && window.vx9Hub.close(); }
    catch (e) {}
    try {
      var hub = document.getElementById("vx8G");
      if (hub) hub.classList.remove("on", "in-game");
      var ov = document.getElementById("ngf46-overlay");
      if (ov) ov.remove();
    } catch (e) {}
    var d = ngf50Adopt ? document.getElementById("ngf46-ludo")
      : document.createElement("div");
    d.id = "ngf46-ludo";
    d.style.cssText = "position:fixed;inset:0;z-index:2147483647;overflow-y:auto;"
      + "-webkit-overflow-scrolling:touch;color:#fff;"
      + "background:linear-gradient(160deg,#12082e,#071426 60%,#04101f);"
      + "font-family:system-ui,-apple-system,Roboto,sans-serif";
    if (!ngf50Adopt) d.innerHTML = '<div style="display:flex;align-items:center;gap:10px;'
      + 'padding:14px 16px;position:sticky;top:0;z-index:2;'
      + 'background:rgba(10,8,40,.92)"><div style="font-size:20px;'
      + 'font-weight:900">🎲 VDJ Ludo</div>'
      + '<div style="opacity:.75;font-size:13px">Free · play with real visitors</div>'
      + '<button type="button" id="ngf46-x" aria-label="Close" style="margin-left:auto;'
      + 'width:44px;height:44px;border:0;border-radius:50%;background:#f43f5e;'
      + 'color:#fff;font-size:20px;font-weight:900;cursor:pointer">✕</button></div>'
      + '<div id="ngf46-body" style="padding:6px 8px 40px">'
      + '<div style="text-align:center;padding:48px 16px;font-weight:800">'
      + 'Loading VDJ Ludo…</div></div>';
    if (!ngf50Adopt || !d.parentNode
        || d.parentNode !== document.documentElement)
      document.documentElement.appendChild(d);
    ngf46El = d;
    d.querySelector("#ngf46-x").onclick = ngf46Close;
    var body = d.querySelector("#ngf46-body");
    var rendered = false, ludoOk = ngf31Ready("ludo"), g9Done = !!window.vx9Hub;
    function maybe() {
      if (rendered || !window.__ngf46Open) return;
      if (!ludoOk) return;
      if (!g9Done) return; /* net ko lagi chhoto parkhai, tala timeout */
      rendered = true; ngf46Opening = false;
      try { ngf46Render(body); }
      catch (e) { try { console.warn('[ngf46]', e); } catch (e2) {}
        body.innerHTML = '<div style="text-align:center;padding:40px 16px">'
          + 'Ludo start bhayena. <button type="button" id="ngf46-retry" '
          + 'style="padding:12px 22px;border:0;border-radius:999px;'
          + 'background:#f59e0b;font-weight:900;cursor:pointer">Retry</button></div>';
        var rb = body.querySelector("#ngf46-retry");
        if (rb) rb.onclick = function () { ngf46Close(); ngf46OpenLudo(); };
      }
    }
    ngf44Css();
    ngf44Load("g9-ludo.js", function () { return ngf31Ready("ludo"); },
      function (ok) { ludoOk = ok; maybe(); });
    ngf44Load("g9.js", function () { return !!window.vx9Hub; },
      function () { g9Done = true; maybe(); });
    setTimeout(function () { g9Done = true; maybe(); }, 2500);
    var ngf50Poll = setInterval(function () {
      if (rendered || !window.__ngf46Open) {
        clearInterval(ngf50Poll); return;
      }
      if (window.vx9Hub) g9Done = true;
      if (ngf31Ready("ludo")) { ludoOk = true; maybe(); }
    }, 400);
    setTimeout(function () {
      if (!rendered && window.__ngf46Open && !ludoOk
          && !body.querySelector("#ngf50-retry")) {
        var box = document.createElement("div");
        box.id = "ngf50-retry-box";
        box.style.cssText = "text-align:center;padding:8px 16px 32px";
        box.innerHTML = "Ludo load dhilo bhayo (internet/VPN check garnus). "
          + '<button type="button" id="ngf50-retry" style="padding:12px 22px;'
          + 'border:0;border-radius:999px;background:#f59e0b;'
          + 'font-weight:900;cursor:pointer">Retry</button>';
        body.appendChild(box);
        box.querySelector("#ngf50-retry").onclick = function () {
          try { box.remove(); } catch (e) {}
          try { window.__ngf50LoadRetry && window.__ngf50LoadRetry(); }
          catch (e) {}
          ngf44Load("g9-ludo.js",
            function () { return ngf31Ready("ludo"); },
            function (ok) { ludoOk = ok; maybe(); });
        };
      }
    }, window.__ngf50RetryMs || 15000);
  }
  window.__ngf46OpenLudo = ngf46OpenLudo;
  /* tile click: hub bhanda agadi capture, own dialog */
  try {
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest || window.__ngf46Open) return;
      var tile = t.closest('.gc[data-g], [data-g="ludo"]');
      var isLudo = tile
        ? ngf46IsLudoTile(tile.getAttribute("data-g"), tile.textContent)
        : false;
      if (!isLudo) {
        var card = t.closest("#vx8G button, #vx8G a, #vx8G .gc");
        if (card && ngf46IsLudoTile(null, card.textContent)
            && (card.textContent || "").length < 120) isLudo = true;
      }
      if (!isLudo) return;
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      ngf46OpenLudo();
    }, true);
  } catch (e) {}
  /* deep-link: hub parkhai chhaina, sidhai own dialog */
  function ngf46DeepCheck() {
    try {
      if ((ngf48DeepLudo
           || ngf45DeepId(location.search, location.hash) === "ludo")
          && (!window.__ngf46Open
              || (window.__ngf50Shell && !window.__ngf50Adopted)))
        ngf46OpenLudo();
    } catch (e) {}
  }
  try { window.addEventListener("hashchange", ngf46DeepCheck); } catch (e) {}
  ngf46DeepCheck();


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
