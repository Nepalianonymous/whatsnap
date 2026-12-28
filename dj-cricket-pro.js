/* VDJ Cricket Pro v1 — original clean-room game by DjNeshan. Canvas 2.5D stadium, timing batting vs bowling AI, commentary, leaderboard. No copied assets. */
(function(){if(window.__vdjCricket)return;window.__vdjCricket=1;
var css=document.createElement('style');css.textContent='#vdjck{position:fixed;inset:0;z-index:2147483647 !important;background:linear-gradient(#07182e,#04140c);display:none;flex-direction:column;color:#fff;font-family:system-ui;touch-action:manipulation}#vdjck.on{display:flex}#vdjck canvas{flex:1;width:100%;min-height:0}#vdjck .bar{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;gap:8px}#vdjck button{background:#0d2b1d;color:#fff;border:1px solid #00e676;border-radius:999px;padding:9px 14px;font-weight:900;cursor:pointer}#vdjck .shots{display:flex;gap:8px;padding:10px;justify-content:center;flex-wrap:wrap}#vdjck .shots button{flex:1;min-width:70px;background:linear-gradient(160deg,#063,#0a1e3a);font-size:15px}#vdjck .shots button:active{background:#00e676;color:#04240f}#vdjck-comm{padding:4px 14px;font-weight:800;color:#ffe082;min-height:22px;text-align:center}';
document.head.appendChild(css);
var wrap=document.createElement('div');wrap.id='vdjck';
wrap.innerHTML='<div class="bar"><b>🏏 VDJ Cricket Pro</b><span id="vdjck-info"></span><button id="vdjck-x">✕ Close</button></div><canvas id="vdjck-cv"></canvas><div id="vdjck-comm">Tap BOWL, then tap a shot as the ball reaches you!</div><div class="shots"><button data-shot="defend">🛡 Defend</button><button data-shot="drive">🏏 Drive</button><button data-shot="pull">💥 Pull</button><button data-shot="loft">🚀 Loft</button><button id="vdjck-bowl" style="background:#00e676;color:#04240f">▶ BOWL</button></div>';
var cv,ctx,W,H,raf,last=0,playing=false;
var score=0,wkts=0,balls=0,target=36,MAXB=12,MAXW=3,over=false;
var ball=null,shotAnim=0,lastRuns=null,commentOn=true;
var BOWLERS=[{n:'Fast',sp:1.15},{n:'Swing',sp:1.0,swing:26},{n:'Yorker',sp:1.25,full:1},{n:'Bouncer',sp:1.05,short:1},{n:'Off-spin',sp:.8,swing:-20},{n:'Leg-spin',sp:.82,swing:20},{n:'Slower ball',sp:.72}];
var AC=null;function snd(f,d,type,vol,slide){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,AC.currentTime);if(slide)o.frequency.exponentialRampToValueAtTime(slide,AC.currentTime+d);g.gain.setValueAtTime(vol||.15,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
function crowd(big){for(var i=0;i<(big?14:6);i++)setTimeout(function(){snd(300+Math.random()*500,.25,'sawtooth',.035);},i*55);}
function comm(t){var e=document.getElementById('vdjck-comm');if(e)e.textContent='🎙 '+t;
 try{if(commentOn&&window.speechSynthesis){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=1.05;speechSynthesis.speak(u);}}catch(e){}}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function best(){return (ls('vx8Best')||{}).cricketpro||0;}
function cleanName(v){if(typeof v!=='string')return '';v=v.replace(/[<>&👑]/g,'').replace(/\s+/g,' ').trim().replace(/\s*[·•|].*$/,'').trim();return(/^(player|guest|user)$/i.test(v)||v.length<2)?'':v.slice(0,20);}
function rawName(k){try{var v=localStorage.getItem(k);if(!v)return '';try{var j=JSON.parse(v);if(typeof j==='string')return cleanName(j);if(j&&typeof j==='object'){var ks=['n','name','u','username','user','displayName','nick'];for(var i=0;i<ks.length;i++){var c=cleanName(j[ks[i]]);if(c)return c;}}return '';}catch(e){return cleanName(v);}}catch(e){return '';}}
function playerName(){var ks=['vx9Name','vx12Me','vx24me','vx8Name','name','username'];for(var i=0;i<ks.length;i++){var n=rawName(ks[i]);if(n)return n;}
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
function info(){var e=document.getElementById('vdjck-info');if(e)e.textContent=score+'/'+wkts+' • '+Math.floor(balls/6)+'.'+(balls%6)+' ov • Target '+target+' • Best '+Math.max(best(),score);}
function reset(){score=0;wkts=0;balls=0;over=false;ball=null;lastRuns=null;target=30+Math.floor(Math.random()*25);info();comm('Welcome to VDJ Cricket Pro! Chase '+target+' in 2 overs. Tap BOWL!');}
function bowl(){if(over){reset();return;}if(ball&&ball.live)return;
 var bw=BOWLERS[Math.floor(Math.random()*BOWLERS.length)];
 ball={t:0,sp:bw.sp*(0.92+Math.random()*.16),swing:bw.swing||0,full:!!bw.full,short:!!bw.short,name:bw.n,live:true,hit:false};
 comm('Here comes the bowler... '+bw.n+'!');snd(180,.2,'sawtooth',.06,320);}
function endCheck(){if(score>=target){over=true;saveScore();crowd(true);comm('🏆 YOU WIN! '+score+' runs — target chased! Tap BOWL to play again.');return true;}
 if(wkts>=MAXW||balls>=MAXB){over=true;saveScore();comm('Match over! You scored '+score+'/'+wkts+'. Target was '+target+'. Tap BOWL to retry!');return true;}return false;}
function playShot(kind){if(!ball||!ball.live){comm('Tap BOWL first!');return;}
 var ideal=ball.full?0.86:ball.short?0.78:0.82; // contact point t
 var diff=Math.abs(ball.t-ideal);
 var timing=diff<0.045?'PERFECT':diff<0.10?'GOOD':diff<0.17?'EARLY/LATE':'MISS';
 ball.live=false;ball.hit=true;shotAnim=1;balls++;
 var runs=0,wicket=false;
 if(timing==='MISS'){wicket=Math.random()<0.75;runs=wicket?0:0;}
 else if(kind==='defend'){runs=timing==='PERFECT'?1:0;wicket=false;}
 else if(kind==='loft'){runs=timing==='PERFECT'?6:timing==='GOOD'?(Math.random()<.5?6:4):(Math.random()<.55?0:2);wicket=runs===0&&timing!=='PERFECT';}
 else if(kind==='pull'){runs=timing==='PERFECT'?4:timing==='GOOD'?(Math.random()<.6?4:2):1;wicket=timing!=='PERFECT'&&Math.random()<.18;}
 else{runs=timing==='PERFECT'?4:timing==='GOOD'?(Math.random()<.5?4:2):1;wicket=timing!=='PERFECT'&&Math.random()<.12;}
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
function frame(t){if(!playing)return;var dt=Math.min(.05,(t-last)/1000||.016);last=t;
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
 if(ball){if(ball.live){ball.t+=dt*ball.sp*.62;if(ball.t>1.02){ball.live=false;balls++;wkts++;lastRuns='OUT';snd(140,.5,'square',.2,50);comm('OUT! No shot offered — bowled him!');info();endCheck();}}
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
 addEventListener('resize',function(){if(playing)resize();});}
function openGame(){if(!document.body)return setTimeout(openGame,300);document.body.appendChild(wrap);
 wrap.style.setProperty('z-index','2147483647','important');wrap.style.setProperty('position','fixed','important');wrap.style.setProperty('display','flex','important');
 if(!cv)init();wrap.classList.add('on');reset();playing=true;last=performance.now();
 requestAnimationFrame(function(){resize();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);});}
window.__vdjCricketOpen=openGame;window.__vdjCricketGame={bowl:bowl,shot:playShot,state:function(){return{score:score,wkts:wkts,balls:balls,target:target,over:over,ballT:ball?ball.t:null};},setBallT:function(v){if(ball)ball.t=v;}};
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
