/* VDJ Cricket Pro v5 Play-first (Hub separate overlay, BOWL/shots first screen) + v4 Enhanced (Dfn zip: timing slider, difficulty, ball-by-ball feed, voice select) + Fun Clubs ID (vn_chat_name) play + leaderboard view + v3 — Online/Tournament full set (account, rooms, tournament hub, profile stats, leaderboard) + v2 — Dfn zip starter integrated (Three.js 3D night stadium, fielders, floodlights, crowd) + v1 timing batting vs bowling AI, target chase, commentary, real-name leaderboard. Canvas fallback if WebGL/CDN fails. All Games folder tile via __vdjCricketOpen + registry. Firebase config placeholder in zip — online sync needs owner Firebase activation; local profile/tournament/leaderboard work on device, never faked as online. */
(function(){if(window.__vdjCricket)return;window.__vdjCricket=1;
var css=document.createElement('style');css.textContent='#vdjck{position:fixed;inset:0;z-index:2147483647 !important;background:linear-gradient(#07182e,#04140c);display:none;flex-direction:column;color:#fff;font-family:system-ui;touch-action:manipulation}#vdjck.on{display:flex}#vdjck canvas{flex:1;width:100%;min-height:0}#vdjck-3d{flex:1;min-height:0;position:relative;overflow:hidden}#vdjck-3d canvas{width:100%;height:100%;display:block}#vdjck .night{position:absolute;top:8px;left:10px;z-index:2;color:#42e8ff;font-size:11px;font-weight:900;letter-spacing:2px;text-shadow:0 1px 6px #000}#vdjck .bar{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;gap:8px}#vdjck button{background:#0d2b1d;color:#fff;border:1px solid #00e676;border-radius:999px;padding:9px 14px;font-weight:900;cursor:pointer}#vdjck .shots{display:flex;gap:8px;padding:10px;justify-content:center;flex-wrap:wrap}#vdjck .shots button{flex:1;min-width:70px;background:linear-gradient(160deg,#063,#0a1e3a);font-size:15px}#vdjck .shots button:active{background:#00e676;color:#04240f}#vdjck-comm{padding:4px 14px;font-weight:800;color:#ffe082;min-height:22px;text-align:center}#vdjck .bar{flex-wrap:wrap}#vdjck-3d{min-height:220px}#vdjck-cv{min-height:220px}#vdjck .shots{position:sticky;bottom:0;background:rgba(4,20,12,.96);z-index:5;padding-bottom:calc(10px + env(safe-area-inset-bottom))}#vdjck-hub{display:none;position:absolute;inset:0;z-index:20;background:linear-gradient(#07182e,#04140c);overflow-y:auto;padding:12px;box-sizing:border-box}#vdjck-hub.on{display:block}#vdjck-hub .card{background:rgba(255,255,255,.06);border:1px solid rgba(0,230,118,.45);border-radius:16px;padding:12px;margin:0 0 12px}#vdjck-hub input{display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:11px;border-radius:10px;border:1px solid #2e7d5b;background:#0a1e3a;color:#fff;font-size:16px}#vdjck-hub button{margin:4px 4px 4px 0}#vdjck-hub small{display:block;margin-top:8px;color:#b0bec5}#vdjck-hub .row{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.12)}#vdjck-hub .hubbar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px}#vdjck-hubx{background:#00e676;color:#04240f}';
document.head.appendChild(css);
var wrap=document.createElement('div');wrap.id='vdjck';
wrap.innerHTML='<div class="bar"><b>🏏 VDJ Cricket Pro V5</b><span id="vdjck-info"></span><button id="vdjck-lbbtn">🏆 Leaderboard</button><button id="vdjck-hubbtn">Hub</button><button id="vdjck-x">✕ Close</button></div><div id="vdjck-3d"><span class="night">NIGHT STADIUM • T20 CHALLENGE</span></div><canvas id="vdjck-cv" style="display:none"></canvas><div id="vdjck-idbar" style="padding:6px 14px;font-weight:900;color:#8be9ff;text-align:center"></div><div class="bar" style="justify-content:center;flex-wrap:wrap"><label>Difficulty <select id="vdjck-diff"><option value="easy">Club / Easy</option><option value="medium" selected>International</option><option value="hard">World Class</option></select></label><label>🎙 <select id="vdjck-voice"><option value="auto">English voice</option><option value="male">Lower pitch</option><option value="text">Text only</option></select></label><label>⏱ Timing <input id="vdjck-timing" type="range" min="0" max="100" value="70" style="width:110px;accent-color:#00e676"></label></div><div id="vdjck-comm">Tap BOWL, then tap a shot as the ball reaches you!</div><div id="vdjck-feed" style="padding:2px 14px;font-size:13px;color:#cfd8dc;max-height:64px;overflow:auto;text-align:center"></div><div id="vdjck-hub"><div class="hubbar"><b>🏆 Hub — Account / Rooms / Tournament</b><button id="vdjck-hubx">▶ Back to Play</button></div><div class="card"><h3>👤 PLAYER ACCOUNT</h3><div id="vdjck-auth">Guest mode · Firebase setup required for online features</div><input id="vdjck-email" type="email" placeholder="Email" autocomplete="email"><input id="vdjck-pass" type="password" placeholder="Password (6+ chars)" autocomplete="current-password"><input id="vdjck-pname" placeholder="Player name"><button id="vdjck-signup">CREATE ACCOUNT</button><button id="vdjck-login">LOGIN</button><button id="vdjck-logout">LOGOUT</button><small>Password yaha save/send hudaina — Firebase activate bhayepachi matra account chalchha.</small></div><div class="card"><h3>🌐 ONLINE ROOMS</h3><input id="vdjck-room" placeholder="Room code" maxlength="12" style="text-transform:uppercase"><button id="vdjck-create">CREATE ROOM</button><button id="vdjck-join">JOIN ROOM</button><div id="vdjck-roomstatus">Room code halera create/join garnuhos.</div><small id="vdjck-roomplayers">Waiting for players…</small></div><div class="card"><h3>🏆 TOURNAMENT HUB — VDJ T20 CUP</h3><button id="vdjck-tourn">REGISTER</button><div id="vdjck-tournstatus"></div><small>Bracket/schedule organizer le verify garchha. Online entry ko lagi Firebase chahinchha.</small></div><div class="card"><h3>📊 MY PROFILE</h3><div id="vdjck-profile"></div></div><div class="card"><h3>🏆 LEADERBOARD</h3><div id="vdjck-lb"></div><button id="vdjck-refreshlb">REFRESH</button><small>Ahile device leaderboard (real name). Global online ranking Firebase pachi.</small></div><div class="card"><h3>⚙️ MATCH</h3><div id="vdjck-live"></div><div id="vdjck-lastballs"></div><button id="vdjck-new">↻ NEW MATCH</button><button id="vdjck-sound">🔊 SOUND ON</button><button id="vdjck-full">⛶ FULLSCREEN</button><label><input id="vdjck-commtoggle" type="checkbox" checked> Voice commentary</label><small>Rules: 2 overs • 3 wickets • shot timing le runs/wicket • target chase garera win.</small><small>Admin: Firebase custom claims required (demo passphrase use bhayena — secure chhaina).</small></div></div><div class="shots"><button data-shot="defend">🛡 Defend</button><button data-shot="drive">🏏 Drive</button><button data-shot="pull">💥 Pull</button><button data-shot="sweep">↗ Sweep</button><button data-shot="cut">⚡ Cut</button><button data-shot="loft">🚀 Loft</button><button id="vdjck-bowl" style="background:#00e676;color:#04240f">▶ BOWL</button></div>';
var cv,ctx,W,H,raf,last=0,playing=false;
var score=0,wkts=0,balls=0,target=36,MAXB=12,MAXW=3,over=false;
var ball=null,shotAnim=0,lastRuns=null,commentOn=true,soundOn=true,fours=0,sixes=0,counted=false,lastBalls=[];
var BOWLERS=[{n:'Fast',sp:1.15},{n:'Swing',sp:1.0,swing:26},{n:'Yorker',sp:1.25,full:1},{n:'Bouncer',sp:1.05,short:1},{n:'Off-spin',sp:.8,swing:-20},{n:'Leg-spin',sp:.82,swing:20},{n:'Slower ball',sp:.72}];
var AC=null;function snd(f,d,type,vol,slide){if(!soundOn)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,AC.currentTime);if(slide)o.frequency.exponentialRampToValueAtTime(slide,AC.currentTime+d);g.gain.setValueAtTime(vol||.15,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
function crowd(big){for(var i=0;i<(big?14:6);i++)setTimeout(function(){snd(300+Math.random()*500,.25,'sawtooth',.035);},i*55);}
function comm(t){var e=document.getElementById('vdjck-comm');if(e)e.textContent='🎙 '+t;
 var f=document.getElementById('vdjck-feed');if(f&&balls>0){var d=document.createElement('div');d.textContent='• '+Math.floor((balls-1)/6)+'.'+((balls-1)%6+1)+' — '+t;f.insertBefore(d,f.firstChild);while(f.children.length>6)f.removeChild(f.lastChild);}
 var vs=(document.getElementById('vdjck-voice')||{}).value||'auto';
 try{if(commentOn&&vs!=='text'&&window.speechSynthesis){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.98;u.pitch=vs==='male'?.75:.95;var vv=speechSynthesis.getVoices&&speechSynthesis.getVoices();var v=vv&&(vv.find(function(x){return /en-GB/i.test(x.lang);})||vv.find(function(x){return /en/i.test(x.lang);}));if(v)u.voice=v;speechSynthesis.speak(u);}}catch(e){}}
function idBar(){var e=document.getElementById('vdjck-idbar');if(!e)return;var fc=rawName('vn_chat_name');e.textContent=fc?('👤 Fun Clubs ID: '+fc+' · leaderboard ma yahi name jancha'):('👤 Playing as '+playerName()+' · Fun Clubs login gare ID yaha aauchha');}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function best(){return (ls('vx8Best')||{}).cricketpro||0;}
function cleanName(v){if(typeof v!=='string')return '';v=v.replace(/[<>&👑]/g,'').replace(/\s+/g,' ').trim().replace(/\s*[·•|].*$/,'').trim();return(/^(player|guest|user)$/i.test(v)||v.length<2)?'':v.slice(0,20);}
function rawName(k){try{var v=localStorage.getItem(k);if(!v)return '';try{var j=JSON.parse(v);if(typeof j==='string')return cleanName(j);if(j&&typeof j==='object'){var ks=['n','name','u','username','user','displayName','nick'];for(var i=0;i<ks.length;i++){var c=cleanName(j[ks[i]]);if(c)return c;}}return '';}catch(e){return cleanName(v);}}catch(e){return '';}}
function playerName(){var ks=['vn_chat_name','vx9Name','vx12Me','vx24me','vx8Name','name','username'];for(var i=0;i<ks.length;i++){var n=rawName(ks[i]);if(n)return n;}
 var els=document.querySelectorAll('button,div,span,b');for(var j=0;j<els.length;j++){var t=(els[j].textContent||'').trim();if(t.indexOf('👑')>-1&&t.length<40){var c=cleanName(t);if(c)return c;}}return 'Player';}
function lbList(){var a=ls('vdjckLB')||[];var name=playerName();
 if(name!=='Player'){var p=null,me=null;a.forEach(function(e){if(e.n==='Player')p=e;if(e.n.toLowerCase()===name.toLowerCase())me=e;});
  if(p){if(me){me.s=Math.max(me.s,p.s);}else p.n=name;a=a.filter(function(e){return e!==p||!me;});a.sort(function(x,y){return y.s-x.s;});ls('vdjckLB',a.slice(0,10));}}
 return a;}
function saveScore(){if(score<=0)return;var b=ls('vx8Best')||{};if(score>(b.cricketpro||0)){b.cricketpro=score;ls('vx8Best',b);}
 var name=playerName(),a=lbList(),f=null;a.forEach(function(e){if(e.n.toLowerCase()===name.toLowerCase())f=e;});
 if(f){if(score>f.s){f.s=score;f.t=Date.now();}}else a.push({n:name,s:score,t:Date.now()});
 a.sort(function(x,y){return y.s-x.s;});ls('vdjckLB',a.slice(0,10));}
window.__vdjCricketLB={list:lbList,best:best,save:saveScore,name:playerName};
function stats(){return ls('vdjckStats')||{matches:0,wins:0,totalRuns:0,totalWickets:0,fours:0,sixes:0};}
function countMatch(won){if(counted)return;counted=true;var st=stats();st.matches++;if(won)st.wins++;st.totalRuns+=score;st.totalWickets+=wkts;st.fours+=fours;st.sixes+=sixes;ls('vdjckStats',st);refreshHub();}
function esc(t){return String(t).replace(/[<>&"]/g,'');}
function refreshHub(){idBar();var st=stats(),name=playerName();
 var pf=document.getElementById('vdjck-profile');if(pf)pf.innerHTML='<div class="row"><span>Player</span><b>'+esc(name)+'</b></div><div class="row"><span>Matches / Wins</span><b>'+st.matches+' / '+st.wins+'</b></div><div class="row"><span>Total runs</span><b>'+st.totalRuns+'</b></div><div class="row"><span>Fours / Sixes</span><b>'+st.fours+' / '+st.sixes+'</b></div><div class="row"><span>Best score</span><b>'+Math.max(best(),score)+'</b></div>';
 var lb=document.getElementById('vdjck-lb');if(lb){var a=lbList();lb.innerHTML=a.length?a.map(function(e,i){return '<div class="row"><span>'+(['🥇','🥈','🥉'][i]||(i+1))+' '+esc(e.n)+'</span><b>'+e.s+' runs</b></div>';}).join(''):'No scores yet — be the first! 🏏';}
 var lv=document.getElementById('vdjck-live');if(lv)lv.textContent='VDJ XI '+score+'/'+wkts+' • '+Math.floor(balls/6)+'.'+(balls%6)+' overs • Target '+target+' • Run rate '+(balls?(score/(balls/6)).toFixed(2):'0.00');
 var lb2=document.getElementById('vdjck-lastballs');if(lb2)lb2.textContent='Last balls: '+(lastBalls.length?lastBalls.slice(-12).join(' '):'—');
 var ts=document.getElementById('vdjck-tournstatus');var reg=ls('vdjckTournament');
 if(ts&&reg)ts.textContent='✅ Registered (this device): '+reg.name+' • VDJ T20 Cup';}
window.__vdjCricketHub={refresh:refreshHub,stats:stats};

function info(){var e=document.getElementById('vdjck-info');if(e)e.textContent=score+'/'+wkts+' • '+Math.floor(balls/6)+'.'+(balls%6)+' ov • Target '+target+' • Best '+Math.max(best(),score);refreshHub();}
function reset(){score=0;wkts=0;balls=0;over=false;ball=null;lastRuns=null;fours=0;sixes=0;counted=false;lastBalls=[];target=30+Math.floor(Math.random()*25);info();comm('Welcome to VDJ Cricket Pro! Chase '+target+' in 2 overs. Tap BOWL!');}
function bowl(){if(over){reset();return;}if(ball&&ball.live)return;
 var bw=BOWLERS[Math.floor(Math.random()*BOWLERS.length)];
 var df=(document.getElementById('vdjck-diff')||{}).value||'medium';ball={t:0,sp:bw.sp*(df==='hard'?1.3:df==='easy'?.75:1)*(0.92+Math.random()*.16),swing:bw.swing||0,full:!!bw.full,short:!!bw.short,name:bw.n,live:true,hit:false};
 comm('Here comes the bowler... '+bw.n+'!');snd(180,.2,'sawtooth',.06,320);}
function endCheck(){if(score>=target){over=true;saveScore();countMatch(true);crowd(true);comm('🏆 YOU WIN! '+score+' runs — target chased! Tap BOWL to play again.');return true;}
 if(wkts>=MAXW||balls>=MAXB){over=true;saveScore();countMatch(false);comm('Match over! You scored '+score+'/'+wkts+'. Target was '+target+'. Tap BOWL to retry!');return true;}return false;}
function playShot(kind){if(kind==='sweep')kind='drive';if(kind==='cut')kind='pull';if(!ball||!ball.live){comm('Tap BOWL first!');return;}
 var ideal=ball.full?0.86:ball.short?0.78:0.82; // contact point t
 var diff=Math.abs(ball.t-ideal);var sl=Number((document.getElementById('vdjck-timing')||{}).value||70);diff+=Math.max(0,Math.abs(sl-70)-10)*0.0022;
 var timing=diff<0.045?'PERFECT':diff<0.10?'GOOD':diff<0.17?'EARLY/LATE':'MISS';
 ball.live=false;ball.hit=true;shotAnim=1;balls++;
 var runs=0,wicket=false;
 if(timing==='MISS'){wicket=Math.random()<0.75;runs=wicket?0:0;}
 else if(kind==='defend'){runs=timing==='PERFECT'?1:0;wicket=false;}
 else if(kind==='loft'){runs=timing==='PERFECT'?6:timing==='GOOD'?(Math.random()<.5?6:4):(Math.random()<.55?0:2);wicket=runs===0&&timing!=='PERFECT';}
 else if(kind==='pull'){runs=timing==='PERFECT'?4:timing==='GOOD'?(Math.random()<.6?4:2):1;wicket=timing!=='PERFECT'&&Math.random()<.18;}
 else{runs=timing==='PERFECT'?4:timing==='GOOD'?(Math.random()<.5?4:2):1;wicket=timing!=='PERFECT'&&Math.random()<.12;}
 lastBalls.push(wicket?'W':String(runs));if(runs===4)fours++;if(runs===6)sixes++;
 if(wicket){wkts++;lastRuns='OUT';snd(140,.5,'square',.2,50);comm('OUT! '+timing+' timing — the stumps are shattered!');}
 else{score+=runs;lastRuns=runs;snd(700,.12,'triangle',.22,1200);
  if(runs===6){crowd(true);comm("He's gone big! It's in the air... SIX! "+timing+' timing!');}
  else if(runs===4){crowd(true);comm('Beautifully timed! Through the covers for FOUR!');}
  else if(runs===0)comm('Solid defence. No run.');
  else comm(runs+(runs===1?' run':' runs')+'. '+timing+' timing.');}
 info();if(!endCheck())setTimeout(function(){if(playing&&!over)comm('Tap BOWL for the next ball. Need '+(target-score)+' off '+(MAXB-balls)+'.');},1600);}
function rr(x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);}
function drawPlayer(x,y,s,color,bat){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,52,26,7,0,0,7);ctx.fill();
 ctx.fillStyle='#f2f2f2';ctx.fillRect(-13,18,10,34);ctx.fillRect(3,18,10,34); // pads
 ctx.fillStyle=color;rr(-16,-22,32,44,9);ctx.fill(); // jersey
 ctx.fillStyle='#e8b08a';ctx.beginPath();ctx.arc(0,-34,12,0,7);ctx.fill(); // head
 ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,-38,13,Math.PI,0);ctx.fill();ctx.fillRect(-13,-40,26,5); // helmet/cap
 if(bat){ctx.save();ctx.translate(16,8);ctx.rotate(shotAnim>0?-2.2*shotAnim:-0.5);ctx.fillStyle='#d9a45b';rr(-4,-6,9,58,4);ctx.fill();ctx.restore();}
 ctx.restore();}
var T3=null; // Three.js scene from Dfn zip starter, adapted
function init3D(){if(T3!==null)return;T3=false;
 var mount=document.getElementById('vdjck-3d');if(!mount||!window.WebGLRenderingContext)return fallback2D();
 import('https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js').then(function(THREE){
  try{
  var scene=new THREE.Scene();scene.background=new THREE.Color(0x06101b);scene.fog=new THREE.Fog(0x06101b,28,90);
  var camera=new THREE.PerspectiveCamera(48,1,.1,150);camera.position.set(0,12,26);camera.lookAt(0,1,0);
  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
  mount.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0x9fc9ff,0x163020,2.0));
  var key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(-10,20,12);key.castShadow=true;scene.add(key);
  [-20,20].forEach(function(x){var l=new THREE.PointLight(0xd8f1ff,180,45);l.position.set(x,15,-4);scene.add(l);
   var pole=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,15,8),new THREE.MeshStandardMaterial({color:0x667482,metalness:.6}));pole.position.set(x,7.5,-4);scene.add(pole);
   var head=new THREE.Mesh(new THREE.BoxGeometry(2,.4,1),new THREE.MeshBasicMaterial({color:0xeaf8ff}));head.position.set(x,15,-4);scene.add(head);});
  function mat(c,r){return new THREE.MeshStandardMaterial({color:c,roughness:r===undefined?.8:r});}
  var ground=new THREE.Mesh(new THREE.CircleGeometry(29,64),mat(0x14502c));ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;scene.add(ground);
  var ring=new THREE.Mesh(new THREE.TorusGeometry(23,.12,8,80),mat(0xc4e8d0));ring.rotation.x=Math.PI/2;ring.position.y=.05;scene.add(ring);
  var pitch=new THREE.Mesh(new THREE.BoxGeometry(3.2,.12,18),mat(0x8d7957));pitch.position.y=.05;pitch.receiveShadow=true;scene.add(pitch);
  [-7.5,7.5].forEach(function(z){var cr=new THREE.Mesh(new THREE.BoxGeometry(3.5,.04,.12),mat(0xffffff));cr.position.set(0,.14,z);scene.add(cr);
   [-.25,0,.25].forEach(function(x){var s=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.75,8),mat(0xe8dfc8));s.position.set(x,.5,z);scene.add(s);});});
  function player(x,z,color,isBatter){var g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
   var torso=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.95,5,10),mat(color));torso.position.y=1.65;torso.castShadow=true;g.add(torso);
   var head=new THREE.Mesh(new THREE.SphereGeometry(.31,16,12),mat(0xc58d65));head.position.y=2.48;g.add(head);
   var helmet=new THREE.Mesh(new THREE.SphereGeometry(.35,16,10,0,Math.PI*2,0,Math.PI/2),mat(0x172a3a,.3));helmet.position.y=2.58;g.add(helmet);
   [-1,1].forEach(function(s){var leg=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.8,4,8),mat(0xe6eaf0));leg.position.set(s*.22,.55,0);g.add(leg);
    var arm=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.75,4,8),mat(color));arm.position.set(s*.55,1.75,.05);arm.rotation.z=s*.3;g.add(arm);});
   if(isBatter){var bat=new THREE.Mesh(new THREE.BoxGeometry(.18,1.3,.12),mat(0xb7813f));bat.position.set(.62,1.4,.25);bat.rotation.z=-.45;g.add(bat);g.userData.bat=bat;}
   return g;}
  var batter=player(-.7,7,0x236bc5,true),bowler=player(.2,-7,0xc92737);
  [[-8,-2],[8,-2],[-12,4],[12,4],[-7,11],[7,11],[-15,-8],[15,-8],[0,-14]].forEach(function(p){player(p[0],p[1],0x197d4c);});
  var ball3=new THREE.Mesh(new THREE.SphereGeometry(.16,16,16),mat(0xc92b32,.25));ball3.position.set(0,1,-7);scene.add(ball3);
  for(var i=0;i<4;i++){var stand=new THREE.Mesh(new THREE.CylinderGeometry(26+i*1.1,27+i*1.1,1.2,64,1,true),mat(0x263749));stand.position.y=1+i*1.4;stand.scale.z=.75;scene.add(stand);}
  for(var j=0;j<420;j++){var a=Math.random()*Math.PI*2,r=24+Math.random()*5;
   var dot=new THREE.Mesh(new THREE.SphereGeometry(.11,5,5),mat([0xffb642,0x43d5ff,0xffffff,0xe94c64][j%4]));
   dot.position.set(Math.cos(a)*r,1.8+Math.random()*3,Math.sin(a)*r*.75);scene.add(dot);}
  T3={THREE:THREE,scene:scene,camera:camera,renderer:renderer,mount:mount,ball:ball3,batter:batter,bowler:bowler};
  resize3D();window.__vdjCricket3D=true;
  }catch(e){fallback2D();}
 }).catch(function(){fallback2D();});}
function fallback2D(){var m=document.getElementById('vdjck-3d');if(m)m.style.display='none';var c=document.getElementById('vdjck-cv');if(c)c.style.display='block';resize();}
function resize3D(){if(!T3||!T3.renderer)return;var w=T3.mount.clientWidth||innerWidth,h=T3.mount.clientHeight||400;
 T3.camera.aspect=w/h;T3.camera.updateProjectionMatrix();T3.renderer.setSize(w,h);}
function frame3D(t,dt){
 if(ball&&ball.live){ball.t+=dt*ball.sp*.62;if(ball.t>1.02){ball.live=false;balls++;wkts++;lastRuns='OUT';lastBalls.push('W');snd(140,.5,'square',.2,50);comm('OUT! No shot offered — bowled him!');info();endCheck();}}
 var bt=ball?Math.min(1,ball.t):0;
 if(ball){T3.ball.position.set(Math.sin(bt*3.1)*(ball.swing||0)*bt*.04,.3+Math.sin(bt*Math.PI)*(ball.short?2.2:1.2),-7+bt*13.4);
  if(ball.hit&&lastRuns>0){T3.ball.position.x+=(lastRuns===6?14:9)*shotAnim;T3.ball.position.y+=7*shotAnim;T3.ball.position.z-=6*shotAnim;}}
 else T3.ball.position.set(0,1,-7);
 if(shotAnim>0)shotAnim=Math.max(0,shotAnim-dt*2.2);
 if(T3.batter.userData.bat)T3.batter.userData.bat.rotation.z=shotAnim>0?-.45-2.2*shotAnim:-.45;
 T3.bowler.position.y=ball&&ball.live?Math.abs(Math.sin(t*.02))*.25:0;
 T3.camera.position.x=Math.sin(t*.00012)*.8;T3.camera.lookAt(0,1,0);
 T3.renderer.render(T3.scene,T3.camera);}
function frame(t){if(!playing)return;var dt=Math.min(.05,(t-last)/1000||.016);last=t;
 if(T3&&T3.renderer){frame3D(t,dt);raf=requestAnimationFrame(frame);return;}
 ctx.clearRect(0,0,W,H);
 var sky=ctx.createLinearGradient(0,0,0,H*.45);sky.addColorStop(0,'#0a2a5e');sky.addColorStop(1,'#7ec8ff');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H*.45);
 // stands + crowd dots
 ctx.fillStyle='#12263f';ctx.fillRect(0,H*.16,W,H*.22);
 for(var i=0;i<260;i++){ctx.fillStyle=['#ffd54f','#ff8a80','#82b1ff','#fff','#a5d6a7'][i%5];var cx=(i*73)%W,cy=H*.18+((i*37)%(H*.18));ctx.fillRect(cx,cy,3,3);}
 ctx.fillStyle='#00e676';ctx.font='900 15px system-ui';ctx.textAlign='center';ctx.fillText('VDJ NESHAN • POWERED BY DJNESHAN',W/2,H*.15);
 // floodlights
 [W*.08,W*.92].forEach(function(x){ctx.strokeStyle='#cfd8dc';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,H*.38);ctx.lineTo(x,H*.06);ctx.stroke();ctx.fillStyle='#fffde7';ctx.shadowColor='#fff59d';ctx.shadowBlur=24;ctx.beginPath();ctx.arc(x,H*.05,13,0,7);ctx.fill();ctx.shadowBlur=0;});
 // outfield
 var g=ctx.createLinearGradient(0,H*.38,0,H);g.addColorStop(0,'#2e9e4f');g.addColorStop(1,'#14532d');ctx.fillStyle=g;ctx.fillRect(0,H*.38,W,H*.62);
 ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(W/2,H*.72,W*.47,H*.30,0,0,7);ctx.stroke(); // boundary
 // pitch perspective
 ctx.fillStyle='#e6c98a';ctx.beginPath();ctx.moveTo(W*.44,H*.40);ctx.lineTo(W*.56,H*.40);ctx.lineTo(W*.66,H*.97);ctx.lineTo(W*.34,H*.97);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(W*.40,H*.88);ctx.lineTo(W*.60,H*.88);ctx.stroke();
 // stumps near + far
 ctx.fillStyle='#ffea00';[-8,0,8].forEach(function(o){ctx.fillRect(W/2+o-2,H*.40,4,16);ctx.fillRect(W/2+o*2.2-3,H*.86,6,30);});
 drawPlayer(W*.30,H*.46,.62,'#c62828',false); // bowler
 drawPlayer(W*.68,H*.80,1.15,'#1565c0',true); // batsman
 if(shotAnim>0)shotAnim=Math.max(0,shotAnim-dt*2.2);
 // ball
 if(ball){if(ball.live){ball.t+=dt*ball.sp*.62;if(ball.t>1.02){ball.live=false;balls++;wkts++;lastRuns='OUT';lastBalls.push('W');snd(140,.5,'square',.2,50);comm('OUT! No shot offered — bowled him!');info();endCheck();}}
  var bt=Math.min(1,ball.t),bx=W/2+Math.sin(bt*3.1)*(ball.swing||0)*bt,by=H*.42+bt*H*.44-(ball.short?Math.sin(bt*Math.PI)*36:Math.sin(bt*Math.PI)*14),br=4+bt*9;
  if(ball.hit&&lastRuns>0){bx+= (lastRuns===6?W*.34:W*.24)*shotAnim;by-=H*.30*shotAnim;}
  ctx.fillStyle='#e53935';ctx.shadowColor='#ff5252';ctx.shadowBlur=12;ctx.beginPath();ctx.arc(bx,by,br,0,7);ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(bx,by,br*.65,0,7);ctx.stroke();}
 if(lastRuns!==null&&!(ball&&ball.live)){ctx.fillStyle=lastRuns==='OUT'?'#ff5252':'#00e676';ctx.font='900 54px system-ui';ctx.textAlign='center';ctx.fillText(lastRuns==='OUT'?'OUT!':lastRuns===6?'SIX!':lastRuns===4?'FOUR!':lastRuns+' RUN'+(lastRuns===1?'':'S'),W/2,H*.34);}
 raf=requestAnimationFrame(frame);}
function resize(){if(!cv)return;var r=cv.getBoundingClientRect();if(r.width<50||r.height<50)r={width:innerWidth||390,height:(innerHeight||640)-170};var d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);}
function init(){cv=document.getElementById('vdjck-cv');ctx=cv.getContext('2d');
 document.getElementById('vdjck-x').onclick=function(e){e.stopPropagation();saveScore();playing=false;cancelAnimationFrame(raf);wrap.classList.remove('on');wrap.style.removeProperty('display');try{speechSynthesis.cancel();}catch(e){}};
 document.getElementById('vdjck-bowl').onclick=function(e){e.stopPropagation();bowl();};
 wrap.querySelectorAll('[data-shot]').forEach(function(b){b.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();playShot(b.getAttribute('data-shot'));});});
 var hubEl=document.getElementById('vdjck-hub');
 document.getElementById('vdjck-lbbtn').onclick=function(e){e.stopPropagation();hubEl.classList.add('on');refreshHub();var lb=document.getElementById('vdjck-lb');if(lb&&lb.scrollIntoView)lb.scrollIntoView();};
 document.getElementById('vdjck-hubbtn').onclick=function(e){e.stopPropagation();hubEl.classList.add('on');refreshHub();};
 document.getElementById('vdjck-hubx').onclick=function(e){e.stopPropagation();hubEl.classList.remove('on');};
 function authMsg(){var pw=document.getElementById('vdjck-pass');if(pw)pw.value='';
  document.getElementById('vdjck-auth').textContent='Guest mode · Firebase setup required — account ahile activate bhako chhaina, password save/send bhayena.';comm('Firebase setup required for online account. Guest mode ma khelna milchha!');}
 document.getElementById('vdjck-signup').onclick=authMsg;
 document.getElementById('vdjck-login').onclick=authMsg;
 document.getElementById('vdjck-logout').onclick=function(){document.getElementById('vdjck-auth').textContent='Guest mode · Firebase setup required for online features';};
 function room(join){var code=(document.getElementById('vdjck-room').value||'').trim().toUpperCase();
  var st=document.getElementById('vdjck-roomstatus'),pl=document.getElementById('vdjck-roomplayers');
  if(!/^[A-Z0-9]{4,12}$/.test(code)){st.textContent='Enter a room code (4–12 letters/numbers).';return;}
  ls('vdjckRoom',{code:code,host:!join,name:playerName(),at:Date.now()});
  st.textContent=(join?'Joined ':'Created ')+code+' · local lobby preview — online sync ko lagi Firebase Realtime Database activate garnu parchha.';
  pl.textContent=playerName()+' ✓ · Waiting for players…';}
 document.getElementById('vdjck-create').onclick=function(){room(false);};
 document.getElementById('vdjck-join').onclick=function(){room(true);};
 document.getElementById('vdjck-tourn').onclick=function(){ls('vdjckTournament',{name:playerName(),at:Date.now(),status:'registered-local'});refreshHub();comm('Registered for VDJ T20 Cup on this device!');};
 document.getElementById('vdjck-refreshlb').onclick=refreshHub;
 document.getElementById('vdjck-new').onclick=function(){reset();};
 document.getElementById('vdjck-sound').onclick=function(e){soundOn=!soundOn;e.target.textContent=soundOn?'🔊 SOUND ON':'🔇 SOUND OFF';};
 document.getElementById('vdjck-full').onclick=function(){try{if(document.fullscreenElement)document.exitFullscreen();else if(wrap.requestFullscreen)wrap.requestFullscreen();}catch(e){}};
 document.getElementById('vdjck-commtoggle').onchange=function(e){commentOn=!!e.target.checked;if(!commentOn)try{speechSynthesis.cancel();}catch(x){}};
 refreshHub();
 addEventListener('resize',function(){if(playing){resize();resize3D();}});}
function openGame(){if(!document.body)return setTimeout(openGame,300);document.body.appendChild(wrap);
 wrap.style.setProperty('z-index','2147483647','important');wrap.style.setProperty('position','fixed','important');wrap.style.setProperty('display','flex','important');
 if(!cv)init();var _h=document.getElementById('vdjck-hub');if(_h)_h.classList.remove('on');wrap.classList.add('on');reset();playing=true;last=performance.now();init3D();
 requestAnimationFrame(function(){resize();resize3D();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);});}
window.__vdjCricketOpen=openGame;window.__vdjCricketGame={bowl:bowl,shot:playShot,state:function(){return{score:score,wkts:wkts,balls:balls,target:target,over:over,ballT:ball?ball.t:null};},setBallT:function(v){if(ball)ball.t=v;},name:playerName};
function catGrid(){var views=document.querySelectorAll('.v29fv'),fallback=null;
 for(var i=0;i<views.length;i++){var h=views[i].querySelector('.v29fh');if(!h)continue;var t=h.textContent||'';
  if(/sport|cricket/i.test(t))return views[i].querySelector('.gg.v29fg')||views[i].querySelector('.gg');
  if(/action\s*&\s*racing/i.test(t))fallback=views[i].querySelector('.gg.v29fg')||views[i].querySelector('.gg');}
 return fallback;}
function tile(){var grid=catGrid(),ex=document.getElementById('vdjck-tile');
 if(!grid){if(ex)ex.remove();return;}
 if(ex&&ex.parentNode===grid)return;if(ex)ex.remove();
 var d=document.createElement('button');d.id='vdjck-tile';d.type='button';d.className='gc v11t v29t';d.setAttribute('data-vdjck','1');
 var top=lbList()[0];
 d.innerHTML='<span style="display:block;width:64px;height:64px;margin:0 auto 6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a80,#c62828 60%,#7f0000);box-shadow:0 0 22px #ff525288,inset 0 0 0 3px #ffffff55;font-size:34px;line-height:64px">🏏</span><b style="font-size:16px">VDJ Cricket Pro</b><small>Chase • commentary 🎙'+(best()?' · best '+best():'')+'</small>'+(top?'<em class="v9top">🏆 '+top.n.replace(/[<>&]/g,'')+' '+top.s+'</em>':'<em class="v9top">🏆 No record yet</em>');
 d.style.cssText='background:linear-gradient(160deg,#06351f,#0a1e3a);color:#fff;border:2px solid #00e676;border-radius:18px;padding:14px 8px;font-weight:900;cursor:pointer;width:100%;min-height:118px;box-shadow:0 10px 28px rgba(0,230,118,.4)';
 var opened=0;function go(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();var now=Date.now();if(now-opened<600)return;opened=now;openGame();}
 d.addEventListener('pointerdown',go,true);d.addEventListener('click',go,true);
 grid.insertBefore(d,grid.firstChild);}
function lbTab(){var host=document.querySelector('.v9lbh');if(!host)return;var tabs=host.querySelector('.v9tabs');
 if(!tabs||tabs.querySelector('[data-lbt="cricketpro"]'))return;
 var b=document.createElement('button');b.type='button';b.setAttribute('data-lbt','cricketpro');b.textContent='🏏 VDJ Cricket Pro';
 b.onclick=function(e){e.stopPropagation();tabs.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});b.classList.add('on');
  var box=host.querySelector('.v9lb');if(!box)return;var a=lbList(),me=playerName().toLowerCase();
  box.innerHTML=a.length?a.map(function(en,i){return '<div class="v9lr'+(en.n.toLowerCase()===me?' me':'')+'"><i>'+(['🥇','🥈','🥉'][i]||(i+1))+'</i><span>'+en.n.replace(/[<>&]/g,'')+'</span><b>'+en.s+' pts</b></div>';}).join(''):'<div class="v9lbe">No scores yet — be the first! 🏏</div>';};
 tabs.appendChild(b);}
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('#vdjck-tile'):null;if(t&&!wrap.classList.contains('on')){e.preventDefault();e.stopPropagation();openGame();}},true);
function tick(){tile();lbTab();}
setInterval(tick,800);tick();
})();
